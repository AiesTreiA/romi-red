#!/usr/bin/env python3
"""Local voice-cloning TTS server using Coqui XTTS-v2 and local reference samples."""

import hashlib
import json
import os
import re
import threading
from pathlib import Path

os.environ.setdefault("COQUI_TOS_AGREED", "1")

import torch
from flask import Flask, jsonify, request, send_file
from TTS.api import TTS

MANIFEST_PATH = Path(
    os.environ.get(
        "VOICES_MANIFEST_PATH",
        "/home/astro/asus-voice/voices_samples/voices_manifest.json",
    )
)
CACHE_DIR = Path(
    os.environ.get(
        "LOCAL_TTS_CACHE_DIR",
        "/home/astro/dev/romi-red/.cache/tts",
    )
)
PORT = int(os.environ.get("LOCAL_TTS_PORT", "5055"))
HOST = os.environ.get("LOCAL_TTS_HOST", "127.0.0.1")

CACHE_DIR.mkdir(parents=True, exist_ok=True)

app = Flask(__name__)

_tts_lock = threading.Lock()
_tts_model = None
_device = "cuda" if torch.cuda.is_available() else "cpu"


def load_voices() -> list[dict]:
    if not MANIFEST_PATH.exists():
        return []
    with MANIFEST_PATH.open("r", encoding="utf-8") as f:
        raw = json.load(f)
    voices = []
    for item in raw:
        wav_path = item.get("local_wav")
        if wav_path and Path(wav_path).exists():
            voices.append(
                {
                    "id": item["id"],
                    "shortName": item.get("shortName", item["id"]),
                    "gender": item.get("gender", "neutral"),
                    "category": item.get("category", "general"),
                    "badge": item.get("badge", ""),
                    "description": item.get("description", ""),
                    "local_wav": wav_path,
                }
            )
    return voices


def get_tts():
    global _tts_model
    if _tts_model is None:
        with _tts_lock:
            if _tts_model is None:
                model = TTS("tts_models/multilingual/multi-dataset/xtts_v2")
                model.to(_device)
                _tts_model = model
    return _tts_model


def clean_text_for_tts(text: str) -> str:
    text = re.sub(r"\s+", " ", text).strip()
    return text


def cache_path_for(voice_id: str, language: str, text: str) -> Path:
    digest = hashlib.sha256(f"{voice_id}:{language}:{text}".encode("utf-8")).hexdigest()
    return CACHE_DIR / f"{voice_id}_{language}_{digest[:24]}.wav"


@app.get("/health")
def health():
    voices = load_voices()
    return jsonify(
        {
            "ok": True,
            "device": _device,
            "modelLoaded": _tts_model is not None,
            "voicesCount": len(voices),
        }
    )


@app.get("/voices")
def list_voices():
    voices = [
        {k: v for k, v in voice.items() if k != "local_wav"}
        for voice in load_voices()
    ]
    return jsonify({"voices": voices})


@app.post("/tts")
def synthesize():
    data = request.get_json(silent=True) or {}
    raw_text = data.get("text", "")
    text = clean_text_for_tts(raw_text if isinstance(raw_text, str) else "")
    if not text:
        return jsonify({"error": "text is required"}), 400

    voice_id = str(data.get("voiceId") or "sarah").strip().lower()
    language = str(data.get("language") or "es").strip().lower()

    voices = load_voices()
    voice_map = {v["id"].lower(): v for v in voices}
    voice = voice_map.get(voice_id) or voice_map.get("sarah") or (voices[0] if voices else None)
    if not voice:
        return jsonify({"error": "No local voice reference samples found"}), 404

    out_path = cache_path_for(voice["id"], language, text)
    if not out_path.exists():
        tts = get_tts()
        tmp_path = out_path.with_suffix(".tmp.wav")
        with _tts_lock:
            if not out_path.exists():
                tts.tts_to_file(
                    text=text,
                    speaker_wav=voice["local_wav"],
                    language=language,
                    file_path=str(tmp_path),
                    split_sentences=True,
                )
                tmp_path.replace(out_path)

    return send_file(
        out_path,
        mimetype="audio/wav",
        as_attachment=False,
        download_name=f"{voice['id']}.wav",
    )


if __name__ == "__main__":
    print(f"[local_tts_server] Preloading XTTS-v2 on {_device}...", flush=True)
    get_tts()
    print(f"[local_tts_server] Listening on http://{HOST}:{PORT}", flush=True)
    app.run(host=HOST, port=PORT, threaded=True)
