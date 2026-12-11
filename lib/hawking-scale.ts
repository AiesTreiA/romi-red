/**
 * Mapa de los niveles de conciencia del Dr. David R. Hawkins
 * con los colores, logaritmos, visión de vida, emoción y proceso
 * correspondientes a la tabla de referencia.
 */

export interface HawkingLevel {
  id: string
  level: string
  logarithm: number
  logarithmLabel: string
  lifeView: string
  emotion: string
  process: string
  colorHex: string
  keywords: string[]
}

export const HAWKING_LEVELS: HawkingLevel[] = [
  {
    id: "iluminacion",
    level: "Iluminación",
    logarithm: 700,
    logarithmLabel: "700/1000",
    lifeView: "Es",
    emotion: "Inefabilidad",
    process: "Pura conciencia",
    colorHex: "#4A237A",
    keywords: ["iluminacion", "iluminación", "unidad total", "pura conciencia", "inefable", "despertar absoluto"],
  },
  {
    id: "paz",
    level: "Paz",
    logarithm: 600,
    logarithmLabel: "600",
    lifeView: "Perfecta",
    emotion: "Éxtasis",
    process: "Iluminación",
    colorHex: "#1E4D92",
    keywords: ["paz profunda", "en paz", "calma total", "silencio interior", "quietud", "extasis", "éxtasis", "plenitud"],
  },
  {
    id: "alegria",
    level: "Alegría",
    logarithm: 540,
    logarithmLabel: "540",
    lifeView: "Completa",
    emotion: "Serenidad",
    process: "Transfiguración",
    colorHex: "#2B82C9",
    keywords: ["alegria", "alegría", "alegre", "feliz", "felicidad", "serenidad", "sereno", "serena", "gozo", "dichoso"],
  },
  {
    id: "amor",
    level: "Amor",
    logarithm: 500,
    logarithmLabel: "500",
    lifeView: "Benigna",
    emotion: "Reverencia",
    process: "Revelación",
    colorHex: "#24899E",
    keywords: ["amor", "amar", "amo", "cariño", "compasion", "compasión", "gratitud", "agradecido", "agradecida", "corazon", "corazón", "reverencia", "ternura"],
  },
  {
    id: "razon",
    level: "Razón",
    logarithm: 400,
    logarithmLabel: "400",
    lifeView: "Significativa",
    emotion: "Comprensión",
    process: "Abstracción",
    colorHex: "#267B75",
    keywords: ["razon", "razón", "comprender", "comprension", "comprensión", "entender", "claridad", "analizar", "sentido", "reflexion", "reflexión", "aprender"],
  },
  {
    id: "aceptacion",
    level: "Aceptación",
    logarithm: 350,
    logarithmLabel: "350",
    lifeView: "Armoniosa",
    emotion: "Perdón",
    process: "Trascendencia",
    colorHex: "#27854B",
    keywords: ["aceptacion", "aceptación", "acepto", "aceptar", "perdon", "perdón", "perdonar", "soltar", "fluir", "armonia", "armonía", "abrazar"],
  },
  {
    id: "voluntad",
    level: "Voluntad",
    logarithm: 310,
    logarithmLabel: "310",
    lifeView: "Esperanzadora",
    emotion: "Optimismo",
    process: "Intención",
    colorHex: "#2F8E3D",
    keywords: ["voluntad", "ganas", "optimismo", "optimista", "esperanza", "esperanzadora", "intencion", "intención", "compromiso", "disponible", "quiero avanzar"],
  },
  {
    id: "neutralidad",
    level: "Neutralidad",
    logarithm: 250,
    logarithmLabel: "250",
    lifeView: "Satisfactoria",
    emotion: "Confianza",
    process: "Liberación",
    colorHex: "#45963B",
    keywords: ["neutralidad", "neutral", "tranquilo", "tranquila", "calma", "confianza", "confio", "confío", "equilibrio", "estable", "bien", "orientacion", "orientación"],
  },
  {
    id: "coraje",
    level: "Coraje",
    logarithm: 200,
    logarithmLabel: "200",
    lifeView: "Factible",
    emotion: "Afirmación",
    process: "Empoderamiento",
    colorHex: "#D4C327",
    keywords: ["coraje", "valentia", "valentía", "valiente", "animarme", "atreverme", "empezar", "decidido", "decidida", "puedo", "fuerza", "empoderamiento", "proceso"],
  },
  {
    id: "orgullo",
    level: "Orgullo",
    logarithm: 175,
    logarithmLabel: "175",
    lifeView: "Exigente",
    emotion: "Desprecio",
    process: "Engreimiento",
    colorHex: "#D69828",
    keywords: ["orgullo", "orgulloso", "exigente", "perfeccionismo", "superior", "desprecio", "ego", "aparentar", "demostrar"],
  },
  {
    id: "ira",
    level: "Ira",
    logarithm: 150,
    logarithmLabel: "150",
    lifeView: "Antagonista",
    emotion: "Odio",
    process: "Agresión",
    colorHex: "#D97F2B",
    keywords: ["ira", "rabia", "enojo", "enojado", "enojada", "frustracion", "frustración", "frustrado", "molesto", "furia", "odio", "indignacion", "indignación"],
  },
  {
    id: "deseo",
    level: "Deseo",
    logarithm: 125,
    logarithmLabel: "125",
    lifeView: "Decepcionante",
    emotion: "Deseo imperioso",
    process: "Esclavitud",
    colorHex: "#D66324",
    keywords: ["deseo", "ansia", "necesito", "obsesion", "obsesión", "apego", "adiccion", "adicción", "no puedo parar", "insatisfecho"],
  },
  {
    id: "miedo",
    level: "Miedo",
    logarithm: 100,
    logarithmLabel: "100",
    lifeView: "Atemorizante",
    emotion: "Ansiedad",
    process: "Retraimiento",
    colorHex: "#D14D24",
    keywords: [
      "miedo",
      "ansiedad",
      "ansioso",
      "ansiosa",
      "panico",
      "pánico",
      "pecho apretado",
      "nervios",
      "nervioso",
      "nerviosa",
      "estres",
      "estrés",
      "agobio",
      "no para de pensar",
      "insomnio",
      "dormir",
      "asustado",
      "asustada",
      "preocupado",
      "preocupada",
      "temor",
    ],
  },
  {
    id: "pena",
    level: "Pena",
    logarithm: 75,
    logarithmLabel: "75",
    lifeView: "Trágica",
    emotion: "Remordimiento",
    process: "Desaliento",
    colorHex: "#C93A28",
    keywords: ["pena", "triste", "tristeza", "duelo", "llorar", "llorando", "dolor", "perdida", "pérdida", "melancolia", "melancolía", "desaliento", "nostalgia"],
  },
  {
    id: "apatia",
    level: "Apatía",
    logarithm: 50,
    logarithmLabel: "50",
    lifeView: "Desesperada",
    emotion: "Desesperación",
    process: "Renuncia",
    colorHex: "#C42E27",
    keywords: ["apatia", "apatía", "sin ganas", "vacio", "vacío", "agotado", "agotada", "sin energia", "sin energía", "desesperanza", "desesperacion", "desesperación", "no vale la pena", "rendido"],
  },
  {
    id: "culpa",
    level: "Culpa",
    logarithm: 30,
    logarithmLabel: "30",
    lifeView: "Maligna",
    emotion: "Culpa",
    process: "Destrucción",
    colorHex: "#BA2323",
    keywords: ["culpa", "culpable", "mi culpa", "me equivoque", "me equivoqué", "arrepentido", "arrepentida", "autocastigo", "remordimiento"],
  },
  {
    id: "verguenza",
    level: "Vergüenza",
    logarithm: 20,
    logarithmLabel: "20",
    lifeView: "Miserable",
    emotion: "Humillación",
    process: "Eliminación",
    colorHex: "#AE1C1C",
    keywords: ["verguenza", "vergüenza", "humillacion", "humillación", "indigno", "indigna", "no sirvo", "inutil", "inútil", "desprecio a mi mismo"],
  },
]

