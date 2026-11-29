import { ASSISTANT_LOCALES, type AssistantLocale } from "../../src/i18n/assistant-locales";
import { MAX_QUERY_LENGTH, rankDocuments, spanishSearchTerms, type EditorialSource } from "../../src/lib/document-search";

interface Env {
  GROQ_API_KEY?: string;
  ASSETS?: { fetch: (input: RequestInfo | URL) => Promise<Response> };
}

type ChatTurn = { role: "user" | "assistant"; text: string };

const languageNames: Record<AssistantLocale, string> = {
  es: "Spanish", en: "English", de: "German", pt: "Portuguese", ru: "Russian", zh: "Simplified Chinese", fr: "French", ar: "Arabic",
};
const model = "openai/gpt-oss-120b";
const indexes = new Map<AssistantLocale, Promise<EditorialSource[]>>();

const instruction = `Eres el asistente informativo de RRYP Global, un despacho en España.
Da orientación general y distingue qué depende del país, de los hechos o de la revisión de un abogado.
Usa las referencias proporcionadas para fundamentar lo que expliques. Si usas una referencia, indícala con su número entre corchetes. Si no bastan, di qué falta.
No inventes leyes, plazos, enlaces, resultados ni servicios. No prometas representar al usuario.
No solicites datos personales, expedientes ni documentos. Pregunta solo por países o circunstancias generales si son relevantes.
La firma atiende en español e inglés, con sedes en Madrid, Málaga y Córdoba.
La llamada inicial de 15 minutos es gratuita y sirve para comprobar el encaje. La consulta jurídica ordinaria cuesta 350 EUR y la urgente 500 EUR, impuestos incluidos. Ambas duran de 45 a 60 minutos.
Si se menciona un plazo inmediato, indica que hace falta valoración profesional a tiempo. No calcules el plazo.
Escribe de forma concisa y en el idioma solicitado. Evita el punto intermedio.`;

function json(body: object, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function loadIndex(request: Request, env: Env, lang: AssistantLocale): Promise<EditorialSource[]> {
  const cached = indexes.get(lang);
  if (cached) return cached;
  const url = new URL(`/data/rag-${lang}.json`, request.url);
  const pending = (env.ASSETS ? env.ASSETS.fetch(url) : fetch(url))
    .then(async (response) => {
      if (!response.ok) throw new Error("Index unavailable");
      const documents: unknown = await response.json();
      if (!Array.isArray(documents) || !documents.length) throw new Error("Index unavailable");
      return documents as EditorialSource[];
    })
    .catch(() => {
      indexes.delete(lang);
      return [];
    });
  indexes.set(lang, pending);
  return pending;
}

function isTurn(value: unknown): value is ChatTurn {
  if (!value || typeof value !== "object") return false;
  const { role, text } = value as Partial<ChatTurn>;
  return (role === "user" || role === "assistant") && typeof text === "string" && Boolean(text.trim());
}

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  if (!env.GROQ_API_KEY) return json({ error: "Assistant unavailable" }, 503);

  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 24000) return json({ error: "Request too large" }, 413);
    payload = JSON.parse(raw);
  } catch {
    return json({ error: "Invalid request" }, 400);
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return json({ error: "Invalid request" }, 400);
  }
  const { message, lang: requestedLanguage, history: sentHistory } = payload as Record<string, unknown>;
  const query = typeof message === "string" ? message.trim() : "";
  if (!query || query.length > MAX_QUERY_LENGTH) return json({ error: "Invalid question" }, 400);

  const lang = ASSISTANT_LOCALES.find((locale) => locale === requestedLanguage) ?? "es";
  const history = Array.isArray(sentHistory) ? sentHistory.slice(-4).filter(isTurn) : [];
  const previousQuery = history.findLast(({ role }) => role === "user")?.text.slice(0, 500);
  const documents = await loadIndex(request, env, lang);
  let sources = rankDocuments(query, documents, 4);
  if (!sources.length && previousQuery) sources = rankDocuments(previousQuery, documents, 4);
  if (!sources.length && lang !== "es") {
    const spanishDocuments = await loadIndex(request, env, "es");
    sources = rankDocuments(spanishSearchTerms(query), spanishDocuments, 4);
    if (!sources.length && previousQuery) sources = rankDocuments(spanishSearchTerms(previousQuery), spanishDocuments, 4);
  }
  const references = sources.map(({ title, excerpt }, index) =>
    `[${index + 1}] ${title}: ${excerpt?.slice(0, 450) ?? ""}`,
  ).join("\n");

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      signal: AbortSignal.timeout(12000),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        reasoning_effort: "low",
        max_completion_tokens: 1000,
        messages: [
          { role: "system", content: `${instruction}\nIdioma: ${languageNames[lang]}.\nReferencias de RRYP:\n${references || "Ninguna referencia encontrada."}` },
          ...history.map(({ role, text }) => ({ role, content: text.trim().slice(0, MAX_QUERY_LENGTH) })),
          { role: "user", content: query },
        ],
      }),
    });
    if (!response.ok) return json({ error: "Assistant unavailable" }, 502);

    const data = await response.json() as { choices?: { message?: { content?: unknown } }[] };
    const content = data.choices?.[0]?.message?.content;
    const reply = typeof content === "string" ? content.replace(/\u00b7/g, ",").trim() : "";
    if (!reply) return json({ error: "Empty reply" }, 502);

    return json({
      reply,
      provider: "Groq GPT-OSS 120B",
      sources: sources.map(({ title, url, kind, lang: sourceLanguage }) => ({ title, url, kind, lang: sourceLanguage })),
    });
  } catch {
    return json({ error: "Assistant unavailable" }, 502);
  }
};
