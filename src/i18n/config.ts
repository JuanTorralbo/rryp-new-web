import migratedPaths from "../data/locale-migration/paths.json";

/** Los 8 idiomas de la web. */
export const LOCALES = ["es", "en", "de", "pt", "ru", "zh", "fr", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

/**
 * Idiomas servidos por las rutas `src/pages/[lang]/…` (direcciones con el slug español).
 * Francés y árabe usan las mismas plantillas, pero conservan las direcciones traducidas
 * de la web anterior (`src/pages/fr/[...route].astro` y `src/pages/ar/[...route].astro`),
 * para no perder su posicionamiento ni necesitar redirecciones.
 */
export const ROUTED_LOCALES = ["es", "en", "de", "pt", "ru", "zh"] as const;
export type RoutedLocale = (typeof ROUTED_LOCALES)[number];
export const PATH_MAPPED_LOCALES = ["fr", "ar"] as const;
export type PathMappedLocale = (typeof PATH_MAPPED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_LABELS: Record<Locale, { code: string; native: string; og: string; dir: "ltr" | "rtl" }> = {
  es: { code: "ES", native: "Español", og: "es_ES", dir: "ltr" },
  en: { code: "EN", native: "English", og: "en_GB", dir: "ltr" },
  de: { code: "DE", native: "Deutsch", og: "de_DE", dir: "ltr" },
  pt: { code: "PT", native: "Português", og: "pt_PT", dir: "ltr" },
  ru: { code: "RU", native: "Русский", og: "ru_RU", dir: "ltr" },
  zh: { code: "ZH", native: "中文", og: "zh_CN", dir: "ltr" },
  fr: { code: "FR", native: "Français", og: "fr_FR", dir: "ltr" },
  ar: { code: "AR", native: "العربية", og: "ar_AR", dir: "rtl" },
};

export function isLocale(value: string | undefined): value is Locale {
  return Boolean(value && (LOCALES as readonly string[]).includes(value));
}

export function isRoutedLocale(value: string | undefined): value is RoutedLocale {
  return Boolean(value && (ROUTED_LOCALES as readonly string[]).includes(value));
}

export function isPathMappedLocale(value: string | undefined): value is PathMappedLocale {
  return Boolean(value && (PATH_MAPPED_LOCALES as readonly string[]).includes(value));
}

/** Ruta española → ruta traducida (fr, ar). Se amplía con las traducciones publicadas en Sanity. */
const PATH_MAPS: Record<PathMappedLocale, Record<string, string>> = {
  fr: { ...(migratedPaths as Record<string, Record<string, string>>).fr },
  ar: { ...(migratedPaths as Record<string, Record<string, string>>).ar },
};

export function extendPathMap(locale: PathMappedLocale, entries: Record<string, string>) {
  Object.assign(PATH_MAPS[locale], entries);
}

/** Ruta española equivalente a un slug de plantilla ("" es la portada). */
export function spanishPath(slug = ""): string {
  const clean = slug.replace(/^\/+|\/+$/g, "");
  return clean ? `/es/${clean}/` : "/";
}

export function localizedPath(locale: Locale, slug = ""): string {
  const clean = slug.replace(/^\/+|\/+$/g, "");
  if (isPathMappedLocale(locale)) {
    const map = PATH_MAPS[locale];
    return map[spanishPath(clean)] ?? map[`/${clean}/`] ?? (clean ? `/${locale}/${clean}/` : `/${locale}/`);
  }
  return clean ? `/${locale}/${clean}/` : locale === "es" ? "/" : `/${locale}/`;
}
