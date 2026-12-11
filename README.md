# MATRIA · Red URSA — Territorio Vivo de Acompañamiento & Diversidad

MATRIA es una plataforma web soberana y un territorio simbólico diseñado para tejer, mapear y conectar de manera horizontal a acompañantes, terapeutas, creadores y guardianes de distintas tradiciones y formas de cuidar la vida.

Este repositorio contiene la interfaz viva de la red, la voz guía, el Espacio S.O.S. de contención inmediata, el mapa de geolocalización consentida y la arquitectura de confianza del proyecto.

---

## ⚛️ Visión & Canalización (MATRIA · URSA · Arcoíris)

MATRIA nace como un territorio simbólico que **no impone una corriente espiritual, no establece jerarquías de conciencia y no determina quién está más evolucionado que otro**.

### ⚛️ MATRIA — Un lugar para la luz y la sombra
Aquí hay espacio para lo terrenal y lo cósmico, lo ancestral y lo desconocido, las distintas tradiciones espirituales, las diversas formas de sanar, crear, acompañar y experimentar la vida, así como para las personas que saben y las que todavía están buscando.

> Incluir la sombra no significa romantizar el daño ni renunciar a los límites. Significa que nadie necesita presentarse como perfecto para ser recibido con dignidad.

### 🐻✨ URSA — Protección sin posesión (Tierra y Cielo)
**URSA** proviene del latín *ursa* (osa) y conecta al mismo tiempo con las constelaciones **Osa Mayor** y **Osa Menor**: es una criatura de la Tierra y una figura del cielo. Como arquetipo de la red representa:
*   La capacidad de **abrazar y sostener** sin preguntar primero de dónde vienes.
*   La **fuerza que nace del amor** y la sabiduría instintiva.
*   La **protección sin posesión**: una guardiana de un espacio seguro que cuida y permite crecer.

### 🌈 El Arcoíris — La unidad nace de coexistir siendo diferentes
La red es un espectro de frecuencias, naturalezas y expresiones. Cada color conserva su identidad y no necesita convertirse en otro para formar parte del conjunto. Eso permite construir una identidad que no queda atrapada en lo exclusivamente chamánico, esotérico, terapéutico, cósmico ni espiritual, sino que puede contener todas esas dimensiones en convivencia.

---

## 🛡️ Principios de Cuidado & Gobernanza

*   **Horizontalidad y No-Jerarquía:** El código y la red se diseñan sin rankings de conciencia ni métricas de superioridad. Cada nodo brilla en su propia frecuencia.
*   **Custodia Consentida:** Quienes acompañan son dueños absolutos de su información, su visibilidad y sus límites de disponibilidad (incluyendo su presencia en el Espacio S.O.S.).
*   **Límites Claros y Espacio Seguro:** La apertura a la diversidad convive con acuerdos explícitos de respeto, ética de acompañamiento y consentimiento informado.

---

## 🛠️ Arquitectura de Confianza (Didáctica Técnica)

El software ha sido diseñado con tecnologías modernas estructuradas para garantizar el control de datos, la privacidad del territorio y una experiencia cálida y rápida:

### 🏠 El Motor: Next.js & React (App Router)
*   **Didáctica:** Next.js pre-construye las páginas en el servidor en lugar de delegar todo el trabajo al navegador del celular.
*   **Confianza:** El sitio carga rápido, ahorrando batería y datos móviles, sin scripts comerciales de rastreo ni vigilancia publicitaria.

### 🌌 La Red Viva, Voz Guía & Espacio S.O.S. (`components/romi/`)
*   **Didáctica:** Una interfaz interactiva (`NeuralCanopy`) conectada a una voz guía (`VoiceCompanion`) y a un modal de contención inmediata (`SosModal`) alimentados por los nodos de la red (`lib/romi-data.ts`).
*   **Confianza:** Permite explorar de forma autónoma o recibir orientación inicial sin interrogatorios invasivos, conectando rápidamente con personas disponibles para escucha y contención.

