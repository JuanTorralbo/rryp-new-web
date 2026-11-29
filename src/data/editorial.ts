import { FIRM } from "./firm";
import { localizedPath, type Locale } from "../i18n/config";
import metadata from "./wp/article-metadata.json";
import { SANITY } from "./sanity";

export const ORGANIZATION_ID = `${FIRM.siteUrl}/#organization`;
export const MAR_GAMEZ_ID = `${FIRM.siteUrl}/es/equipo/mar-gamez/#person`;

export const EDITORIAL_AUTHORS = [
  { slug: "rryp-global", name: FIRM.brand, description: "Análisis publicados por el equipo editorial de RRYP Global sobre familia, patrimonio y empresa internacional." },
  { slug: "antonio", name: "Antonio Muñoz", description: "Publicaciones de Antonio Muñoz, abogado de RRYP Global, sobre litigios y práctica jurídica." },
  { slug: "gonzalo", name: "Gonzalo García", description: "Publicaciones de Gonzalo García en RRYP Legal Intelligence." },
] as const;

export function articleAuthor(name: string, lang: Locale) {
  if (name === "Mar Gámez") {
    return {
      "@type": "Person", "@id": MAR_GAMEZ_ID, name: "Mar Gámez Ramírez",
      url: `${FIRM.siteUrl}${localizedPath(lang, "equipo/mar-gamez")}`,
    };
  }
  const author = EDITORIAL_AUTHORS.find((entry) => entry.name === name);
  const url = author ? `${FIRM.siteUrl}/author/${author.slug}/` : undefined;
  if (name === FIRM.brand) {
    return { "@type": "Organization", "@id": ORGANIZATION_ID, name, url };
  }
  return { "@type": "Person", "@id": url ? `${url}#person` : undefined, name, url };
}

interface ArticleMetadata {
  published: string;
  updated?: string;
  title?: string;
  description?: string;
  reviewedByMar?: boolean;
}

const SANITY_ARTICLES = new Map(SANITY.articles.map((article) => [article.slug, article]));

export function getEditorialMetadata(slug: string): ArticleMetadata | undefined {
  const source = (metadata as Record<string, ArticleMetadata | undefined>)[slug];
  const fromSanity = SANITY_ARTICLES.get(slug);
  // En Sanity manda lo publicado allí: fecha, titular y resumen (la revisión de Mar se conserva).
  if (fromSanity) return { published: fromSanity.date, reviewedByMar: source?.reviewedByMar };
  return source;
}

export const LEGAL_RESOURCES = {
  library: "/biblioteca-normativa-internacional/",
  institutions: "/instituciones-juridicas-internacionales/",
} as const;
