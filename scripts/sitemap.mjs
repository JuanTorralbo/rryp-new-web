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

export default function sitemap() {
  return {
    name: "rryp:sitemap",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const directory = fileURLToPath(dir);
        const pages = walkHtml(directory).sort()
          .map((file) => ({ file, ...pageMetadata(fs.readFileSync(file, "utf8")) }))
          .filter(({ canonical, noindex }) => canonical && !noindex);
        extendLocalizedAlternates(pages);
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
