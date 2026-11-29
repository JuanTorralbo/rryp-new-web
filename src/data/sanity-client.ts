/**
 * Lectura de Sanity en tiempo de build, sin dependencias: API HTTP de GROQ y un
 * conversor propio de Portable Text a HTML.
 *
 * Sin SANITY_PROJECT_ID devuelve contenido vacío y el build sale idéntico al de
 * los JSON de src/data/wp. Con él, cualquier fallo de Sanity rompe el build a
 * propósito: Cloudflare Pages conserva entonces el despliegue anterior en vez
 * de publicar una web a la que le faltan artículos.
 *
 * Sitemap, RSS, índices de búsqueda y llms.txt se generan en el build a partir de
 * las páginas, así que los artículos de Sanity aparecen en todos ellos sin más.
 * Este archivo no usa import.meta.env para poder importarse también desde
 * scripts de Node (hreflang de las ediciones francesa y árabe).
 */

export const SANITY_LOCALES = ["es", "en", "de", "pt", "ru", "zh", "fr", "ar"] as const;
export type SanityLocale = (typeof SANITY_LOCALES)[number];
export type SanityPillar = "private-clients" | "private-wealth" | "business-disputes";

export interface SanityEnv {
  SANITY_PROJECT_ID?: string;
  SANITY_DATASET?: string;
  SANITY_API_READ_TOKEN?: string;
}

export interface TocEntry {
  id: string;
  text: string;
}

/** Artículo en español (base) con el mismo formato que src/data/wp/articles.json. */
export interface SanityBaseArticle {
  slug: string;
  title: string;
  date: string;
  author: string;
  pillar: SanityPillar;
  category: string;
  excerpt: string;
  readingMin: number;
  toc: TocEntry[];
  html: string;
}

/** Traducción de un artículo base (se enlaza por el slug en español). */
export interface SanityTranslation {
  lang: Exclude<SanityLocale, "es">;
  baseSlug: string;
  /** Slug propio de la traducción: las ediciones fr y ar usan URLs en su idioma. */
  slug: string;
  author: string;
  title: string;
  excerpt: string;
  category: string;
  toc: TocEntry[];
  html: string;
}

export interface SanityContent {
  enabled: boolean;
  articles: SanityBaseArticle[];
  translations: SanityTranslation[];
}

const EMPTY: SanityContent = { enabled: false, articles: [], translations: [] };

const API_VERSION = "2025-02-19";

const QUERY = `*[_type == "legalArticle" && editorialStatus == "published" && !(_id in path("drafts.**")) && defined(slug.current)]{
  _id, language, pillar, title, "slug": slug.current, translationOf, author, category, publishedAt, excerpt, body
}`;

interface RawDoc {
  _id: string;
  language?: string;
  pillar?: string;
  title?: string;
  slug?: string;
  translationOf?: string;
  author?: string;
  category?: string;
  publishedAt?: string;
  excerpt?: string;
  body?: PtBlock[];
}

const PILLARS: SanityPillar[] = ["private-clients", "private-wealth", "business-disputes"];
const SPANISH_PILLAR_LABEL: Record<SanityPillar, string> = {
  "private-clients": "Clientes privados",
  "private-wealth": "Patrimonio",
  "business-disputes": "Empresa y litigios",
};

/* ------------------------------------------------------------------ */
/* Portable Text -> HTML                                                */
/* ------------------------------------------------------------------ */

interface PtSpan {
  _type: "span";
  text?: string;
  marks?: string[];
}
interface PtMarkDef {
  _key: string;
  _type: string;
  href?: string;
}
interface PtBlock {
  _type: string;
  style?: string;
  listItem?: "bullet" | "number";
  level?: number;
  children?: PtSpan[];
  markDefs?: PtMarkDef[];
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function slugifyHeading(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\u0400-\u04ff\u0600-\u06ff\u4e00-\u9fff]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 56)
    .replace(/-+$/g, "");
}

function safeHref(href: string | undefined): string | null {
  if (!href) return null;
  const h = href.trim();
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(h)) return h;
  return null;
}

const DECORATORS: Record<string, [string, string]> = {
  strong: ["<strong>", "</strong>"],
  em: ["<em>", "</em>"],
  underline: ["<u>", "</u>"],
  "strike-through": ["<s>", "</s>"],
  code: ["<code>", "</code>"],
};

