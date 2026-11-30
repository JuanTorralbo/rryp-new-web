import legalRaw from "./wp/legal-pages.json";
import legalEnRaw from "./wp/legal-pages-i18n/en.json";
import legalDeRaw from "./wp/legal-pages-i18n/de.json";
import legalPtRaw from "./wp/legal-pages-i18n/pt.json";
import legalRuRaw from "./wp/legal-pages-i18n/ru.json";
import legalZhRaw from "./wp/legal-pages-i18n/zh.json";
import legalFrRaw from "./wp/legal-pages-i18n/fr.json";
import legalArRaw from "./wp/legal-pages-i18n/ar.json";
import { HIDDEN_CASE_SLUGS, HIDDEN_SPECIALTY_SLUGS } from "./pwd";
import casesRaw from "./wp/cases.json";
import casesEnRaw from "./wp/cases-i18n/en.json";
import casesDeRaw from "./wp/cases-i18n/de.json";
import casesPtRaw from "./wp/cases-i18n/pt.json";
import casesRuRaw from "./wp/cases-i18n/ru.json";
import casesZhRaw from "./wp/cases-i18n/zh.json";
import casesFrRaw from "./wp/cases-i18n/fr.json";
import casesArRaw from "./wp/cases-i18n/ar.json";
import specialtiesRaw from "./wp/specialties.json";
import specialtiesEnRaw from "./wp/specialties-i18n/en.json";
import specialtiesDeRaw from "./wp/specialties-i18n/de.json";
import specialtiesPtRaw from "./wp/specialties-i18n/pt.json";
import specialtiesRuRaw from "./wp/specialties-i18n/ru.json";
import specialtiesZhRaw from "./wp/specialties-i18n/zh.json";
import specialtiesFrRaw from "./wp/specialties-i18n/fr.json";
import specialtiesArRaw from "./wp/specialties-i18n/ar.json";
import articlesRaw from "./wp/articles.json";
import articlesEnRaw from "./wp/articles-i18n/en.json";
import articlesDeRaw from "./wp/articles-i18n/de.json";
import articlesPtRaw from "./wp/articles-i18n/pt.json";
import articlesRuRaw from "./wp/articles-i18n/ru.json";
import articlesZhRaw from "./wp/articles-i18n/zh.json";
import articlesFrRaw from "./wp/articles-i18n/fr.json";
import articlesArRaw from "./wp/articles-i18n/ar.json";
import dictionaryRaw from "./wp/dictionary.json";
import dictionaryEnRaw from "./wp/dictionary-i18n/en.json";
import dictionaryDeRaw from "./wp/dictionary-i18n/de.json";
import dictionaryPtRaw from "./wp/dictionary-i18n/pt.json";
import dictionaryRuRaw from "./wp/dictionary-i18n/ru.json";
import dictionaryZhRaw from "./wp/dictionary-i18n/zh.json";
import dictionaryFrRaw from "./wp/dictionary-i18n/fr.json";
import dictionaryArRaw from "./wp/dictionary-i18n/ar.json";
import { localizedPath, type Locale } from "../i18n/config";
import { SANITY } from "./sanity";

export interface TocItem {
  id: string;
  text: string;
}

export interface WpLegalPage {
  slug: string;
  wpSlug: string;
  title: string;
  date: string;
  lead: string;
  readingMin: number;
  toc: TocItem[];
  html: string;
}

export interface WpCaseStudy {
  slug: string;
  pillar: "private-clients" | "private-wealth" | "business-disputes" | "penal";
  pillarLabel: string;
  title: string;
  date: string;
  lead: string;
  readingMin: number;
  toc: TocItem[];
  html: string;
}

export interface WpSpecialty {
  slug: string;
  wpSlug: string;
  pillar: "private-clients" | "private-wealth" | "business-disputes" | "penal" | "malaga";
  pillarLabel: string;
  urgent: boolean;
  title: string;
  date: string;
  lead: string;
  readingMin: number;
  toc: TocItem[];
  html: string;
}

