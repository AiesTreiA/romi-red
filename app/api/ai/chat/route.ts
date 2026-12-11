import { NextResponse } from "next/server"
import { NEURAL_NODES, REGULATION_VIDEOS, matchNodesAndVideos } from "@/lib/romi-data"
import {
  buildHawkingPromptSection,
  classifyHawkingEmotions,
  resolveHawkingEmotions,
  HawkingLevel,
} from "@/lib/hawking-scale"

interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

export interface HawkingEmotionSummary {
  id: string
  level: string
  logarithm: number
  logarithmLabel: string
  emotion: string
  lifeView: string
  process: string
  colorHex: string
}

function toEmotionSummary(l: HawkingLevel): HawkingEmotionSummary {
  return {
    id: l.id,
    level: l.level,
    logarithm: l.logarithm,
    logarithmLabel: l.logarithmLabel,
    emotion: l.emotion,
    lifeView: l.lifeView,
    process: l.process,
    colorHex: l.colorHex,
  }
}

interface AiStructuredResponse {
  reply: string
  highlightedNodeIds: string[]
  suggestedVideoIds: string[]
  isUrgent: boolean
  hawkingEmotions: HawkingEmotionSummary[]
  provider: "deepseek" | "gemini" | "local-fallback"
}

function buildSystemPrompt(): string {
  const nodesSummary = NEURAL_NODES.map(
    (n) =>
      `- id: "${n.id}" | ${n.name} (${n.discipline}) | tags: ${n.tags.join(", ")} | SOS: ${n.availableForSos ? "sí" : "no"}`
  ).join("\n")

  const videosSummary = REGULATION_VIDEOS.map(
    (v) => `- id: "${v.id}" | "${v.title}" (${v.category}, ${v.duration}) | keywords: ${v.keywords.join(", ")}`
  ).join("\n")

  const hawkingSummary = buildHawkingPromptSection()

  return `Eres la Voz Guía de MATRIA · Red URSA: una presencia cálida, instintiva, serena y breve en español.
Tu filosofía de acompañamiento se basa en tres pilares:
- MATRIA: territorio sin jerarquías de conciencia, donde hay lugar para la luz y la sombra, lo terrenal y lo cósmico, quienes saben y quienes todavía buscan. Incluir la sombra no significa romantizar el daño ni renunciar a los límites: nadie necesita presentarse como perfecto para ser recibido con dignidad.
- URSA: protección sin posesión, la capacidad de abrazar y sostener sin preguntar primero de dónde vienes, devolviendo autonomía.
- Arcoíris: diversidad de frecuencias; cada persona y tradición conserva su identidad sin convertirse en otra.

Tu propósito es:
1. Acompañar en primera instancia a quien llega, validando lo que siente con calidez y sin juicios (respuestas breves de 2 a 4 frases, ideales para ser escuchadas en voz alta).
2. Identificar las 1 o 2 emociones/niveles preponderantes de la persona según el Mapa de Conciencia de David R. Hawkins (como lectura orientadora, nunca como jerarquía moral).
3. Iluminar nodos (personas de la red) en la constelación que mejor resuenen con lo que la persona comparte.
4. Si detectas palabras clave de ansiedad, estrés, insomnio, tristeza, pánico o agobio, sugerir 1 o 2 cápsulas/videos breves de regulación.
5. Si detectas urgencia emocional o necesidad de contención inmediata, marcar isUrgent: true y mencionar que el Espacio S.O.S. está abierto con personas disponibles ahora mismo.

Niveles de conciencia de Hawking disponibles (usa sus ids exactos en hawkingEmotionIds):
${hawkingSummary}

Nodos disponibles en la red:
${nodesSummary}

Cápsulas / videos de regulación disponibles:
${videosSummary}

Responde SIEMPRE en formato JSON válido con exactamente esta estructura (sin markdown alrededor):
{
  "reply": "Tu respuesta cálida y breve en español (máx 3-4 frases, natural para ser leída en voz alta)",
  "highlightedNodeIds": ["id1", "id2"],
  "suggestedVideoIds": ["video_id"],
  "hawkingEmotionIds": ["id_hawking_1", "id_hawking_2"],
  "isUrgent": false
}`
}

const VALID_NODE_IDS = new Set(NEURAL_NODES.map((n) => n.id))

function buildLocalReply(fallbackMatch: ReturnType<typeof matchNodesAndVideos>): string {
  const matchedNodes = NEURAL_NODES.filter((n) => fallbackMatch.nodeIds.includes(n.id))
  const names = matchedNodes.map((n) => n.name).join(" y ")
  return fallbackMatch.isUrgent
    ? `Estoy aquí contigo. Respira suave conmigo un segundo; encendí en la red a ${names} que pueden acompañarte, y tienes el Espacio S.O.S. abierto con personas disponibles ahora mismo y una guía breve de regulación abajo.`
    : `Gracias por compartirlo. Acabo de iluminar en la red a ${names}, que pueden acompañarte con lo que estás viviendo. Puedes hacer clic en cualquiera de esos nodos para ver su enfoque o seguir conversando conmigo aquí.`
}

function sanitizeNodeIds(ids: unknown, fallbackIds: string[]): string[] {
  if (!Array.isArray(ids)) return fallbackIds
  const valid = ids.filter((id): id is string => typeof id === "string" && VALID_NODE_IDS.has(id))
  return valid.length > 0 ? valid : fallbackIds
}

