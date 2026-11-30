# RRYP Global: web oficial (Astro 7 + TypeScript)

Web de **RRYP Global** (*International Legal Boutique*) posicionada como **Private Wealth Disputes**: litigación en España para grandes patrimonios con dimensión internacional (estudio de cliente ideal del 27 de noviembre de 2026). Mantiene los pilares **Private Clients**, **Private Wealth** y **Business Disputes**, más penal económico internacional, con ocho ediciones estáticas, el asistente **RRYP Legal Intelligence AI** (Groq), formulario de contacto en el borde y gestor de cookies RGPD / LSSI.

## Qué incluye

1. **Ocho ediciones en HTML estático:** la portada en español conserva `/`, las demás portadas usan `/en/`, `/de/`, `/pt/`, `/ru/`, `/zh/`, `/fr/` y `/ar/`. El resto de las páginas localizadas mantiene su prefijo, incluido `/es/`. Las portadas tienen `hreflang` recíproco y `x-default` en `/`. Francés y árabe conservan las rutas canónicas traducidas de la web anterior y el árabe usa `dir="rtl"`.
   - Paridad de los seis diccionarios de la plantilla original comprobada en cada build: **759 claves por idioma** (`src/i18n/locales/*.json`), tipado estricto (`SiteDictionary = typeof es`) y puerta `npm run check:i18n` (`scripts/verify-i18n.mjs`).
2. **RRYP Legal Intelligence (blog + IA):**
   - `/es/legal-intelligence/` sirve el histórico completo (429 análisis). Inglés, alemán, portugués, ruso y chino tienen 36 artículos traducidos por edición. Francés y árabe incluyen los 429 artículos de las ediciones públicas, con buscador propio.
   - 28 casos y 17 especialidades en los 6 idiomas. En español también hay archivos de temas y autores, una biblioteca de fuentes oficiales y un índice de instituciones jurídicas.
   - Consola IA: `POST /api/legal-intelligence` (Groq `openai/gpt-oss-120b`) consulta índices por idioma generados a partir del contenido publicado. Si no hay acceso al proveedor, el navegador carga el índice en la primera consulta y muestra referencias del archivo.
