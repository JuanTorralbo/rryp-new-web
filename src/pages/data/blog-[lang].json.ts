import type { APIRoute } from "astro";
import { getLocalizedPosts } from "../../data/blog";
import { LOCALES, type Locale } from "../../i18n";

export function getStaticPaths() {
  return LOCALES.map((lang) => ({ params: { lang }, props: { lang } }));
}

export const GET: APIRoute<{ lang: Locale }> = ({ props }) => Response.json(getLocalizedPosts(props.lang));
