/**
 * Posicionamiento Private Wealth Disputes (estudio de cliente ideal, 27 de noviembre de 2026).
 *
 * Reglas que vienen del estudio y que este módulo aplica en toda la web:
 * - Página madre: /[lang]/private-wealth/ (antes «Patrimonio») con los 10 conflictos tipo.
 * - Página para el Representante (family offices, abogados extranjeros, banca privada): /[lang]/family-offices/.
 * - Capa de activos complejos en las páginas de servicio que atienden al cliente ideal.
 * - Fuera de la vista: casos de exoneración de deudas (segunda oportunidad), que quedan en noindex.
 */
import type { Locale } from "../../i18n";
import type { Layer, PwdCopy } from "./types";
import es from "./es";
import en from "./en";
import de from "./de";
import pt from "./pt";
import ru from "./ru";
import zh from "./zh";

export type { PwdCopy, Layer, QA, TextCard, LinkRef, PwdCase, AreaCard } from "./types";

const COPY: Record<Locale, PwdCopy> = { es, en, de, pt, ru, zh };

export function getPwd(lang: Locale): PwdCopy {
  return COPY[lang] ?? COPY.en;
}

/** Ruta de la página para family offices y abogados extranjeros (sin idioma). */
export const FAMILY_OFFICES_SLUG = "family-offices";

/**
 * Casos que contradicen el estudio (segunda oportunidad / exoneración de deudas).
 * Siguen publicados para no romper enlaces, pero salen de listados, relacionados, sitemap y buscadores.
 */
export const HIDDEN_CASE_SLUGS: ReadonlySet<string> = new Set([
  "exoneracion-de-deuda-en-concurso-de-acreedores-con-dimension-internacional",
  "exoneracion-de-deudas-a-matrimonio-extranjero-en-espana-tras-la-crisis-del-covid",
  "exoneracion-de-deuda-de-emprendedor-tras-el-fracaso-de-su-proyecto",
]);

/** true si una ruta española (/es/casos/<slug>/) es uno de los casos ocultos; sirve para sus traducciones fr y ar. */
export function isHiddenCasePath(spanishPath: string): boolean {
  const slug = spanishPath.match(/^\/es\/casos\/([^/]+)\/$/)?.[1];
  return slug ? HIDDEN_CASE_SLUGS.has(slug) : false;
}

/** Especialidades que se quedan publicadas pero salen de menús y de la página madre. */
export const HIDDEN_SPECIALTY_SLUGS: ReadonlySet<string> = new Set(["insolvencia-internacional"]);

/** Experiencia representativa de la página madre (casos reales de la firma, sin exoneración). */
export const PWD_FEATURED_CASES = [
  "impugnacion-de-testamento-de-elevado-patrimonio-otorgado-en-espana-por-causante-extranjero",
  "localizacion-en-espana-de-testamento-otorgado-por-ciudadano-argentino",
  "liquidacion-internacional-de-gananciales-por-importe-superior-a-4-000-000e",
  "liquidacion-de-bienes-conyugales-en-estados-unidos-y-espana",
  "liquidacion-de-gananciales-con-bienes-en-francia-y-espana",
  "divorcio-internacional-con-patrimonio-digital-y-criptoactivos",
  "reduccion-sustancial-de-pension-compensatoria-en-asunto-de-alta-complejidad-patrimonial",
  "querella-por-estafa-millonaria-en-dos-paises",
] as const;

/** Páginas de servicio que atienden al cliente ideal, en el orden de la página madre. */
export const PWD_SERVICE_SLUGS = [
  "sucesiones-internacionales",
  "divorcio-internacional",
  "liquidacion-bienes-conyugales",
  "custodia-internacional",
  "sustraccion-menores",
  "litigios-internacionales",
] as const;

const LAYER_BY_SPECIALTY: Record<string, keyof PwdCopy["layers"]> = {
  "divorcio-internacional": "divorce",
  "divorcio-internacional-malaga": "divorce",
  "liquidacion-bienes-conyugales": "maritalAssets",
  "custodia-internacional": "custody",
  "custodia-internacional-malaga": "custody",
  "sustraccion-menores": "abduction",
  "sucesiones-internacionales": "succession",
  "litigios-internacionales": "litigation",
  "litigios-internacionales-malaga": "litigation",
  "penal-economico-malaga": "economicCrime",
};

/** Capa de activos complejos de una especialidad, o undefined si no la lleva. */
export function getSpecialtyLayer(slug: string, lang: Locale): Layer | undefined {
  const key = LAYER_BY_SPECIALTY[slug];
  return key ? getPwd(lang).layers[key] : undefined;
}
