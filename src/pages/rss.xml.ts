import type { APIRoute } from "astro";
import { getLocalizedPosts } from "../data/blog";
import { getEditorialMetadata } from "../data/editorial";
import { FIRM } from "../data/firm";

const escapeXml = (value: string) => value.replace(/[<>&"']/g, (character) => ({
  "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;",
}[character] ?? character));

export const GET: APIRoute = () => {
  const items = getLocalizedPosts("es").slice(0, 50).map((post) => {
    const url = escapeXml(new URL(post.url, FIRM.siteUrl).href);
    const date = getEditorialMetadata(post.slug)?.published ?? post.date;
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(date).toUTCString()}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.excerpt)}</description>
    </item>`;
  });

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>RRYP Legal Intelligence | RRYP Global</title>
    <link>${FIRM.siteUrl}/es/legal-intelligence/</link>
    <description>Análisis de RRYP Global sobre asuntos jurídicos internacionales.</description>
    <language>es</language>
    <atom:link href="${FIRM.siteUrl}/rss.xml" rel="self" type="application/rss+xml"/>
${items.join("\n")}
  </channel>
</rss>
`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
