export function apiJson(body: object, status = 200): Response {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}

type JsonResult =
  | { ok: true; body: Record<string, unknown> }
  | { ok: false; response: Response };

function invalidJson(): JsonResult {
  return { ok: false, response: apiJson({ error: "Invalid JSON object" }, 400) };
}

function tooLarge(): JsonResult {
  return { ok: false, response: apiJson({ error: "Request too large" }, 413) };
}

export async function readJsonObject(request: Request, maxBytes: number): Promise<JsonResult> {
  const mediaType = request.headers.get("Content-Type")?.split(";", 1)[0]?.trim().toLowerCase();
  if (mediaType !== "application/json") {
    return { ok: false, response: apiJson({ error: "Expected application/json" }, 415) };
  }

  if (Number(request.headers.get("Content-Length")) > maxBytes) return tooLarge();
  if (!request.body) return invalidJson();

  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let text = "";

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        void reader.cancel().catch(() => {});
        return tooLarge();
      }
      text += decoder.decode(value, { stream: true });
    }

    const data: unknown = JSON.parse(text + decoder.decode());
    if (!data || typeof data !== "object" || Array.isArray(data)) return invalidJson();
    return { ok: true, body: data as Record<string, unknown> };
  } catch {
    void reader.cancel().catch(() => {});
    return invalidJson();
  } finally {
    reader.releaseLock();
  }
}
