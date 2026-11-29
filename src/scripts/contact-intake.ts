function initIntakeForm() {
  const form = document.getElementById("footer-intake-form") as HTMLFormElement | null;
  const fb = document.getElementById("footer-form-feedback");
  const directBox = document.getElementById("footer-form-direct");
  if (!form || !fb) return;

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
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
    }

    if (sentViaEdge) {
      fb.textContent = form.dataset.msgSuccess || "";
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
