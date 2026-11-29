import type { Locale } from "../../i18n";
import type { GlossaryPillar } from "./index";

export interface GlossaryUi {
  definition: string;
  practice: string;
  sources: string;
  related: string;
  area: string;
  seeArea: string;
  back: string;
  readDefinition: string;
  disclaimer: string;
  pillar: Record<GlossaryPillar, string>;
}

export const GLOSSARY_UI: Record<Locale, GlossaryUi> = {
  es: {
    definition: "Definición",
    practice: "En la práctica",
    sources: "Base normativa",
    related: "Términos relacionados",
    area: "Área de práctica",
    seeArea: "Ver el área",
    back: "Volver al diccionario",
    readDefinition: "Ver definición",
    disclaimer: "Contenido informativo. No sustituye al análisis de un caso concreto por un abogado.",
    pillar: {
      "private-clients": "Familia internacional",
      "private-wealth": "Sucesiones y patrimonio",
      "business-disputes": "Empresa y litigios",
      penal: "Penal económico y extradición",
      general: "Práctica internacional",
    },
  },
  en: {
    definition: "Definition",
    practice: "In practice",
    sources: "Legal basis",
    related: "Related terms",
    area: "Practice area",
    seeArea: "See the practice area",
    back: "Back to the dictionary",
    readDefinition: "Read definition",
    disclaimer: "For information only. It does not replace a lawyer's analysis of a specific case.",
    pillar: {
      "private-clients": "International family law",
      "private-wealth": "Succession and private wealth",
      "business-disputes": "Business and disputes",
      penal: "Financial crime and extradition",
      general: "International practice",
    },
  },
  de: {
    definition: "Definition",
    practice: "In der Praxis",
    sources: "Rechtsgrundlagen",
    related: "Verwandte Begriffe",
    area: "Rechtsgebiet",
    seeArea: "Zum Rechtsgebiet",
    back: "Zurück zum Wörterbuch",
    readDefinition: "Definition lesen",
    disclaimer: "Nur zur Information. Ersetzt nicht die Prüfung eines konkreten Falls durch einen Anwalt.",
    pillar: {
      "private-clients": "Internationales Familienrecht",
      "private-wealth": "Erbrecht und Vermögen",
      "business-disputes": "Unternehmen und Streitigkeiten",
      penal: "Wirtschaftsstrafrecht und Auslieferung",
      general: "Internationale Praxis",
    },
  },
  pt: {
    definition: "Definição",
    practice: "Na prática",
    sources: "Base legal",
    related: "Termos relacionados",
    area: "Área de prática",
    seeArea: "Ver a área",
    back: "Voltar ao dicionário",
    readDefinition: "Ver definição",
    disclaimer: "Conteúdo informativo. Não substitui a análise de um caso concreto por um advogado.",
    pillar: {
      "private-clients": "Família internacional",
      "private-wealth": "Sucessões e património",
      "business-disputes": "Empresas e litígios",
      penal: "Direito penal económico e extradição",
      general: "Prática internacional",
    },
  },
  ru: {
    definition: "Определение",
    practice: "На практике",
    sources: "Правовая основа",
    related: "Связанные термины",
    area: "Направление практики",
    seeArea: "Перейти к направлению",
    back: "Назад к словарю",
    readDefinition: "Читать определение",
    disclaimer: "Информационный материал. Не заменяет анализ конкретного дела адвокатом.",
    pillar: {
      "private-clients": "Международное семейное право",
      "private-wealth": "Наследование и капитал",
      "business-disputes": "Бизнес и споры",
      penal: "Экономические преступления и экстрадиция",
      general: "Международная практика",
    },
  },
  zh: {
    definition: "定义",
    practice: "实务要点",
    sources: "法律依据",
    related: "相关术语",
    area: "业务领域",
    seeArea: "查看业务领域",
    back: "返回法律词典",
    readDefinition: "查看定义",
    disclaimer: "本内容仅供参考，不能替代律师对具体案件的分析。",
    pillar: {
      "private-clients": "国际家事",
      "private-wealth": "继承与财富",
      "business-disputes": "企业与争议",
      penal: "经济刑事与引渡",
      general: "国际实务",
    },
  },
  fr: {
    definition: "Définition",
    practice: "En pratique",
    sources: "Base juridique",
    related: "Termes associés",
    area: "Domaine de pratique",
    seeArea: "Voir le domaine",
    back: "Retour au dictionnaire",
    readDefinition: "Lire la définition",
    disclaimer: "Contenu informatif. Il ne remplace pas l’analyse d’un cas concret par un avocat.",
    pillar: {
      "private-clients": "Famille internationale",
      "private-wealth": "Successions et patrimoine",
      "business-disputes": "Entreprise et litiges",
      penal: "Pénal des affaires et extradition",
      general: "Pratique internationale",
    },
  },
  ar: {
    definition: "التعريف",
    practice: "من الناحية العملية",
    sources: "الأساس القانوني",
    related: "مصطلحات ذات صلة",
    area: "مجال الممارسة",
    seeArea: "عرض المجال",
    back: "العودة إلى القاموس",
    readDefinition: "اقرأ التعريف",
    disclaimer: "محتوى إعلامي لا يغني عن تحليل محامٍ لحالة محددة.",
    pillar: {
      "private-clients": "الأسرة الدولية",
      "private-wealth": "المواريث والثروات",
      "business-disputes": "الشركات والنزاعات",
      penal: "القانون الجنائي الاقتصادي والتسليم",
      general: "الممارسة الدولية",
    },
  },
};

/** Página del área de práctica de cada pilar. */
export const PILLAR_PAGE: Record<GlossaryPillar, string> = {
  "private-clients": "private-clients",
  "private-wealth": "private-wealth",
  "business-disputes": "business-disputes",
  penal: "penal-economico-extradicion",
  general: "legal-intelligence",
};