export function getHawkingLevelById(id: string): HawkingLevel | undefined {
  const normalized = id
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
  return HAWKING_LEVELS.find((l) => l.id === normalized)
}

/**
 * Identifica las 1 o 2 emociones preponderantes en el texto del usuario
 * según la escala de Hawking.
 */
export function classifyHawkingEmotions(text: string, maxResults = 2): HawkingLevel[] {
  const normalized = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")

  const scored: { level: HawkingLevel; score: number }[] = []

  for (const level of HAWKING_LEVELS) {
    let score = 0
    for (const kw of level.keywords) {
      const normKw = kw.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      if (normalized.includes(normKw)) {
        // Frases más largas pesan un poco más que palabras sueltas
        score += normKw.includes(" ") ? 2 : 1
      }
    }
    if (score > 0) {
      scored.push({ level, score })
    }
  }

  scored.sort((a, b) => b.score - a.score)

  if (scored.length > 0) {
    return scored.slice(0, maxResults).map((s) => s.level)
  }

  // Por defecto si no hay palabras emocionales explícitas, Neutralidad (250) / Coraje (200)
  return [HAWKING_LEVELS.find((l) => l.id === "neutralidad")!]
}

export function resolveHawkingEmotions(ids: unknown, fallbackText: string): HawkingLevel[] {
  if (Array.isArray(ids)) {
    const resolved = ids
      .map((id) => (typeof id === "string" ? getHawkingLevelById(id) : undefined))
      .filter((l): l is HawkingLevel => Boolean(l))
    if (resolved.length > 0) {
      return resolved.slice(0, 2)
    }
  }
  return classifyHawkingEmotions(fallbackText, 2)
}

export function buildHawkingPromptSection(): string {
  return HAWKING_LEVELS.map(
    (l) => `- "${l.id}": ${l.level} (${l.logarithmLabel}) | Emoción: ${l.emotion} | Color: ${l.colorHex}`
  ).join("\n")
}