function renderSpans(block: PtBlock): string {
  const defs = new Map((block.markDefs || []).map((d) => [d._key, d]));
  return (block.children || [])
    .map((span) => {
      let html = escapeHtml(span.text || "").replace(/\n/g, "<br />");
      for (const mark of span.marks || []) {
        const deco = DECORATORS[mark];
        if (deco) {
          html = deco[0] + html + deco[1];
          continue;
        }
        const def = defs.get(mark);
        const href = def?._type === "link" ? safeHref(def.href) : null;
        if (href) {
          const external = /^https?:/i.test(href) && !/^https?:\/\/(www\.)?rrypglobal\.com/i.test(href);
          html = `<a href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${html}</a>`;
        }
      }
      return html;
    })
    .join("");
}

const plainText = (block: PtBlock) => (block.children || []).map((c) => c.text || "").join("");

export function portableTextToHtml(blocks: PtBlock[] = []): { html: string; toc: TocEntry[]; words: number } {
  const out: string[] = [];
  const toc: TocEntry[] = [];
  const usedIds = new Set<string>();
  const listStack: Array<"ul" | "ol"> = [];
  let words = 0;

  const closeListsTo = (depth: number) => {
    while (listStack.length > depth) out.push(`</li></${listStack.pop()}>`);
  };

  for (const block of blocks) {
    if (block._type !== "block") continue;
    const text = plainText(block);
    words += text.split(/\s+/).filter(Boolean).length;
    const inner = renderSpans(block);

    if (block.listItem) {
      const tag = block.listItem === "number" ? "ol" : "ul";
      const level = Math.max(1, block.level || 1);
      if (listStack.length < level) {
        while (listStack.length < level) {
          out.push(`<${tag}><li>`);
          listStack.push(tag);
        }
      } else {
        closeListsTo(level);
        if (listStack[level - 1] !== tag) {
          closeListsTo(level - 1);
          out.push(`<${tag}><li>`);
          listStack.push(tag);
        } else {
          out.push("</li><li>");
        }
      }
      out.push(inner);
      continue;
    }
    closeListsTo(0);

    const style = block.style || "normal";
    if (/^h[2-4]$/.test(style)) {
      let id = slugifyHeading(text) || "seccion";
      let n = 2;
      while (usedIds.has(id)) id = `${slugifyHeading(text)}-${n++}`;
      usedIds.add(id);
      if (style === "h2") toc.push({ id, text });
      out.push(`<${style} id="${id}">${inner}</${style}>`);
    } else if (style === "blockquote") {
      out.push(`<blockquote><p>${inner}</p></blockquote>`);
    } else if (inner.trim()) {
      out.push(`<p>${inner}</p>`);
    }
  }
  closeListsTo(0);
  return { html: out.join(""), toc, words };
}

/* ------------------------------------------------------------------ */
/* Carga                                                                */
/* ------------------------------------------------------------------ */

const isLocale = (v: unknown): v is SanityLocale => SANITY_LOCALES.includes(v as SanityLocale);
const isPillar = (v: unknown): v is SanityPillar => PILLARS.includes(v as SanityPillar);

const cache = new Map<string, Promise<SanityContent>>();

/** Una sola consulta por build aunque la pidan varias páginas o scripts. */
export function fetchSanityContent(env: SanityEnv): Promise<SanityContent> {
  const key = [env.SANITY_PROJECT_ID, env.SANITY_DATASET, env.SANITY_API_READ_TOKEN].map((v) => (v || "").trim()).join("|");
  let pending = cache.get(key);
  if (!pending) {
    pending = loadSanityContent(env);
    cache.set(key, pending);
  }
  return pending;
}

