# SPEC — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web navideña en español donde las personas pueden escribir y enviar una carta a Santa Claus indicando su nombre, su ciudad y su mensaje, y recibir al instante una respuesta festiva en formato de postal del Polo Norte, además de consultar las cartas enviadas recientemente.

El proyecto está estructurado desde el inicio para ejecutarse en contenedor y desplegarse en **Google Cloud Run**, manteniendo una arquitectura simple y desacoplada que permita conectar un modelo de IA y persistencia en base de datos en futuras iteraciones.

---

## 2. Stack técnico

- **Framework:** Next.js `^15.1.6` (App Router, `output: "standalone"`)
- **UI y librería:** React `^19.0.0` y React DOM `^19.0.0`
- **Lenguaje:** TypeScript `^5.7.2` (modo estricto)
- **Estilos:** Tailwind CSS `^3.4.17` + PostCSS + Autoprefixer
- **Calidad de código:** ESLint `^8.57.0` con `eslint-config-next`
- **Contenedorización y despliegue:** Docker multi-etapa (`node:20-alpine`) listo para Google Cloud Run (puerto `8080`, host `0.0.0.0`)

---

## 3. Funcionalidades

La interfaz principal (`src/app/page.tsx`) se organiza en un diseño responsivo de **dos paneles** (`grid-cols-1 lg:grid-cols-12`) con un **rediseño visual navideño de alto contraste**:

- **Fondo nocturno de Nochebuena y nieve (`src/app/globals.css`, `src/components/NieveFondo.tsx`):** degradado nocturno vibrante de azul medianoche profundo (`#091526` a `#152C4E`) con una animación sutil de copos de nieve cayendo en CSS puro (`transform: translate3d`), `pointer-events-none` y respeto a `prefers-reduced-motion` para no afectar el rendimiento en móvil ni los clics.
- **Guirnalda superior y encabezado festivo (`src/app/page.tsx`, `src/components/IlustracionesNavidad.tsx`):** guirnalda decorativa SVG de luces navideñas encendidas (rojo brillante, verde esmeralda, dorado y azul cielo) con brillo suave en la parte superior; título principal en blanco puro con resplandor dorado acompañado de una ilustración SVG festiva de Santa Claus / gorro navideño y estrellas.
- **Tarjetas de alto contraste:** ambos paneles (formulario y buzón) usan fondo blanco puro (`#FFFFFF`) con sombra pronunciada contra el fondo nocturno y una franja decorativa superior estilo bastón de caramelo (rayas diagonales rojo carmesí `#DC2626` y blanco).

### Formulario (`src/components/CartaForm.tsx`)
- Tres campos obligatorios con validación en cliente y servidor:
  - **Tu nombre** (máximo `80` caracteres).
  - **Tu ciudad** (máximo `80` caracteres).
  - **Tu carta para Santa** (máximo `500` caracteres, con contador en tiempo real `X / 500`).
- **Chips de sugerencias rápidas** con colores navideños vivos (verde pino `#15803D` y rojo suave de alto contraste) para inspirar la redacción (*"Agradecer este año"*, *"Deseos para mi familia"*, *"Un regalo especial"* y *"Saludo a los elfos y Rodolfo"*), respetando el límite de 500 caracteres.
- Botón **"Enviar carta al Polo Norte"** con degradado rojo navideño brillante (`#EF4444` a `#B91C1C`), borde dorado, texto blanco en negrita y efecto hover luminoso, manteniendo el estado deshabilitado durante el envío y el manejo de errores.

