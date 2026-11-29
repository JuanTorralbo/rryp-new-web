import type { APIRoute } from "astro";
import { LEGAL_RESOURCES } from "../data/editorial";
import { FIRM } from "../data/firm";
import { getDictionary, LOCALES, LOCALE_LABELS, localizedPath } from "../i18n";

const link = (label: string, href: string) => `- [${label}](${new URL(href, FIRM.siteUrl).href})`;

export const GET: APIRoute = () => {
  const t = getDictionary("es");
  const body = [
    `# ${FIRM.brand}`,
    "",
    "> Despacho de abogados en España para asuntos de familia, patrimonio y empresa con dimensión internacional, con sedes en Madrid, Málaga y Córdoba. Atención en español e inglés.",
    "",
    "## La firma y las sedes",
    link("La firma y el equipo", "/es/la-firma/"),
    link("Mar Gámez Ramírez, directora jurídica y colegiada ICAM n.º 137007", "/es/equipo/mar-gamez/"),
    ...FIRM.offices.map((office) => link(office.fullAddress, localizedPath("es", office.slug))),
    link(`Contacto: ${FIRM.phone} y ${FIRM.email}`, "/es/contacto/"),
    "",
    "## Áreas de práctica",
    link("Familia internacional", "/es/private-clients/"),
    link("Patrimonio internacional", "/es/private-wealth/"),
    link("Empresa y litigios internacionales", "/es/business-disputes/"),
    link("Derecho penal económico y extradición", "/es/penal-economico-extradicion/"),
    link("Familia internacional en Málaga", "/abogados-familia-internacional-malaga/"),
    link("Casos representativos", "/es/casos/"),
    "",
    "## Consultas",
    link(`${t.e1Title} (${t.consultOpt1Meta})`, FIRM.calendly.initial),
    link(`${t.e2Title} (${t.consultOpt2Meta})`, "/es/primera-reunion-juridica/"),
    link(`${t.e3Title} (${t.consultOpt3Meta})`, FIRM.calendly.urgent),
    "",
    "## Legal Intelligence",
    link("Artículos y análisis jurídicos", "/es/legal-intelligence/"),
    link("Biblioteca normativa internacional", LEGAL_RESOURCES.library),
    link("Instituciones jurídicas internacionales", LEGAL_RESOURCES.institutions),
    link("Diccionario jurídico internacional", "/es/diccionario-juridico/"),
    link("Publicaciones recientes (RSS)", "/rss.xml"),
    link("Índice editorial ampliado", "/llms-full.txt"),
    "",
    "## Idiomas de la web",
    ...LOCALES.map((locale) => link(LOCALE_LABELS[locale].native, localizedPath(locale))),
    link("Français", "/fr/"),
    link("العربية", "/ar/"),
    "",
    "## Optional",
    link("Sitemap XML", "/sitemap.xml"),
    link("Aviso legal", "/es/legal/aviso-legal/"),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