async function loadSanityContent(env: SanityEnv): Promise<SanityContent> {
  const projectId = (env.SANITY_PROJECT_ID || "").trim();
  if (!projectId) return EMPTY;
  if (!/^[a-z0-9-]+$/i.test(projectId)) throw new Error(`[sanity] SANITY_PROJECT_ID no válido: "${projectId}"`);
  const dataset = (env.SANITY_DATASET || "production").trim();
  const token = (env.SANITY_API_READ_TOKEN || "").trim();

  // Con token se usa la API directa (dataset privado); sin token, la CDN pública.
  const host = token ? "api.sanity.io" : "apicdn.sanity.io";
  const url = `https://${projectId}.${host}/v${API_VERSION}/data/query/${encodeURIComponent(dataset)}?query=${encodeURIComponent(QUERY)}&perspective=published`;
  const res = await fetch(url, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`[sanity] La consulta a Sanity respondió HTTP ${res.status}`);
  const docs = ((await res.json()) as { result?: RawDoc[] }).result || [];

  const articles: SanityBaseArticle[] = [];
  const translations: SanityTranslation[] = [];
  const problems: string[] = [];

  for (const d of docs) {
    const where = `${d._id} (${d.slug || "sin slug"})`;
    if (!isLocale(d.language)) {
      problems.push(`${where}: idioma no válido`);
      continue;
    }
    if (!d.title || !d.excerpt || !d.slug) {
      problems.push(`${where}: falta título, resumen o slug`);
      continue;
    }
    const body = portableTextToHtml(d.body);
    if (!body.html) {
      problems.push(`${where}: el contenido está vacío`);
      continue;
    }

    if (d.language === "es") {
      if (!isPillar(d.pillar)) {
        problems.push(`${where}: pilar no válido`);
        continue;
      }
      articles.push({
        slug: d.slug,
        title: d.title.trim(),
        date: (d.publishedAt || "").slice(0, 10),
        author: (d.author || "RRYP Global").trim(),
        pillar: d.pillar,
        category: (d.category || "").trim() || SPANISH_PILLAR_LABEL[d.pillar],
        excerpt: d.excerpt.trim(),
        readingMin: Math.max(1, Math.ceil(body.words / 200)),
        toc: body.toc,
        html: body.html,
      });
    } else {
      const baseSlug = (d.translationOf || "").trim();
      if (!baseSlug) {
        problems.push(`${where}: una traducción necesita "Traducción de" (slug del artículo en español)`);
        continue;
      }
      translations.push({
        lang: d.language,
        baseSlug,
        slug: d.slug,
        author: (d.author || "RRYP Global").trim(),
        title: d.title.trim(),
        excerpt: d.excerpt.trim(),
        category: (d.category || "").trim(),
        toc: body.toc,
        html: body.html,
      });
    }
  }

  const bases = new Set(articles.map(({ slug }) => slug));
  const orphans = translations.filter(({ baseSlug }) => !bases.has(baseSlug));
  const seen = new Set<string>();
  for (const { lang, baseSlug } of translations) {
    if (seen.has(`${lang}:${baseSlug}`)) problems.push(`${baseSlug}: hay dos traducciones publicadas en "${lang}"`);
    seen.add(`${lang}:${baseSlug}`);
  }
  if (orphans.length) {
    problems.push(...orphans.map(({ lang, baseSlug }) => `traducción (${lang}) de "${baseSlug}": no existe un artículo en español publicado con ese slug`));
  }
  if (problems.length) {
    throw new Error(`[sanity] Hay artículos publicados con datos incompletos:\n  - ${problems.join("\n  - ")}`);
  }

  articles.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return { enabled: true, articles, translations };
}

/* ------------------------------------------------------------------ */
/* Ediciones francesa y árabe                                           */
/* ------------------------------------------------------------------ */

export type SanityMigratedLocale = "fr" | "ar";
export type RouteMap = Record<SanityMigratedLocale, Record<string, string>>;

export const spanishArticlePath = (slug: string) => `/es/legal-intelligence/${slug}/`;

/**
 * Rutas de las traducciones fr y ar de Sanity: si el artículo ya tenía edición
 * francesa o árabe (paths.json) se conserva su URL; si no, /fr/<slug>/ o /ar/<slug>/.
 */
export function sanityMigratedRoutes(content: SanityContent, existing: Partial<RouteMap>): RouteMap {
  const routes: RouteMap = { fr: {}, ar: {} };
  for (const tr of content.translations) {
    if (tr.lang !== "fr" && tr.lang !== "ar") continue;
    const es = spanishArticlePath(tr.baseSlug);
    routes[tr.lang][es] = existing[tr.lang]?.[es] ?? `/${tr.lang}/${encodeURIComponent(tr.slug)}/`;
  }
  return routes;
}
