#!/usr/bin/env node
/**
 * Post-build technical perfection gate for dist/.
 * Verifies every built HTML page across all 6 locales for:
 *  - 0 broken internal links & 0 broken local assets
 *  - 0 broken hreflang targets
 *  - 0 invalid JSON-LD blocks
 *  - 0 middle dots (U+00B7)
 *  - 0 duplicate HTML id attributes
 *  - 0 <img> missing alt or missing width/height (CLS guard)
 *  - 0 heading hierarchy skips (WCAG 2.2 AA outline)
 *  - 0 search-index JSON files missing
 */

import fs from "node:fs";
import path from "node:path";
import { pageMetadata, walkHtml } from "./sitemap.mjs";

const DIST = path.resolve(process.cwd(), "dist");
const SITE_ORIGIN = "https://rrypglobal.com";

if (!fs.existsSync(DIST)) {
  console.error("ERROR: dist/ does not exist. Run `npm run build` first.");
  process.exit(1);
}

function targetExists(rawUrl) {
  let u = rawUrl.split("#")[0].split("?")[0];
  if (!u || u === "/") return fs.existsSync(path.join(DIST, "index.html"));
  if (u.startsWith(SITE_ORIGIN)) u = u.slice(SITE_ORIGIN.length);
  if (!u.startsWith("/")) return true;
  try {
    u = decodeURIComponent(u);
  } catch {
    // keep raw
  }
  const rel = u.replace(/^\/+/, "");
  const exact = path.join(DIST, rel);
  if (fs.existsSync(exact) && fs.statSync(exact).isFile()) return true;
  const idx = path.join(DIST, rel, "index.html");
  if (fs.existsSync(idx)) return true;
  return false;
}

const htmlFiles = walkHtml(DIST).sort();
let totalBytes = 0;
let brokenLinks = [];
let brokenAssets = [];
let brokenHreflangs = [];
let invalidJsonLd = [];
let middleDots = [];
let duplicateIds = [];
let imgsNoAlt = [];
let imgsNoDim = [];
let headingSkips = [];
const pageIndex = new Map();
const indexingIssues = [];
const redirectIssues = [];

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file);
  const html = fs.readFileSync(file, "utf8");
  totalBytes += Buffer.byteLength(html, "utf8");
  const metadata = pageMetadata(html);
  const expectedPath = "/" + rel.replace(/index\.html$/, "");
  const expectedUrl = SITE_ORIGIN + expectedPath;
  if (!metadata.noindex) {
    if (!metadata.canonical?.startsWith(SITE_ORIGIN + "/") ||
      decodeURIComponent(new URL(metadata.canonical).pathname) !== decodeURIComponent(expectedPath)) {
      indexingIssues.push(`${rel}: canonical ${metadata.canonical}, expected ${expectedUrl}`);
    }
    if (metadata.canonical) pageIndex.set(metadata.canonical, metadata);
  }

  if (html.includes("\u00B7")) {
    middleDots.push(rel);
  }

  // Strip <script> and <style> bodies for structural HTML checks
  const cleanHtml = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");

  // Duplicate IDs
  const seenIds = new Set();
  for (const m of cleanHtml.matchAll(/\bid="([^"]+)"/g)) {
    const id = m[1];
    if (seenIds.has(id)) {
      duplicateIds.push(`${rel}#${id}`);
    }
    seenIds.add(id);
  }

  // <img> alt + width/height checks
  for (const m of cleanHtml.matchAll(/<img\b([^>]*)>/gi)) {
    const attrs = m[1];
    const srcM = attrs.match(/\bsrc="([^"]+)"/i);
    const src = srcM ? srcM[1] : "(no-src)";
    if (!/\balt="/i.test(attrs)) {
      imgsNoAlt.push(`${rel}: ${src}`);
    }
    if (!/\bwidth="/i.test(attrs) || !/\bheight="/i.test(attrs)) {
      imgsNoDim.push(`${rel}: ${src}`);
    }
    if (src.startsWith("/") && !targetExists(src)) {
      brokenAssets.push(`${rel}: ${src}`);
    }
  }

  // Heading hierarchy skips
  const levels = [];
  for (const m of cleanHtml.matchAll(/<h([1-6])\b/gi)) {
    levels.push(parseInt(m[1], 10));
  }
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] > levels[i - 1] + 1) {
      headingSkips.push(`${rel}: h${levels[i - 1]}->h${levels[i]}`);
      break;
    }
  }

  // Check both root-relative and absolute links on the production host.
  for (const [, href] of cleanHtml.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
    const localHref = href.replace(/^https?:\/\/(?:www\.)?rrypglobal\.com(?=\/|$)/i, "");
    if (localHref.startsWith("/") && !localHref.startsWith("//") && !targetExists(localHref)) {
      brokenLinks.push(`${rel} -> ${href}`);
    }
  }

  // JSON-LD validity
  for (const m of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(m[1]);
    } catch (err) {
      invalidJsonLd.push(`${rel}: ${err.message}`);
    }
  }
}

const sitemapPath = path.join(DIST, "sitemap.xml");
const sitemap = new Map();
if (!fs.existsSync(sitemapPath)) {
  indexingIssues.push("Missing sitemap.xml");
} else {
  const xml = fs.readFileSync(sitemapPath, "utf8");
  for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
    if (!loc || sitemap.has(loc)) {
      indexingIssues.push(`Invalid or repeated sitemap URL: ${loc}`);
      continue;
    }
    sitemap.set(loc, new Map(Array.from(
      entry.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g),
      ([, language, href]) => [language, href],
    )));
  }
}