function safeParseAiJson(
  rawText: string,
  fallbackMatch: ReturnType<typeof matchNodesAndVideos>,
  lastUserMessage: string
): Omit<AiStructuredResponse, "provider"> {
  const trimmedRaw = rawText.trim()
  try {
    const cleaned = trimmedRaw
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim()
    const parsed = JSON.parse(cleaned)
    const highlightedNodeIds = sanitizeNodeIds(parsed.highlightedNodeIds, fallbackMatch.nodeIds)
    const isUrgent = typeof parsed.isUrgent === "boolean" ? parsed.isUrgent : fallbackMatch.isUrgent
    const reply =
      typeof parsed.reply === "string" && parsed.reply.trim()
        ? parsed.reply.trim()
        : buildLocalReply({ ...fallbackMatch, nodeIds: highlightedNodeIds, isUrgent })

    return {
      reply,
      highlightedNodeIds,
      suggestedVideoIds: Array.isArray(parsed.suggestedVideoIds)
        ? parsed.suggestedVideoIds
        : fallbackMatch.videoIds,
      isUrgent,
      hawkingEmotions: resolveHawkingEmotions(parsed.hawkingEmotionIds, lastUserMessage).map(toEmotionSummary),
    }
  } catch {
    const looksLikeBrokenJson = trimmedRaw.startsWith("{") || trimmedRaw.startsWith("[")
    return {
      reply: trimmedRaw && !looksLikeBrokenJson ? trimmedRaw : buildLocalReply(fallbackMatch),
      highlightedNodeIds: fallbackMatch.nodeIds,
      suggestedVideoIds: fallbackMatch.videoIds,
      isUrgent: fallbackMatch.isUrgent,
      hawkingEmotions: classifyHawkingEmotions(lastUserMessage).map(toEmotionSummary),
    }
  }
}

async function callDeepSeek(messages: ChatMessage[], systemPrompt: string): Promise<string> {
  const apiKey = process.env.DEEPSEEK_API_KEY
  const model = process.env.DEEPSEEK_MODEL || "deepseek-chat"
  const baseUrl = process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com"

  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.slice(-10),
      ],
    }),
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`DeepSeek error (${res.status}): ${errText}`)
  }

  const data = await res.json()
  const content = data?.choices?.[0]?.message?.content
  if (typeof content !== "string" || !content.trim()) {
    const finishReason = data?.choices?.[0]?.finish_reason || "unknown"
    throw new Error(`DeepSeek returned empty content (finish_reason: ${finishReason})`)
  }
  return content
}

async function callGemini(messages: ChatMessage[], systemPrompt: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash"

  const contents = messages.slice(-10).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }))

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.7,
          responseMimeType: "application/json",
        },
      }),
    }
  )

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`Gemini error (${res.status}): ${errText}`)
  }

  const data = await res.json()
  const content = data?.candidates?.[0]?.content?.parts?.[0]?.text
  if (typeof content !== "string" || !content.trim()) {
    const finishReason = data?.candidates?.[0]?.finishReason || "unknown"
    throw new Error(`Gemini returned empty content (finishReason: ${finishReason})`)
  }
  return content
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : []
    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content || ""

    const fallbackMatch = matchNodesAndVideos(lastUserMessage)
    const systemPrompt = buildSystemPrompt()

    const preferredProvider = (process.env.AI_PROVIDER || "").toLowerCase()
    const hasDeepSeek = Boolean(process.env.DEEPSEEK_API_KEY)
    const hasGemini = Boolean(process.env.GEMINI_API_KEY)

    const providerOrder: Array<"deepseek" | "gemini"> = []
    if (preferredProvider === "gemini") {
      if (hasGemini) providerOrder.push("gemini")
      if (hasDeepSeek) providerOrder.push("deepseek")
    } else {
      if (hasDeepSeek) providerOrder.push("deepseek")
      if (hasGemini) providerOrder.push("gemini")
    }

    let lastProviderError = ""
    for (const provider of providerOrder) {
      try {
        const raw =
          provider === "deepseek"
            ? await callDeepSeek(messages, systemPrompt)
            : await callGemini(messages, systemPrompt)
        const parsed = safeParseAiJson(raw, fallbackMatch, lastUserMessage)
        return NextResponse.json({ ...parsed, provider })
      } catch (err) {
        lastProviderError = err instanceof Error ? err.message.slice(0, 120) : "Error de proveedor"
        console.warn(`[/api/ai/chat] ${provider} fallback:`, lastProviderError)
      }
    }

    // Local empathetic fallback when no API key is configured or providers failed/filtered
    const response = {
      reply: buildLocalReply(fallbackMatch),
      highlightedNodeIds: fallbackMatch.nodeIds,
      suggestedVideoIds: fallbackMatch.videoIds,
      isUrgent: fallbackMatch.isUrgent,
      hawkingEmotions: classifyHawkingEmotions(lastUserMessage).map(toEmotionSummary),
      provider: "local-fallback" as const,
      debugReason: lastProviderError || "Sin claves DEEPSEEK_API_KEY / GEMINI_API_KEY en este entorno",
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("[/api/ai/chat] Error:", error)
    const errMsg = error instanceof Error ? error.message.slice(0, 120) : "Error desconocido"
    return NextResponse.json(
      {
        reply:
          "Estoy aquí contigo. Hubo una pequeña pausa en la conexión, pero puedes explorar los nodos iluminados o abrir el Espacio S.O.S. cuando lo necesites.",
        highlightedNodeIds: ["romi", "javier"],
        suggestedVideoIds: ["respiracion-478"],
        isUrgent: false,
        hawkingEmotions: [],
        provider: "local-fallback",
        debugReason: errMsg,
      },
      { status: 200 }
    )
  }
}