### 🔑 La Llave: NextAuth.js
*   **Didáctica:** Gestiona sesiones seguras conectando con proveedores de confianza (OAuth de Google) o mediante enlaces mágicos enviados por correo.
*   **Confianza:** **La plataforma nunca almacena ni conoce tu contraseña.** Tus accesos personales permanecen protegidos incluso ante incidentes externos.

### 🛡️ El Cofre: Supabase (PostgreSQL) con Row-Level Security (RLS)
*   **Didáctica:** Las políticas RLS actúan como un candado físico en cada registro de la base de datos.
*   **Confianza:** La base de datos verifica en cada consulta que solo la persona autorizada de un perfil tenga permiso para modificar sus propios datos.

### 🗺️ El Mapeo: Leaflet & Mapbox (Privacidad del Territorio)
*   **Didáctica:** Visualización de nodos en el territorio utilizando puntos de encuentro aproximados y direcciones públicas consentidas.
*   **Confianza:** **No recopilamos ni rastreamos coordenadas GPS en tiempo real.** Mapeamos las redes de cuidado y contención respetando la privacidad de cada espacio.

---

## 📂 Estructura del Proyecto

```bash
├── app/                  # Rutas y páginas de Next.js (App Router)
│   ├── api/              # Rutas de API seguras (Auth, Consenso, Consentimiento)
│   ├── auth/             # Páginas de inicio de sesión personalizadas
│   ├── booking/          # Flujo de reservas y encuentros
│   ├── dev/              # Portal de desarrolladores y postulación de equipo
│   ├── map/              # Visualizador del Mapa Vivo de Nodos
│   └── page.tsx          # Home de MATRIA: Red viva, Voz guía y Manifiesto
├── components/           # Componentes reutilizables de React
│   ├── romi/             # NeuralCanopy, VoiceCompanion y SosModal
│   ├── auth/             # Botones y proveedores de NextAuth
│   ├── map/              # Modales de localización y renderizado de mapas
│   └── ui/               # Componentes base (shadcn/ui customizados)
├── lib/                  # Librerías y configuraciones del sistema
│   ├── romi-data.ts      # Nodos de la red, frecuencias y recursos de regulación
│   ├── auth-config.ts    # Configuración de NextAuth.js
│   ├── supabase.ts       # Cliente y conexión de Supabase
│   └── email.ts          # Plantillas de email SMTP
└── public/               # Recursos gráficos e imágenes del proyecto
```

---

## 🚀 Inicio Rápido (Desarrollo Local)

### 1. Clonar el repositorio e instalar dependencias
```bash
git clone https://github.com/AiesTreiA/romi-red.git
cd romi-red
pnpm install
```

### 2. Configurar variables de entorno
Crea un archivo `.env.local` en la raíz del proyecto (puedes usar `.env.romi.example` como referencia):

```env
# Identidad
NEXT_PUBLIC_APP_NAME=MATRIA

# Next Auth Config
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=tu_secreto_hexadecimal

# Supabase Credentials
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-de-supabase
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key

# Google OAuth (Acceso seguro sin contraseñas)
GOOGLE_CLIENT_ID=tu-google-client-id
GOOGLE_CLIENT_SECRET=tu-google-client-secret
GOOGLE_PLACES_API_KEY=tu-google-places-key

# Email SMTP
EMAIL_SERVER_HOST=smtp.resend.com
EMAIL_SERVER_PORT=465
EMAIL_SERVER_USER=resend
EMAIL_SERVER_PASSWORD=tu-smtp-password
EMAIL_FROM=MATRIA <hola@tusitio.com>

# Mapbox Token
MAPBOX_ACCESS_TOKEN=tu-mapbox-token
```

### 3. Iniciar el servidor de desarrollo
```bash
pnpm dev
```
La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

### 4. Compilar para producción
```bash
pnpm build
```

---

## 🤝 Contribuciones y Desarrollo Soberano

MATRIA es un tejido vivo y abierto. Si deseas sumarte al desarrollo técnico o al cuidado de la red:
1. Accede a la ruta `/dev` en la aplicación local o web.
2. Completa la postulación de desarrollo.
3. Revisa la arquitectura de confianza y cuida siempre los principios de horizontalidad, privacidad y límites claros.

*Tejido colectivamente para MATRIA · Red URSA.*