### Postal (`src/components/PostalSanta.tsx`)
- Pestaña **"Postal de Santa"** dentro del buzón postal navideño.
- **Estado vacío:** ilustración SVG grande, colorida y detallada de una escena navideña (chimenea encendida, árbol de Navidad decorado y regalos) invitando a enviar la primera carta.
- **Estado de carga:** al enviar el formulario, muestra una vista animada con el mensaje **"Los elfos están entregando tu carta..."**.
- **Postal de respuesta:** presenta la respuesta de Santa como una postal navideña con borde tipo correo aéreo (rojo, verde y dorado), una estampilla ilustrada de Rodolfo el reno en la esquina superior derecha, un sello postal circular con el texto `"POLO NORTE - OFICIAL"`, cuerpo en tipografía manuscrita y la firma `"Santa Claus, Polo Norte"` destacada en rojo carmesí.

### Cartas recientes (`src/components/CartasRecientes.tsx`)
- Pestaña **"Cartas recientes"** con indicador de cantidad de registros disponibles.
- Consulta `GET /api/carta` al cargar la aplicación, al cambiar a la pestaña o al presionar **"Actualizar"**, y se actualiza automáticamente al enviar una nueva carta.
- Muestra remitente, ciudad, fecha/hora, extracto de la carta y un enlace **"Ver postal de Santa →"** para abrir la postal de respuesta de cualquier carta reciente.

### API Backend (`src/app/api/carta/route.ts`)
- `POST /api/carta`: valida JSON y campos obligatorios no vacíos (`nombre`, `ciudad`, `carta`) con límite de 500 caracteres para `carta`, genera la respuesta con `generarRespuesta({ nombre, ciudad, carta })` (`src/lib/santa.ts`), almacena el registro en memoria (`src/lib/store.ts`) y responde HTTP `201` con `{ carta, respuesta }`.
- `GET /api/carta`: marcado con `export const dynamic = "force-dynamic"`, devuelve HTTP `200` con `{ cartas }` ordenadas de la más reciente a la más antigua.

---

## 4. Estructura de archivos

```text
Correspondenciasanta/
├── .dockerignore                 # Exclusiones para Docker build (node_modules, .next, .git, .env*)
├── .eslintrc.json                # Configuración de ESLint (next/core-web-vitals)
├── .gcloudignore                 # Exclusiones para Cloud Build / gcloud deploy
├── .gitignore                    # Reglas estándar de Next.js + .env*
├── Dockerfile                    # Imagen multi-etapa de producción (puerto 8080, 0.0.0.0)
├── SPEC.md                       # Especificación técnica del proyecto
├── next.config.ts                # Configuración de Next.js con output: "standalone"
├── package.json                  # Scripts y dependencias del proyecto
├── postcss.config.mjs            # Plugins de PostCSS (tailwindcss, autoprefixer)
├── tailwind.config.ts            # Paleta navideña, fuentes y sombras personalizadas
├── tsconfig.json                 # Configuración TypeScript con alias @/* -> ./src/*
├── public/
│   └── .gitkeep                  # Mantiene el directorio public/ para el COPY del Dockerfile
└── src/
    ├── app/
    │   ├── globals.css           # Estilos base, fondo festivo y borde de correo aéreo
    │   ├── layout.tsx            # Layout raíz (lang="es") y metadatos
    │   ├── page.tsx              # Página principal de dos paneles y estado de la app
    │   └── api/
    │       └── carta/
    │           └── route.ts      # Endpoints GET y POST /api/carta
    ├── components/
    │   ├── CartaForm.tsx             # Panel izquierdo: formulario, chips vivos y botón navideño
    │   ├── CartasRecientes.tsx       # Pestaña de cartas recientes
    │   ├── IlustracionesNavidad.tsx  # SVGs: guirnalda, gorro/Santa, escena chimenea y Rodolfo
    │   ├── NieveFondo.tsx            # Animación sutil de nieve en segundo plano en CSS puro
    │   └── PostalSanta.tsx           # Pestaña de postal navideña, escena vacía y estado de carga
    └── lib/
        ├── santa.ts              # Tipos, límites y función generarRespuesta() con plantillas
        └── store.ts              # Almacén en memoria del servidor (máximo 50 registros)
```

---

## 5. Cómo correr en local

