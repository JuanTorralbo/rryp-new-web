import type { APIRoute } from "astro";
import { getLocalizedPosts } from "../../data/blog";
import { getLocalizedCase, getLocalizedSpecialty, WP_CASES, WP_SPECIALTIES } from "../../data/wp";
import { localizedPath } from "../../i18n/config";
import { ASSISTANT_LOCALES, type AssistantLocale } from "../../i18n/assistant-locales";
import type { MigratedPage } from "../../data/localized-routes";
import frenchPages from "../../data/locale-migration/fr.json";
import arabicPages from "../../data/locale-migration/ar.json";
import type { EditorialSource } from "../../lib/document-search";

export function getStaticPaths() {
  return ASSISTANT_LOCALES.map((lang) => ({ params: { lang }, props: { lang } }));
}

function migratedSources(pages: MigratedPage[]): EditorialSource[] {
  const sources: EditorialSource[] = [];
  for (const page of pages) {
    const kind = page.es.startsWith("/es/legal-intelligence/") && page.es !== "/es/legal-intelligence/"
      ? "article"
      : page.es.startsWith("/es/casos/")
        ? "case"
        : page.es.startsWith("/es/especialidades/")
          ? "specialty"
          : undefined;
    if (!kind || page.es === "/es/casos/") continue;
    sources.push({ kind, lang: page.lang, title: page.heading, excerpt: page.description, url: page.path });
  }
  return sources;
}

export const GET: APIRoute<{ lang: AssistantLocale }> = ({ props: { lang } }) => {
  if (lang === "fr" || lang === "ar") {
    return Response.json(migratedSources((lang === "fr" ? frenchPages : arabicPages) as MigratedPage[]));
  }

  const articles: EditorialSource[] = getLocalizedPosts(lang).map(({ title, excerpt, category, url }) => ({
    kind: "article", lang, title, excerpt, category, url,
  }));
  const cases: EditorialSource[] = WP_CASES
    .map((item) => getLocalizedCase(item, lang))
    .filter(({ isTranslated }) => isTranslated)
    .map(({ title, lead, pillarLabel, slug }) => ({
      kind: "case", lang, title, excerpt: lead, category: pillarLabel, url: localizedPath(lang, `casos/${slug}`),
    }));
  const specialties: EditorialSource[] = WP_SPECIALTIES
    .map((specialty) => getLocalizedSpecialty(specialty, lang))
    .filter(({ isTranslated }) => isTranslated)
    .map(({ title, lead, pillarLabel, slug }) => ({
      kind: "specialty", lang, title, excerpt: lead, category: pillarLabel, url: localizedPath(lang, `especialidades/${slug}`),
    }));
  return Response.json([...articles, ...cases, ...specialties]);
};