export interface WpArticle {
  slug: string;
  title: string;
  date: string;
  author: string;
  pillar: string;
  category: string;
  categories?: string[];
  excerpt: string;
  readingMin: number;
  toc: TocItem[];
  html: string;
}

export interface WpDictionaryTerm {
  slug: string;
  term: string;
  letter: string;
  title: string;
  date: string;
  author: string;
  pillar: string;
  excerpt: string;
  readingMin: number;
}

function normalizeHeadingLevels(html: string): string {
  let prev = 1;
  return html.replace(/<h([1-6])(\b[^>]*)>([\s\S]*?)<\/h\1>/gi, (_m, lvlStr, attrs, inner) => {
    const raw = parseInt(lvlStr, 10);
    // Body headings live under the page <h1>, so clamp between h2 and prev+1 (no skipped levels)
    const next = Math.max(2, Math.min(raw, prev + 1));
    prev = next;
    return `<h${next}${attrs}>${inner}</h${next}>`;
  });
}

export const WP_LEGAL_PAGES = (legalRaw as WpLegalPage[]).map((p) => ({
  ...p,
  html: normalizeHeadingLevels(p.html),
}));
export const WP_CASES = (casesRaw as WpCaseStudy[]).map((c) => ({
  ...c,
  html: normalizeHeadingLevels(c.html),
}));
/**
 * Casos que se muestran en listados, relacionados, buscador y llms (sin los de exoneración de deudas).
 * WP_CASES sigue completo para que las URLs antiguas no den 404.
 */
export const VISIBLE_CASES = WP_CASES.filter((c) => !HIDDEN_CASE_SLUGS.has(c.slug));
export const WP_SPECIALTIES = (specialtiesRaw as WpSpecialty[]).map((s) => ({
  ...s,
  html: normalizeHeadingLevels(s.html),
}));
/**
 * Artículos de Sanity (si está configurado): un slug que ya existe sustituye al de
 * WordPress y uno nuevo se añade. Sin Sanity, la lista es exactamente la de articles.json.
 */
