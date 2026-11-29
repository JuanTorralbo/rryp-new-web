import paths from "./locale-migration/paths.json";

export const MIGRATED_LOCALES = {
  fr: { code: "FR", native: "Français" },
  ar: { code: "AR", native: "العربية" },
} as const;

export type MigratedLocale = keyof typeof MIGRATED_LOCALES;

export function migratedRoute(locale: MigratedLocale, spanishPath: string): string | undefined {
  return (paths[locale] as Record<string, string>)[spanishPath];
}

export function migratedLanguageLinks(spanishPath: string) {
  return (Object.keys(MIGRATED_LOCALES) as MigratedLocale[]).map((locale) => ({
    locale,
    ...MIGRATED_LOCALES[locale],
    href: migratedRoute(locale, spanishPath) ?? `/${locale}/`,
  }));
}

export interface MigratedPage {
  lang: MigratedLocale;
  path: string;
  es: string;
  wp: string;
  kind: "page" | "category" | "author" | "post";
  title: string;
  heading: string;
  description: string;
  html: string;
  author?: string;
}

export function migratedStaticPaths(pages: MigratedPage[]) {
  return pages.map((page) => ({
    params: { route: decodeURIComponent(page.path.slice(4, -1)) || undefined },
    props: { page },
  }));
}
