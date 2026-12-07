/**
 * Miembros de la Red Colaborativa (grupo de WhatsApp) y perfiles de ejemplo.
 *
 * Principio de Custodia Consentida (ver README):
 * - Un miembro real SOLO se muestra públicamente si `consentimiento === true`.
 * - Solo se registran datos que la persona compartió voluntariamente en el grupo.
 *   No se inventan valoraciones, reseñas ni precios.
 * - Para dar de baja o editar un perfil, basta con cambiar `consentimiento` a false
 *   o borrar la entrada (derecho al olvido).
 */

export type Professional = {
  id: number
  name: string
  specialty: string
  location: string
  tags: string[]
  about: string
  image?: string
  instagram?: string
  /** Solo para perfiles de ejemplo; los miembros reales no tienen métricas inventadas. */
  rating?: number
  reviews?: number
  price?: string
  available?: string
  /** true = perfil ficticio de demostración. */
  isDemo?: boolean
}

export type RedMember = Professional & {
  /** Aprobación explícita de la persona para aparecer en la plataforma. */
  consentimiento: boolean
  /** Fecha (ISO) y fuente de la aprobación, para trazabilidad. */
  consentimientoFecha?: string
  /** Notas internas: datos faltantes por confirmar con la persona. Nunca se muestran. */
  pendiente?: string
}

/** Miembros reales del grupo "Red Colaborativa". IDs 100+ para no chocar con demos. */
export const redMembers: RedMember[] = [
  {
    id: 101,
    name: "Camilo",
    specialty: "Tatuaje y Pintura Visionaria",
    location: "Santiago (oriundo de Angol, Wallmapu)",
    tags: ["Tatuaje", "Pintura visionaria", "Medicinas andinoamazónicas", "Desarrollo holístico"],
    about:
      "Me dedico al tatuaje hace 12 años y también a la pintura visionaria en diversos formatos. Complemento mi desempeño en el arte con mis estudios y camino con las medicinas tradicionales andinoamazónicas, lo que me ha llevado a una bella armonía y propuesta de desarrollo holístico.",
    consentimiento: true,
    consentimientoFecha: "2026-12-06",
    pendiente: "Apellido o nombre artístico, Instagram/portafolio",
  },
  {
    id: 102,
    name: "Ingrid",
    specialty: "Cacao y Chocolates Éticos",
    location: "Brasil",
    tags: ["Cacao", "Chocolate ético", "Agroecología", "Soberanía alimentaria"],
    about:
      "Amante y aprendiz del cacao. Vivo en Brasil aprendiendo a plantar mi comida y cuidar de la tierra. Estoy creando una marca de chocolates éticos para dar calidad a quien consume y a quienes cosechan.",
    instagram: "corazondecacau",
    consentimiento: true,
    consentimientoFecha: "2026-12-06",
    pendiente: "Confirmar si desea aparecer con la marca Corazón de Cacau",
  },
  {
    id: 103,
    name: "Psicóloga clínica (nombre por confirmar)",
    specialty: "Psicología Clínica y Retiros de Bienestar",
    location: "Santiago y alrededores",
    tags: ["Psicología clínica", "Retiros en la naturaleza", "Terapias integrativas"],
    about:
      "Ejerzo activamente la psicología clínica y, junto a mi marido, realizamos retiros de bienestar en la naturaleza una vez al mes, con diversas terapias y actividades en lugares cercanos a Santiago.",
    consentimiento: true,
    consentimientoFecha: "2026-12-06",
    pendiente: "Nombre, nombre del proyecto de retiros",
  },
  {
    id: 104,
    name: "Maureen",
    specialty: "Terapeuta Holística",
    location: "Por confirmar",
    tags: ["Terapias holísticas", "Trabajo en red"],
    about: "Terapeuta holística de profesión. Un placer colaborar en red para expandirnos.",
    consentimiento: true,
    consentimientoFecha: "2026-12-06",
    pendiente: "Ubicación, terapias específicas, Instagram",
  },
  {
    id: 105,
    name: "Fran",
    specialty: "Salud Digestiva",
    location: "Por confirmar",
    tags: ["Salud digestiva"],
    about: "Trabajo con salud digestiva.",
    consentimiento: true,
    consentimientoFecha: "2026-12-06",
    pendiente: "Ubicación, Instagram (mencionado en el grupo pero no recibido), enfoque",
  },
  {
    id: 106,
    name: "Romina — Solaris Tarot",
    specialty: "Tarot",
    location: "Por confirmar",
    tags: ["Tarot"],
    about: "Coordinadora de la Red Colaborativa.",
    consentimiento: true,
    consentimientoFecha: "2026-12-06",
    pendiente: "Confirmar descripción, ubicación e Instagram",
  },
  {
    id: 107,
    name: "Javier Mujica",
    specialty: "Biodanza, Masaje Thai, Handstand / Acroyoga y Vibecoding",
    location: "Santiago (por confirmar)",
    tags: [
      "Biodanza",
      "Meditación",
      "Masaje Thai",
      "Handstand",
      "Acroyoga",
      "Vibecoding",
      "Festivales",
    ],
    instagram: "javierignaciomujica",
    about:
      "Ingeniero de base idealista impulsando el metaverso de la red con cuidado de los datos. Artes profundas: Biodanza, Meditación, Masaje Thai y equilibrio de manos; artes técnicas: Acroyoga y Handstand; y enseñanza de vibecoding a terapeutas y personas no técnicas. Derivaciones habituales: alineaciones finas de verticales, espacios de contención emocional (Biodanza), tensión muscular y estrés (Masaje Thai), espiritualidad desde el yoga, festivales y mentoría de vibecoding.",
    consentimiento: true,
    consentimientoFecha: "2026-12-06",
    pendiente: "Confirmar publicación pública y si desea listar @acrotrain, @mujica_ai_lab, webs y LinkedIn",
  },
]

/** Quita campos internos (consentimiento, notas pendientes) antes de exponer un miembro. */
function toPublic({ consentimiento, consentimientoFecha, pendiente, ...pub }: RedMember): Professional {
  return pub
}

/** Perfiles visibles públicamente: miembros reales con consentimiento. */
export function getPublicProfessionals(): Professional[] {
  return redMembers.filter((m) => m.consentimiento).map(toPublic)
}

export function getPublicProfessionalById(id: number): Professional | undefined {
  return getPublicProfessionals().find((p) => p.id === id)
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function getAmbitosFallbackNodes() {
  return getPublicProfessionals().map((m) => {
    const spaceName =
      m.instagram === "corazondecacau"
        ? "Corazón de Cacau"
        : m.name.includes("Solaris Tarot")
          ? "Solaris Tarot"
          : `${m.name} — ${m.specialty}`
    return {
      id: m.id,
      nombre_espacio: spaceName,
      slug: slugify(m.name),
      user: {
        id: m.id,
        nombre: m.name,
        email: m.instagram ? `@${m.instagram}` : "Por confirmar",
      },
    }
  })
}
