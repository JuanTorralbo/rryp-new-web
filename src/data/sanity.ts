/**
 * Contenido de Sanity disponible en el build (solo servidor).
 * Variables: SANITY_PROJECT_ID, SANITY_DATASET (por defecto "production") y,
 * si el dataset es privado, SANITY_API_READ_TOKEN. Sin SANITY_PROJECT_ID no se
 * hace ninguna petición, SANITY.enabled es false y el build es idéntico.
 */
import { fetchSanityContent, type SanityTranslation } from "./sanity-client";

const env = import.meta.env as unknown as Record<string, string | undefined>;

export const SANITY = await fetchSanityContent({
  SANITY_PROJECT_ID: env.SANITY_PROJECT_ID ?? process.env.SANITY_PROJECT_ID,
  SANITY_DATASET: env.SANITY_DATASET ?? process.env.SANITY_DATASET,
  SANITY_API_READ_TOKEN: env.SANITY_API_READ_TOKEN ?? process.env.SANITY_API_READ_TOKEN,
});

export function sanityTranslations(lang: SanityTranslation["lang"]): SanityTranslation[] {
  return SANITY.translations.filter((tr) => tr.lang === lang);
}
