"use client"

import { useState, useRef, useEffect } from "react"
import { NEURAL_NODES, REGULATION_VIDEOS, RegulationVideo } from "@/lib/romi-data"
import { VOICE_OPTIONS, DEFAULT_VOICE_ID } from "@/lib/voices"
import { Mic, MicOff, Volume2, VolumeX, Send, Play, Square, HeartHandshake, Loader2, AudioLines } from "lucide-react"
import { UrsaEmblem } from "@/components/romi/ursa-emblem"

import type { HawkingEmotionSummary } from "@/app/api/ai/chat/route"

interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  highlightedNodeIds?: string[]
  videoIds?: string[]
  isUrgent?: boolean
  hawkingEmotions?: HawkingEmotionSummary[]
}

interface VoiceCompanionProps {
  onHighlightNodes: (nodeIds: string[]) => void
  onSelectNodeId?: (nodeId: string) => void
  onOpenSos: (keyword?: string) => void
  externalPrompt?: string | null
  onExternalPromptHandled?: () => void
}

const STARTER_PROMPTS = [
  "Siento mucha ansiedad y el pecho apretado hoy",
  "Estoy atravesando un momento oscuro o confuso y necesito espacio",
  "No sé bien qué busco, pero quiero explorar frecuencias de la red",
  "Quiero empezar un proceso creativo o de calma",
]

