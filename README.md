# RRYP Global: web oficial (Astro 5 + TypeScript)

Web de **RRYP Global** (*International Legal Boutique*) organizada en los 3 pilares (**Private Clients**, **Private Wealth**, **Business Disputes**), con 6 árboles de idioma estáticos, el asistente **RRYP Legal Intelligence AI** (Groq), formulario de contacto en el borde y gestor de cookies RGPD / LSSI.

## Qué incluye

1. **6 idiomas en rutas estáticas reales:** `/es/`, `/en/`, `/de/`, `/pt/`, `/ru/`, `/zh/`, con `hreflang` recíproco y `x-default` en `/en/`. El build genera **1019 páginas HTML** en unos 2 segundos.
   - Paridad de traducciones comprobada en cada build: **766 claves por idioma** (`src/i18n/locales/*.json`), tipado estricto (`SiteDictionary = typeof es`) y puerta `npm run check:i18n` (`scripts/verify-i18n.mjs`).
2. **RRYP Legal Intelligence (blog + IA):**
   - `/es/legal-intelligence/` sirve el histórico completo (429 análisis). El resto de idiomas sirve solo los artículos traducidos (36 por idioma ahora mismo), sin mezclar texto en español.
   - 28 casos y 17 especialidades en los 6 idiomas.
   - Consola IA: `POST /api/legal-intelligence` (Groq `openai/gpt-oss-120b`) con recuperación sobre `public/data/rag-index.json` (474 documentos).
3. **Contacto:** `POST /api/contact` envía la consulta por Resend. Si el proveedor no está configurado, el formulario ofrece email y WhatsApp prellenados.
4. **Cookies y widgets:** gestor de consentimiento con 4 categorías (`src/components/CookieConsent.astro`), bloqueo del vídeo de YouTube hasta consentir, WhatsApp flotante, rail de redes, desplegable de Calendly y buscador global insensible a tildes (`src/components/SiteWidgets.astro`).
5. **SEO:** `public/sitemap.xml`, `public/rss.xml`, `public/llms.txt` y `llms-full.txt`, JSON-LD por página y `public/_redirects` con 505 redirecciones 301 desde las URLs de WordPress.

## Estructura

| Ruta | Qué es |
| --- | --- |
| `src/pages/[lang]/` | Páginas por idioma (pilares, sedes, casos, especialidades, artículos, legales) |
| `src/pages/index.astro` | Raíz `/`: selector de idiomas para rastreadores y redirección por JavaScript de respaldo |
| `src/data/wp/` | Contenido migrado de WordPress (artículos, casos, especialidades, diccionario, legales) |
| `src/i18n/` | Configuración de idiomas y diccionarios |
| `functions/index.ts` | Redirección de `/` en el borde según cookie `rryp_lang` o `Accept-Language` (los bots reciben la página estática) |
| `functions/api/` | Endpoints de Cloudflare Pages: IA (`legal-intelligence`, `legal-intelligence/status`) y contacto |
| `public/_headers` | Cabeceras de seguridad (CSP, HSTS) y caché |
| `scripts/audit-dist.mjs` | Auditoría post-build: enlaces, hreflang, JSON-LD, IDs, `alt`, dimensiones de imagen, jerarquía de encabezados |
| `sanity/` | Esquemas de Sanity preparados (fotos de la firma y artículos). **No está conectado:** el build no lo usa y el contenido sale de `src/data/`. Para activarlo hay que crear el proyecto en Sanity, poner `SANITY_PROJECT_ID` y leer desde la API en lugar de los JSON |

## Trabajar en local

Requisitos: **Git**, **Node.js 22** (fijado en `.node-version`) y, opcionalmente, **Python 3** para la previsualización con IA.

```bash
git clone https://github.com/JuanTorralbo/rryp-new-web.git
cd rryp-new-web
npm install

# Opcional: clave de Groq para probar la IA en local
cp .env.example .env   # y pega tu GROQ_API_KEY (el archivo está ignorado por git)

npm run check    # traducciones + TypeScript
npm run build    # compila a dist/
npm run audit    # auditoría técnica del build

# Previsualización completa (redirección de / + IA) en http://127.0.0.1:4321/
python3 scripts/serve-preview.py
```

Desarrollo con recarga en caliente (sin IA): `npm run dev`.

## Despliegue (Cloudflare Pages)

- `Build command: npm run build`, `Output directory: dist`. Cloudflare toma `functions/` de la raíz del repositorio.
- Variables secretas, solo en el panel de Cloudflare:
  - `GROQ_API_KEY` para el asistente IA.
  - `RESEND_API_KEY` para el formulario; opcionales `CONTACT_TO_EMAIL` (por defecto `info@rrypglobal.com`) y `CONTACT_FROM_EMAIL`.
- `public/_redirects` contiene las 301 desde WordPress y `public/_headers` la CSP y la caché (fuentes, fotos y `/_astro/` inmutables durante un año; cuando se sustituye un recurso de `public/assets/` hay que cambiarle el nombre o el `?v=`).

## Rendimiento

- Fuentes WOFF2 autoalojadas con `unicode-range` y fuentes de reserva calibradas (`Inter Fallback`, `Fraunces Fallback`, `Glacial Fallback`) para que el cambio de fuente no desplace el contenido.
- Fotos en AVIF y WebP con `srcset`; logotipos de cabecera y pie a 320 px con la proporción exacta del original.
- Precarga de la imagen principal y de las fuentes del primer pantallazo (Inter, Fraunces y Glacial), `speculationrules` para precargar al pasar el ratón y anchos de lectura en `em` (no dependen de que cargue la fuente).
- Móvil sin desbordes horizontales: comprobado en 612 combinaciones de página y ancho (360, 412 y 768 px).
