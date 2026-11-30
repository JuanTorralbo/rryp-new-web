/**
 * Diálogo de reservas (se carga al pulsar un enlace #reserva-…).
 * Mismo lenguaje visual que el buscador y los menús de la web: panel oscuro, radio suave,
 * filo dorado fino y fondo desenfocado. Habla con /api/booking sin cambiar su contrato.
 */
import bookingCss from "../styles/booking.css?inline";
import { BOOKING_COPY, type BookingCopy, type BookingKind } from "../data/booking-copy";

const docLang = (document.documentElement.lang || "es").slice(0, 2).toLowerCase();
const lang = BOOKING_COPY[docLang] ? docLang : "en";
const copy: BookingCopy = BOOKING_COPY[lang];
const rtl = document.documentElement.dir === "rtl";

type Method = "card" | "bizum" | "transfer";
interface State {
  kind: BookingKind;
  id: string;
  slots: number[];
  month: Date;
  day: string | null;
  startsAt: number | null;
  method: Method;
  step: 0 | 1 | 2;
}

let root: HTMLElement | null = null;
let panel: HTMLElement;
let body: HTMLElement;
let state: State;
let lastFocus: HTMLElement | null = null;

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(lang === "ar" ? "ar" : lang, o);

function build() {
  if (root) return;
  const style = document.createElement("style");
  style.textContent = bookingCss;
  document.head.appendChild(style);
  root = document.createElement("div");
  root.className = "rryp-booking";
  root.hidden = true;
  root.dir = rtl ? "rtl" : "ltr";
  root.innerHTML = `
    <div class="bk-backdrop" data-bk-close></div>
    <div class="bk-panel" role="dialog" aria-modal="true" aria-labelledby="bk-title">
      <header class="bk-head">
        <div>
          <p class="bk-eyebrow">${esc(copy.eyebrow)}</p>
          <h2 class="bk-title" id="bk-title"></h2>
          <p class="bk-meta"></p>
        </div>
        <button type="button" class="bk-close" data-bk-close aria-label="${esc(copy.close)}"><kbd>Esc</kbd><span>${esc(copy.close)}</span></button>
      </header>
      <ol class="bk-steps"></ol>
      <div class="bk-body"></div>
    </div>`;
  document.body.appendChild(root);
  panel = root.querySelector(".bk-panel")!;
  body = root.querySelector(".bk-body")!;
  root.querySelectorAll("[data-bk-close]").forEach((el) => el.addEventListener("click", close));
  root.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") trapFocus(e);
  });
}

