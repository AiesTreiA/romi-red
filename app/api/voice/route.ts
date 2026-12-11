import { NextResponse } from "next/server"

const ELEVENLABS_VOICE_MAP: Record<string, string> = {
  odanobu: "QPtBgsg1dxKTQHNpHrHt",
  callum: "N2lVS1w4EtoT3dr4eOWO",
  harry: "SOYHLrjzK2X1ezoPC6cr",
  george: "JBFqnCBsd6RMkjVDRZzb",
  brian: "nPczCjzI2devNBz1zQrb",
  lily: "pFZP5JQG7iQjIQuC4Bku",
  bill: "pqHfZKP75CvOlQylNhV4",
  liam: "TX3LPaxmHKxFdv7VOQHJ",
  charlie: "IKne3meq5aSn9XLyUdCD",
  adam: "pNInz6obpgDQGcFmaJgB",
  laura: "FGY2WhTYpPnrIDTdsKH5",
  jessica: "cgSgspJ2msm6clMCkdW9",
  river: "SAz9YHcvj6GT2YYXdXww",
  roger: "CwhRBWXzGAHq8TQ4Fs17",
  will: "bIHbv24MWmeRgasZH58o",
  eric: "cjVigY5qzO86Huf0OWal",
  chris: "iP95p4xoKVk53GoZ742B",
  daniel: "onwK4e9ZLuTAKqWW03F9",
  sarah: "EXAVITQu4vr4xnSDxMaL",
  alice: "Xb7hH8MSUJpSbSDYk0k2",
  matilda: "XrExE9yKIg1WjnnlVkGX",
  bella: "hpp4J3VqNfWAUOO0d1Us",
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const text = typeof body?.text === "string" ? body.text.trim() : ""
    const requestedVoice =
      typeof body?.voiceId === "string" ? body.voiceId.trim().toLowerCase() : "sarah"

    if (!text) {
      return NextResponse.json({ error: "Texto requerido" }, { status: 400 })
    }

    const clippedText = text.slice(0, 1200)
    const configuredLocalUrl = process.env.LOCAL_TTS_URL?.trim()
    const localTtsUrl = (
      configuredLocalUrl ||
      (process.env.NODE_ENV !== "production" ? "http://127.0.0.1:5055" : "")
    ).replace(/\/$/, "")

    // 1. Prioritize local voice cloning server to avoid consuming external API credits
    if (localTtsUrl) {
      try {
        const controller = new AbortController()
        const timeout = setTimeout(() => controller.abort(), 45000)

        const localRes = await fetch(`${localTtsUrl}/tts`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: clippedText,
            voiceId: requestedVoice,
            language: "es",
          }),
          signal: controller.signal,
        })
        clearTimeout(timeout)

        if (localRes.ok && localRes.headers.get("content-type")?.includes("audio")) {
          const audioBuffer = await localRes.arrayBuffer()
          return new NextResponse(audioBuffer, {
            status: 200,
            headers: {
              "Content-Type": localRes.headers.get("content-type") || "audio/wav",
              "Cache-Control": "no-store",
              "X-Voice-Engine": "local-clone",
            },
          })
        }
      } catch (localErr) {
        console.warn("[/api/voice] Local TTS unavailable, checking fallback:", localErr)
      }
    }

    // 2. Fallback to remote API if local server is offline and API key is configured
    const apiKey = process.env.ELEVENLABS_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        {
          fallback: true,
          message: "Motor de voz local no disponible; usando síntesis del navegador.",
        },
        { status: 501 }
      )
    }

    const mappedVoiceId =
      ELEVENLABS_VOICE_MAP[requestedVoice] ||
      process.env.ELEVENLABS_VOICE_ID ||
      "EXAVITQu4vr4xnSDxMaL"
    const modelId = process.env.ELEVENLABS_MODEL_ID || "eleven_multilingual_v2"

    const elevenRes = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${mappedVoiceId}`,
      {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
        },
        body: JSON.stringify({
          text: clippedText.slice(0, 800),
          model_id: modelId,
          voice_settings: {
            stability: 0.55,
            similarity_boost: 0.78,
            style: 0.35,
            use_speaker_boost: true,
          },
        }),
      }
    )

    if (!elevenRes.ok) {
      const errText = await elevenRes.text()
      console.error("[/api/voice] Remote TTS error:", errText)
      return NextResponse.json(
        { fallback: true, message: "Error en síntesis remota; usando voz del navegador." },
        { status: 502 }
      )
    }

    const audioBuffer = await elevenRes.arrayBuffer()
    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "no-store",
        "X-Voice-Engine": "remote-fallback",
      },
    })
  } catch (error) {
    console.error("[/api/voice] Error:", error)
    return NextResponse.json(
      { fallback: true, message: "No se pudo sintetizar audio." },
      { status: 500 }
    )
  }
}
