export interface NeuralNode {
  id: string
  name: string
  role: string
  discipline: string
  city: string
  commune: string
  address: string
  lat: number
  lng: number
  bio: string
  approach: string
  tags: string[]
  // Normalized coordinates (0..100) shaped like a tree canopy / neural crown
  x: number
  y: number
  // Canopy layer: 'trunk' | 'inner' | 'crown'
  layer: "trunk" | "inner" | "crown"
  connections: string[]
  availableForSos: boolean
  sosStatusText?: string
  color: string
  sessionFormats: string[]
}

export interface RegulationVideo {
  id: string
  title: string
  duration: string
  category: "Respiración" | "Meditación" | "Regulación Somática" | "Grounding"
  guideName: string
  description: string
  keywords: string[]
  // Optional YouTube/Vimeo embed URL or local video path
  embedUrl?: string
  steps: string[]
  accentColor: string
}

export const NEURAL_NODES: NeuralNode[] = [
  {
    id: "romi",
    name: "Romina (Solaris Tarot)",
    role: "Tarot & Coordinación de Red",
    discipline: "Tarot & Orientación Simbólica",
    city: "Por confirmar",
    commune: "Por confirmar",
    address: "Por confirmar",
    lat: -33.4489,
    lng: -70.6693,
    bio: "Coordinadora de la Red Colaborativa. Acompaña momentos de transición y búsqueda de claridad a través de la lectura simbólica del tarot.",
    approach: "Orientación simbólica, escucha inicial y tejido de la red colaborativa.",
    tags: ["tarot", "orientacion", "escucha", "inicio", "red", "acompañamiento", "claridad", "empezar"],
    x: 50,
    y: 66,
    layer: "trunk",
    connections: ["javier", "psicologa", "camilo", "maureen", "fran", "ingrid"],
    availableForSos: true,
    sosStatusText: "Orientación inicial en la red",
    color: "#38bdf8",
    sessionFormats: ["Online", "Presencial"],
  },
  {
    id: "javier",
    name: "Javier Mujica",
    role: "Biodanza, Masaje Thai & Vibecoding",
    discipline: "Biodanza, Acroyoga, Handstand & IA",
    city: "Santiago, Chile",
    commune: "Santiago",
    address: "Santiago (por confirmar)",
    lat: -33.4569,
    lng: -70.6483,
    bio: "Ingeniero idealista impulsando el metaverso de la red con cuidado de los datos. Artes profundas: Biodanza, Meditación, Masaje Thai y equilibrio de manos; artes técnicas: Acroyoga y Handstand; y mentoría en vibecoding.",
    approach: "Alineación de verticales, contención grupal en Biodanza, descarga de tensión con Masaje Thai y enseñanza de vibecoding para terapeutas.",
    tags: ["biodanza", "meditacion", "masaje thai", "handstand", "acroyoga", "verticales", "estres", "cuerpo", "vibecoding", "festivales", "espiritualidad", "enojo", "rabia", "tension", "descarga", "limites"],
    x: 32,
    y: 48,
    layer: "inner",
    connections: ["romi", "psicologa", "camilo", "maureen"],
    availableForSos: true,
    sosStatusText: "Contención y regulación corporal",
    color: "#60a5fa",
    sessionFormats: ["Online", "Presencial"],
  },
  {
    id: "psicologa",
    name: "Psicóloga clínica (nombre por confirmar)",
    role: "Psicología Clínica & Retiros de Bienestar",
    discipline: "Psicología Clínica & Retiros",
    city: "Santiago y alrededores",
    commune: "Santiago",
    address: "Santiago y lugares cercanos en la naturaleza",
    lat: -33.4372,
    lng: -70.6506,
    bio: "Ejerce activamente la psicología clínica y, junto a su marido, realiza retiros mensuales de bienestar en la naturaleza con diversas terapias y actividades.",
    approach: "Acompañamiento clínico en psicoterapia e inmersiones grupales mensuales en entornos naturales.",
    tags: ["psicologia", "ansiedad", "duelo", "tristeza", "retiros", "naturaleza", "terapia", "emociones", "sos", "urgencia", "crisis", "pareja", "discusion", "conflicto", "culpa", "limites", "enojo", "rabia", "disculpas"],
    x: 68,
    y: 47,
    layer: "inner",
    connections: ["romi", "javier", "maureen", "fran"],
    availableForSos: true,
    sosStatusText: "Acompañamiento clínico",
    color: "#22d3ee",
    sessionFormats: ["Online", "Presencial"],
  },
  {
    id: "camilo",
    name: "Camilo",
    role: "Tatuaje, Pintura Visionaria & Medicinas",
    discipline: "Arte Visionario & Medicinas Andinoamazónicas",
    city: "Santiago (oriundo de Angol, Wallmapu)",
    commune: "Santiago",
    address: "Santiago (por confirmar)",
    lat: -33.4489,
    lng: -70.6693,
    bio: "Dedicado al tatuaje hace 12 años y a la pintura visionaria en diversos formatos, complementando su arte con estudios y camino en medicinas tradicionales andinoamazónicas hacia un desarrollo holístico.",
    approach: "Arte visionario, tatuaje consciente y propuesta de desarrollo holístico desde las medicinas tradicionales.",
    tags: ["tatuaje", "pintura visionaria", "arte", "medicinas tradicionales", "andinoamazonicas", "desarrollo holistico", "wallmapu"],
    x: 50,
    y: 42,
    layer: "inner",
    connections: ["romi", "javier", "ingrid"],
    availableForSos: false,
    color: "#2dd4bf",
    sessionFormats: ["Presencial"],
  },
  {
    id: "maureen",
    name: "Maureen",
    role: "Terapeuta Holística",
    discipline: "Terapias Holísticas",
    city: "Por confirmar",
    commune: "Por confirmar",
    address: "Por confirmar",
    lat: -33.452,
    lng: -70.635,
    bio: "Terapeuta holística de profesión, colaborando en red para acompañar procesos integrales y expandirnos en comunidad.",
    approach: "Terapias holísticas y acompañamiento en red.",
    tags: ["terapia holistica", "equilibrio", "energia", "calma", "autocuidado", "red"],
    x: 22,
    y: 28,
    layer: "crown",
    connections: ["romi", "javier", "psicologa"],
    availableForSos: false,
    color: "#67e8f9",
    sessionFormats: ["Online", "Presencial"],
  },
  {
    id: "fran",
    name: "Fran",
    role: "Especialista en Salud Digestiva",
    discipline: "Salud Digestiva",
    city: "Por confirmar",
    commune: "Por confirmar",
    address: "Por confirmar",
    lat: -33.441,
    lng: -70.625,
    bio: "Trabaja acompañando procesos de salud digestiva y bienestar desde los hábitos cotidianos.",
    approach: "Acompañamiento en salud digestiva.",
    tags: ["salud digestiva", "digestion", "alimentacion", "cuerpo", "bienestar", "habitos"],
    x: 50,
    y: 20,
    layer: "crown",
    connections: ["romi", "psicologa", "ingrid"],
    availableForSos: false,
    color: "#93c5fd",
    sessionFormats: ["Online", "Presencial"],
  },
  {
    id: "ingrid",
    name: "Ingrid (Corazón de Cacau)",
    role: "Aprendiz del Cacao & Chocolates Éticos",
    discipline: "Cacao Ético & Agroecología",
    city: "Brasil",
    commune: "Brasil",
    address: "Brasil (proyecto @corazondecacau)",
    lat: -23.5505,
    lng: -46.6333,
    bio: "Amante y aprendiz del cacao viviendo en Brasil, aprendiendo a plantar su comida y cuidar de la tierra. Creando la marca de chocolates éticos Corazón de Cacau para dar calidad a quien consume y a quienes cosechan.",
    approach: "Agroecología, cultivo consciente del cacao y comercio ético.",
    tags: ["cacao", "chocolate etico", "agroecologia", "alimentacion", "tierra", "comunidad", "corazondecacau"],
    x: 78,
    y: 28,
    layer: "crown",
    connections: ["romi", "camilo", "fran"],
    availableForSos: false,
    color: "#38bdf8",
    sessionFormats: ["Online"],
  },
]

