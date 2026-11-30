import rawPosts from "./blog-posts.json";
import rawTranslations from "./blog-translations.json";
import { WP_ARTICLES, extractSlugFromUrl, hasLocalizedArticle } from "./wp";
import { getDictionary, localizedPath } from "../i18n";
import { SANITY } from "./sanity";
import type { Locale } from "../i18n/config";

export type PillarId = "private-clients" | "private-wealth" | "business-disputes" | "seo-audit";

export interface BlogPost {
  id: number;
  date: string;
  title: string;
  excerpt: string;
  url: string;
  slug: string;
  pillar: PillarId;
  category: string;
}

interface RawPost {
  id: number;
  date: string;
  title: string;
  excerpt: string;
  url: string;
  pillar: PillarId;
  category: string;
}

interface TranslatedEntry {
  t: string;
  e: string;
  c?: string;
}

const ARTICLES_BY_SLUG = new Map(WP_ARTICLES.map((article) => [article.slug, article]));

/** Identificador numérico estable para artículos nuevos de Sanity (no choca con los de WordPress). */
function sanityPostId(slug: string): number {
  let hash = 0;
  for (const character of slug) hash = (Math.imul(hash, 31) + character.codePointAt(0)!) >>> 0;
  return 1_000_000_000 + (hash % 1_000_000_000);
}

/** Listados con Sanity: un slug existente conserva su id y toma los datos de Sanity; uno nuevo se añade. */
function buildPosts(): { posts: RawPost[]; translations: Record<string, Record<string, TranslatedEntry>> } {
  const posts = rawPosts as RawPost[];
  const translations = rawTranslations as unknown as Record<string, Record<string, TranslatedEntry>>;
  if (!SANITY.enabled || SANITY.articles.length === 0) return { posts, translations };

  const bySlug = new Map(posts.map((post) => [extractSlugFromUrl(post.url), post]));
  const ids = new Map<string, number>();
  const updated = new Map<number, RawPost>();
  const added: RawPost[] = [];
  for (const article of SANITY.articles) {
    const existing = bySlug.get(article.slug);
    const id = existing?.id ?? sanityPostId(article.slug);
    ids.set(article.slug, id);
    const post: RawPost = {
      id,
      date: article.date,
      title: article.title,
      excerpt: article.excerpt,
      url: `https://rrypglobal.com/${article.slug}/`,
      pillar: article.pillar,
      category: article.category,
    };
    if (existing) updated.set(id, post);
    else added.push(post);
  }
  const merged = [...added, ...posts.map((post) => updated.get(post.id) ?? post)]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

  const localized: Record<string, Record<string, TranslatedEntry>> = {};
  for (const [lang, entries] of Object.entries(translations)) localized[lang] = { ...entries };
  for (const tr of SANITY.translations) {
    const id = ids.get(tr.baseSlug);
    if (id === undefined) continue;
    localized[tr.lang] = { ...localized[tr.lang], [String(id)]: { t: tr.title, e: tr.excerpt, ...(tr.category ? { c: tr.category } : {}) } };
  }
  return { posts: merged, translations: localized };
}

const { posts: ALL_POSTS, translations: TRANSLATIONS } = buildPosts();

function toLocalPost(post: RawPost, locale: Locale, overrides?: Partial<Pick<BlogPost, "title" | "excerpt" | "category">>): BlogPost {
  const slug = extractSlugFromUrl(post.url);
  const localUrl = localizedPath(locale, `legal-intelligence/${slug}`);
  return {
    ...post,
    slug,
    url: localUrl,
    ...(overrides || {}),
  };
}

/**
 * Devuelve exclusivamente articulos en el idioma solicitado con rutas locales nativas.
 * En /es/ muestra el archivo completo (429 articulos auditados).
 * En /en/, /de/, /pt/, /ru/ y /zh/ devuelve unicamente los articulos traducidos
 * y revisados en ese idioma, garantizando cero fugas de texto en espanol.
 */
export function getLocalizedPosts(locale: Locale, pillar?: PillarId): BlogPost[] {
  let list: BlogPost[];
  if (locale === "es") {
    list = ALL_POSTS.filter((post) => ARTICLES_BY_SLUG.has(extractSlugFromUrl(post.url))).map((post) => toLocalPost(post, "es"));
  } else {
    const langMap = TRANSLATIONS[locale] || {};
    list = ALL_POSTS.filter((post) => Boolean(langMap[String(post.id)]) && hasLocalizedArticle(extractSlugFromUrl(post.url), locale)).map((post) => {
      const tr = langMap[String(post.id)];
      return toLocalPost(post, locale, {
        title: tr.t,
        excerpt: tr.e,
        category: tr.c || getPillarLabel(post.pillar, locale),
      });
    });
  }

  if (pillar) {
    return list.filter((p) => p.pillar === pillar);
  }
  return list;
}

const PILLAR_LABELS: Record<Locale, Record<"private-clients" | "private-wealth" | "business-disputes", string>> = {
  es: {
    "private-clients": "Clientes privados",
    "private-wealth": "Patrimonio",
    "business-disputes": "Empresa y litigios",
  },
  en: {
    "private-clients": "Private Clients",
    "private-wealth": "Private Wealth",
    "business-disputes": "Business Disputes",
  },
  de: {
    "private-clients": "Private Clients",
    "private-wealth": "Private Wealth",
    "business-disputes": "Business Disputes",
  },
  pt: {
    "private-clients": "Clientes privados",
    "private-wealth": "Património",
    "business-disputes": "Empresa e litígios",
  },
  ru: {
    "private-clients": "Частные клиенты",
    "private-wealth": "Частный капитал",
    "business-disputes": "Бизнес и споры",
  },
  zh: {
    "private-clients": "私人客户",
    "private-wealth": "私人财富",
    "business-disputes": "企业与争议",
  },
  fr: {
    "private-clients": "Clients privés",
    "private-wealth": "Patrimoine",
    "business-disputes": "Entreprise et litiges",
  },
  ar: {
    "private-clients": "العملاء الأفراد",
    "private-wealth": "الثروات",
    "business-disputes": "الشركات والنزاعات",
  },
};

export function getPillarLabel(pillar: PillarId, lang: Locale = "en"): string {
  if (pillar === "private-clients" || pillar === "private-wealth" || pillar === "business-disputes") {
    return PILLAR_LABELS[lang]?.[pillar] ?? PILLAR_LABELS.en[pillar];
  }
  return getDictionary(lang).blogFilterSeo;
}