for (const [url, { alternates }] of pageIndex) {
  const declared = sitemap.get(url);
  if (!declared || declared.size !== alternates.size) {
    indexingIssues.push(`${url}: sitemap missing or alternate count differs`);
  }
  const locale = [...alternates].find(([language, href]) => language !== "x-default" && href === url)?.[0];
  if (alternates.size && !locale) brokenHreflangs.push(`${url}: no self-reference`);

  for (const [language, href] of alternates) {
    const target = pageIndex.get(href);
    if (!target || (locale && target.alternates.get(locale) !== url)) {
      brokenHreflangs.push(`${url} -> ${href}: missing, noindex or nonreciprocal`);
    }
    if (language !== "x-default" && target?.alternates.get(language) !== href) {
      brokenHreflangs.push(`${url} -> ${href}: mismatched alternate language ${language}`);
    }
    if (declared?.get(language) !== href) indexingIssues.push(`${url}: sitemap alternate mismatch for ${language}`);
  }
}
for (const url of sitemap.keys()) {
  if (!pageIndex.has(url)) indexingIssues.push(`${url}: sitemap URL has no indexable page`);
}

const redirectLines = fs.readFileSync(path.join(DIST, "_redirects"), "utf8").split("\n");
const redirects = new Map();
let reachedDynamicRules = false;
for (const line of redirectLines) {
  if (!line.startsWith("/")) continue;
  const [source, destination, status] = line.trim().split(/\s+/);
  const dynamic = /\*|(?:^|\/):[a-z]/i.test(source);
  if (!dynamic && reachedDynamicRules) redirectIssues.push(`${source}: static rule listed after a dynamic rule`);
  reachedDynamicRules ||= dynamic;
  if (redirects.has(source)) redirectIssues.push(`${source}: repeated redirect`);
  if (status !== "301") redirectIssues.push(`${source}: expected a permanent 301 redirect`);
  redirects.set(source, destination);
}
for (const [source, destination] of redirects) {
  if (!targetExists(destination)) redirectIssues.push(`${source}: missing destination ${destination}`);
  if (redirects.has(destination)) redirectIssues.push(`${source}: redirect chain through ${destination}`);
  if (!source.includes("*") && targetExists(source)) redirectIssues.push(`${source}: shadows a built page`);
}

const nativeLocales = ["es", "en", "de", "pt", "ru", "zh"];
const missingSearchJson = [];
const editorialIndexIssues = [];
for (const locale of [...nativeLocales, "fr", "ar"]) {
  if (nativeLocales.includes(locale) && !fs.existsSync(path.join(DIST, "data", `search-${locale}.json`))) missingSearchJson.push(locale);
  const dataPath = path.join(DIST, "data", `rag-${locale}.json`);
  if (!fs.existsSync(dataPath)) {
    editorialIndexIssues.push(`Missing rag-${locale}.json`);
    continue;
  }
  const entries = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  if (!entries.length) editorialIndexIssues.push(`Empty corpus for ${locale}`);
  for (const entry of entries) {
    if (entry.lang !== locale || !entry.url.startsWith(`/${locale}/`) || !pageIndex.has(SITE_ORIGIN + entry.url)) {
      editorialIndexIssues.push(`Invalid ${locale} source: ${entry.url}`);
    }
  }
}

const report = [
  ["HTML files audited", htmlFiles.length],
  ["Total HTML payload", `${(totalBytes / 1024 / 1024).toFixed(2)} MB (avg ${(totalBytes / htmlFiles.length / 1024).toFixed(1)} KB/page)`],
  ["Broken internal links", brokenLinks.length],
  ["Broken local assets", brokenAssets.length],
  ["Broken hreflang links", brokenHreflangs.length],
  ["Sitemap and canonical issues", indexingIssues.length],
  ["Migration redirect issues", redirectIssues.length],
  ["Invalid JSON-LD blocks", invalidJsonLd.length],
  ["Middle dot (U+00B7) leaks", middleDots.length],
  ["Duplicate HTML IDs", duplicateIds.length],
  ["<img> missing alt", imgsNoAlt.length],
  ["<img> missing width/height", imgsNoDim.length],
  ["Heading hierarchy skips", headingSkips.length],
  ["Missing search JSON indexes", missingSearchJson.length],
  ["Editorial index issues", editorialIndexIssues.length],
];

console.log("\n=== RRYP GLOBAL POST-BUILD AUDIT ===");
for (const [label, val] of report) {
  console.log(`  ${label.padEnd(30)} ${val}`);
}

const failures = [
  ["brokenLinks", brokenLinks],
  ["brokenAssets", brokenAssets],
  ["brokenHreflangs", brokenHreflangs],
  ["indexingIssues", indexingIssues],
  ["redirectIssues", redirectIssues],
  ["invalidJsonLd", invalidJsonLd],
  ["middleDots", middleDots],
  ["duplicateIds", duplicateIds],
  ["imgsNoAlt", imgsNoAlt],
  ["imgsNoDim", imgsNoDim],
  ["headingSkips", headingSkips],
  ["missingSearchJson", missingSearchJson],
  ["editorialIndexIssues", editorialIndexIssues],
].filter(([, list]) => list.length > 0);

if (failures.length > 0) {
  console.error("\nAUDIT FAILED:");
  for (const [name, list] of failures) {
    console.error(`  [${name}] (${list.length}) sample:`, list.slice(0, 5));
  }
  process.exit(1);
}

console.log("\nALL TECHNICAL QUALITY GATES PASSED (0 defects across all pages).");
