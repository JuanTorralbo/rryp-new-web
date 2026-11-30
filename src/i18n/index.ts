import { DEFAULT_LOCALE, isLocale, type Locale } from "./config";
import es from "./locales/es.json";
import en from "./locales/en.json";
import de from "./locales/de.json";
import pt from "./locales/pt.json";
import ru from "./locales/ru.json";
import zh from "./locales/zh.json";
import fr from "./locales/fr.json";
import ar from "./locales/ar.json";

/**
 * Contrato estricto de traduccion:
 * TypeScript impide compilar si falta una sola clave en cualquiera de los 6 idiomas.
 */
export type SiteDictionary = typeof es;

const DICTIONARIES: Record<Locale, SiteDictionary> = {
  es,
  en,
  de,
  pt,
  ru,
  zh,
  fr,
  ar,
};

export function getDictionary(locale: string | undefined): SiteDictionary {
  if (isLocale(locale)) {
    return DICTIONARIES[locale];
  }
  return DICTIONARIES[DEFAULT_LOCALE];
}

export {
  LOCALES,
  ROUTED_LOCALES,
  PATH_MAPPED_LOCALES,
  DEFAULT_LOCALE,
  LOCALE_LABELS,
  isLocale,
  isRoutedLocale,
  isPathMappedLocale,
  localizedPath,
  spanishPath,
  type Locale,
  type RoutedLocale,
  type PathMappedLocale,
} from "./config";
