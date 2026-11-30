/**
 * Google tag (GA4 + Google Ads) diferido por consentimiento, con Consent Mode v2.
 *
 * - Antes de consentir no se descarga nada de Google ni se escribe ninguna cookie:
 *   solo queda preparado el estado de Consent Mode en "denied".
 * - gtag.js se descarga cuando la persona acepta Estadísticas o Marketing (y en las
 *   visitas siguientes, si ya lo aceptó), siempre después de la carga y en un momento
 *   ocioso, para no competir con el contenido principal.
 * - Si retira el consentimiento, Consent Mode vuelve a "denied" y se borran las
 *   cookies _ga y _gcl de este dominio.
 * - Mide el formulario enviado (generate_lead y contact) y los clics en teléfono,
 *   WhatsApp, email y Calendly. Los eventos solo se envían con consentimiento.
 */

import { ANALYTICS, type LeadEvent } from "../data/analytics";
import type { ConsentState } from "./cookie-consent";

type GtagArgs = [string, ...unknown[]];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: GtagArgs) => void;
  }
  interface WindowEventMap {
    "rryp:consent": CustomEvent<ConsentState>;
    "rryp:lead": CustomEvent<{ method?: string }>;
    "rryp:search": CustomEvent<{ term: string; results: number }>;
    "rryp:ai": CustomEvent<{ action: "question" | "booking"; route?: string; generated?: boolean }>;
  }
}

const { googleTagId, adsId, adsConversions } = ANALYTICS;

function linkLocation(a: Element) {
  if (a.closest(".rryp-search")) return "search";
  if (a.closest("header")) return "header";
  if (a.closest("footer")) return "footer";
  if (a.closest(".rryp-whatsapp-fixed, .rryp-social-rail, .consult-popover, .cookie-dialog")) return "widget";
  if (a.closest("main")) return "main";
  return "page";
}

function initAnalytics() {
  if (!googleTagId && !adsId) return;
  // Copias de prueba (*.pages.dev, localhost): no se mide, para no mezclar visitas internas con las reales.
  if (!/(^|\.)rrypglobal\.com$/.test(location.hostname)) return;

  window.dataLayer = window.dataLayer || [];
  // gtag necesita recibir el objeto `arguments`, no un array.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  } as (...args: GtagArgs) => void;
  const gtag = window.gtag;

  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    personalization_storage: "denied",
    functionality_storage: "granted",
    security_storage: "granted",
  });
  gtag("set", "ads_data_redaction", true);

  let loaded = false;
  let current: ConsentState | null = null;
  const measuring = () => Boolean(current && (current.statistics || current.marketing));

  const loadTag = () => {
    if (loaded) return;
    loaded = true;
    gtag("js", new Date());
    if (googleTagId) gtag("config", googleTagId);
    if (adsId && adsId !== googleTagId) gtag("config", adsId);
    const primary = googleTagId || adsId;
    const inject = () => {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primary)}`;
      document.head.appendChild(script);
    };
    const whenIdle = () =>
      typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(inject, { timeout: 3000 }) : setTimeout(inject, 1);
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
  };

  const clearGoogleCookies = () => {
    const host = location.hostname;
    const domains = ["", host, "." + host.split(".").slice(-2).join(".")];
    document.cookie.split(";").forEach((cookie) => {
      const name = cookie.split("=")[0].trim();
      if (!/^(_ga|_gid|_gat|_gcl|_gac)/.test(name)) return;
      domains.forEach((domain) => {
        document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
      });
    });
  };

  const applyConsent = (state: ConsentState) => {
    const wasMeasuring = measuring();
    current = state;
    gtag("consent", "update", {
      analytics_storage: state.statistics ? "granted" : "denied",
      ad_storage: state.marketing ? "granted" : "denied",
      ad_user_data: state.marketing ? "granted" : "denied",
      ad_personalization: state.marketing ? "granted" : "denied",
      personalization_storage: state.preferences ? "granted" : "denied",
    });
    gtag("set", "ads_data_redaction", !state.marketing);
    if (measuring()) loadTag();
    else if (wasMeasuring) clearGoogleCookies();
  };

  const send = (name: LeadEvent, params: Record<string, unknown> = {}) => {
    if (!measuring()) return;
    gtag("event", name, params);
    const sendTo = adsConversions[name];
    if (sendTo && current?.marketing) gtag("event", "conversion", { send_to: sendTo });
  };

  if (window.RRYP_CONSENT) applyConsent(window.RRYP_CONSENT);
  window.addEventListener("rryp:consent", (event) => applyConsent(event.detail));

  // Clics de contacto directo (delegado: cabecera, pie, widgets y contenido).
  document.addEventListener(
    "click",
    (event) => {
      const a = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const where = linkLocation(a);
      if (href.startsWith("tel:")) send("click_phone", { method: "phone", link_location: where });
      else if (href.startsWith("mailto:")) send("click_email", { method: "email", link_location: where });
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//.test(href))
        send("click_whatsapp", { method: "whatsapp", link_location: where });
      else if (/^https:\/\/calendly\.com\//.test(href)) {
        const slug = href.replace(/^https:\/\/calendly\.com\//, "").split(/[?#]/)[0];
        send("click_calendly", { method: "calendly", calendly_event: slug, link_location: where });
      }
    },
    { capture: true, passive: true },
  );

  // Búsquedas en el buscador global (search-ui.ts la emite cuando el usuario deja de escribir).
  window.addEventListener("rryp:search", (event) => {
    const { term, results } = event.detail || { term: "", results: 0 };
    if (term) send("search", { search_term: term, search_results: results });
  });

  // Asistente Legal Intelligence: preguntas y clics en la tarjeta de reserva que propone.
  window.addEventListener("rryp:ai", (event) => {
    const d = event.detail;
    if (d?.action === "question") send("ai_question", { method: "ai", ai_generated: Boolean(d.generated) });
    else if (d?.action === "booking") send("ai_booking_click", { method: "ai", ai_route: d.route || "" });
  });

  // Formulario enviado de verdad (contact-intake.ts lo emite solo tras la respuesta correcta del servidor).
  window.addEventListener("rryp:lead", (event) => {
    const method = event.detail?.method || "form";
    send("generate_lead", { method });
    send("contact", { method, event_category: "footer-intake-form" });
  });
}

initAnalytics();
