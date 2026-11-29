/**
 * POST /api/sanity-webhook: Sanity avisa al publicar, despublicar o borrar un
 * artículo y esta función lanza un nuevo build de Cloudflare Pages.
 *
 * Por qué no se pega el deploy hook de Cloudflare directamente en Sanity: esa URL
 * basta para lanzar builds sin límite. Aquí solo se lanza si la petición viene
 * firmada por Sanity con el secreto compartido (cabecera sanity-webhook-signature).
 *
 * Variables secretas en Cloudflare Pages:
 * - SANITY_WEBHOOK_SECRET: el "Secret" configurado en el webhook de Sanity.
 * - CF_PAGES_DEPLOY_HOOK_URL: Settings > Builds > Deploy hooks del proyecto.
 *
 * Sin dependencias ni imports locales para poder probarse también desde Node.
 */

interface Env {
  SANITY_WEBHOOK_SECRET?: string;
  CF_PAGES_DEPLOY_HOOK_URL?: string;
}

const MAX_AGE_MS = 5 * 60 * 1000;
const MAX_BODY_BYTES = 100_000;
const DEPLOY_HOOK_PREFIX = "https://api.cloudflare.com/client/v4/pages/webhooks/deploy_hooks/";

const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });

/** Firma de Sanity: base64url(HMAC-SHA256(secreto, `${t}.${cuerpo}`)), cabecera "t=<ms>,v1=<firma>". */
export async function sanitySignature(body: string, timestamp: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(`${timestamp}.${body}`)));
  let binary = "";
  mac.forEach((byte) => (binary += String.fromCharCode(byte)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function verifySanityRequest(header: string | null, body: string, secret: string, now = Date.now()) {
  if (!header) return false;
  const parts = Object.fromEntries(
    header.split(",").map((part) => {
      const i = part.indexOf("=");
      return [part.slice(0, i).trim(), part.slice(i + 1).trim()];
    }),
  );
  const t = parts.t;
  const v1 = parts.v1;
  if (!t || !v1 || !/^\d+$/.test(t)) return false;
  const ms = t.length <= 10 ? Number(t) * 1000 : Number(t);
  if (Math.abs(now - ms) > MAX_AGE_MS) return false;
  return timingSafeEqual(await sanitySignature(body, t, secret), v1);
}

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  if (!env.SANITY_WEBHOOK_SECRET || !env.CF_PAGES_DEPLOY_HOOK_URL) {
    return json(503, { ok: false, error: "webhook_not_configured" });
  }
  if (!env.CF_PAGES_DEPLOY_HOOK_URL.startsWith(DEPLOY_HOOK_PREFIX)) {
    return json(500, { ok: false, error: "invalid_deploy_hook_url" });
  }
  if (Number(request.headers.get("Content-Length")) > MAX_BODY_BYTES) {
    return json(413, { ok: false, error: "payload_too_large" });
  }

  const body = await request.text();
  if (new TextEncoder().encode(body).byteLength > MAX_BODY_BYTES) return json(413, { ok: false, error: "payload_too_large" });
  const valid = await verifySanityRequest(request.headers.get("sanity-webhook-signature"), body, env.SANITY_WEBHOOK_SECRET);
  if (!valid) return json(401, { ok: false, error: "invalid_signature" });

  try {
    const response = await fetch(env.CF_PAGES_DEPLOY_HOOK_URL, { method: "POST", signal: AbortSignal.timeout(8000) });
    if (!response.ok) return json(502, { ok: false, error: `deploy_hook_http_${response.status}` });
  } catch {
    return json(502, { ok: false, error: "deploy_hook_unreachable" });
  }
  return json(202, { ok: true, deploy: "queued" });
};
