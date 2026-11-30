import type { APIRoute } from "astro";
import { FIRM } from "../../data/firm";
import { getDictionary, LOCALES, localizedPath, type Locale } from "../../i18n";

/**
 * Datos del buscador que dependen de la web (no del índice): accesos directos y secciones
 * para explorar cuando aún no se ha escrito nada. Se pide solo al abrir el buscador.
 */

const SEARCH_LANGS = LOCALES;
type SearchLang = (typeof SEARCH_LANGS)[number];

export function getStaticPaths() {
  return SEARCH_LANGS.map((lang) => ({ params: { lang } }));
}

interface Link {
  title: string;
  url: string;
  kind: string;
}

function explore(lang: SearchLang): Link[] {
  const t = getDictionary(lang);
  return [
    { title: t.navClients, url: localizedPath(lang, "private-clients"), kind: "area" },
    { title: t.navWealth, url: localizedPath(lang, "private-wealth"), kind: "area" },
    { title: t.navDisputes, url: localizedPath(lang, "business-disputes"), kind: "area" },
    { title: t.navCases, url: localizedPath(lang, "casos"), kind: "case" },
    { title: "Legal Intelligence", url: localizedPath(lang, "legal-intelligence"), kind: "resource" },
    { title: t.dictTitle, url: localizedPath(lang, "diccionario-juridico"), kind: "resource" },
  ];
}

function sitePath(lang: SearchLang, slug: string) {
  return localizedPath(lang as Locale, slug);
}

export const GET: APIRoute = ({ params }) => {
  const lang = (params.lang || "es") as SearchLang;
  const body = {
    actions: {
      meeting: sitePath(lang, "primera-reunion-juridica"),
      contact: sitePath(lang, "contacto"),
      whatsapp: FIRM.whatsappUrl,
      phone: FIRM.phoneHref,
      phoneLabel: FIRM.phone,
      email: FIRM.emailHref,
      emailLabel: FIRM.email,
    },
    explore: explore(lang),
  };
  return new Response(JSON.stringify(body), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
