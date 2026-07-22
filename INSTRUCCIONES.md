# Prevention & Safety — Catálogo de Micro Aplicaciones (Next.js)

Proyecto de código (Next.js 14 · App Router · Tailwind) con el **catálogo completo de
micro-aplicaciones** descrito en el blueprint del ecosistema: cada herramienta tiene su
propia página de descripción (SEO) y su propia pantalla de uso, con espacio de AdSense
listo para monetizar en ambas.

## Qué incluye esta entrega

- **27 micro-aplicaciones** ya cargadas y funcionando (calculadoras normativas +
  generadores con IA simulados), organizadas en 5 categorías.
- `/herramientas` — catálogo filtrable por categoría (estilo Google Workspace, fondo
  claro con acentos dorados, como pide el blueprint).
- `/herramientas/[slug]` — página de **descripción** de cada herramienta: problema que
  resuelve, usuario objetivo, tiempo ahorrado, fórmula, plan gratis/premium, keywords SEO
  en metadata, y botón que lleva a `/uso/[slug]`.
- `/uso/[slug]` — página donde la herramienta **funciona de verdad**: formulario +
  resultado en vivo.
- Espacio de anuncio (`<AdSlot />`) insertado en el catálogo, en la página de detalle y
  en la página de uso — listo para activar Google AdSense.
- Stubs de navegación para `/saas`, `/app`, `/conocimiento`, `/noticias`, `/marketplace`,
  `/privacidad`, `/terminos` (para que el menú no rompa mientras se construyen esas
  secciones).
- Paleta de marca ya aplicada: dorado `#D4A017` / carbón `#0F0D0A` para SaaS y App
  (tema oscuro premium), fondo claro y cálido para Herramientas y Conocimiento.

## Cómo correrlo

```bash
npm install
npm run dev
# abre http://localhost:3000
```

Para build de producción:

```bash
npm run build
npm run start
```

## Estructura clave

```
lib/tools.js         → catálogo central de datos: nombre, problema, usuario, tiempo
                        ahorrado, keywords SEO, inputs del formulario, monetización.
                        AGREGAR UNA HERRAMIENTA NUEVA = agregar un objeto aquí.
lib/computeMap.js     → lógica de cálculo de cada herramienta (separada de tools.js
                        porque las funciones no pueden pasar de Server a Client
                        Components de Next.js).
components/ToolCard   → tarjeta de herramienta usada en catálogo y home.
components/ToolRunner → formulario + resultado de la página /uso/[slug].
components/AdSlot     → espacio de anuncio AdSense reutilizable.
app/herramientas/     → catálogo + página de detalle dinámica [slug].
app/uso/              → página de uso real dinámica [slug].
```

## Cómo agregar una nueva micro-aplicación

1. Agrega un objeto en el array `TOOLS` de `lib/tools.js` (copia uno existente como
   plantilla: `slug`, `name`, `tagline`, `category`, `problem`, `user`, `timeSaved`,
   `keywords`, `inputs`, `formulaLabel`, `monetization`, `aiPowered`).
2. Si tiene lógica de cálculo, agrega la función en `COMPUTE_MAP` de
   `lib/computeMap.js` usando el mismo `slug` como clave.
3. Las páginas `/herramientas/[slug]` y `/uso/[slug]` se generan solas — no hay que
   tocar nada más.

## Pendiente para producción

- **AdSense real**: reemplazar `ca-pub-XXXXXXXXXXXXXXXX` en `app/layout.js` y en
  `components/AdSlot.jsx` por el ID real de la cuenta, y los `data-ad-slot` por los
  IDs de bloque creados en la consola de AdSense.
- **Tipografías**: este entorno de build no tenía acceso a Google Fonts, así que
  `app/layout.js` usa fuentes de sistema como fallback. En un entorno con acceso a
  internet, reemplaza el bloque comentado en `app/layout.js` por las importaciones
  reales de `next/font/google` (Syne, DM Sans, JetBrains Mono) — el comentario en el
  archivo trae el código exacto a pegar.
- **Generadores con IA**: hoy `computeMap.js` devuelve un texto de ejemplo fijo para
  los generadores IA (AST, IPER, RIHS, etc.). Conectar esas funciones a la API real
  (backend FastAPI descrito en el README de la app Android, o a la API de Anthropic)
  para que generen el documento real en vez del texto simulado.
- **+25 herramientas restantes** del blueprint (widgets, comparadores, bolsa laboral,
  etc.) — la estructura de datos ya soporta agregarlas sin tocar código de páginas.
