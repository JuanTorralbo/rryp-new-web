interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

function json(body: Record<string, unknown>, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function field(body: Record<string, unknown>, key: string) {
  const value = body[key];
  return typeof value === "string" ? value.trim() : "";
}

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  let data: unknown;
  try {
    data = await request.json();
  } catch {
    return json({ error: "Invalid JSON payload" }, 400);
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return json({ error: "Invalid JSON payload" }, 400);
  }

  const body = data as Record<string, unknown>;
  if (field(body, "website")) return json({ ok: true }, 200);

  const name = field(body, "name");
  const email = field(body, "email");
  const phone = field(body, "phone");
  const country = field(body, "country");
  const message = field(body, "message");

  if (
    body.consent !== true || !name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    name.length > 160 || email.length > 254 || phone.length > 60 || country.length > 100 || message.length > 5000
  ) {
    return json({ error: "Missing or invalid required fields" }, 400);
  }

  if (!env.RESEND_API_KEY) {
    return json({ ok: false, fallback: true, error: "Email provider not configured" }, 503);
  }

  const details = [
    `Nombre: ${name}`,
    `Email: ${email}`,
    ...(phone ? [`Teléfono: ${phone}`] : []),
    ...(country ? [`País: ${country}`] : []),
  ];

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL || "RRYP Global Web <noreply@rrypglobal.com>",
        to: [env.CONTACT_TO_EMAIL || "info@rrypglobal.com"],
        reply_to: email,
        subject: "[RRYP Global Web] Nueva consulta",
        text: [...details, "", "Mensaje:", message].join("\n"),
      }),
    });

    if (response.ok) return json({ ok: true }, 200);
  } catch {
    return json({ ok: false, fallback: true, error: "Email provider unavailable" }, 502);
  }

  return json({ ok: false, fallback: true, error: "Email provider unavailable" }, 502);
};
