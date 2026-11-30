import type { APIRoute } from "astro";
import { CATEGORY_ARCHIVES } from "../data/archives";
import { getLocalizedPosts } from "../data/blog";
import { FIRM } from "../data/firm";
import { VISIBLE_CASES, WP_SPECIALTIES } from "../data/wp";
import { GLOSSARY_TERMS, getGlossaryText } from "../data/glossary";
import { LOCALES, LOCALE_LABELS, localizedPath } from "../i18n";

const link = (title: string, path: string) => `- [${title.replace(/[\[\]]/g, "")}](${new URL(path, FIRM.siteUrl).href})`;

export const GET: APIRoute = () => {
  const lines = [
    "# RRYP Global | Índice editorial",
    "",
    "> Enlaces a las páginas originales de RRYP Global, organizados por especialidad y edición.",
    "",
    link("Datos de la firma, contacto y recursos jurídicos", "/llms.txt"),
    "",
    "## Especialidades",
    ...WP_SPECIALTIES.map(({ title, slug }) => link(title, `/es/especialidades/${slug}/`)),
    "",
    "## Casos representativos",
    ...VISIBLE_CASES.map(({ title, slug }) => link(title, `/es/casos/${slug}/`)),
    "",
    "## Diccionario jurídico",
    ...GLOSSARY_TERMS.map(({ slug }) => {
      const text = getGlossaryText(slug, "es");
      return `${link(text.term, `/es/diccionario-juridico/${slug}/`)}: ${text.definition}`;
    }),
    "",
    "## Temas editoriales",
    ...CATEGORY_ARCHIVES.map(([path, title]) => link(title, `/category/${path}/`)),
    ...LOCALES.flatMap((locale) => [
      "", `## Legal Intelligence | ${LOCALE_LABELS[locale].native}`,
      link("Legal Intelligence", localizedPath(locale, "legal-intelligence")),
      ...getLocalizedPosts(locale).map(({ title, url }) => link(title, url)),
    ]),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
