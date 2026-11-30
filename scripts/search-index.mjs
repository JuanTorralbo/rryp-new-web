import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { walkHtml } from "./sitemap.mjs";

/**
 * Índice de búsqueda de texto completo (Pagefind) generado después de la compilación.
 *
 * Indexa el contenido real de cada página (el <main>, sin formularios ni bloques que se
 * repiten en toda la web), la clasifica por tipo (especialidad, caso, artículo, equipo,
 * oficina, recurso, despacho o legal) y añade anclas a los apartados que no las tienen,
 * para que cada resultado pueda llevar directo a la sección donde aparece el término.
 *
 * El índice se descarga solo cuando alguien abre el buscador: no pesa en la carga normal.
 */

const LOCALE_PREFIX = /^\/(es|en|de|pt|ru|zh|fr|ar)\//;
const AREAS = new Set([
  "private-clients",
  "private-wealth",
  "business-disputes",
  "penal-economico-extradicion",
  "abogados-familia-internacional-malaga",
]);
const OFFICES = new Set(["madrid", "malaga", "cordoba"]);
const RESOURCES = new Set([
  "diccionario-juridico",
  "biblioteca-normativa-internacional",
  "instituciones-juridicas-internacionales",
  "legal-intelligence",
]);
/** Foto (miniatura de 96 px) de las fichas de personas, por su ruta española. */
const PORTRAITS = {
  "/es/equipo/mar-gamez/": "mar-gamez",
  "/author/antonio/": "antonio-munoz",
  "/author/gonzalo/": "gonzalo-garcia",
};
export function portraitFor(esPath) {
  const name = PORTRAITS[esPath.replace(/^\/(en|de|pt|ru|zh)\//, "/es/")];
  return name ? `/assets/photos/thumbs/${name}-96w.webp` : null;
}

/** Tipos cuya página principal debe ganar a un artículo que solo la menciona. */
const PRIMARY_KINDS = new Set(["area", "office", "firm", "team", "resource", "case"]);

/** Bloques dentro de <main> que no son contenido propio de la página. */
const IGNORE_ATTR = /\b(?:id="(?:vias-de-entrada|reserva-rryp|triaje-rryp|asistente-ia|rryp-ai-config|rryp-triage-config)"|class="[^"]*\b(?:migrated-consult|migrated-actions|migrated-byline|eco-section|media-strip|doc-share|share-bar|breadcrumb|doc-meta-row|intel-meta|doc-hero-actions|doc-sidebar|doc-cta-card)[^"]*")/;

function decodePath(p) {
  return p
    .split("/")
    .map((segment) => {
      try {
        return decodeURIComponent(segment);
      } catch {
        return segment;
      }
    })
    .join("/");
}

/** Ruta española de origen de cada página francesa y árabe migrada. */
function migratedSources(root) {
  const map = new Map();
  for (const lang of ["fr", "ar"]) {
    const file = path.join(root, "src/data/locale-migration", `${lang}.json`);
    if (!fs.existsSync(file)) continue;
    for (const page of JSON.parse(fs.readFileSync(file, "utf8"))) {
      map.set(decodePath(page.path), { es: decodePath(page.es), kind: page.kind });
    }
  }
  return map;
}

/** Tipo de página a partir de su ruta española. null = no se indexa (listados de categoría). */
export function classify(esPath, { article = false, migratedKind } = {}) {
  if (migratedKind === "category") return null;
  const rest = esPath.replace(LOCALE_PREFIX, "/").replace(/^\/|\/$/g, "");
  if (rest === "") return "firm";
  if (rest.startsWith("category/")) return null;
  if (rest.startsWith("especialidades/") || AREAS.has(rest)) return "area";
  if (rest === "casos" || rest.startsWith("casos/")) return "case";
  if (rest.startsWith("legal-intelligence/")) return "article";
  if (rest.startsWith("equipo/") || rest.startsWith("author/")) return "team";
  if (OFFICES.has(rest)) return "office";
  if (rest.startsWith("diccionario-juridico/")) return "resource";
  if (RESOURCES.has(rest)) return "resource";
  if (rest.startsWith("legal/")) return "legal";
  if (article || migratedKind === "post") return "article";
  return "firm";
}

function textOf(fragment) {
  return fragment
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

export function slugify(text) {
  const slug = text
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64)
    .replace(/-+$/, "");
  return slug || "seccion";
}

/**
 * Da un id a los <h2>/<h3> del contenido que no lo tienen, para que los resultados
 * puedan enlazar al apartado exacto. No cambia nada visible.
 */
export function addHeadingIds(html) {
  const mainStart = html.search(/<main\b/i);
  const mainEnd = html.search(/<\/main>/i);
  if (mainStart < 0 || mainEnd < 0) return html;
  const used = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const main = html.slice(mainStart, mainEnd).replace(/<(h[23])\b([^>]*)>([\s\S]*?)<\/\1>/gi, (whole, tag, attrs, inner) => {
    if (/\sid=/.test(attrs)) return whole;
    const base = slugify(textOf(inner));
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return `<${tag} id="${id}"${attrs}>${inner}</${tag}>`;
  });
  return html.slice(0, mainStart) + main + html.slice(mainEnd);
}

/** Versión de la página que ve el indexador (no se publica). */
export function indexableHtml(html, kind, image = null) {
  let out = html.replace(/<main\b([^>]*)>/i, (_, attrs) =>
    `<main data-pagefind-body data-pagefind-filter="kind:${kind}" data-pagefind-meta="kind:${kind}"${attrs}>` +
    (image ? `<meta data-pagefind-meta="portrait[content]" content="${image}">` : ""),
  );
  out = out.replace(/<(section|div|aside|nav|form|p|ul)\b([^>]*)>/gi, (tag, name, attrs) =>
    name.toLowerCase() === "nav" || name.toLowerCase() === "form" || IGNORE_ATTR.test(attrs)
      ? `<${name} data-pagefind-ignore="all"${attrs}>`
      : tag,
  );
  out = out.replace(/<script\b/gi, '<script data-pagefind-ignore="all"');
  out = out.replace(/<h1\b/i, PRIMARY_KINDS.has(kind) ? '<h1 data-pagefind-meta="title" data-pagefind-weight="10"' : '<h1 data-pagefind-meta="title"');
  return out;
}

/**
 * Vocabulario de la web por idioma, para el corrector del buscador («divorsio» → «divorcio»).
 * Solo palabras que aparecen en el contenido; el chino no lo necesita.
 */
const VOCAB_SIZE = 6000;
const normalizeWord = (word) => word.normalize("NFKD").replace(/\p{Mark}/gu, "").toLowerCase();

export function collectWords(html, vocab) {
  const mainStart = html.search(/<main\b/i);
  const mainEnd = html.search(/<\/main>/i);
  if (mainStart < 0 || mainEnd < 0) return;
  const main = html.slice(mainStart, mainEnd).replace(/<(script|style|nav|form)\b[\s\S]*?<\/\1>/gi, " ");
  for (const word of textOf(main).match(/\p{Letter}{4,24}/gu) ?? []) {
    if (/\p{Script=Han}/u.test(word)) continue;
    const key = normalizeWord(word);
    const entry = vocab.get(key) ?? { count: 0, forms: new Map() };
    entry.count++;
    const form = word;
    entry.forms.set(form, (entry.forms.get(form) || 0) + 1);
    vocab.set(key, entry);
  }
}

export function vocabularyJson(vocab) {
  return [...vocab.values()]
    .filter((entry) => entry.count > 1)
    .sort((a, b) => b.count - a.count)
    .slice(0, VOCAB_SIZE)
    .map((entry) => [...entry.forms.entries()].sort((a, b) => b[1] - a[1])[0][0]);
}

export default function searchIndex() {
  return {
    name: "rryp:search-index",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const distDir = fileURLToPath(dir);
        const root = process.cwd();
        const sources = migratedSources(root);
        const { createIndex, close } = await import("pagefind");
        const { index, errors } = await createIndex({});
        if (!index) throw new Error(`Pagefind no arrancó: ${errors.join("; ")}`);

        const counts = {};
        const vocabularies = new Map();
        let skipped = 0;
        for (const file of walkHtml(distDir)) {
          const rel = path.relative(distDir, file).split(path.sep).join("/");
          if (!rel.endsWith("index.html")) {
            skipped++;
            continue;
          }
          const html = fs.readFileSync(file, "utf8");
          const robots = html.match(/<meta name="robots" content="([^"]*)"/i)?.[1] || "";
          if (/noindex/i.test(robots) || /http-equiv="refresh"/i.test(html) || !/<main\b/i.test(html)) {
            skipped++;
            continue;
          }
          const url = `/${rel.slice(0, -"index.html".length)}`;
          const decoded = decodePath(url);
          const migrated = sources.get(decoded);
          const kind = classify(migrated?.es ?? decoded, {
            article: /<meta property="og:type" content="article"/i.test(html),
            migratedKind: migrated?.kind,
          });
          if (!kind) {
            skipped++;
            continue;
          }
          const withIds = addHeadingIds(html);
          if (withIds !== html) fs.writeFileSync(file, withIds);
          const portrait = kind === "team" ? portraitFor(migrated?.es ?? decoded) : null;
          const result = await index.addHTMLFile({ url, content: indexableHtml(withIds, kind, portrait) });
          if (result.errors?.length) throw new Error(`Pagefind no pudo indexar ${url}: ${result.errors.join("; ")}`);
          counts[kind] = (counts[kind] || 0) + 1;
          const lang = (withIds.match(/<html[^>]*\slang="([a-z]{2})/i)?.[1] || "es").toLowerCase();
          if (lang !== "zh") {
            if (!vocabularies.has(lang)) vocabularies.set(lang, new Map());
            collectWords(withIds, vocabularies.get(lang));
          }
        }

        fs.mkdirSync(path.join(distDir, "data"), { recursive: true });
        for (const [lang, vocab] of vocabularies) {
          fs.writeFileSync(path.join(distDir, "data", `search-vocab-${lang}.json`), JSON.stringify(vocabularyJson(vocab)));
        }

        const written = await index.writeFiles({ outputPath: path.join(distDir, "pagefind") });
        if (written.errors?.length) throw new Error(`Pagefind no pudo escribir el índice: ${written.errors.join("; ")}`);
        await close();
        const total = Object.values(counts).reduce((a, b) => a + b, 0);
        logger.info(
          `Índice de búsqueda: ${total} páginas (${Object.entries(counts)
            .map(([k, n]) => `${k} ${n}`)
            .join(", ")}); ${skipped} fuera del índice`,
        );
      },
    },
  };
}
