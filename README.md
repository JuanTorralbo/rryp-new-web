# RRYP Global: web oficial (Astro 7 + TypeScript)

Web de **RRYP Global** (*International Legal Boutique*) organizada en los 3 pilares (**Private Clients**, **Private Wealth**, **Business Disputes**), con ocho ediciones estáticas, el asistente **RRYP Legal Intelligence AI** (Groq), formulario de contacto en el borde y gestor de cookies RGPD / LSSI.

## Qué incluye

1. **Ocho ediciones en HTML estático:** la portada en español conserva `/`, las demás portadas usan `/en/`, `/de/`, `/pt/`, `/ru/`, `/zh/`, `/fr/` y `/ar/`. El resto de las páginas localizadas mantiene su prefijo, incluido `/es/`. Las portadas tienen `hreflang` recíproco y `x-default` en `/`. Francés y árabe conservan las rutas canónicas traducidas de la web anterior y el árabe usa `dir="rtl"`.
   - Paridad de los seis diccionarios de la plantilla original comprobada en cada build: **768 claves por idioma** (`src/i18n/locales/*.json`), tipado estricto (`SiteDictionary = typeof es`) y puerta `npm run check:i18n` (`scripts/verify-i18n.mjs`).
2. **RRYP Legal Intelligence (blog + IA):**
   - `/es/legal-intelligence/` sirve el histórico completo (429 análisis). Inglés, alemán, portugués, ruso y chino tienen 36 artículos traducidos por edición. Francés y árabe incluyen los 429 artículos de las ediciones públicas, con buscador propio.
   - 28 casos y 17 especialidades en los 6 idiomas. En español también hay archivos de temas y autores, una biblioteca de fuentes oficiales y un índice de instituciones jurídicas.
   - Consola IA: `POST /api/legal-intelligence` (Groq `openai/gpt-oss-120b`) consulta índices por idioma generados a partir del contenido publicado. Si no hay acceso al proveedor, el navegador carga el índice en la primera consulta y muestra referencias del archivo.
3. **Contacto:** `POST /api/contact` envía la consulta por Resend. Si el proveedor no está configurado o falla, el formulario conserva los campos, ofrece un correo prellenado y un enlace directo a WhatsApp.
4. **Cookies y widgets:** gestor de consentimiento con 4 categorías (`src/components/CookieConsent.astro`), bloqueo del vídeo de YouTube hasta consentir, WhatsApp flotante, rail de redes, desplegable de Calendly y buscador global insensible a tildes (`src/components/SiteWidgets.astro`).
5. **SEO:** El build genera `sitemap.xml`, `rss.xml`, `llms.txt` y `llms-full.txt`. El sitemap toma las canónicas, idiomas y fechas de actualización del HTML indexable. Los artículos enlazan a la autoría publicada y muestran la revisión jurídica cuando se ha contrastado con la página original.

## Estructura

| Ruta | Qué es |
| --- | --- |
| `src/pages/[lang]/` | Páginas por idioma (pilares, sedes, casos, especialidades, artículos, legales) |
| `src/pages/index.astro` | Portada española en `/` |
| `src/data/locale-migration/` | Contenido editorial francés y árabe migrado desde las ediciones públicas del 29 de noviembre de 2026, con enlaces adaptados a Astro. `wp` registra la ruta de origen, `path` la canónica local y `es` su equivalente español |
| `src/data/wp/` | Contenido migrado de WordPress (artículos, casos, especialidades, diccionario, legales) |
| `src/i18n/` | Configuración de idiomas y diccionarios |
| `public/_redirects` | Redirecciones desde WordPress y equivalentes confirmados de inglés y alemán |
| `functions/api/` | Endpoints de Cloudflare Pages: IA (`legal-intelligence`, `legal-intelligence/status`) y contacto |
| `public/_headers` | Cabeceras de seguridad (CSP, HSTS) y caché |
| `scripts/audit-dist.mjs` | Auditoría post-build: enlaces, canónicas, sitemap, hreflang recíproco, redirecciones, JSON-LD, IDs, `alt`, dimensiones de imagen, jerarquía de encabezados |
| `sanity/` | Esquemas de Sanity preparados (fotos de la firma y artículos). **No está conectado:** el build no lo usa y el contenido sale de `src/data/`. Para activarlo hay que crear el proyecto en Sanity, poner `SANITY_PROJECT_ID` y leer desde la API en lugar de los JSON |

## Trabajar en local

