import { apiJson, readJsonObject } from "../../src/lib/http-json";

type Statement = {
  bind(...values: unknown[]): Statement;
  all(): Promise<{ results: { starts_at: number }[] }>;
  run(): Promise<{ meta: { changes: number } }>;
};
type Env = {
  BOOKING_IBAN?: string;
  BOOKING_ACCOUNT_HOLDER?: string;
  BOOKING_DB?: { prepare(sql: string): Statement };
};
type Context = { request: Request; env: Env };
const slots = `SELECT starts_at FROM booking_slots
  WHERE enabled = 1 AND starts_at > unixepoch()
  AND NOT EXISTS (SELECT 1 FROM bookings WHERE bookings.starts_at = booking_slots.starts_at)`;

export async function onRequestGet({ env }: Context) {
  if (!env.BOOKING_DB) return apiJson({ error: "unavailable" }, 503);
  const { results } = await env.BOOKING_DB.prepare(slots + " ORDER BY starts_at LIMIT 60").all();
  return apiJson({ slots: results.map(row => row.starts_at) }, 200);
}

export async function onRequestPost({ request, env }: Context) {
  if (request.headers.get("Origin") !== new URL(request.url).origin) return apiJson({ error: "origin" }, 403);
  if (!env.BOOKING_DB) return apiJson({ error: "unavailable" }, 503);
  const payload = await readJsonObject(request, 4096);
  if (!payload.ok) return payload.response;
  const { kind, startsAt, id } = payload.body;
  const name = String(payload.body.name ?? "").trim();
  const email = String(payload.body.email ?? "").trim();
  const language = String(payload.body.language ?? "").trim();
  if (
    (kind !== "initial" && kind !== "legal" && kind !== "urgent") ||
    (kind === "initial" && !Number.isSafeInteger(startsAt)) ||
    typeof id !== "string" || !/^[a-f0-9-]{36}$/.test(id) ||
    !name || name.length > 160 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    language.length > 100
  ) return apiJson({ error: "invalid" }, 400);

  const db = env.BOOKING_DB;
  const query = kind === "initial"
    ? `INSERT OR IGNORE INTO bookings (id, kind, name, email, language, starts_at)
       SELECT ?, ?, ?, ?, ?, starts_at FROM (${slots}) WHERE starts_at = ?`
    : "INSERT OR IGNORE INTO bookings (id, kind, name, email, language) VALUES (?, ?, ?, ?, ?)";
  const fields = [id, kind, name, email, language];
  const result = await db.prepare(query).bind(...fields, ...(kind === "initial" ? [startsAt] : [])).run();
  if (!result.meta.changes) {
    const { results } = await db.prepare(
      "SELECT starts_at FROM bookings WHERE id = ? AND kind = ? AND name = ? AND email = ? AND language = ? AND starts_at IS ?",
    ).bind(...fields, kind === "initial" ? startsAt : null).all();
    if (!results.length) return apiJson({ error: "taken" }, 409);
  }
  const iban = env.BOOKING_IBAN?.replace(/\s/g, "").toUpperCase();
  const holder = env.BOOKING_ACCOUNT_HOLDER?.trim();
  const reference = id.replaceAll("-", "").toUpperCase();
  const payment = kind !== "initial" && iban && holder
    ? { iban, holder, reference, euros: kind === "legal" ? 350 : 500 }
    : null;
  return apiJson({ ok: true, id, payment }, 200);
}
