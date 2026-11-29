interface TurnstileApi {
  render(container: HTMLElement, options: Record<string, unknown>): string;
  reset(id?: string): void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
    __rrypTurnstileReady?: () => void;
  }
}

/**
 * Cloudflare Turnstile en modo "interaction-only": el script solo se descarga
 * cuando la persona empieza a usar el formulario (no pesa en la carga de la página)
 * y normalmente resuelve la verificación sin mostrar nada.
 */
function createTurnstile(form: HTMLFormElement) {
  const siteKey = form.dataset.turnstileSitekey;
  const box = document.getElementById("footer-turnstile");
  if (!siteKey || !box) return null;

  let widgetId: string | undefined;
  let token = "";
  let loading: Promise<void> | null = null;
  let waiters: Array<(value: string) => void> = [];

  const settle = (value: string) => {
    token = value;
    waiters.forEach((resolve) => resolve(value));
    waiters = [];
  };

  const load = () => {
    if (loading) return loading;
    loading = new Promise<void>((resolve, reject) => {
      window.__rrypTurnstileReady = () => resolve();
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__rrypTurnstileReady";
      script.async = true;
      script.onerror = () => reject(new Error("turnstile"));
      document.head.appendChild(script);
    }).then(() => {
      if (!window.turnstile) return;
      widgetId = window.turnstile.render(box, {
        sitekey: siteKey,
        action: "contact",
        appearance: "interaction-only",
        theme: "dark",
        language: document.documentElement.lang || "auto",
        callback: (value: string) => settle(value),
        "expired-callback": () => { token = ""; },
        "error-callback": () => settle(""),
        "before-interactive-callback": () => box.classList.add("is-visible"),
        "after-interactive-callback": () => box.classList.remove("is-visible"),
      });
    }).catch(() => settle(""));
    return loading;
  };

  const warm = () => { void load(); };
  form.addEventListener("focusin", warm, { once: true });
  form.addEventListener("pointerdown", warm, { once: true });

  return {
    async token(): Promise<string> {
      await load();
      if (token) return token;
      const limit = box.classList.contains("is-visible") ? 120000 : 15000;
      return new Promise<string>((resolve) => {
        const timer = window.setTimeout(() => resolve(""), limit);
        waiters.push((value) => { window.clearTimeout(timer); resolve(value); });
      });
    },
    reset() {
      token = "";
      if (window.turnstile && widgetId !== undefined) window.turnstile.reset(widgetId);
    },
  };
}

function initIntakeForm() {
  const form = document.getElementById("footer-intake-form") as HTMLFormElement | null;
  const fb = document.getElementById("footer-form-feedback");
  const directBox = document.getElementById("footer-form-direct");
  if (!form || !fb) return;

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const turnstile = createTurnstile(form);
  const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (submitBtn?.disabled) return;
    const name = document.getElementById("f-name") as HTMLInputElement | null;
    const email = document.getElementById("f-email") as HTMLInputElement | null;
    const phone = document.getElementById("f-phone") as HTMLInputElement | null;
    const country = document.getElementById("f-country") as HTMLInputElement | null;
    const website = document.getElementById("f-website") as HTMLInputElement | null;
    const msg = document.getElementById("f-message") as HTMLTextAreaElement | null;
    const consent = document.getElementById("f-consent") as HTMLInputElement | null;
    if (!name || !email || !msg || !consent) return;

    [name, email, msg, consent].forEach((el) => el.removeAttribute("aria-invalid"));
    if (directBox) directBox.hidden = true;

    if (!name.value.trim() || !email.value.trim() || !msg.value.trim() || !consent.checked) {
      let firstBad: HTMLElement | null = null;
      if (!name.value.trim()) {
        name.setAttribute("aria-invalid", "true");
        firstBad = firstBad || name;
      }
      if (!email.value.trim()) {
        email.setAttribute("aria-invalid", "true");
        firstBad = firstBad || email;
      }
      if (!msg.value.trim()) {
        msg.setAttribute("aria-invalid", "true");
        firstBad = firstBad || msg;
      }
      if (!consent.checked) {
        consent.setAttribute("aria-invalid", "true");
        firstBad = firstBad || consent;
      }
      fb.textContent = form.getAttribute("data-msg-error") || "";
      if (firstBad) firstBad.focus();
      return;
    }

    if (!emailRe.test(email.value.trim())) {
      email.setAttribute("aria-invalid", "true");
      fb.textContent = form.getAttribute("data-msg-email") || form.getAttribute("data-msg-error") || "";
      email.focus();
      return;
    }

    const payload = {
      name: name.value.trim(),
      email: email.value.trim(),
      phone: phone ? phone.value.trim() : "",
      country: country ? country.value.trim() : "",
      message: msg.value.trim(),
      website: website ? website.value.trim() : "",
      consent: consent.checked,
      turnstileToken: "",
    };

    const summary = [
      "RRYP Global Inquiry",
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      payload.phone ? `Phone: ${payload.phone}` : "",
      payload.country ? `Country: ${payload.country}` : "",
      "",
      payload.message,
    ]
      .filter(Boolean)
      .join("\n");

    let sentViaEdge = false;
    if (submitBtn) submitBtn.disabled = true;
    try {
      if (turnstile) payload.turnstileToken = await turnstile.token();
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
        sentViaEdge = Boolean(data.ok);
      }
    } catch {
      sentViaEdge = false;
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      turnstile?.reset();
    }

    if (sentViaEdge) {
      fb.textContent = form.dataset.msgSuccess || "";
      // Lo recoge la medición (solo con consentimiento): envío confirmado por el servidor.
      window.dispatchEvent(new CustomEvent("rryp:lead", { detail: { method: "form" } }));
      form.reset();
      return;
    }

    fb.textContent = form.dataset.msgDirect || "";
    if (directBox) {
      const mailHref =
        `${form.dataset.email}?subject=${encodeURIComponent("RRYP Global")}` +
        `&body=${encodeURIComponent(summary)}`;
      const waHref = form.dataset.whatsapp || "";

      directBox.innerHTML = "";
      const links = document.createElement("div");
      links.className = "footer-form-direct-links";

      const aMail = document.createElement("a");
      aMail.href = mailHref;
      aMail.className = "btn btn--outline-dark btn--compact";
      aMail.textContent = form.getAttribute("data-btn-email") || "Email";

      const aWa = document.createElement("a");
      aWa.href = waHref;
      aWa.target = "_blank";
      aWa.rel = "noopener noreferrer";
      aWa.className = "btn btn--outline-dark btn--compact";
      aWa.textContent = form.getAttribute("data-btn-wa") || "WhatsApp";

      links.appendChild(aMail);
      links.appendChild(aWa);
      directBox.appendChild(links);
      directBox.hidden = false;
    }
  });
  if (submitBtn) submitBtn.disabled = false;
}

initIntakeForm();

export {};
