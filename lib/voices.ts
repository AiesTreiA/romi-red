export type VoiceGender = "female" | "male" | "neutral"

export interface VoiceOption {
  id: string
  shortName: string
  gender: VoiceGender
  badge: string
  description: string
}

export const DEFAULT_VOICE_ID = "sarah"

export const VOICE_OPTIONS: VoiceOption[] = [
  // Femeninas
  {
    id: "sarah",
    shortName: "Sarah",
    gender: "female",
    badge: "Segura & Cálida",
    description: "Tono seguro, cálido y maduro. Reafirmante.",
  },
  {
    id: "lily",
    shortName: "Lily",
    gender: "female",
    badge: "Aterciopelada & Elegante",
    description: "Voz femenina aterciopelada y dicción impecable.",
  },
  {
    id: "bella",
    shortName: "Bella",
    gender: "female",
    badge: "Dicción Impecable",
    description: "Brillante, cálida y con excelente inteligibilidad.",
  },
  {
    id: "alice",
    shortName: "Alice",
    gender: "female",
    badge: "Didáctica & Clara",
    description: "Voz clara, didáctica y muy agradable.",
  },
  {
    id: "matilda",
    shortName: "Matilda",
    gender: "female",
    badge: "Profesional & Seria",
    description: "Contralto pedagógico para explicaciones claras.",
  },
  {
    id: "jessica",
    shortName: "Jessica",
    gender: "female",
    badge: "Risueña & Cálida",
    description: "Voz juvenil alegre con cadencia simpática.",
  },
  {
    id: "laura",
    shortName: "Laura",
    gender: "female",
    badge: "Luminosa & Expresiva",
    description: "Entusiasmo luminoso y cercanía.",
  },

  // Neutras
  {
    id: "river",
    shortName: "River",
    gender: "neutral",
    badge: "Neutro Zen",
    description: "Voz andrógina, moderna y calmada. Respiración fluida.",
  },

  // Masculinas
  {
    id: "george",
    shortName: "George",
    gender: "male",
    badge: "Narrador Cautivador",
    description: "Resonancia cálida y envolvente de narrador.",
  },
  {
    id: "brian",
    shortName: "Brian",
    gender: "male",
    badge: "Barítono Profundo",
    description: "Tono grave, reconfortante y cinematográfico.",
  },
  {
    id: "bill",
    shortName: "Bill",
    gender: "male",
    badge: "Sabio & Equilibrado",
    description: "Tono maduro, entrañable y reflexivo.",
  },
  {
    id: "eric",
    shortName: "Eric",
    gender: "male",
    badge: "Confiable & Suave",
    description: "Tenor suave y pulido que inspira serenidad.",
  },
  {
    id: "will",
    shortName: "Will",
    gender: "male",
    badge: "Chill & Positivo",
    description: "Voz conversacional y relajada.",
  },
  {
    id: "roger",
    shortName: "Roger",
    gender: "male",
    badge: "Casual & Resonante",
    description: "Tono informal y elegante, sin prisas.",
  },
  {
    id: "chris",
    shortName: "Chris",
    gender: "male",
    badge: "Cotidiano & Humano",
    description: "Voz natural, directa y cercana.",
  },
  {
    id: "daniel",
    shortName: "Daniel",
    gender: "male",
    badge: "Formal & Preciso",
    description: "Voz formal y controlada de presentador.",
  },
  {
    id: "liam",
    shortName: "Liam",
    gender: "male",
    badge: "Motivador & Enérgico",
    description: "Voz joven, enérgica y motivadora.",
  },
  {
    id: "charlie",
    shortName: "Charlie",
    gender: "male",
    badge: "Fresco & Confiado",
    description: "Joven con tono confiado y dinámico.",
  },
  {
    id: "adam",
    shortName: "Adam",
    gender: "male",
    badge: "Intenso & Firme",
    description: "Tenor penetrante, seguro y con autoridad.",
  },
  {
    id: "callum",
    shortName: "Callum",
    gender: "male",
    badge: "Rasposo & Profundo",
    description: "Voz rasposa con carácter.",
  },
  {
    id: "harry",
    shortName: "Harry",
    gender: "male",
    badge: "Directo & Potente",
    description: "Voz áspera y directa con empuje.",
  },
  {
    id: "odanobu",
    shortName: "Odanobu",
    gender: "male",
    badge: "Enérgico & Expresivo",
    description: "Voz rebelde y enérgica.",
  },
]