function trapFocus(e: KeyboardEvent) {
  const items = [...panel.querySelectorAll<HTMLElement>("button:not([disabled]), input, a[href]")].filter((el) => el.offsetParent !== null);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

export function openBooking(kind: BookingKind) {
  build();
  lastFocus = document.activeElement as HTMLElement | null;
  state = { kind, id: crypto.randomUUID(), slots: [], month: new Date(), day: null, startsAt: null, method: "card", step: kind === "legal" ? 1 : 0 };
  root!.querySelector(".bk-title")!.textContent = copy.titles[kind];
  root!.querySelector(".bk-meta")!.textContent = copy.meta[kind];
  root!.hidden = false;
  document.documentElement.classList.add("bk-lock");
  requestAnimationFrame(() => root!.classList.add("is-open"));
  if (kind === "legal") render();
  else void loadSlots();
}

function close() {
  if (!root || root.hidden) return;
  root.classList.remove("is-open");
  root.hidden = true;
  document.documentElement.classList.remove("bk-lock");
  if (/^#reserva-/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  lastFocus?.focus?.();
}

function renderSteps() {
  const steps = root!.querySelector(".bk-steps")!;
  const labels = state.kind === "legal" ? [copy.steps[1], copy.steps[2]] : copy.steps;
  const current = state.kind === "legal" ? state.step - 1 : state.step;
  steps.innerHTML = labels
    .map((l, i) => `<li class="${i === current ? "is-current" : i < current ? "is-done" : ""}"><span>${i + 1}</span>${esc(l)}</li>`)
    .join("");
}

async function loadSlots(message = "") {
  body.innerHTML = `<p class="bk-loading">${esc(copy.loading)}</p>`;
  renderSteps();
  try {
    const response = await fetch(`/api/booking?kind=${state.kind}`);
    if (!response.ok) throw new Error();
    const { slots } = (await response.json()) as { slots: number[] };
    state.slots = slots.filter((t) => t * 1000 > Date.now()).sort((a, b) => a - b);
    if (state.slots.length) state.month = new Date(state.slots[0] * 1000);
    state.day = null;
    state.startsAt = null;
    render(message);
  } catch {
    body.innerHTML = `<p class="bk-alert">${esc(copy.error)}</p>`;
  }
}

function render(message = "") {
  renderSteps();
  if (state.step === 0) renderCalendar(message);
  else if (state.step === 1) renderDetails(message);
}

function renderCalendar(message: string) {
  if (!state.slots.length) {
    body.innerHTML = `<p class="bk-alert">${esc(copy.unavailable)}</p>`;
    return;
  }
  const dates = state.slots.map((t) => new Date(t * 1000));
  const days = new Set(dates.map(dayKey));
  const m = state.month;
  const first = new Date(m.getFullYear(), m.getMonth(), 1);
  const count = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
  const firstSlot = dates[0];
  const lastSlot = dates[dates.length - 1];
  const canPrev = first > new Date(firstSlot.getFullYear(), firstSlot.getMonth(), 1);
  const canNext = new Date(m.getFullYear(), m.getMonth() + 1, 1) <= lastSlot;
  const weekdays = Array.from({ length: 7 }, (_, i) => fmt({ weekday: "short" }).format(new Date(2024, 0, 1 + i)));
  let grid = weekdays.map((w) => `<span class="bk-wd" aria-hidden="true">${esc(w)}</span>`).join("");
  for (let n = 1; n <= count; n++) {
    const date = new Date(m.getFullYear(), m.getMonth(), n);
    const key = dayKey(date);
    const open = days.has(key);
    const style = n === 1 ? ` style="grid-column-start:${((date.getDay() + 6) % 7) + 1}"` : "";
    grid += `<button type="button" class="bk-day" data-day="${key}"${style} ${open ? "" : "disabled"} aria-pressed="${state.day === key}" aria-label="${esc(fmt({ dateStyle: "full" }).format(date))}">${n}</button>`;
  }
  const times = state.day
    ? dates
        .filter((d) => dayKey(d) === state.day)
        .map(
          (d) =>
            `<button type="button" class="bk-time" data-time="${d.getTime() / 1000}" aria-pressed="${state.startsAt === d.getTime() / 1000}">${esc(fmt({ hour: "2-digit", minute: "2-digit" }).format(d))}</button>`,
        )
        .join("")
    : "";
  body.innerHTML = `
    ${message ? `<p class="bk-alert">${esc(message)}</p>` : ""}
    <div class="bk-cal">
      <div class="bk-cal-head">
        <button type="button" class="bk-nav" data-month="-1" aria-label="${esc(copy.prevMonth)}" ${canPrev ? "" : "disabled"}>‹</button>
        <h3>${esc(fmt({ month: "long", year: "numeric" }).format(first))}</h3>
        <button type="button" class="bk-nav" data-month="1" aria-label="${esc(copy.nextMonth)}" ${canNext ? "" : "disabled"}>›</button>
      </div>
      <div class="bk-grid" role="group" aria-label="${esc(copy.day)}">${grid}</div>
    </div>
    <section class="bk-times" ${state.day ? "" : "hidden"}>
      <h3 class="bk-label">${esc(copy.time)}</h3>
      <p class="bk-hint">${esc(copy.timezone.replace("{tz}", tz))}</p>
      <div class="bk-chips">${times}</div>
    </section>
    <div class="bk-actions">
      <button type="button" class="btn btn--lime btn--compact" data-next ${state.startsAt ? "" : "disabled"}>${esc(copy.next)}</button>
    </div>`;
  body.querySelectorAll<HTMLButtonElement>("[data-month]").forEach((b) =>
    b.addEventListener("click", () => {
      state.month = new Date(m.getFullYear(), m.getMonth() + Number(b.dataset.month), 1);
      renderCalendar("");
    }),
  );
  body.querySelectorAll<HTMLButtonElement>(".bk-day").forEach((b) =>
    b.addEventListener("click", () => {
      state.day = b.dataset.day!;
      state.startsAt = null;
      renderCalendar("");
      body.querySelector<HTMLButtonElement>(".bk-time")?.focus();
    }),
  );
  body.querySelectorAll<HTMLButtonElement>(".bk-time").forEach((b) =>
    b.addEventListener("click", () => {
      state.startsAt = Number(b.dataset.time);
      renderCalendar("");
      body.querySelector<HTMLButtonElement>("[data-next]")?.focus();
    }),
  );
  body.querySelector("[data-next]")?.addEventListener("click", () => {
    state.step = 1;
    render();
  });
}

function summary() {
  if (!state.startsAt) return `<p class="bk-note">${esc(copy.legalNote)}</p>`;
  const d = new Date(state.startsAt * 1000);
  return `<p class="bk-when"><span>${esc(fmt({ dateStyle: "full" }).format(d))}</span><strong>${esc(
    fmt({ hour: "2-digit", minute: "2-digit" }).format(d),
  )}</strong></p>`;
}

function renderDetails(message: string) {
  const paid = state.kind !== "initial";
  const methods = (["card", "bizum", "transfer"] as Method[])
    .map(
      (m) => `<label class="bk-method"><input type="radio" name="method" value="${m}" ${state.method === m ? "checked" : ""}>
        <span><strong>${esc(copy.methods[m][0])}</strong><small>${esc(copy.methods[m][1])}</small></span></label>`,
    )
    .join("");
  body.innerHTML = `
    ${message ? `<p class="bk-alert">${esc(message)}</p>` : ""}
    ${summary()}
    <form class="bk-form" novalidate>
      <label class="bk-field"><span>${esc(copy.name)}</span><input name="name" autocomplete="name" maxlength="160" required></label>
      <label class="bk-field"><span>${esc(copy.email)}</span><input name="email" type="email" autocomplete="email" maxlength="254" required dir="ltr"></label>
      <label class="bk-field"><span>${esc(copy.language)}</span><input name="language" maxlength="100" value="${esc(new Intl.DisplayNames([lang], { type: "language" }).of(lang) ?? "")}"><small>${esc(copy.languageHint)}</small></label>
      ${paid ? `<fieldset class="bk-methods"><legend>${esc(copy.method)}</legend>${methods}</fieldset>` : ""}
      <div class="bk-actions">
        ${state.kind !== "legal" ? `<button type="button" class="bk-back" data-back>${esc(copy.back)}</button>` : ""}
        <button type="submit" class="btn btn--lime btn--compact">${esc(paid && state.method !== "transfer" ? copy.pay : copy.submit)}</button>
      </div>
    </form>`;
  const form = body.querySelector<HTMLFormElement>("form")!;
  form.querySelectorAll<HTMLInputElement>("[name=method]").forEach((r) =>
    r.addEventListener("change", () => {
      state.method = r.value as Method;
      form.querySelector<HTMLButtonElement>("[type=submit]")!.textContent = state.method !== "transfer" ? copy.pay : copy.submit;
    }),
  );
  body.querySelector("[data-back]")?.addEventListener("click", () => {
    state.step = 0;
    render();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    void submit(new FormData(form), form.querySelector<HTMLButtonElement>("[type=submit]")!);
  });
  form.querySelector<HTMLInputElement>("[name=name]")?.focus();
}

async function submit(data: FormData, button: HTMLButtonElement) {
  button.disabled = true;
  try {
    const response = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: state.kind,
        id: state.id,
        name: data.get("name"),
        email: data.get("email"),
        language: data.get("language"),
        ...(state.startsAt ? { startsAt: state.startsAt } : {}),
        ...(state.kind !== "initial" ? { method: state.method } : {}),
      }),
    });
    if (response.status === 409 && state.kind !== "legal") {
      state.step = 0;
      await loadSlots(copy.taken);
      return;
    }
    if (!response.ok) throw new Error();
    const result = await response.json();
    if (result.gateway && result.fields) {
      const bank = document.createElement("form");
      bank.method = "post";
      bank.action = result.gateway;
      for (const [name, value] of Object.entries(result.fields)) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = String(value);
        bank.append(input);
      }
      document.body.append(bank);
      bank.submit();
      return;
    }
    if (result.checkout) {
      location.assign(result.checkout);
      return;
    }
    window.dispatchEvent(new CustomEvent("rryp:lead", { detail: { method: `booking_${state.kind}` } }));
    renderDone(result.payment);
  } catch {
    button.disabled = false;
    renderDetailsAlert(copy.error);
  }
}