export const REGULATION_VIDEOS: RegulationVideo[] = [
  {
    id: "respiracion-478",
    title: "Respiración 4-7-8 para bajar la ansiedad",
    duration: "2 min",
    category: "Respiración",
    guideName: "Javier Mujica",
    description:
      "Una técnica simple y fisiológica para activar el freno natural de tu sistema nervioso en menos de dos minutos.",
    keywords: ["ansiedad", "panico", "nervios", "pecho", "respirar", "aire", "agobio", "estres", "urgencia", "sos"],
    steps: [
      "Exhala todo el aire suavemente por la boca.",
      "Inhala por la nariz contando hasta 4.",
      "Sostén el aire suavemente contando hasta 7.",
      "Exhala lento por la boca contando hasta 8. Repite 4 ciclos.",
    ],
    accentColor: "#38bdf8",
  },
  {
    id: "grounding-54321",
    title: "Anclaje 5-4-3-2-1 para volver al presente",
    duration: "3 min",
    category: "Grounding",
    guideName: "Psicóloga clínica",
    description:
      "Ideal cuando los pensamientos se aceleran o sientes desborde. Trae tu atención de vuelta al cuerpo y al entorno.",
    keywords: ["desborde", "pensamientos", "sobrepensar", "panico", "miedo", "crisis", "mente", "mareo", "urgencia"],
    steps: [
      "Nombra 5 cosas que puedas ver a tu alrededor.",
      "Toca y siente 4 texturas distintas (tu ropa, la silla, tus manos).",
      "Escucha 3 sonidos presentes en este momento.",
      "Identifica 2 aromas y 1 sensación de apoyo bajo tus pies.",
    ],
    accentColor: "#818cf8",
  },
  {
    id: "mini-meditacion-calma",
    title: "Mini meditación: Soltar el peso del día",
    duration: "3 min",
    category: "Meditación",
    guideName: "Maureen",
    description:
      "Una pausa breve con voz suave para aflojar mandíbula, hombros y descansar la mente antes de dormir o tras un día intenso.",
    keywords: ["dormir", "insomnio", "sueño", "cansancio", "agotamiento", "calma", "meditacion", "estres", "noche"],
    steps: [
      "Apoya tu espalda y deja caer los hombros 2 centímetros.",
      "Afloja la mandíbula y despega la lengua del paladar.",
      "Inhala profundo imaginando luz azul suave en tu pecho.",
      "Al exhalar, repite internamente: 'En este instante estoy a salvo'.",
    ],
    accentColor: "#22d3ee",
  },
  {
    id: "descarga-somatica",
    title: "Abrazo mariposa y descarga somática",
    duration: "2 min",
    category: "Regulación Somática",
    guideName: "Romina (Solaris Tarot)",
    description:
      "Estimulación bilateral suave para acompañar momentos de tristeza, soledad o nudo en la garganta.",
    keywords: ["tristeza", "llorar", "soledad", "duelo", "dolor", "nudo", "corazon", "abrazo", "angustia"],
    steps: [
      "Cruza tus manos sobre el pecho como alas de mariposa.",
      "Da toques alternados y lentos (izquierda, derecha) sobre tus clavículas.",
      "Mantén una respiración cómoda y sin apuro.",
      "Observa cómo baja gradualmente la intensidad en tu pecho.",
    ],
    accentColor: "#34d399",
  },
]

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}

