/**
 * Rutas de las ediciones francesa y árabe.
 *
 * Usan exactamente las mismas plantillas que el resto de idiomas (`src/pages/[lang]/…`),
 * pero cada página se publica en la dirección traducida que ya tenía en la web anterior
 * (src/data/locale-migration/paths.json), para conservar su posicionamiento.
 * Las pocas páginas de la web anterior que no tienen plantilla equivalente (archivos de
 * categoría, autores y recursos solo publicados en español) se publican con la plantilla
 * de documento del diseño actual (MigratedDocPage).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AstroComponentFactory = any;
import { localizedPath, type PathMappedLocale } from "../i18n/config";
import { MIGRATED_PAGES } from "./migrated-pages";
import type { MigratedPage } from "./localized-routes";

import * as BusinessDisputes from "../pages/[lang]/business-disputes.astro";
import * as Careers from "../pages/[lang]/careers.astro";
import * as Casos from "../pages/[lang]/casos.astro";
import * as Caso from "../pages/[lang]/casos/[slug].astro";
import * as Contacto from "../pages/[lang]/contacto.astro";
import * as Cordoba from "../pages/[lang]/cordoba.astro";
import * as Diccionario from "../pages/[lang]/diccionario-juridico.astro";
import * as Termino from "../pages/[lang]/diccionario-juridico/[term].astro";
import * as MarGamez from "../pages/[lang]/equipo/mar-gamez.astro";
import * as Especialidad from "../pages/[lang]/especialidades/[slug].astro";
import * as FamilyOffices from "../pages/[lang]/family-offices.astro";
import * as Historia from "../pages/[lang]/historia.astro";
import * as Home from "../pages/[lang]/index.astro";
import * as LaFirma from "../pages/[lang]/la-firma.astro";
import * as LegalIntelligence from "../pages/[lang]/legal-intelligence.astro";
import * as Articulo from "../pages/[lang]/legal-intelligence/[slug].astro";
import * as Legal from "../pages/[lang]/legal/[slug].astro";
import * as Madrid from "../pages/[lang]/madrid.astro";
import * as Malaga from "../pages/[lang]/malaga.astro";
import * as Medios from "../pages/[lang]/medios.astro";
import * as Penal from "../pages/[lang]/penal-economico-extradicion.astro";
import * as PrimeraReunion from "../pages/[lang]/primera-reunion-juridica.astro";
import * as PrivateClients from "../pages/[lang]/private-clients.astro";
import * as PrivateWealth from "../pages/[lang]/private-wealth.astro";
import * as Rryp5 from "../pages/[lang]/rryp-en-5.astro";

type Params = Record<string, string>;
interface TemplateModule {
  default: AstroComponentFactory;
  allPaths: () => { params: Params; props?: Record<string, unknown> }[];
}

/** Plantilla y slug (equivalente español) de cada página. */
const TEMPLATES: [TemplateModule, (p: Params) => string][] = [
  [Home as unknown as TemplateModule, () => ""],
  [PrivateClients as unknown as TemplateModule, () => "private-clients"],
  [PrivateWealth as unknown as TemplateModule, () => "private-wealth"],
  [FamilyOffices as unknown as TemplateModule, () => "family-offices"],
  [BusinessDisputes as unknown as TemplateModule, () => "business-disputes"],
  [Penal as unknown as TemplateModule, () => "penal-economico-extradicion"],
  [Casos as unknown as TemplateModule, () => "casos"],
  [Caso as unknown as TemplateModule, (p) => `casos/${p.slug}`],
  [Especialidad as unknown as TemplateModule, (p) => `especialidades/${p.slug}`],
  [LaFirma as unknown as TemplateModule, () => "la-firma"],
  [Historia as unknown as TemplateModule, () => "historia"],
  [Medios as unknown as TemplateModule, () => "medios"],
  [Rryp5 as unknown as TemplateModule, () => "rryp-en-5"],
  [MarGamez as unknown as TemplateModule, () => "equipo/mar-gamez"],
  [Careers as unknown as TemplateModule, () => "careers"],
  [Contacto as unknown as TemplateModule, () => "contacto"],
  [PrimeraReunion as unknown as TemplateModule, () => "primera-reunion-juridica"],
  [Madrid as unknown as TemplateModule, () => "madrid"],
  [Malaga as unknown as TemplateModule, () => "malaga"],
  [Cordoba as unknown as TemplateModule, () => "cordoba"],
  [LegalIntelligence as unknown as TemplateModule, () => "legal-intelligence"],
  [Articulo as unknown as TemplateModule, (p) => `legal-intelligence/${p.slug}`],
  [Diccionario as unknown as TemplateModule, () => "diccionario-juridico"],
  [Termino as unknown as TemplateModule, (p) => `diccionario-juridico/${p.term}`],
  [Legal as unknown as TemplateModule, (p) => `legal/${p.slug}`],
];

export interface LocaleRoute {
  params: { route: string | undefined };
  props:
    | { kind: "template"; Component: AstroComponentFactory; route: Params; templateProps: Record<string, unknown> }
    | { kind: "document"; page: MigratedPage };
}

/** Parámetro `route` de `[...route]` para una dirección como /fr/contact/. */
function routeParam(path: string): string | undefined {
  const inner = path.replace(/^\/[a-z]{2}\//, "").replace(/\/$/, "");
  if (!inner) return undefined;
  return inner
    .split("/")
    .map((s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return s;
      }
    })
    .join("/");
}

export function localeRoutes(lang: PathMappedLocale): LocaleRoute[] {
  const routes: LocaleRoute[] = [];
  const taken = new Set<string>();
  for (const [module, slugOf] of TEMPLATES) {
    for (const entry of module.allPaths()) {
      if (entry.params.lang !== lang) continue;
      const route = routeParam(localizedPath(lang, slugOf(entry.params)));
      const key = route ?? "";
      if (taken.has(key)) throw new Error(`Ruta duplicada en ${lang}: /${lang}/${key}/`);
      taken.add(key);
      routes.push({
        params: { route },
        props: { kind: "template", Component: module.default, route: entry.params, templateProps: entry.props ?? {} },
      });
    }
  }
  // Páginas de la web anterior sin plantilla equivalente (y traducciones de Sanity sin plantilla).
  for (const page of MIGRATED_PAGES[lang]) {
    const route = routeParam(page.path);
    const key = route ?? "";
    if (taken.has(key)) continue;
    taken.add(key);
    routes.push({ params: { route }, props: { kind: "document", page } });
  }
  return routes;
}