Requiere **Node.js 20+** y **npm**.

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Ejecutar en modo desarrollo:
   ```bash
   npm run dev
   ```
3. Abrir en el navegador:
   ```text
   http://localhost:3000
   ```

Otros comandos útiles:
- Verificación de lint: `npm run lint`
- Compilación de producción: `npm run build`
- Arranque en producción local: `npm run start`

Para probar el contenedor Docker en local (escuchando en el puerto `8080`):
```bash
docker build -t la-correspondencia-de-santa .
docker run --rm -p 8080:8080 la-correspondencia-de-santa
```

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye `output: "standalone"` en `next.config.ts`, `Dockerfile` multi-etapa configurado con `PORT=8080` y `HOSTNAME="0.0.0.0"`, y archivos `.dockerignore` / `.gcloudignore`.

Con **Google Cloud CLI (`gcloud`)** autenticado y un proyecto seleccionado:

```bash
gcloud run deploy la-correspondencia-de-santa \
  --source . \
  --region us-central1 \
  --port 8080 \
  --allow-unauthenticated
```

Si prefieres construir y publicar la imagen manualmente con Artifact Registry:
```bash
gcloud builds submit --tag REGION-docker.pkg.dev/PROJECT_ID/REPO/la-correspondencia-de-santa
gcloud run deploy la-correspondencia-de-santa \
  --image REGION-docker.pkg.dev/PROJECT_ID/REPO/la-correspondencia-de-santa \
  --region REGION \
  --port 8080 \
  --allow-unauthenticated
```

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas sin IA por ahora (`src/lib/santa.ts`):** `generarRespuesta({ nombre, ciudad, carta })` selecciona entre 5 plantillas festivas en español que personalizan nombre y ciudad, agradecen la carta y mencionan a los elfos, a Rodolfo o al trineo. En `src/app/api/carta/route.ts` se invoca mediante `await Promise.resolve(...)` para que reemplazarla por una función asíncrona hacia un LLM no requiera cambiar la API ni la interfaz.
- **Almacenamiento en memoria del servidor (`src/lib/store.ts`):** Las cartas se guardan en un arreglo sobre `globalThis` limitado a un máximo de 50 registros recientes. Esto evita configurar infraestructura externa en la primera versión, aunque implica que los datos son volátiles entre reinicios o múltiples réplicas de Cloud Run.
- **Output `standalone` y fuentes de sistema:** `next.config.ts` genera un servidor mínimo para producción (`node server.js`), y la tipografía utiliza fuentes de sistema (`Georgia` / `system-ui`) para que `next build` dentro de Docker no dependa de descargar fuentes externas en tiempo de compilación.
- **Límites y validación uniforme:** Tanto el formulario como `POST /api/carta` validan campos no vacíos tras `.trim()` y aplican el límite de 500 caracteres para la carta (y 80 para nombre/ciudad).

---

## 8. Pendientes

- **Conectar un modelo de IA para generar las respuestas:** Sustituir las plantillas estáticas en `generarRespuesta` (`src/lib/santa.ts`) por una llamada a un modelo generativo (por ejemplo, Gemini vía Vertex AI o Google GenAI SDK), manteniendo un tono cálido, seguro y festivo adaptado al contenido de cada carta y con manejo de fallback ante errores de red o cuota.
- **Guardar las cartas de forma permanente:** Reemplazar el almacén en memoria de `src/lib/store.ts` por una base de datos persistente compatible con Cloud Run (por ejemplo, Cloud Firestore, Cloud SQL o Memorystore/Supabase) para conservar el historial entre reinicios y escalado horizontal.
- **Moderación y control de abuso:** Incorporar sanitización/moderación básica del contenido mostrado en *"Cartas recientes"* y limitación de tasa (*rate limiting*) en `POST /api/carta` antes de abrir el despliegue público.
- **Pruebas automatizadas:** Agregar pruebas unitarias y de integración para `generarRespuesta`, `store.ts` y los endpoints `/api/carta`.
