/**
 * Textos del posicionamiento Private Wealth Disputes (estudio de cliente ideal del 27 de noviembre de 2026).
 * Cada idioma vive en su propio archivo (es.ts, en.ts...) y TypeScript obliga a que todos tengan la misma forma.
 */

export interface QA {
  q: string;
  a: string;
}

export interface TextCard {
  title: string;
  text: string;
}

/** Enlace interno: `slug` es la ruta sin idioma (por ejemplo "especialidades/divorcio-internacional"). */
export interface LinkRef {
  label: string;
  slug: string;
}

export interface PwdCase {
  /** El conflicto en palabras del cliente. */
  quote: string;
  text: string;
  links: LinkRef[];
}

export interface AreaCard {
  title: string;
  desc: string;
  items: [string, string, string];
  link: LinkRef;
}

export interface AudienceCard {
  kicker: string;
  title: string;
  text: string;
  cta: string;
}

/** Capa de activos complejos que se añade a una página de servicio. */
export interface Layer {
  title: string;
  text: string;
  faq?: QA;
}

export interface PwdCopy {
  /** Descripción fija de la firma: la misma en schema, llms.txt, LinkedIn, fichas de Google y directorios. */
  firmDescription: string;
  knowsAbout: string[];
  home: {
    areasEyebrow: string;
    areasTitle: string;
    areasIntro: string;
    areas: [AreaCard, AreaCard, AreaCard, AreaCard];
    faqFamilyOffices: QA;
  };
  audience: {
    eyebrow: string;
    title: string;
    intro: string;
    forYou: AudienceCard;
    forAdviser: AudienceCard;
    codesEyebrow: string;
    codesTitle: string;
    codes: [TextCard, TextCard, TextCard];
  };
  hub: {
    metaTitle: string;
    metaDesc: string;
    breadcrumb: string;
    eyebrow: string;
    title: string;
    lead: string;
    reviewed: string;
    asideLabel: string;
    asideText: string;
    casesEyebrow: string;
    casesTitle: string;
    casesIntro: string;
    cases: PwdCase[];
    experienceEyebrow: string;
    experienceTitle: string;
    experienceIntro: string;
    howEyebrow: string;
    howTitle: string;
    howIntro: string;
    how: TextCard[];
    faqEyebrow: string;
    faqTitle: string;
    faq: QA[];
    servicesEyebrow: string;
    servicesTitle: string;
    entryTitle: string;
  };
  fo: {
    navLabel: string;
    metaTitle: string;
    metaDesc: string;
    breadcrumb: string;
    eyebrow: string;
    title: string;
    lead: string;
    asideLabel: string;
    asideText: string;
    mattersEyebrow: string;
    mattersTitle: string;
    matters: string[];
    howEyebrow: string;
    howTitle: string;
    how: TextCard[];
    whyEyebrow: string;
    whyTitle: string;
    why: TextCard[];
    feesTitle: string;
    fees: string;
    faqEyebrow: string;
    faqTitle: string;
    faq: QA[];
    closingTitle: string;
    closingText: string;
    emailCta: string;
    emailSubject: string;
    contactCta: string;
  };
  layers: {
    divorce: Layer;
    maritalAssets: Layer;
    custody: Layer;
    abduction: Layer;
    succession: Layer;
    litigation: Layer;
    economicCrime: Layer;
  };
}