export function VoiceCompanion({
  onHighlightNodes,
  onSelectNodeId,
  onOpenSos,
  externalPrompt,
  onExternalPromptHandled,
}: VoiceCompanionProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hola, estás en MATRIA · Red URSA. Aquí hay lugar para tu luz y tu sombra, sin juicios ni jerarquías. Cuéntame cómo llegas hoy o qué estás buscando, y encenderé en la constelación las frecuencias y personas que mejor resuenen contigo.",
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>(DEFAULT_VOICE_ID)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [loadingCapsuleKey, setLoadingCapsuleKey] = useState<string | null>(null)
  const [playingCapsuleKey, setPlayingCapsuleKey] = useState<string | null>(null)
  const [isListening, setIsListening] = useState(false)
  const [providerLabel, setProviderLabel] = useState<string>("Listo para conectar")
  const [expandedVideoId, setExpandedVideoId] = useState<string | null>(null)
  const [activeEmotions, setActiveEmotions] = useState<HawkingEmotionSummary[]>([])

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("romi_selected_voice")
      if (saved && VOICE_OPTIONS.some((v) => v.id === saved)) {
        setSelectedVoiceId(saved)
      }
    }
  }, [])

  const handleVoiceChange = (nextVoiceId: string) => {
    setSelectedVoiceId(nextVoiceId)
    if (typeof window !== "undefined") {
      window.localStorage.setItem("romi_selected_voice", nextVoiceId)
    }
  }

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, isLoading])

  useEffect(() => {
    if (externalPrompt) {
      sendMessage(externalPrompt)
      onExternalPromptHandled?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalPrompt])

  const stopSpeaking = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel()
    }
    setIsSpeaking(false)
    setLoadingCapsuleKey(null)
    setPlayingCapsuleKey(null)
  }

  const buildCapsuleNarration = (video: RegulationVideo) => {
    const stepsText = video.steps.map((step, i) => `Paso ${i + 1}: ${step}`).join(" ")
    return `${video.title}. ${stepsText}`
  }

  const speakText = async (
    text: string,
    options?: { force?: boolean; capsuleKey?: string; voiceOverride?: string }
  ) => {
    if (!voiceEnabled && !options?.force) return
    stopSpeaking()
    setIsSpeaking(true)
    if (options?.capsuleKey) {
      setLoadingCapsuleKey(options.capsuleKey)
    }

    const activeVoice = options?.voiceOverride || selectedVoiceId

    try {
      const res = await fetch("/api/voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, voiceId: activeVoice }),
      })

      if (res.ok && res.headers.get("content-type")?.includes("audio")) {
        const blob = await res.blob()
        const url = URL.createObjectURL(blob)
        const audio = new Audio(url)
        audioRef.current = audio
        setLoadingCapsuleKey(null)
        if (options?.capsuleKey) {
          setPlayingCapsuleKey(options.capsuleKey)
        }
        audio.onended = () => {
          setIsSpeaking(false)
          setPlayingCapsuleKey(null)
          URL.revokeObjectURL(url)
        }
        audio.onerror = () => {
          setIsSpeaking(false)
          setPlayingCapsuleKey(null)
          URL.revokeObjectURL(url)
        }
        await audio.play()
        return
      }
    } catch {
      // Fall through to browser Web Speech API
    }

    setLoadingCapsuleKey(null)
    if (options?.capsuleKey) {
      setPlayingCapsuleKey(options.capsuleKey)
    }

    // Fallback: Web Speech API
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = "es-ES"
      utterance.rate = 0.96
      utterance.pitch = 1.0
      utterance.onend = () => {
        setIsSpeaking(false)
        setPlayingCapsuleKey(null)
      }
      utterance.onerror = () => {
        setIsSpeaking(false)
        setPlayingCapsuleKey(null)
      }
      window.speechSynthesis.speak(utterance)
    } else {
      setIsSpeaking(false)
      setPlayingCapsuleKey(null)
    }
  }

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim()
    if (!trimmed || isLoading) return

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    }

    const updatedHistory = [...messages, userMsg]
    setMessages(updatedHistory)
    setInput("")
    setIsLoading(true)

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedHistory.map((m) => ({ role: m.role, content: m.content })),
        }),
      })
      const data = await res.json()

      if (data.provider) {
        setProviderLabel(
          data.provider === "deepseek"
            ? "IA: DeepSeek"
            : data.provider === "gemini"
            ? "IA: Gemini"
            : data.debugReason
            ? `Modo local (${data.debugReason})`
            : "Modo guía local"
        )
      }

      const highlightedNodeIds: string[] = Array.isArray(data.highlightedNodeIds)
        ? data.highlightedNodeIds
        : []
      if (highlightedNodeIds.length > 0) {
        onHighlightNodes(highlightedNodeIds)
      }

      const hawkingEmotions: HawkingEmotionSummary[] = Array.isArray(data.hawkingEmotions)
        ? data.hawkingEmotions
        : []
      if (hawkingEmotions.length > 0) {
        setActiveEmotions(hawkingEmotions)
      }

      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: data.reply || "Estoy aquí contigo. Explora los nodos que acabo de iluminar.",
        highlightedNodeIds,
        videoIds: Array.isArray(data.suggestedVideoIds) ? data.suggestedVideoIds : [],
        isUrgent: Boolean(data.isUrgent),
        hawkingEmotions,
      }

      setMessages((prev) => [...prev, assistantMsg])
      speakText(assistantMsg.content)
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: "Hubo una breve pausa en la conexión. Puedes explorar los nodos directamente o intentar nuevamente.",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const toggleMic = () => {
    if (typeof window === "undefined") return
    const SpeechRecognitionAPI =
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition

    if (!SpeechRecognitionAPI) {
      alert("Tu navegador no soporta dictado por voz. Puedes escribir tu mensaje aquí abajo.")
      return
    }

    if (isListening) {
      setIsListening(false)
      return
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (SpeechRecognitionAPI as any)()
    recognition.lang = "es-CL"
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    setIsListening(true)
    recognition.onresult = (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => {
      const transcript = event.results[0][0].transcript
      setIsListening(false)
      sendMessage(transcript)
    }
    recognition.onerror = () => setIsListening(false)
    recognition.onend = () => setIsListening(false)
    recognition.start()
  }

  return (
    <div className="flex flex-col h-[520px] sm:h-[580px] rounded-3xl border border-sky-400/20 bg-[#061021]/90 backdrop-blur-xl overflow-hidden shadow-[0_0_60px_rgba(56,189,248,0.08)]">
      {/* Header */}
      <div className="px-5 py-4 border-b border-sky-400/15 flex items-center justify-between gap-2 bg-slate-950/50">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
              isSpeaking
                ? "bg-sky-400/25 border-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.7)] animate-pulse"
                : "bg-sky-500/15 border-sky-400/30"
            }`}
          >
            <UrsaEmblem className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">Voz Guía · URSA</h2>
            <p className="text-[11px] text-sky-300/80">
              {isSpeaking ? "Hablando contigo..." : providerLabel}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap justify-end">
          <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs border bg-slate-900/90 border-sky-400/25 text-sky-100 hover:border-sky-400/45 transition">
            <AudioLines className="w-3.5 h-3.5 text-sky-300 shrink-0" />
            <span className="sr-only">Seleccionar voz</span>
            <select
              value={selectedVoiceId}
              onChange={(e) => handleVoiceChange(e.target.value)}
              aria-label="Seleccionar voz"
              className="bg-transparent text-xs text-sky-100 focus:outline-none cursor-pointer max-w-[140px] sm:max-w-[180px]"
            >
              <optgroup label="Voces femeninas" className="bg-slate-950 text-slate-200">
                {VOICE_OPTIONS.filter((v) => v.gender === "female").map((voice) => (
                  <option key={voice.id} value={voice.id} className="bg-slate-950 text-slate-100">
                    {voice.shortName} · {voice.badge}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Voces neutras" className="bg-slate-950 text-slate-200">
                {VOICE_OPTIONS.filter((v) => v.gender === "neutral").map((voice) => (
                  <option key={voice.id} value={voice.id} className="bg-slate-950 text-slate-100">
                    {voice.shortName} · {voice.badge}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Voces masculinas" className="bg-slate-950 text-slate-200">
                {VOICE_OPTIONS.filter((v) => v.gender === "male").map((voice) => (
                  <option key={voice.id} value={voice.id} className="bg-slate-950 text-slate-100">
                    {voice.shortName} · {voice.badge}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>

          <button
            onClick={() => {
              if (voiceEnabled) stopSpeaking()
              setVoiceEnabled(!voiceEnabled)
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border transition ${
              voiceEnabled
                ? "bg-sky-500/15 border-sky-400/35 text-sky-200"
                : "bg-slate-900 border-slate-700 text-slate-400"
            }`}
            title={voiceEnabled ? "Silenciar voz" : "Activar voz"}
          >
            {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{voiceEnabled ? "Voz activa" : "Silencio"}</span>
          </button>
        </div>
      </div>

      {/* Mapa cromático de Hawking en vivo */}
      {activeEmotions.length > 0 && (
        <div className="px-4 py-2 border-b border-sky-400/10 bg-slate-950/70 flex flex-wrap items-center gap-2 text-[11px]">
          <span className="text-slate-400">Frecuencia (Hawking):</span>
          {activeEmotions.map((em) => (
            <span
              key={em.id}
              title={`Visión de vida: ${em.lifeView} · Proceso: ${em.process}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-medium text-white"
              style={{
                backgroundColor: `${em.colorHex}33`,
                borderColor: em.colorHex,
              }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: em.colorHex }}
              />
              <span>{em.level}</span>
              <span className="opacity-75">({em.logarithmLabel}) · {em.emotion}</span>
            </span>
          ))}
        </div>
      )}

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => {
          const videos: RegulationVideo[] = (msg.videoIds || [])
            .map((id) => REGULATION_VIDEOS.find((v) => v.id === id))
            .filter((v): v is RegulationVideo => Boolean(v))

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-sky-500/25 border border-sky-400/35 text-sky-50"
                    : "bg-slate-900/90 border border-slate-800 text-slate-200"
                }`}
              >
                {msg.content}
              </div>

              {msg.hawkingEmotions && msg.hawkingEmotions.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {msg.hawkingEmotions.map((em) => (
                    <span
                      key={em.id}
                      title={`Visión: ${em.lifeView} · Proceso: ${em.process}`}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] border text-slate-100"
                      style={{
                        backgroundColor: `${em.colorHex}26`,
                        borderColor: `${em.colorHex}99`,
                      }}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: em.colorHex }}
                      />
                      {em.level} ({em.logarithmLabel}) · {em.emotion}
                    </span>
                  ))}
                </div>
              )}

              {msg.highlightedNodeIds && msg.highlightedNodeIds.length > 0 && (
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] text-slate-400">Nodos iluminados:</span>
                  {msg.highlightedNodeIds
                    .map((id) => NEURAL_NODES.find((n) => n.id === id))
                    .filter((n): n is NonNullable<typeof n> => Boolean(n))
                    .map((node) => (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => onSelectNodeId?.(node.id)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] bg-sky-500/15 hover:bg-sky-500/30 border border-sky-400/40 text-sky-100 transition cursor-pointer"
                        title={`Ver ficha de ${node.name} (${node.discipline})`}
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: node.color }}
                        />
                        <span className="font-medium">{node.name.split(" (")[0]}</span>
                        <span className="text-sky-300/80 text-[10px]">· {node.discipline.split(" & ")[0]}</span>
                      </button>
                    ))}
                </div>
              )}

              {/* Urgent SOS callout */}
              {msg.isUrgent && (
                <button
                  onClick={() => onOpenSos("urgencia")}
                  className="mt-2 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-xs font-medium text-emerald-200 transition"
                >
                  <HeartHandshake className="w-4 h-4" />
                  Abrir Espacio S.O.S. (personas disponibles ahora)
                </button>
              )}

              {/* Inline regulation mini-videos */}
              {videos.length > 0 && (
                <div className="mt-2 w-full max-w-[92%] space-y-2">
                  {videos.map((video) => {
                    const capsuleKey = `${msg.id}-${video.id}`
                    const isOpen = expandedVideoId === capsuleKey
                    const isThisLoading = loadingCapsuleKey === capsuleKey
                    const isThisPlaying = playingCapsuleKey === capsuleKey
                    return (
                      <div
                        key={video.id}
                        className="p-3 rounded-xl bg-sky-950/50 border border-sky-400/25 text-xs space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setExpandedVideoId(isOpen ? null : capsuleKey)}
                            className="text-left flex-1 min-w-0"
                          >
                            <span className="text-[10px] uppercase tracking-wider text-sky-300">
                              Cápsula {video.category} · {video.duration}
                              {isThisPlaying ? " · Escuchando" : isThisLoading ? " · Preparando voz..." : ""}
                            </span>
                            <p className="font-medium text-white">{video.title}</p>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (isThisPlaying || isThisLoading) {
                                stopSpeaking()
                              } else {
                                setExpandedVideoId(capsuleKey)
                                speakText(buildCapsuleNarration(video), {
                                  force: true,
                                  capsuleKey,
                                })
                              }
                            }}
                            className={`p-2 rounded-lg transition shrink-0 ${
                              isThisPlaying
                                ? "bg-sky-400/30 border border-sky-300 text-white shadow-[0_0_12px_rgba(56,189,248,0.45)]"
                                : "bg-sky-500/20 hover:bg-sky-500/30 text-sky-200"
                            }`}
                            title={isThisPlaying ? "Detener guía" : "Escuchar guía"}
                            aria-label={isThisPlaying ? "Detener guía" : "Escuchar guía"}
                          >
                            {isThisLoading ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : isThisPlaying ? (
                              <Square className="w-3.5 h-3.5 fill-current" />
                            ) : (
                              <Play className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                        {isOpen && (
                          <ol className="list-decimal list-inside space-y-1 text-slate-300 pt-1 border-t border-sky-400/15">
                            {video.steps.map((s, idx) => (
                              <li key={idx}>{s}</li>
                            ))}
                          </ol>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-sky-300/80 px-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>Iluminando conexiones en la red...</span>
          </div>
        )}
      </div>

      {/* Starter chips (only at beginning) */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2 flex flex-wrap gap-1.5">
          {STARTER_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => sendMessage(prompt)}
              className="text-[11px] px-2.5 py-1 rounded-full bg-sky-500/10 hover:bg-sky-500/20 border border-sky-400/20 text-sky-200 transition text-left"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          sendMessage(input)
        }}
        className="p-3 border-t border-sky-400/15 bg-slate-950/70 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={toggleMic}
          className={`p-2.5 rounded-xl border transition shrink-0 ${
            isListening
              ? "bg-rose-500/25 border-rose-400 text-rose-200 animate-pulse"
              : "bg-slate-900 border-sky-400/25 text-sky-300 hover:bg-sky-500/15"
          }`}
          title="Hablar con la voz guía"
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isListening ? "Escuchando..." : "Cuéntame cómo te sientes o qué buscas..."}
          className="flex-1 bg-slate-900/90 border border-sky-400/20 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
        />

        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="p-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-40 text-slate-950 font-medium transition shrink-0"
          title="Enviar"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  )
}