Requisitos: **Git**, **Node.js 24** (fijado en `.node-version`) y, opcionalmente, **Python 3** para la previsualización con IA.

```bash
git clone https://github.com/JuanTorralbo/rryp-new-web.git
cd rryp-new-web
npm ci

# Opcional: clave de Groq para probar la IA en local
cp .env.example .env   # y pega tu GROQ_API_KEY (el archivo está ignorado por git)

npm run verify   # traducciones, TypeScript, build, auditoría estática y pruebas con Cloudflare Pages

# Previsualización local con redirecciones y Functions de Cloudflare
npx wrangler pages dev dist --ip 127.0.0.1 --port 4321
```

Desarrollo con recarga en caliente mediante `npm run dev`. Para probar la IA con Wrangler, configure `GROQ_API_KEY` en un archivo local `.dev.vars` excluido de Git. `python3 scripts/serve-preview.py` arranca el mismo entorno de Wrangler y usa `.env` si existe.

## Verificación continua

GitHub Actions ejecuta `npm run verify` en cada pull request y en los cambios de `main`. Las pruebas de Pages arrancan Wrangler con un puerto local libre y sin las credenciales del proyecto. Comprueban las redirecciones y sus destinos, las políticas de caché y las respuestas de las API ante datos inválidos o un proveedor sin configurar.

Después de compilar se puede volver a correr solo esa prueba con `npm run test:pages`.

## Despliegue (Cloudflare Pages)

- Use `npm run build && npm run audit` como comando de build, `dist` como directorio de salida y Node.js 24. Cloudflare toma `functions/` de la raíz del repositorio.
- Variables secretas, solo en el panel de Cloudflare:
  - `GROQ_API_KEY` para el asistente IA.
  - `RESEND_API_KEY` para el formulario; opcionales `CONTACT_TO_EMAIL` (por defecto `info@rrypglobal.com`) y `CONTACT_FROM_EMAIL`.
- En `public/_redirects`, coloque las reglas estáticas antes de las que contienen comodines. Cloudflare puede procesar como dinámicas las reglas que queden después del primer comodín.
- `public/_routes.json` aplica Pages Functions únicamente a `/api/*`. El HTML, los assets y las redirecciones se sirven como recursos estáticos.
- `public/_headers` contiene la CSP y la política de caché. Los ficheros con hash de `/_astro/` son inmutables durante un año. Los assets con nombre estable tienen caché de un día y las guías PDF de una semana. Cada política sustituye a la regla general.

### Antes del cambio de dominio

El sitemap público de WordPress del 29 de noviembre de 2026 enumera 523 URLs únicas entre páginas, entradas, categorías y autores. El inventario de migración cubre esas rutas. Las variantes localizadas del sitio en producción se anuncian además mediante `hreflang`. Se han preparado equivalentes en inglés y alemán para las páginas y artículos con destino comprobado.

Se han reconstruido las ediciones francesa y árabe desde el inventario público de WordPress, con sus canónicas, alternancias y redirecciones. El archivo editorial, el contacto y el asistente conversacional funcionan también en francés y árabe. El asistente comprueba la conexión con el proveedor únicamente al enviar la primera pregunta. Antes de publicar, revise las traducciones jurídicas heredadas del sitio público y contraste con Search Console los archivos paginados, enlaces entrantes y otras rutas fuera de los sitemaps.

Antes de conectar el dominio, valide también el envío en Resend, el asistente en Groq y la configuración real de proveedores. La política de cookies importada describe GA4 y Google Ads. Si se mantienen, verifique la continuidad de la medición y del consentimiento con las propiedades de RRYP y ajuste la política a la configuración definitiva.

Una vez conectado el dominio, compruebe los códigos HTTP y las canónicas desde la infraestructura pública y envíe `/sitemap.xml` a Search Console.

## Rendimiento

- Fuentes WOFF2 autoalojadas con `unicode-range` y fuentes de reserva calibradas (`Inter Fallback`, `Fraunces Fallback`, `Glacial Fallback`) para que el cambio de fuente no desplace el contenido.
- Fotos en AVIF y WebP con `srcset`; logotipos de cabecera y pie a 320 px con la proporción exacta del original.
- Precarga de la imagen principal y las fuentes críticas según la plantilla y el idioma. El archivo de Legal Intelligence, el buscador y el índice de referencias descargan sus datos al usarlos.
- Móvil sin desbordes horizontales: comprobado en 612 combinaciones de página y ancho (360, 412 y 768 px).