function mergeSanityArticles(base: WpArticle[]): WpArticle[] {
  if (!SANITY.enabled || SANITY.articles.length === 0) return base;
  const fromSanity = new Map(SANITY.articles.map((article) => [article.slug, article]));
  const merged = base.map((article) => {
    const replacement = fromSanity.get(article.slug);
    if (!replacement) return article;
    fromSanity.delete(article.slug);
    return { ...replacement, categories: [replacement.category] };
  });
  const added = [...fromSanity.values()].map((article) => ({ ...article, categories: [article.category] }));
  return [...added, ...merged].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export const WP_ARTICLES = mergeSanityArticles(articlesRaw as WpArticle[]).map((a) => ({
  ...a,
  html: normalizeHeadingLevels(a.html),
}));
export const WP_DICTIONARY = dictionaryRaw as WpDictionaryTerm[];

export interface LegalPageTranslation {
  title: string;
  lead: string;
  toc: TocItem[];
  html: string;
}

export interface DictionaryTranslation {
  term: string;
  letter: string;
  title: string;
  excerpt: string;
}

const LEGAL_PAGES_I18N: Partial<Record<Locale, Record<string, LegalPageTranslation>>> = {
  en: legalEnRaw as Record<string, LegalPageTranslation>,
  de: legalDeRaw as Record<string, LegalPageTranslation>,
  pt: legalPtRaw as Record<string, LegalPageTranslation>,
  ru: legalRuRaw as Record<string, LegalPageTranslation>,
  zh: legalZhRaw as Record<string, LegalPageTranslation>,
  fr: legalFrRaw as Record<string, LegalPageTranslation>,
  ar: legalArRaw as Record<string, LegalPageTranslation>,
};

const DICTIONARY_I18N: Partial<Record<Locale, Record<string, DictionaryTranslation>>> = {
  en: dictionaryEnRaw as Record<string, DictionaryTranslation>,
  de: dictionaryDeRaw as Record<string, DictionaryTranslation>,
  pt: dictionaryPtRaw as Record<string, DictionaryTranslation>,
  ru: dictionaryRuRaw as Record<string, DictionaryTranslation>,
  zh: dictionaryZhRaw as Record<string, DictionaryTranslation>,
  fr: dictionaryFrRaw as Record<string, DictionaryTranslation>,
  ar: dictionaryArRaw as Record<string, DictionaryTranslation>,
};

export function getLocalizedLegalPage(
  doc: WpLegalPage,
  lang: Locale,
): WpLegalPage & { isTranslated: boolean } {
  if (lang === "es") return { ...doc, isTranslated: true };
  const tr = LEGAL_PAGES_I18N[lang]?.[doc.slug];
  if (!tr) return { ...doc, isTranslated: false };
  return {
    ...doc,
    title: tr.title,
    lead: tr.lead,
    toc: tr.toc,
    html: normalizeHeadingLevels(tr.html),
    isTranslated: true,
  };
}

export function getLocalizedDictionary(lang: Locale): { items: WpDictionaryTerm[]; isTranslated: boolean } {
  if (lang === "es") return { items: WP_DICTIONARY, isTranslated: true };
  const dict = DICTIONARY_I18N[lang];
  if (!dict) return { items: WP_DICTIONARY, isTranslated: false };
  return {
    isTranslated: true,
    items: WP_DICTIONARY.map((entry) => {
      const tr = dict[entry.slug];
      return tr ? { ...entry, term: tr.term, letter: tr.letter, title: tr.title, excerpt: tr.excerpt } : entry;
    }),
  };
}

export function getLegalPageBySlug(slug: string): WpLegalPage | undefined {
  return WP_LEGAL_PAGES.find((p) => p.slug === slug);
}

export interface CaseTranslation {
  title: string;
  pillarLabel: string;
  lead: string;
  toc: TocItem[];
  html: string;
}

const CASES_I18N: Partial<Record<Locale, Record<string, CaseTranslation>>> = {
  en: casesEnRaw as Record<string, CaseTranslation>,
  de: casesDeRaw as Record<string, CaseTranslation>,
  pt: casesPtRaw as Record<string, CaseTranslation>,
  ru: casesRuRaw as Record<string, CaseTranslation>,
  zh: casesZhRaw as Record<string, CaseTranslation>,
  fr: casesFrRaw as Record<string, CaseTranslation>,
  ar: casesArRaw as Record<string, CaseTranslation>,
};

export function getLocalizedCase(
  item: WpCaseStudy,
  lang: Locale,
): WpCaseStudy & { isTranslated: boolean } {
  if (lang === "es") return { ...item, isTranslated: true };
  const tr = CASES_I18N[lang]?.[item.slug];
  if (!tr) return { ...item, isTranslated: false };
  return {
    ...item,
    title: tr.title,
    pillarLabel: tr.pillarLabel,
    lead: tr.lead,
    toc: tr.toc,
    html: normalizeHeadingLevels(tr.html),
    isTranslated: true,
  };
}

export function getLocalizedCases(lang: Locale): WpCaseStudy[] {
  return VISIBLE_CASES.map((c) => getLocalizedCase(c, lang));
}

export function getCaseBySlug(slug: string, lang: Locale = "es"): WpCaseStudy | undefined {
  const found = WP_CASES.find((c) => c.slug === slug);
  return found ? getLocalizedCase(found, lang) : undefined;
}

export interface SpecialtyTranslation {
  title: string;
  pillarLabel: string;
  lead: string;
  toc: TocItem[];
  html: string;
}

const SPECIALTIES_I18N: Partial<Record<Locale, Record<string, SpecialtyTranslation>>> = {
  en: specialtiesEnRaw as Record<string, SpecialtyTranslation>,
  de: specialtiesDeRaw as Record<string, SpecialtyTranslation>,
  pt: specialtiesPtRaw as Record<string, SpecialtyTranslation>,
  ru: specialtiesRuRaw as Record<string, SpecialtyTranslation>,
  zh: specialtiesZhRaw as Record<string, SpecialtyTranslation>,
  fr: specialtiesFrRaw as Record<string, SpecialtyTranslation>,
  ar: specialtiesArRaw as Record<string, SpecialtyTranslation>,
};

export function getLocalizedSpecialty(
  item: WpSpecialty,
  lang: Locale,
): WpSpecialty & { isTranslated: boolean } {
  if (lang === "es") return { ...item, isTranslated: true };
  const tr = SPECIALTIES_I18N[lang]?.[item.slug];
  if (!tr) return { ...item, isTranslated: false };
  return {
    ...item,
    title: tr.title,
    pillarLabel: tr.pillarLabel,
    lead: tr.lead,
    toc: tr.toc,
    html: normalizeHeadingLevels(tr.html),
    isTranslated: true,
  };
}

export function getSpecialtyBySlug(slug: string, lang: Locale = "es"): WpSpecialty | undefined {
  const found = WP_SPECIALTIES.find((s) => s.slug === slug);
  return found ? getLocalizedSpecialty(found, lang) : undefined;
}

export function getSpecialtiesByPillar(pillar: WpSpecialty["pillar"], lang: Locale = "es"): WpSpecialty[] {
  return WP_SPECIALTIES.filter((s) => s.pillar === pillar && !HIDDEN_SPECIALTY_SLUGS.has(s.slug)).map((s) =>
    getLocalizedSpecialty(s, lang),
  );
}

export interface ArticleBodyTranslation {
  toc: TocItem[];
  html: string;
}

const ARTICLES_I18N: Partial<Record<Locale, Record<string, ArticleBodyTranslation>>> = {
  en: articlesEnRaw as Record<string, ArticleBodyTranslation>,
  de: articlesDeRaw as Record<string, ArticleBodyTranslation>,
  pt: articlesPtRaw as Record<string, ArticleBodyTranslation>,
  ru: articlesRuRaw as Record<string, ArticleBodyTranslation>,
  zh: articlesZhRaw as Record<string, ArticleBodyTranslation>,
  fr: articlesFrRaw as Record<string, ArticleBodyTranslation>,
  ar: articlesArRaw as Record<string, ArticleBodyTranslation>,
};

// Traducciones publicadas en Sanity.
for (const tr of SANITY.translations) {
  ARTICLES_I18N[tr.lang] = { ...ARTICLES_I18N[tr.lang], [tr.baseSlug]: { toc: tr.toc, html: tr.html } };
}

// Destinos comprobados en WordPress para los enlaces que quedaron fuera del inventario.
const ARTICLE_LINKS = new Map<string, string | null>([
  ["/abogados-de-suscripcion-juridica-para-startups/", "/es/business-disputes/"],
  ["/cibercriminalidad-y-codigo-penal-delitos-informaticos-explicados/", "/es/legal-intelligence/delitos-informaticos-en-espana/"],
  ["/pasos-para-la-compra-venta-de-una-empresa/", "/es/legal-intelligence/como-se-compra-una-empresa-paso-a-paso/"],
  ["/que-documentos-y-tramites-son-necesarios-para-exportar-desde-espana/", "/es/legal-intelligence/exportar-desde-espana-documentos-y-requisitos-necesarios/"],
  ["/transferir-datos-de-un-pais-a-otro-de-forma-legal/", "/es/legal-intelligence/como-compartir-datos-internacionales-correctamente/"],
  ["/ventajas-del-divorcio-de-mutuo-acuerdo/", "/es/especialidades/divorcio-internacional/"],
  ["/abogados-de-autorizacion-de-residencia-para-teletrabajadores-internacionales-en-espana/", null],
  ["/autorizacion-de-residencia-para-teletrabajadores-de-caracter-internacional-en-espana-nomada-digital/", null],
  ["/autorizacion-de-residencia-para-teletrabajadores-de-caracter-internacional/", null],
  ["/como-solicitar-la-autorizacion-de-residencia-para-trabajadores-altamente-cualificados/", null],
  ["/derechos-laborales-en-espana-claves-para-empleados-y-empleadores/", null],
  ["/que-es-el-delito-de-falsedad-documental-te-lo-explica-un-abogado/", null],
]);

function migrateArticleLinks(html: string, lang: Locale): string {
  return html.replace(/(<a\b[^>]*\bhref=")([^"]+)("[^>]*>)([\s\S]*?)<\/a>/gi,
    (link, start: string, href: string, end: string, label: string) => {
      if (href === "/es/" || href.startsWith("/es/#")) {
        return `${start}${localizedPath(lang)}${href.slice(4)}${end}${label}</a>`;
      }
      const path = href.replace(/^https?:\/\/(?:www\.)?rrypglobal\.com(?=\/)/i, "");
      const replacement = ARTICLE_LINKS.get(path);
      if (replacement === undefined) return link;
      return replacement === null ? label : `${start}${replacement}${end}${label}</a>`;
    });
}

export function hasLocalizedArticle(slug: string, lang: Locale): boolean {
  return Boolean(ARTICLES_I18N[lang]?.[slug]);
}

export function getLocalizedArticleBody(
  article: WpArticle,
  lang: Locale,
): { toc: TocItem[]; html: string; isTranslated: boolean } {
  if (lang === "es") return { toc: article.toc, html: migrateArticleLinks(article.html, lang), isTranslated: true };
  const tr = ARTICLES_I18N[lang]?.[article.slug];
  if (!tr) return { toc: article.toc, html: article.html, isTranslated: false };
  return {
    toc: tr.toc,
    html: migrateArticleLinks(normalizeHeadingLevels(tr.html), lang),
    isTranslated: true,
  };
}

export function getArticleBySlug(slug: string): WpArticle | undefined {
  return WP_ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByAuthor(author: string, limit = 12): WpArticle[] {
  return WP_ARTICLES.filter((a) => a.author === author).slice(0, limit);
}

export function getRelatedCases(currentSlug: string, pillar: string, limit = 3, lang: Locale = "es"): WpCaseStudy[] {
  const mappedPillar = pillar === "malaga" ? "private-clients" : pillar;
  const same = VISIBLE_CASES.filter((c) => c.slug !== currentSlug && c.pillar === mappedPillar);
  const others = VISIBLE_CASES.filter((c) => c.slug !== currentSlug && c.pillar !== mappedPillar);
  return [...same, ...others].slice(0, limit).map((c) => getLocalizedCase(c, lang));
}

export function getRelatedArticles(currentSlug: string, pillar: string, limit = 3): WpArticle[] {
  const mappedPillar = pillar === "malaga" ? "private-clients" : pillar;
  const same = WP_ARTICLES.filter((a) => a.slug !== currentSlug && a.pillar === mappedPillar);
  return same.slice(0, limit);
}

export function extractSlugFromUrl(url: string): string {
  const m = String(url || "").match(/\/([^/?#]+)\/?(?:[?#].*)?$/);
  return m ? m[1] : "";
}

function normTokens(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 4 && !["para", "como", "sobre", "entre", "desde", "espana", "internacional", "abogados", "derecho"].includes(w));
}

export function getBestMatchingCase(article: WpArticle, lang: Locale = "es"): WpCaseStudy {
  const tokens = new Set(normTokens(`${article.title} ${article.category} ${article.excerpt}`));
  let best = VISIBLE_CASES[0];
  let bestScore = -1;
  for (const c of VISIBLE_CASES) {
    let score = c.pillar === article.pillar ? 2 : 0;
    const hay = `${c.title} ${c.lead}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 3;
    }
    if (score > bestScore) {
      bestScore = score;
      best = c;
    }
  }
  return getLocalizedCase(best, lang);
}

export function getBestMatchingSpecialty(article: WpArticle, lang: Locale = "es"): WpSpecialty {
  const tokens = new Set(normTokens(`${article.title} ${article.category} ${article.excerpt}`));
  let best = WP_SPECIALTIES[0];
  let bestScore = -1;
  for (const sp of WP_SPECIALTIES) {
    let score = sp.pillar === article.pillar ? 2 : 0;
    const hay = `${sp.title} ${sp.lead}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 3;
    }
    if (score > bestScore) {
      bestScore = score;
      best = sp;
    }
  }
  return getLocalizedSpecialty(best, lang);
}
