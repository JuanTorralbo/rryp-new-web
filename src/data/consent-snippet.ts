/**
 * Se ejecuta en el <head> antes del primer pintado: si no hay consentimiento guardado,
 * marca <html class="cc-pending"> para que el banner de cookies se dibuje desde el
 * primer render (sin esperar al JS, así no se convierte en un LCP tardío).
 * cookie-consent.ts retira la clase al inicializarse. Debe usar la misma clave y cookie.
 */
export const CONSENT_PENDING_SNIPPET =
  'try{if(!localStorage.getItem("rryp_cookie_consent_v1")&&!/(?:^|;\\s*)rryp_consent=/.test(document.cookie))document.documentElement.classList.add("cc-pending")}catch(e){document.documentElement.classList.add("cc-pending")}';