export function matchNodesAndVideos(input: string): {
  nodeIds: string[]
  videoIds: string[]
  isUrgent: boolean
} {
  const clean = normalizeText(input)
  const urgentTerms = ["sos", "urgencia", "crisis", "panico", "no puedo mas", "desborde", "ayuda ya", "ataque"]
  const isUrgent = urgentTerms.some((term) => clean.includes(term))

  const scoredNodes = NEURAL_NODES.map((node) => {
    let score = 0
    for (const tag of node.tags) {
      if (clean.includes(normalizeText(tag))) score += 2
    }
    if (clean.includes(normalizeText(node.discipline))) score += 3
    if (clean.includes(normalizeText(node.name))) score += 4
    if (isUrgent && node.availableForSos) score += 2
    return { id: node.id, score }
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)

  const nodeIds =
    scoredNodes.length > 0
      ? scoredNodes.slice(0, 3).map((n) => n.id)
      : ["romi", "javier", "psicologa"]

  const scoredVideos = REGULATION_VIDEOS.map((video) => {
    let score = 0
    for (const kw of video.keywords) {
      if (clean.includes(normalizeText(kw))) score += 2
    }
    return { id: video.id, score }
  })
    .filter((v) => v.score > 0)
    .sort((a, b) => b.score - a.score)

  const videoIds = scoredVideos.slice(0, 2).map((v) => v.id)

  return { nodeIds, videoIds, isUrgent }
}
