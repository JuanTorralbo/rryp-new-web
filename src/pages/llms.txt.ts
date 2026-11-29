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
    "RRYP Global is a Spanish law firm (RELACIONATEYPUNTO S.L.) handling cross-border family, private wealth and business matters, with offices in Madrid, Málaga and Córdoba. Client service in Spanish and English; the website is published in eight languages.",
    "",
    "## Datos de referencia",
    `- Nombre comercial: ${FIRM.brand}. Razón social: ${FIRM.legalName}`,
    `- Sedes: ${FIRM.offices.map((office) => office.fullAddress).join("; ")}.`,
    `- Teléfono: ${FIRM.phone}. Correo: ${FIRM.email}.`,
    "- Directora jurídica: Mar Gámez Ramírez, colegiada en el ICAM con el n.º 137007.",
    `- Primera llamada: ${t.consultOpt1Meta}. Consulta jurídica: ${t.consultOpt2Meta}. Consulta urgente: ${t.consultOpt3Meta}.`,
    `- Perfiles oficiales: ${FIRM.socials.map((profile) => `${profile.label} ${profile.url}`).join("; ")}.`,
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
    link(`${t.e1Title} (${t.consultOpt1Meta})`, FIRM.booking.initial),
    link(`${t.e2Title} (${t.consultOpt2Meta})`, "/es/primera-reunion-juridica/"),
    link(`${t.e3Title} (${t.consultOpt3Meta})`, FIRM.booking.urgent),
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
    "",
    "## Optional",
    link("Sitemap XML", "/sitemap.xml"),
    link("Aviso legal", "/es/legal/aviso-legal/"),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