function renderDetailsAlert(message: string) {
  const existing = body.querySelector(".bk-alert");
  if (existing) existing.textContent = message;
  else body.insertAdjacentHTML("afterbegin", `<p class="bk-alert">${esc(message)}</p>`);
}

function renderDone(payment?: { iban: string; holder: string; reference: string; euros: number }) {
  state.step = 2;
  renderSteps();
  const initial = state.kind === "initial";
  const rows = payment
    ? [
        [copy.holder, payment.holder],
        ["IBAN", payment.iban],
        [copy.amount, `${payment.euros} €`],
        [copy.reference, payment.reference],
      ]
    : [];
  body.innerHTML = `
    <div class="bk-done">
      <span class="bk-check" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>
      <h3>${esc(initial ? copy.confirmTitle : copy.requestTitle)}</h3>
      ${summary()}
      <p>${esc(initial ? copy.confirm : copy.request)}</p>
      <p class="bk-id">${esc(copy.bookingId)}: <code dir="ltr">${esc(state.id.slice(0, 8).toUpperCase())}</code></p>
    </div>
    ${
      rows.length
        ? `<section class="bk-transfer"><h3 class="bk-label">${esc(copy.transferTitle)}</h3><dl>${rows
            .map(
              ([k, v]) =>
                `<div><dt>${esc(k)}</dt><dd dir="ltr"><span>${esc(v)}</span><button type="button" class="bk-copy" data-copy="${esc(v)}">${esc(copy.copy)}</button></dd></div>`,
            )
            .join("")}</dl><p class="bk-hint">${esc(copy.transferNote)}</p></section>`
        : ""
    }
    <div class="bk-actions"><button type="button" class="btn btn--outline-dark btn--compact" data-done>${esc(copy.close)}</button></div>`;
  body.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((b) =>
    b.addEventListener("click", () => {
      void navigator.clipboard?.writeText(b.dataset.copy || "").then(() => {
        b.textContent = copy.copied;
        setTimeout(() => (b.textContent = copy.copy), 1600);
      });
    }),
  );
  body.querySelector("[data-done]")?.addEventListener("click", close);
}
