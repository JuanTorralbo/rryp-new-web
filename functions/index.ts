/**
 * Cloudflare Pages Function para la raiz "/" (sustituye a src/middleware.ts,
 * que en un build 100% estatico nunca llegaba a ejecutarse).
 *
 * - Visitantes: redireccion 302 inmediata en el borde a /{idioma}/ segun la
 *   cookie "rryp_lang" (idioma elegido antes) o Accept-Language. Ahorra la
 *   descarga del HTML de la raiz y el salto por JavaScript.
 * - Rastreadores de buscadores y de IA: reciben la pagina estatica de la raiz
 *   (selector de idiomas con hreflang), nunca una redireccion.
 * - Si algo falla, se sirve la pagina estatica, que conserva su propio
 *   redireccionador en JavaScript como red de seguridad.
 */

const LOCALES = ["es", "en", "de", "pt", "ru", "zh"] as const;
type Locale = (typeof LOCALES)[number];
const DEFAULT_LOCALE: Locale = "en";

const BOT_PATTERN =
  /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|linkedinbot|whatsapp|telegrambot|gptbot|claudebot|perplexitybot|oai-searchbot|google-extended|bingpreview|lighthouse|chrome-lighthouse/i;

function isLocale(value: string | null | undefined): value is Locale {
  return Boolean(value && (LOCALES as readonly string[]).includes(value));
}

function readCookie(header: string | null, name: string): string | null {
  if (!header) return null;
  const match = header.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function negotiateLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;
  const candidates = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, qPart] = part.trim().split(";q=");
      const q = qPart ? Number.parseFloat(qPart) : 1;
      return { primary: (tag || "").toLowerCase().split("-")[0], q: Number.isFinite(q) ? q : 0 };
    })
    .filter((c) => c.q > 0)
    .sort((a, b) => b.q - a.q);
  for (const c of candidates) {
    if (isLocale(c.primary)) return c.primary;
  }
  return DEFAULT_LOCALE;
}

export const onRequestGet = async ({ request, next }: { request: Request; next: () => Promise<Response> }) => {
  try {
    const ua = request.headers.get("user-agent") || "";
    if (!ua || BOT_PATTERN.test(ua)) return next();

    const cookieLang = readCookie(request.headers.get("cookie"), "rryp_lang");
    const target = isLocale(cookieLang) ? cookieLang : negotiateLocale(request.headers.get("accept-language"));
    const url = new URL(request.url);

    return new Response(null, {
      status: 302,
      headers: {
        Location: `/${target}/${url.search}`,
        Vary: "Accept-Language, Cookie, User-Agent",
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return next();
  }
};
