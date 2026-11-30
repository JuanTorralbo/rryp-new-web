import type { APIRoute } from "astro";
import { getLocalizedPosts } from "../../data/blog";
import { getLocalizedCase, getLocalizedSpecialty, VISIBLE_CASES, WP_SPECIALTIES } from "../../data/wp";
import { localizedPath } from "../../i18n/config";
import { ASSISTANT_LOCALES, type AssistantLocale } from "../../i18n/assistant-locales";
import type { EditorialSource } from "../../lib/document-search";

export function getStaticPaths() {
  return ASSISTANT_LOCALES.map((lang) => ({ params: { lang }, props: { lang } }));
}

export const GET: APIRoute<{ lang: AssistantLocale }> = ({ props: { lang } }) => {
  const articles: EditorialSource[] = getLocalizedPosts(lang).map(({ title, excerpt, category, url }) => ({
    kind: "article", lang, title, excerpt, category, url,
  }));
  const cases: EditorialSource[] = VISIBLE_CASES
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
