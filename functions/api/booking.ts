import { signedForm } from "../../src/lib/redsys";
import { availableSlots, type CalendarEnv } from "../../src/lib/booking-availability";
import { apiJson, readJsonObject } from "../../src/lib/http-json";

type Statement = {
  bind(...values: unknown[]): Statement;
  all(): Promise<{ results: { starts_at: number }[] }>;
  run(): Promise<{ meta: { changes: number } }>;
};
export type Env = CalendarEnv & {
  REDSYS_SECRET?: string; REDSYS_MERCHANT?: string; REDSYS_TERMINAL?: string; REDSYS_MODE?: string;
  BOOKING_CARD_350?: string; BOOKING_CARD_500?: string;
  BOOKING_BIZUM_350?: string; BOOKING_BIZUM_500?: string;
  BOOKING_IBAN?: string;
  BOOKING_ACCOUNT_HOLDER?: string;
  BOOKING_DB?: { prepare(sql: string): Statement };
};
type Context = { request: Request; env: Env };
const slots = `SELECT starts_at FROM booking_slots
  WHERE enabled = 1 AND starts_at > unixepoch()
  AND NOT EXISTS (SELECT 1 FROM bookings WHERE bookings.starts_at = booking_slots.starts_at OR booking_slots.starts_at IN (bookings.urgent_start, bookings.urgent_start + 1800))`;

const urgentSlots = `WITH free AS (${slots}) SELECT starts_at FROM free WHERE starts_at + 1800 IN (SELECT starts_at FROM free)`;

export async function onRequestGet({ request, env }: Context) {
  if (!env.BOOKING_DB) return apiJson({ error: "unavailable" }, 503);
  const urgent = new URL(request.url).searchParams.get("kind") === "urgent";
  const { results } = await env.BOOKING_DB.prepare((urgent ? urgentSlots : slots) + " ORDER BY starts_at LIMIT 1000").all();
  try { return apiJson({ slots: await availableSlots(env, results.map(row => row.starts_at), urgent ? 3600 : 1800) }, 200); }
  catch { return apiJson({ error: "calendar" }, 503); }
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
    (kind !== "legal" && !Number.isSafeInteger(startsAt)) ||
    typeof id !== "string" || !/^[a-f0-9-]{36}$/.test(id) ||
    !name || name.length > 160 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    language.length > 100
  ) return apiJson({ error: "invalid" }, 400);

  const db = env.BOOKING_DB;
  const method = payload.body.method ?? "transfer";
  const links = kind === "urgent" ? { card: env.BOOKING_CARD_500, bizum: env.BOOKING_BIZUM_500 } : { card: env.BOOKING_CARD_350, bizum: env.BOOKING_BIZUM_350 };
  const checkout = kind !== "initial" && (method === "card" || method === "bizum") ? links[method] : undefined;
  const terminalReady = env.REDSYS_SECRET && env.REDSYS_MERCHANT && env.REDSYS_TERMINAL && (method === "card" || method === "bizum");
  if (kind !== "initial" && method !== "transfer" && !terminalReady && !checkout?.startsWith("https://")) return apiJson({error:"payment_unavailable"},503);
  if (kind !== "legal" && env.GONZALO_CALENDAR_ID) {
    const existing = await db.prepare("SELECT starts_at FROM bookings WHERE id=? AND COALESCE(starts_at,urgent_start)=?").bind(id,startsAt).all();
    if (!existing.results.length) {
      try { if (!(await availableSlots(env,[Number(startsAt)],kind === "urgent" ? 3600 : 1800)).length) return apiJson({error:"taken"},409); }
      catch { return apiJson({error:"calendar"},503); }
    }
  }
  const query = kind !== "legal"
    ? `INSERT OR IGNORE INTO bookings (id, kind, name, email, language, ${kind === "urgent" ? "urgent_start" : "starts_at"})
       SELECT ?, ?, ?, ?, ?, starts_at FROM (${kind === "urgent" ? urgentSlots : slots}) WHERE starts_at = ?`
    : "INSERT OR IGNORE INTO bookings (id, kind, name, email, language) VALUES (?, ?, ?, ?, ?)";
  const fields = [id, kind, name, email, language];
  const result = await db.prepare(query).bind(...fields, ...(kind !== "legal" ? [startsAt] : [])).run();
  if (!result.meta.changes) {
    const { results } = await db.prepare(
      "SELECT starts_at FROM bookings WHERE id = ? AND kind = ? AND name = ? AND email = ? AND language = ? AND COALESCE(starts_at,urgent_start) IS ?",
    ).bind(...fields, kind !== "legal" ? startsAt : null).all();
    if (!results.length) return apiJson({ error: "taken" }, 409);
  }
  if (kind !== "initial" && terminalReady) {
    const order = String(1000 + crypto.getRandomValues(new Uint32Array(1))[0] % 9000) + crypto.randomUUID().replaceAll("-","").slice(0,8);
    await db.prepare("UPDATE booking_payments SET bank_order=COALESCE(bank_order,?) WHERE booking_id=? AND received_at IS NULL").bind(order,id).run();
    const row = await db.prepare("SELECT bank_order FROM booking_payments WHERE booking_id=? AND received_at IS NULL").bind(id).all();
    const saved = (row.results[0] as unknown as {bank_order:string} | undefined)?.bank_order;
    if (!saved) return apiJson({error:"already_paid"},409);
    const origin = new URL(request.url).origin;
    const fields = await signedForm(env.REDSYS_SECRET!,saved,{
      DS_MERCHANT_ORDER:saved, DS_MERCHANT_AMOUNT:kind==="legal"?"35000":"50000",
      DS_MERCHANT_MERCHANTCODE:env.REDSYS_MERCHANT, DS_MERCHANT_TERMINAL:env.REDSYS_TERMINAL,
      DS_MERCHANT_CURRENCY:"978", DS_MERCHANT_TRANSACTIONTYPE:"0", DS_MERCHANT_PAYMETHODS:method==="bizum"?"z":"C",
      DS_MERCHANT_MERCHANTURL:origin+"/api/booking-payment", DS_MERCHANT_URLOK:origin+"/", DS_MERCHANT_URLKO:origin+"/",
    });
    return apiJson({ok:true,fields, gateway:env.REDSYS_MODE==="live"?"https://sis.redsys.es/sis/realizarPago":"https://sis-t.redsys.es:25443/sis/realizarPago"});
  }
  const iban = env.BOOKING_IBAN?.replace(/\s/g, "").toUpperCase();
  const holder = env.BOOKING_ACCOUNT_HOLDER?.trim();
  const reference = id.replaceAll("-", "").toUpperCase();
  const payment = kind !== "initial" && iban && holder
    ? { iban, holder, reference, euros: kind === "legal" ? 350 : 500 }
    : null;
  return apiJson({ ok: true, id, checkout, payment }, 200);
}
