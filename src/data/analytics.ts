/**
 * Medición de Google (Analytics 4 + Google Ads), siempre supeditada al
 * consentimiento del gestor de cookies (window.RRYP_CONSENT).
 *
 * Los dos identificadores son los que rrypglobal.com usa hoy en WordPress
 * (Site Kit): la etiqueta de Google GT-55BQQMD y la cuenta de Ads
 * AW-315405986. Mantenerlos evita perder el histórico y las conversiones al
 * migrar. Se pueden sustituir sin tocar código con las variables de build
 * PUBLIC_GOOGLE_TAG_ID y PUBLIC_GOOGLE_ADS_ID (una cadena vacía desactiva).
 *
 * Vite solo sustituye import.meta.env.PUBLIC_* cuando se escribe literal.
 */

function pick(value: string | undefined, fallback: string): string {
  return typeof value === "string" ? value.trim() : fallback;
}

/** Eventos que envía la web. Son los que se marcan como "evento clave" en GA4. */
export type LeadEvent =
  | "generate_lead" // formulario enviado de verdad (respuesta correcta del servidor)
  | "contact" // el mismo envío con el nombre que usaba Site Kit en WordPress, para no romper el histórico
  | "click_phone"
  | "click_whatsapp"
  | "click_email"
  | "click_calendly"
  | "ai_question" // pregunta enviada al asistente Legal Intelligence
  | "ai_booking_click" // clic en la tarjeta de reserva que propone el asistente
  | "search"; // búsqueda en el buscador global (evento recomendado de GA4, no es evento clave)

export const ANALYTICS = {
  googleTagId: pick(import.meta.env.PUBLIC_GOOGLE_TAG_ID, "GT-55BQQMD"),
  adsId: pick(import.meta.env.PUBLIC_GOOGLE_ADS_ID, "AW-315405986"),
  /**
   * Conversiones de Google Ads por evento, en formato "AW-XXXXXXXXX/etiqueta".
   * Vacío = la conversión se importa desde GA4 (lo recomendado). Solo hace falta
   * rellenarlo si en Ads se crea una conversión de tipo "sitio web" con etiqueta propia.
   */
  adsConversions: {
    generate_lead: pick(import.meta.env.PUBLIC_GOOGLE_ADS_LEAD_LABEL, ""),
    click_phone: pick(import.meta.env.PUBLIC_GOOGLE_ADS_PHONE_LABEL, ""),
    click_whatsapp: pick(import.meta.env.PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL, ""),
    click_calendly: pick(import.meta.env.PUBLIC_GOOGLE_ADS_CALENDLY_LABEL, ""),
  } as Partial<Record<LeadEvent, string>>,
} as const;
