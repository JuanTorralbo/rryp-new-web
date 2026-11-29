/**
 * Páginas de las ediciones francesa y árabe: las migradas de WordPress
 * (locale-migration/*.json) más las traducciones fr y ar publicadas en Sanity.
 * Una traducción de un artículo que ya tenía edición sustituye su contenido y
 * conserva la URL; una nueva se añade. Sin Sanity, son exactamente los JSON.
 */
import frenchPages from "./locale-migration/fr.json";
import arabicPages from "./locale-migration/ar.json";
import { FIRM } from "./firm";
import { migratedRoute, type MigratedLocale, type MigratedPage } from "./localized-routes";
import { SANITY } from "./sanity";
import { spanishArticlePath } from "./sanity-client";

function withSanity(lang: MigratedLocale, base: MigratedPage[]): MigratedPage[] {
  const translations = SANITY.translations.filter((tr) => tr.lang === lang);
  if (translations.length === 0) return base;
  const pages = [...base];
  for (const tr of translations) {
    const es = spanishArticlePath(tr.baseSlug);
    const path = migratedRoute(lang, es)!;
    const page: MigratedPage = {
      lang, path, es, wp: `/${tr.baseSlug}/`, kind: "post",
      title: `${tr.title} - ${FIRM.brand}`, heading: tr.title, description: tr.excerpt, html: tr.html, author: tr.author,
    };
    const index = pages.findIndex((existing) => existing.path === path);
    if (index >= 0 && pages[index].es !== es) {
      throw new Error(`[sanity] La traducción ${lang} de "${tr.baseSlug}" usa la URL ${path}, que ya pertenece a otra página.`);
    }
    if (index >= 0) pages[index] = page;
    else pages.push(page);
  }
  return pages;
}

export const MIGRATED_PAGES: Record<MigratedLocale, MigratedPage[]> = {
  fr: withSanity("fr", frenchPages as MigratedPage[]),
  ar: withSanity("ar", arabicPages as MigratedPage[]),
};
