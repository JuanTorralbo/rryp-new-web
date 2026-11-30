import fs from "node:fs";

const origin = "https://rrypglobal.com";
const alternateTag = /<link rel="alternate" hreflang="[^"]+" href="[^"]+"\s*\/?\s*>/g;
const migratedLink = /(<a\b[^>]*\bdata-migrated-language="([^"]+)"[^>]*>)/g;
const readSnapshot = (name) => JSON.parse(fs.readFileSync(new URL(`../src/data/locale-migration/${name}.json`, import.meta.url), "utf8"));

function applyGroup(index, alternates) {
  const tags = Array.from(alternates, ([language, href]) =>
    `<link rel="alternate" hreflang="${language}" href="${href}">`,
  ).join("");
  for (const url of new Set(alternates.values())) {
    const page = index.get(url);
    if (!page) throw new Error(`Migration alternate missing: ${url}`);
    page.alternates = alternates;
    const html = fs.readFileSync(page.file, "utf8");
    const end = html.indexOf("</head>");
    const body = html.slice(end).replace(migratedLink, (tag, _, locale) => {
      const destination = alternates.get(locale);
      return destination ? tag.replace(/href="[^"]+"/, `href="${new URL(destination).pathname}"`) : tag;
    });
    fs.writeFileSync(page.file, html.slice(0, end).replace(alternateTag, "") + tags + body);
  }
}

/**
 * extraPaths: rutas fr y ar añadidas en el build (traducciones de Sanity), con el mismo formato que paths.json.
 * noindexed: canónicas de páginas que existen pero están en noindex a propósito (no llevan hreflang ni sitemap).
 */
export function extendLocalizedAlternates(pages, extraPaths = {}, noindexed = new Set()) {
  const index = new Map(pages.map((page) => [page.canonical, page]));
  const migratedPaths = readSnapshot("paths");
  for (const [locale, routes] of Object.entries(extraPaths)) {
    migratedPaths[locale] = { ...migratedPaths[locale], ...routes };
  }
  const spanishPaths = new Set(Object.values(migratedPaths).flatMap(Object.keys));
  for (const path of spanishPaths) {
    const spanish = index.get(origin + path);
    if (!spanish && noindexed.has(origin + path)) continue;
    if (!spanish) throw new Error(`Spanish migration counterpart missing: ${path}`);
    const alternates = new Map(spanish.alternates);
    alternates.set("es", spanish.canonical);
    for (const [locale, routes] of Object.entries(migratedPaths)) {
      if (routes[path]) alternates.set(locale, origin + routes[path]);
    }
    if (!alternates.has("x-default")) alternates.set("x-default", spanish.canonical);
    applyGroup(index, alternates);
  }
  for (const pair of readSnapshot("secondary")) {
    applyGroup(index, new Map(Object.entries(pair).map(([locale, route]) => [locale, origin + route])));
  }
}