3. **Contacto:** `POST /api/contact` envía la consulta por Resend. Solo acepta envíos desde la propia web (cabecera `Origin`) y, si hay `TURNSTILE_SECRET_KEY`, exige un token válido de Cloudflare Turnstile (acción `contact`). Turnstile va en modo *interaction-only* y su script solo se descarga cuando la persona empieza a rellenar el formulario. Si el proveedor no está configurado o falla, el formulario conserva los campos, ofrece un correo prellenado y un enlace directo a WhatsApp.
4. **Cookies y widgets:** gestor de consentimiento con 4 categorías (`src/components/CookieConsent.astro`) en las ocho ediciones, bloqueo del vídeo de YouTube hasta consentir, WhatsApp flotante, rail de redes y desplegable de Calendly (`src/components/SiteWidgets.astro`). El banner se pinta con el primer render (sin esperar al JavaScript).
5. **Buscador global (8 idiomas):** índice de texto completo de toda la web con [Pagefind](https://pagefind.app), no solo del blog.
   - Al final de cada build, `scripts/search-index.mjs` indexa el contenido principal (`<main>`) de cada página. Deja fuera los formularios, los bloques que se repiten en toda la web, las barras laterales y los listados de categoría. Clasifica cada página por tipo: especialidad, caso, artículo, equipo, oficina, recurso, despacho o legal. Las páginas en francés y árabe se clasifican por su página española de origen. Además pone ancla a los apartados (`<h2>`/`<h3>`) que no la tienen, para que cada resultado lleve a la sección exacta, por ejemplo a la definición del diccionario. Genera también el vocabulario de cada idioma (`/data/search-vocab-{lang}.json`) para el corrector.
   - La interfaz (`src/scripts/search-ui.ts`, con estilos en `src/styles/search.css` y textos en `src/data/search-copy.ts`) solo se descarga al abrir el buscador o al acercarse a la lupa. En la carga normal de las páginas solo viaja un arranque mínimo (`src/scripts/site-search.ts`).
   - Resultados agrupados (áreas y despacho, casos, Legal Intelligence) con filtros por tipo y número de coincidencias, el fragmento donde aparece el término y enlace directo al apartado. Al llegar, el navegador resalta la frase. También ofrece navegación con teclado (⌘K, Ctrl+K o «/», flechas y Enter), búsquedas recientes, temas frecuentes, accesos directos (primera reunión, WhatsApp, teléfono y email) y corrector de erratas («divorsio» muestra los resultados de «divorcio»). En móvil ocupa la pantalla completa y en árabe va de derecha a izquierda.
   - Con consentimiento de estadística envía a GA4 el evento recomendado `search` (`search_term`, `search_results`).
   - La CSP incluye `'wasm-unsafe-eval'`, que necesita el motor de búsqueda (WebAssembly).
6. **Medición (GA4 y Google Ads):** `src/scripts/analytics.ts` con Consent Mode v2. Sin consentimiento no se descarga nada de Google; con Estadísticas o Marketing se carga la etiqueta de Google (`GT-55BQQMD`, la de rrypglobal.com) y Ads (`AW-315405986`) después de la carga, en un momento ocioso. Eventos:

   | Evento | Cuándo |
   | --- | --- |
   | `generate_lead` y `contact` | El servidor confirma el envío del formulario (`contact` es el nombre que usaba Site Kit, para no romper el histórico) |
   | `click_phone`, `click_email`, `click_whatsapp` | Clic en `tel:`, `mailto:` o WhatsApp, con `link_location` (header, footer, main o widget) |
   | `click_calendly` | Clic en un enlace de Calendly, con `calendly_event` |
   | `search` | Búsqueda en el buscador global, con `search_term` y `search_results` (no es evento clave) |

   Marque esos eventos como clave en GA4 e impórtelos en Google Ads. Si retira el consentimiento, se borran las cookies `_ga` y `_gcl`.
7. **SEO:** El build genera `sitemap.xml`, `rss.xml`, `llms.txt` y `llms-full.txt`. El sitemap toma las canónicas, idiomas y fechas de actualización del HTML indexable. Los artículos enlazan a la autoría publicada y muestran la revisión jurídica cuando se ha contrastado con la página original.

## Estructura

| Ruta | Qué es |
| --- | --- |
| `src/pages/[lang]/` | Páginas por idioma (pilares, sedes, casos, especialidades, artículos, legales) |
| `src/pages/index.astro` | Portada española en `/` |
| `src/data/locale-migration/` | Contenido editorial francés y árabe migrado desde las ediciones públicas del 29 de noviembre de 2026, con enlaces adaptados a Astro. `wp` registra la ruta de origen, `path` la canónica local y `es` su equivalente español |
| `src/data/wp/` | Contenido migrado de WordPress (artículos, casos, especialidades, diccionario, legales) |
| `src/data/pwd/` | Posicionamiento Private Wealth Disputes en 6 idiomas: portada (4 frentes, para quién trabajamos, 3 códigos de confianza), página madre `/[lang]/private-wealth/` con los 10 conflictos y página `/[lang]/family-offices/`. También lista los casos que salen de listados y buscadores (`HIDDEN_CASE_SLUGS`) |
| `src/i18n/` | Configuración de idiomas y diccionarios |
| `public/_redirects` | Redirecciones desde WordPress y equivalentes confirmados de inglés y alemán |
| `functions/api/` | Endpoints de Cloudflare Pages: IA (`legal-intelligence`, `legal-intelligence/status`), contacto y webhook de Sanity |
| `public/_headers` | Cabeceras de seguridad (CSP, HSTS) y caché |
| `scripts/audit-dist.mjs` | Auditoría post-build: enlaces, canónicas, sitemap, hreflang recíproco, redirecciones, JSON-LD, IDs, `alt`, dimensiones de imagen, jerarquía de encabezados |
| `sanity/` | Sanity Studio (fotos de la firma y artículos de Legal Intelligence en 8 idiomas). Ver la sección Sanity |
| `src/data/sanity-client.ts`, `src/data/sanity.ts` | Lectura de Sanity en el build (GROQ por HTTP y Portable Text a HTML, sin dependencias) |
| `src/data/migrated-pages.ts` | Páginas francesas y árabes: las migradas más las traducciones de Sanity |
| `src/scripts/analytics.ts`, `src/data/analytics.ts` | Medición de Google con consentimiento |
| `scripts/font-preloads.mjs` | Precarga la Fraunces cursiva solo en las páginas cuyo titular la usa |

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
  - `RESEND_API_KEY` para el formulario; opcionales `CONTACT_TO_EMAIL` (por defecto `info@rrypglobal.com`), `CONTACT_FROM_EMAIL` y `CONTACT_ALLOWED_ORIGINS`.
  - `TURNSTILE_SECRET_KEY` para Turnstile.
  - `SANITY_WEBHOOK_SECRET` y `CF_PAGES_DEPLOY_HOOK_URL` para el webhook de publicación.
- Variables de build (también en el panel): `PUBLIC_TURNSTILE_SITE_KEY`, `SANITY_PROJECT_ID`, `SANITY_DATASET` y, con dataset privado, `SANITY_API_READ_TOKEN`. Opcionales `PUBLIC_GOOGLE_TAG_ID`, `PUBLIC_GOOGLE_ADS_ID` y las etiquetas de conversión (ver `.env.example`).
- En `public/_redirects`, coloque las reglas estáticas antes de las que contienen comodines. Cloudflare puede procesar como dinámicas las reglas que queden después del primer comodín.
- `public/_routes.json` aplica Pages Functions únicamente a `/api/*`. El HTML, los assets y las redirecciones se sirven como recursos estáticos.
- `public/_headers` contiene la CSP y la política de caché. Los ficheros con hash de `/_astro/` son inmutables durante un año. Los assets con nombre estable tienen caché de un día y las guías PDF de una semana. Cada política sustituye a la regla general.

### Sanity

1. Cree el proyecto en sanity.io, ponga su ID en `SANITY_PROJECT_ID` (y `SANITY_DATASET`) y despliegue el Studio: `cd sanity && npm install && SANITY_PROJECT_ID=... npx sanity deploy`.
2. En Cloudflare Pages cree un deploy hook (Settings > Builds > Deploy hooks) y guárdelo como `CF_PAGES_DEPLOY_HOOK_URL`. Invente un secreto largo y guárdelo como `SANITY_WEBHOOK_SECRET`.
3. En Sanity (API > Webhooks) cree un webhook `POST https://rrypglobal.com/api/sanity-webhook`, con el filtro `_type == "legalArticle"`, los eventos crear, actualizar y borrar, y el mismo secreto. Cada publicación lanza un nuevo build.

Funcionamiento:
- Solo llegan a la web los artículos con estado «Publicado». Uno con el slug de un artículo de WordPress lo sustituye y uno nuevo se añade.
- Las traducciones indican en «Traducción de» el slug del artículo en español. En las ediciones de diccionario usan la misma URL que el español con su prefijo. En francés y árabe conservan la URL de la edición anterior o usan `/fr/<slug>/` y `/ar/<slug>/`.
- Listados, buscador, asistente, sitemap, RSS, `hreflang` y `llms.txt` se generan desde las páginas, así que los incluyen.
- Si hay un artículo publicado con datos incompletos o una traducción sin artículo base, el build falla con un mensaje claro y Cloudflare mantiene la versión anterior.
- Sin `SANITY_PROJECT_ID` el build es idéntico al de los JSON de `src/data/`. Las fotos de la firma del Studio todavía no están conectadas a la web.

### Antes del cambio de dominio

El sitemap público de WordPress del 29 de noviembre de 2026 enumera 523 URLs únicas entre páginas, entradas, categorías y autores. El inventario de migración cubre esas rutas. Las variantes localizadas del sitio en producción se anuncian además mediante `hreflang`. Se han preparado equivalentes en inglés y alemán para las páginas y artículos con destino comprobado.

Se han reconstruido las ediciones francesa y árabe desde el inventario público de WordPress, con sus canónicas, alternancias y redirecciones. El archivo editorial, el contacto y el asistente conversacional funcionan también en francés y árabe. El asistente comprueba la conexión con el proveedor únicamente al enviar la primera pregunta. Antes de publicar, revise las traducciones jurídicas heredadas del sitio público y contraste con Search Console los archivos paginados, enlaces entrantes y otras rutas fuera de los sitemaps.

Antes de conectar el dominio, valide también el envío en Resend, el asistente en Groq y la configuración real de proveedores. La política de cookies importada describe GA4 y Google Ads, que la web mide con consentimiento. Compruebe en GA4 (DebugView) y en Google Ads que llegan los eventos y que el estado de consentimiento es correcto, y ajuste la política a la configuración definitiva.

Una vez conectado el dominio, compruebe los códigos HTTP y las canónicas desde la infraestructura pública y envíe `/sitemap.xml` a Search Console.

## Rendimiento

- Fuentes WOFF2 autoalojadas con `unicode-range` y fuentes de reserva calibradas (`Inter Fallback`, `Fraunces Fallback`, `Glacial Fallback`) para que el cambio de fuente no desplace el contenido.
- Fotos en AVIF y WebP con `srcset`; logotipos de cabecera y pie a 320 px con la proporción exacta del original.
- Fraunces e Inter recortadas a los ejes que se usan (Fraunces: pesos 400 a 700, SOFT 0 a 24, cursiva a 400; Inter: 400 a 700). Son 122 KB menos en el primer pintado sin cambiar ningún estilo.
- Al compilar, `scripts/font-subset.mjs` recorta Fraunces e Inter con HarfBuzz a los caracteres que aparecen en la web (páginas, scripts y datos del buscador). Conserva todas las variaciones y rasgos OpenType, así que los contornos son idénticos. Cada `@font-face` queda en dos: el recorte para los caracteres usados y la fuente completa para el resto, que el navegador solo descarga si aparece un carácter nuevo. Son unos 45 KB menos en cada página. Glacial Indifference no se recorta porque HarfBuzz perdería su tabla de kerning antigua.
- Precarga de la imagen principal y de todas las fuentes que cada plantilla pinta en el primer pantallazo, también en francés y árabe. Una fuente descubierta desde el CSS sale con prioridad máxima y Lighthouse la cuenta como bloqueante del primer pintado; precargada, no. La cursiva se precarga solo donde el titular la usa. El archivo de Legal Intelligence, el buscador y el índice de referencias descargan sus datos al usarlos.
- Móvil sin desbordes horizontales: comprobado en 612 combinaciones de página y ancho (360, 412 y 768 px).

## Reservas propias

La vista previa de reservas necesita una base D1 con el binding
`BOOKING_DB`. Aplica `migrations/booking/0001.sql` a esa base. Publica
la disponibilidad de Gonzalo insertando en `booking_slots.starts_at`
el inicio de cada tramo de 30 minutos en segundos Unix (UTC, múltiplo de
1800). Para cerrar un tramo sin borrar su historial, marca `enabled = 0`.
La web muestra cada hora en la zona del visitante.

Las llamadas reservadas y las solicitudes de 350 € y 500 € se guardan en
`bookings`, que debe consultarse desde el acceso de administración de D1.
Las solicitudes de pago no fijan una cita ni cobran al cliente. Esta versión
no sincroniza calendarios externos, envía confirmaciones por correo ni
gestiona cancelaciones de clientes. Usa una base separada con datos ficticios
para la vista previa.

Para habilitar las instrucciones de transferencia, aplica también
`migrations/booking/0002.sql` y configura `BOOKING_IBAN` y
`BOOKING_ACCOUNT_HOLDER` con la cuenta verificada del despacho. El cliente
recibe importe y concepto. Tras cotejar importe y concepto con el extracto,
registra el ingreso desde la consola privada D1:
`UPDATE booking_payments SET received_at = unixepoch() WHERE replace(upper(booking_id), '-', '') = 'CONCEPTO' AND received_at IS NULL;`
La conciliación y la confirmación de la cita son manuales.

El calendario de la llamada inicial muestra los tramos publicados en D1. Para
descontar también los compromisos de Gonzalo, configura GONZALO_CALENDAR_ID,
GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET y GOOGLE_REFRESH_TOKEN con acceso
freeBusy autorizado por Gonzalo. La comprobación se repite al reservar.
La reserva se registra en D1. La integración de disponibilidad es de lectura.

Para tarjeta y Bizum aplica 0003.sql y configura REDSYS_MERCHANT,
REDSYS_TERMINAL y REDSYS_SECRET. El entorno predeterminado es el de pruebas.
Usa REDSYS_MODE=live únicamente con credenciales de producción y Bizum
habilitado por la entidad. El banco debe poder alcanzar por HTTPS
/api/booking-payment. La notificación bancaria firmada registra el ingreso.
