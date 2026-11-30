import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { extendLocalizedAlternates } from "./localized-alternates.mjs";

export function walkHtml(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return walkHtml(fullPath);
    return entry.name.endsWith(".html") ? [fullPath] : [];
  });
}

export function pageMetadata(html) {
  const head = html.split("</head>", 1)[0];
  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const noindex = /<meta name="robots" content="[^"]*\bnoindex\b/.test(head);
  const alternates = new Map(Array.from(
    head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g),
    ([, language, href]) => [language, href],
  ));
  const updated = head.match(/<meta property="article:modified_time" content="([^"]+)"/)?.[1];
  return { canonical, noindex, alternates, updated };
}

const escapeXml = (value) => value.replace(/[<>&"']/g, (character) => ({
  "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;",
}[character]));

/** Rutas fr y ar de las traducciones de Sanity (vacío sin SANITY_PROJECT_ID). */
async function sanityRoutes() {
  const { loadEnv } = await import("vite");
  const env = { ...loadEnv("production", process.cwd(), "SANITY_"), ...process.env };
  if (!env.SANITY_PROJECT_ID) return {};
  const { fetchSanityContent, sanityMigratedRoutes } = await import("../src/data/sanity-client.ts");
  const existing = JSON.parse(fs.readFileSync(new URL("../src/data/locale-migration/paths.json", import.meta.url), "utf8"));
  return sanityMigratedRoutes(await fetchSanityContent(env), existing);
}

export default function sitemap() {
  return {
    name: "rryp:sitemap",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const directory = fileURLToPath(dir);
        const allPages = walkHtml(directory).sort()
          .map((file) => ({ file, ...pageMetadata(fs.readFileSync(file, "utf8")) }));
        const pages = allPages.filter(({ canonical, noindex }) => canonical && !noindex);
        const noindexed = new Set(allPages.filter(({ canonical, noindex }) => canonical && noindex).map(({ canonical }) => canonical));
        extendLocalizedAlternates(pages, await sanityRoutes(), noindexed);
        const entries = pages.map(({ canonical, alternates, updated }) => [
          "  <url>",
          `    <loc>${escapeXml(canonical)}</loc>`,
          ...(updated ? [`    <lastmod>${escapeXml(updated)}</lastmod>`] : []),
          ...Array.from(alternates, ([language, href]) =>
            `    <xhtml:link rel="alternate" hreflang="${escapeXml(language)}" href="${escapeXml(href)}"/>`),
          "  </url>",
        ].join("\n"));
        fs.writeFileSync(path.join(directory, "sitemap.xml"), [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
          ...entries,
          "</urlset>",
          "",
        ].join("\n"));
        logger.info(`sitemap.xml: ${pages.length} URLs indexables`);
      },
    },
  };
}
