import type { Locale } from "../../i18n";
import es from "./es";
import en from "./en";
import de from "./de";
import pt from "./pt";
import ru from "./ru";
import zh from "./zh";
import fr from "./fr";
import ar from "./ar";

/**
 * Diccionario jurídico propio de RRYP Global: términos con ficha propia
 * (/{idioma}/diccionario-juridico/{slug}/), en los 8 idiomas de la web.
 *
 * Cada término cita su base normativa con enlace a la fuente oficial (BOE, EUR-Lex, HCCH,
 * Naciones Unidas). Los enlaces del BOE y de la HCCH se comprobaron uno a uno; los de
 * EUR-Lex usan el identificador europeo de legislación (ELI) del reglamento citado.
 */

export type GlossaryPillar = "private-clients" | "private-wealth" | "business-disputes" | "penal" | "general";

export interface GlossaryText {
  term: string;
  /** Letra del índice alfabético (en chino, inicial del pinyin). Si falta, la primera letra del término. */
  letter?: string;
  definition: string;
  practice: string;
}

export interface GlossaryTerm {
  slug: string;
  pillar: GlossaryPillar;
  sources: SourceId[];
  related: string[];
}

type Labels = Record<Locale, string>;

function euReg(code: string, union: "UE" | "CE"): Labels {
  const ec = union === "CE";
  return {
    es: `Reglamento (${union}) ${code}`,
    en: `Regulation (${ec ? "EC" : "EU"}) ${code}`,
    de: `Verordnung (${ec ? "EG" : "EU"}) ${code}`,
    pt: `Regulamento (${union}) ${code}`,
    ru: `Регламент (ЕС) ${code}`,
    zh: `${ec ? "欧共体" : "欧盟"}条例 ${code}`,
    fr: `Règlement (${union}) ${code}`,
    ar: `${ec ? "لائحة الجماعة الأوروبية" : "لائحة الاتحاد الأوروبي"} ${code}`,
  };
}

const ELI = (year: number, num: number) => `https://eur-lex.europa.eu/eli/reg/${year}/${num}/oj`;
const HCCH = (cid: number) => `https://www.hcch.net/es/instruments/conventions/full-text/?cid=${cid}`;
const BOE = (id: string) => `https://www.boe.es/buscar/act.php?id=${id}`;

export const SOURCES = {
  "reg-2019-1111": { url: ELI(2019, 1111), label: euReg("2019/1111", "UE") },
  "reg-1259-2010": { url: ELI(2010, 1259), label: euReg("1259/2010", "UE") },
  "reg-2016-1103": { url: ELI(2016, 1103), label: euReg("2016/1103", "UE") },
  "reg-4-2009": { url: ELI(2009, 4), label: euReg("4/2009", "CE") },
  "reg-650-2012": { url: ELI(2012, 650), label: euReg("650/2012", "UE") },
  "reg-1215-2012": { url: ELI(2012, 1215), label: euReg("1215/2012", "UE") },
  "reg-593-2008": { url: ELI(2008, 593), label: euReg("593/2008", "CE") },
  "reg-864-2007": { url: ELI(2007, 864), label: euReg("864/2007", "CE") },
  "reg-2020-1784": { url: ELI(2020, 1784), label: euReg("2020/1784", "UE") },
  "reg-1896-2006": { url: ELI(2006, 1896), label: euReg("1896/2006", "CE") },
  "reg-2015-848": { url: ELI(2015, 848), label: euReg("2015/848", "UE") },
  "fd-2002-584": {
    url: "https://eur-lex.europa.eu/eli/dec_framw/2002/584/oj",
    label: {
      es: "Decisión Marco 2002/584/JAI",
      en: "Framework Decision 2002/584/JHA",
      de: "Rahmenbeschluss 2002/584/JI",
      pt: "Decisão-Quadro 2002/584/JAI",
      ru: "Рамочное решение 2002/584/JHA",
      zh: "欧盟框架决定 2002/584/JHA",
      fr: "Décision-cadre 2002/584/JAI",
      ar: "القرار الإطاري 2002/584/JAI",
    },
  },
  "hcch-1980": {
    url: HCCH(24),
    label: {
      es: "Convenio de La Haya de 1980 sobre sustracción internacional de menores",
      en: "1980 Hague Child Abduction Convention",
      de: "Haager Kindesentführungsübereinkommen von 1980",
      pt: "Convenção da Haia de 1980 sobre o rapto internacional de crianças",
      ru: "Гаагская конвенция 1980 года о похищении детей",
      zh: "1980年海牙国际诱拐儿童民事方面公约",
      fr: "Convention de La Haye de 1980 sur l’enlèvement international d’enfants",
      ar: "اتفاقية لاهاي لعام 1980 بشأن الاختطاف الدولي للأطفال",
    },
  },
  "hcch-1996": {
    url: HCCH(70),
    label: {
      es: "Convenio de La Haya de 1996 sobre protección de niños",
      en: "1996 Hague Child Protection Convention",
      de: "Haager Kinderschutzübereinkommen von 1996",
      pt: "Convenção da Haia de 1996 sobre a proteção de crianças",
      ru: "Гаагская конвенция 1996 года о защите детей",
      zh: "1996年海牙儿童保护公约",
      fr: "Convention de La Haye de 1996 sur la protection des enfants",
      ar: "اتفاقية لاهاي لعام 1996 بشأن حماية الأطفال",
    },
  },
  "hcch-2007": {
    url: HCCH(133),
    label: {
      es: "Protocolo de La Haya de 2007 sobre la ley aplicable a las obligaciones alimenticias",
      en: "2007 Hague Protocol on the law applicable to maintenance obligations",
      de: "Haager Unterhaltsprotokoll von 2007",
      pt: "Protocolo da Haia de 2007 sobre a lei aplicável às obrigações alimentares",
      ru: "Гаагский протокол 2007 года о праве, применимом к алиментным обязательствам",
      zh: "2007年海牙扶养义务法律适用议定书",
      fr: "Protocole de La Haye de 2007 sur la loi applicable aux obligations alimentaires",
      ar: "بروتوكول لاهاي لعام 2007 بشأن القانون الواجب التطبيق على التزامات النفقة",
    },
  },
  "hcch-1965": {
    url: HCCH(17),
    label: {
      es: "Convenio de La Haya de 1965 sobre notificación en el extranjero",
      en: "1965 Hague Service Convention",
      de: "Haager Zustellungsübereinkommen von 1965",
      pt: "Convenção da Haia de 1965 sobre citação e notificação no estrangeiro",
      ru: "Гаагская конвенция 1965 года о вручении документов за границей",
      zh: "1965年海牙送达公约",
      fr: "Convention de La Haye de 1965 sur la signification à l’étranger",
      ar: "اتفاقية لاهاي لعام 1965 بشأن التبليغ في الخارج",
    },
  },
  "hcch-1985-trusts": {
    url: HCCH(59),
    label: {
      es: "Convenio de La Haya de 1985 sobre la ley aplicable al trust",
      en: "1985 Hague Trusts Convention",
      de: "Haager Trust-Übereinkommen von 1985",
      pt: "Convenção da Haia de 1985 sobre a lei aplicável aos trusts",
      ru: "Гаагская конвенция 1985 года о праве, применимом к трастам",
      zh: "1985年海牙信托法律适用及承认公约",
      fr: "Convention de La Haye de 1985 sur la loi applicable au trust",
      ar: "اتفاقية لاهاي لعام 1985 بشأن القانون الواجب التطبيق على الترست",
    },
  },
  "ny-1958": {
    url: "https://uncitral.un.org/es/texts/arbitration/conventions/foreign_arbitral_awards",
    label: {
      es: "Convención de Nueva York de 1958",
      en: "1958 New York Convention",
      de: "New Yorker Übereinkommen von 1958",
      pt: "Convenção de Nova Iorque de 1958",
      ru: "Нью-Йоркская конвенция 1958 года",
      zh: "1958年《纽约公约》",
      fr: "Convention de New York de 1958",
      ar: "اتفاقية نيويورك لعام 1958",
    },
  },
  "interpol-red": {
    url: "https://www.interpol.int/How-we-work/Notices/Red-Notices",
    label: {
      es: "Interpol: notificaciones rojas",
      en: "INTERPOL: Red Notices",
      de: "INTERPOL: Red Notices",
      pt: "INTERPOL: difusões vermelhas",
      ru: "Интерпол: красные уведомления",
      zh: "国际刑警组织：红色通缉令",
      fr: "INTERPOL : notices rouges",
      ar: "الإنتربول: النشرات الحمراء",
    },
  },
  "es-cc": {
    url: BOE("BOE-A-1889-4763"),
    label: {
      es: "Código Civil español",
      en: "Spanish Civil Code",
      de: "Spanisches Zivilgesetzbuch (Código Civil)",
      pt: "Código Civil espanhol",
      ru: "Гражданский кодекс Испании",
      zh: "西班牙民法典",
      fr: "Code civil espagnol",
      ar: "القانون المدني الإسباني",
    },
  },
  "es-cp": {
    url: BOE("BOE-A-1995-25444"),
    label: {
      es: "Código Penal español",
      en: "Spanish Criminal Code",
      de: "Spanisches Strafgesetzbuch (Código Penal)",
      pt: "Código Penal espanhol",
      ru: "Уголовный кодекс Испании",
      zh: "西班牙刑法典",
      fr: "Code pénal espagnol",
      ar: "قانون العقوبات الإسباني",
    },
  },
  "es-lec": {
    url: BOE("BOE-A-2000-323"),
    label: {
      es: "Ley 1/2000 de Enjuiciamiento Civil",
      en: "Spanish Civil Procedure Act (Law 1/2000)",
      de: "Spanische Zivilprozessordnung (Ley 1/2000)",
      pt: "Lei espanhola de Processo Civil (Lei 1/2000)",
      ru: "Гражданский процессуальный закон Испании (Закон 1/2000)",
      zh: "西班牙民事诉讼法（第1/2000号法律）",
      fr: "Code de procédure civile espagnol (loi 1/2000)",
      ar: "قانون الإجراءات المدنية الإسباني (القانون 1/2000)",
    },
  },
  "es-lopj": {
    url: BOE("BOE-A-1985-12666"),
    label: {
      es: "Ley Orgánica 6/1985 del Poder Judicial",
      en: "Spanish Judiciary Act (Organic Law 6/1985)",
      de: "Spanisches Gerichtsverfassungsgesetz (Ley Orgánica 6/1985)",
      pt: "Lei Orgânica espanhola do Poder Judicial (6/1985)",
      ru: "Органический закон Испании 6/1985 о судебной власти",
      zh: "西班牙司法权组织法（第6/1985号）",
      fr: "Loi organique espagnole 6/1985 du pouvoir judiciaire",
      ar: "القانون الأساسي الإسباني 6/1985 للسلطة القضائية",
    },
  },
  "es-ljv": {
    url: BOE("BOE-A-2015-7391"),
    label: {
      es: "Ley 15/2015 de la Jurisdicción Voluntaria",
      en: "Spanish Voluntary Jurisdiction Act (Law 15/2015)",
      de: "Spanisches Gesetz über die freiwillige Gerichtsbarkeit (Ley 15/2015)",
      pt: "Lei espanhola da Jurisdição Voluntária (Lei 15/2015)",
      ru: "Закон Испании 15/2015 о добровольной юрисдикции",
      zh: "西班牙非讼管辖法（第15/2015号法律）",
      fr: "Loi espagnole 15/2015 sur la juridiction gracieuse",
      ar: "القانون الإسباني 15/2015 بشأن القضاء الولائي",
    },
  },
  "es-l29-2015": {
    url: BOE("BOE-A-2015-8564"),
    label: {
      es: "Ley 29/2015 de cooperación jurídica internacional en materia civil",
      en: "Spanish International Legal Cooperation in Civil Matters Act (Law 29/2015)",
      de: "Spanisches Gesetz über die internationale Rechtshilfe in Zivilsachen (Ley 29/2015)",
      pt: "Lei espanhola 29/2015 de cooperação jurídica internacional em matéria civil",
      ru: "Закон Испании 29/2015 о международном правовом сотрудничестве по гражданским делам",
      zh: "西班牙民事国际司法合作法（第29/2015号法律）",
      fr: "Loi espagnole 29/2015 de coopération juridique internationale en matière civile",
      ar: "القانون الإسباني 29/2015 بشأن التعاون القانوني الدولي في المسائل المدنية",
    },
  },
  "es-isd": {
    url: BOE("BOE-A-1987-28141"),
    label: {
      es: "Ley 29/1987 del Impuesto sobre Sucesiones y Donaciones",
      en: "Spanish Inheritance and Gift Tax Act (Law 29/1987)",
      de: "Spanisches Erbschaft- und Schenkungsteuergesetz (Ley 29/1987)",
      pt: "Lei espanhola do Imposto sobre Sucessões e Doações (Lei 29/1987)",
      ru: "Закон Испании 29/1987 о налоге на наследование и дарение",
      zh: "西班牙继承与赠与税法（第29/1987号法律）",
      fr: "Loi espagnole 29/1987 sur l’impôt sur les successions et donations",
      ar: "القانون الإسباني 29/1987 بشأن ضريبة الإرث والهبات",
    },
  },
  "es-trlc": {
    url: BOE("BOE-A-2020-4859"),
    label: {
      es: "Texto refundido de la Ley Concursal (Real Decreto Legislativo 1/2020)",
      en: "Spanish Insolvency Act (Royal Legislative Decree 1/2020)",
      de: "Spanisches Insolvenzgesetz (Real Decreto Legislativo 1/2020)",
      pt: "Lei da Insolvência espanhola (Real Decreto Legislativo 1/2020)",
      ru: "Закон Испании о несостоятельности (Королевский законодательный декрет 1/2020)",
      zh: "西班牙破产法（第1/2020号皇家立法令）",
      fr: "Loi espagnole sur l’insolvabilité (décret royal législatif 1/2020)",
      ar: "قانون الإعسار الإسباني (المرسوم الملكي التشريعي 1/2020)",
    },
  },
  "es-arbitraje": {
    url: BOE("BOE-A-2003-23646"),
    label: {
      es: "Ley 60/2003 de Arbitraje",
      en: "Spanish Arbitration Act (Law 60/2003)",
      de: "Spanisches Schiedsgesetz (Ley 60/2003)",
      pt: "Lei espanhola de Arbitragem (Lei 60/2003)",
      ru: "Закон Испании 60/2003 об арбитраже",
      zh: "西班牙仲裁法（第60/2003号法律）",
      fr: "Loi espagnole 60/2003 sur l’arbitrage",
      ar: "القانون الإسباني 60/2003 بشأن التحكيم",
    },
  },
  "es-lo-1-2025": {
    url: BOE("BOE-A-2025-76"),
    label: {
      es: "Ley Orgánica 1/2025 de eficiencia del Servicio Público de Justicia",
      en: "Spanish Organic Law 1/2025 on the efficiency of the public justice service",
      de: "Spanisches Organgesetz 1/2025 zur Effizienz der Justiz",
      pt: "Lei Orgânica espanhola 1/2025 de eficiência do Serviço Público de Justiça",
      ru: "Органический закон Испании 1/2025 об эффективности правосудия",
      zh: "西班牙第1/2025号组织法（司法公共服务效率）",
      fr: "Loi organique espagnole 1/2025 sur l’efficacité du service public de la justice",
      ar: "القانون الأساسي الإسباني 1/2025 بشأن كفاءة مرفق العدالة",
    },
  },
  "es-competencia-desleal": {
    url: BOE("BOE-A-1991-628"),
    label: {
      es: "Ley 3/1991 de Competencia Desleal",
      en: "Spanish Unfair Competition Act (Law 3/1991)",
      de: "Spanisches Gesetz gegen den unlauteren Wettbewerb (Ley 3/1991)",
      pt: "Lei espanhola da Concorrência Desleal (Lei 3/1991)",
      ru: "Закон Испании 3/1991 о недобросовестной конкуренции",
      zh: "西班牙反不正当竞争法（第3/1991号法律）",
      fr: "Loi espagnole 3/1991 sur la concurrence déloyale",
      ar: "القانون الإسباني 3/1991 بشأن المنافسة غير المشروعة",
    },
  },
  "es-extradicion": {
    url: BOE("BOE-A-1985-4816"),
    label: {
      es: "Ley 4/1985 de Extradición Pasiva",
      en: "Spanish Passive Extradition Act (Law 4/1985)",
      de: "Spanisches Gesetz über die passive Auslieferung (Ley 4/1985)",
      pt: "Lei espanhola de Extradição Passiva (Lei 4/1985)",
      ru: "Закон Испании 4/1985 о пассивной экстрадиции",
      zh: "西班牙被动引渡法（第4/1985号法律）",
      fr: "Loi espagnole 4/1985 sur l’extradition passive",
      ar: "القانون الإسباني 4/1985 بشأن التسليم السلبي",
    },
  },
  "es-l23-2014": {
    url: BOE("BOE-A-2014-12029"),
    label: {
      es: "Ley 23/2014 de reconocimiento mutuo de resoluciones penales en la Unión Europea",
      en: "Spanish Act on mutual recognition of criminal decisions in the EU (Law 23/2014)",
      de: "Spanisches Gesetz über die gegenseitige Anerkennung strafrechtlicher Entscheidungen in der EU (Ley 23/2014)",
      pt: "Lei espanhola 23/2014 de reconhecimento mútuo de decisões penais na União Europeia",
      ru: "Закон Испании 23/2014 о взаимном признании уголовных решений в ЕС",
      zh: "西班牙欧盟刑事判决相互承认法（第23/2014号法律）",
      fr: "Loi espagnole 23/2014 sur la reconnaissance mutuelle des décisions pénales dans l’UE",
      ar: "القانون الإسباني 23/2014 بشأن الاعتراف المتبادل بالأحكام الجنائية في الاتحاد الأوروبي",
    },
  },
  "es-blanqueo": {
    url: BOE("BOE-A-2010-6737"),
    label: {
      es: "Ley 10/2010 de prevención del blanqueo de capitales",
      en: "Spanish Anti-Money Laundering Act (Law 10/2010)",
      de: "Spanisches Geldwäschegesetz (Ley 10/2010)",
      pt: "Lei espanhola de prevenção do branqueamento de capitais (Lei 10/2010)",
      ru: "Закон Испании 10/2010 о противодействии отмыванию денег",
      zh: "西班牙反洗钱法（第10/2010号法律）",
      fr: "Loi espagnole 10/2010 sur la prévention du blanchiment de capitaux",
      ar: "القانون الإسباني 10/2010 بشأن مكافحة غسل الأموال",
    },
  },
  "es-traductores": {
    url: BOE("BOE-A-2009-20767"),
    label: {
      es: "Real Decreto 2002/2009 (traductores-intérpretes jurados)",
      en: "Royal Decree 2002/2009 (sworn translators)",
      de: "Königliches Dekret 2002/2009 (vereidigte Übersetzer)",
      pt: "Real Decreto 2002/2009 (tradutores-intérpretes ajuramentados)",
      ru: "Королевский декрет 2002/2009 (присяжные переводчики)",
      zh: "第2002/2009号皇家法令（宣誓翻译）",
      fr: "Décret royal 2002/2009 (traducteurs-interprètes assermentés)",
      ar: "المرسوم الملكي 2002/2009 (المترجمون المحلّفون)",
    },
  },
} satisfies Record<string, { url: string; label: Labels }>;

export type SourceId = keyof typeof SOURCES;

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // Familia internacional (Private Clients)
  { slug: "residencia-habitual", pillar: "private-clients", sources: ["reg-2019-1111", "reg-650-2012"], related: ["responsabilidad-parental", "reglamento-europeo-sucesiones", "competencia-judicial-internacional"] },
  { slug: "responsabilidad-parental", pillar: "private-clients", sources: ["reg-2019-1111", "hcch-1996", "es-cc"], related: ["residencia-habitual", "custodia-compartida", "reglamento-bruselas-ii-ter"] },
  { slug: "reglamento-bruselas-ii-ter", pillar: "private-clients", sources: ["reg-2019-1111"], related: ["responsabilidad-parental", "convenio-la-haya-1980-sustraccion-menores", "exequatur"] },
  { slug: "reglamento-roma-iii", pillar: "private-clients", sources: ["reg-1259-2010"], related: ["divorcio-ante-notario", "regimen-economico-matrimonial", "residencia-habitual"] },
  { slug: "convenio-la-haya-1980-sustraccion-menores", pillar: "private-clients", sources: ["hcch-1980", "reg-2019-1111"], related: ["autoridad-central", "residencia-habitual", "responsabilidad-parental"] },
  { slug: "autoridad-central", pillar: "private-clients", sources: ["hcch-1980", "reg-2019-1111", "reg-4-2009"], related: ["convenio-la-haya-1980-sustraccion-menores", "pension-alimentos-internacional"] },
  { slug: "pension-alimentos-internacional", pillar: "private-clients", sources: ["reg-4-2009", "hcch-2007"], related: ["pension-compensatoria", "autoridad-central", "exequatur"] },
  { slug: "pension-compensatoria", pillar: "private-clients", sources: ["es-cc"], related: ["convenio-regulador", "pension-alimentos-internacional", "regimen-economico-matrimonial"] },
  { slug: "regimen-economico-matrimonial", pillar: "private-clients", sources: ["reg-2016-1103", "es-cc"], related: ["capitulaciones-matrimoniales", "reglamento-roma-iii", "convenio-regulador"] },
  { slug: "capitulaciones-matrimoniales", pillar: "private-clients", sources: ["es-cc", "reg-2016-1103"], related: ["regimen-economico-matrimonial", "convenio-regulador"] },
  { slug: "convenio-regulador", pillar: "private-clients", sources: ["es-cc"], related: ["divorcio-ante-notario", "custodia-compartida", "pension-compensatoria"] },
  { slug: "custodia-compartida", pillar: "private-clients", sources: ["es-cc", "reg-2019-1111"], related: ["responsabilidad-parental", "convenio-regulador", "residencia-habitual"] },
  { slug: "divorcio-ante-notario", pillar: "private-clients", sources: ["es-cc", "es-ljv"], related: ["convenio-regulador", "reglamento-roma-iii"] },
  { slug: "exequatur", pillar: "private-clients", sources: ["es-l29-2015", "reg-1215-2012", "reg-2019-1111"], related: ["reglamento-bruselas-i-bis", "reglamento-bruselas-ii-ter", "traduccion-jurada"] },
  // Sucesiones y patrimonio (Private Wealth)
  { slug: "reglamento-europeo-sucesiones", pillar: "private-wealth", sources: ["reg-650-2012"], related: ["certificado-sucesorio-europeo", "eleccion-ley-sucesoria", "residencia-habitual"] },
  { slug: "certificado-sucesorio-europeo", pillar: "private-wealth", sources: ["reg-650-2012"], related: ["reglamento-europeo-sucesiones", "heredero-y-legatario"] },
  { slug: "eleccion-ley-sucesoria", pillar: "private-wealth", sources: ["reg-650-2012"], related: ["reglamento-europeo-sucesiones", "legitima"] },
  { slug: "legitima", pillar: "private-wealth", sources: ["es-cc"], related: ["eleccion-ley-sucesoria", "heredero-y-legatario", "testamento-olografo"] },
  { slug: "heredero-y-legatario", pillar: "private-wealth", sources: ["es-cc"], related: ["beneficio-de-inventario", "legitima", "declaracion-de-herederos"] },
  { slug: "beneficio-de-inventario", pillar: "private-wealth", sources: ["es-cc", "es-ljv"], related: ["heredero-y-legatario", "declaracion-de-herederos"] },
  { slug: "declaracion-de-herederos", pillar: "private-wealth", sources: ["es-cc", "es-ljv"], related: ["heredero-y-legatario", "reglamento-europeo-sucesiones"] },
  { slug: "testamento-olografo", pillar: "private-wealth", sources: ["es-cc"], related: ["legitima", "eleccion-ley-sucesoria"] },
  { slug: "impuesto-sucesiones-no-residentes", pillar: "private-wealth", sources: ["es-isd"], related: ["reglamento-europeo-sucesiones", "declaracion-de-herederos"] },
  { slug: "trust", pillar: "private-wealth", sources: ["hcch-1985-trusts"], related: ["reglamento-europeo-sucesiones", "impuesto-sucesiones-no-residentes"] },
  { slug: "insolvencia-transfronteriza", pillar: "private-wealth", sources: ["reg-2015-848", "es-trlc"], related: ["exoneracion-pasivo-insatisfecho", "competencia-judicial-internacional"] },
  { slug: "exoneracion-pasivo-insatisfecho", pillar: "private-wealth", sources: ["es-trlc"], related: ["insolvencia-transfronteriza"] },
  // Empresa y litigios (Business Disputes)
  { slug: "competencia-judicial-internacional", pillar: "business-disputes", sources: ["reg-1215-2012", "es-lopj"], related: ["reglamento-bruselas-i-bis", "clausula-de-sumision", "litispendencia-internacional"] },
  { slug: "reglamento-bruselas-i-bis", pillar: "business-disputes", sources: ["reg-1215-2012"], related: ["competencia-judicial-internacional", "clausula-de-sumision", "exequatur"] },
  { slug: "reglamento-roma-i", pillar: "business-disputes", sources: ["reg-593-2008"], related: ["reglamento-roma-ii", "clausula-de-sumision"] },
  { slug: "reglamento-roma-ii", pillar: "business-disputes", sources: ["reg-864-2007"], related: ["reglamento-roma-i", "competencia-desleal"] },
  { slug: "clausula-de-sumision", pillar: "business-disputes", sources: ["reg-1215-2012"], related: ["competencia-judicial-internacional", "arbitraje-internacional", "reglamento-roma-i"] },
  { slug: "arbitraje-internacional", pillar: "business-disputes", sources: ["es-arbitraje", "ny-1958"], related: ["convenio-nueva-york-1958", "clausula-de-sumision", "masc"] },
  { slug: "convenio-nueva-york-1958", pillar: "business-disputes", sources: ["ny-1958", "es-arbitraje"], related: ["arbitraje-internacional", "exequatur"] },
  { slug: "notificacion-internacional", pillar: "business-disputes", sources: ["reg-2020-1784", "hcch-1965"], related: ["exequatur", "traduccion-jurada", "proceso-monitorio-europeo"] },
  { slug: "proceso-monitorio-europeo", pillar: "business-disputes", sources: ["reg-1896-2006"], related: ["notificacion-internacional", "medidas-cautelares"] },
  { slug: "litispendencia-internacional", pillar: "business-disputes", sources: ["reg-1215-2012", "es-l29-2015"], related: ["competencia-judicial-internacional", "reglamento-bruselas-i-bis"] },
  { slug: "medidas-cautelares", pillar: "business-disputes", sources: ["es-lec", "reg-1215-2012"], related: ["proceso-monitorio-europeo", "competencia-judicial-internacional"] },
  { slug: "masc", pillar: "business-disputes", sources: ["es-lo-1-2025"], related: ["arbitraje-internacional", "medidas-cautelares"] },
  { slug: "competencia-desleal", pillar: "business-disputes", sources: ["es-competencia-desleal", "reg-864-2007"], related: ["reglamento-roma-ii", "medidas-cautelares"] },
  // Penal económico y extradición
  { slug: "orden-europea-detencion-entrega", pillar: "penal", sources: ["fd-2002-584", "es-l23-2014"], related: ["extradicion-pasiva", "notificacion-roja-interpol"] },
  { slug: "extradicion-pasiva", pillar: "penal", sources: ["es-extradicion"], related: ["orden-europea-detencion-entrega", "notificacion-roja-interpol"] },
  { slug: "notificacion-roja-interpol", pillar: "penal", sources: ["interpol-red"], related: ["extradicion-pasiva", "orden-europea-detencion-entrega"] },
  { slug: "responsabilidad-penal-persona-juridica", pillar: "penal", sources: ["es-cp"], related: ["blanqueo-de-capitales"] },
  { slug: "blanqueo-de-capitales", pillar: "penal", sources: ["es-cp", "es-blanqueo"], related: ["responsabilidad-penal-persona-juridica"] },
  // Práctica general
  { slug: "traduccion-jurada", pillar: "general", sources: ["es-traductores"], related: ["exequatur", "notificacion-internacional"] },
];

export const GLOSSARY_TEXTS: Record<Locale, Record<string, GlossaryText>> = { es, en, de, pt, ru, zh, fr, ar };

export function glossaryLetter(text: GlossaryText, lang: Locale) {
  if (text.letter) return text.letter;
  const first = text.term.normalize("NFKD").replace(/\p{Mark}/gu, "").charAt(0);
  return first.toLocaleUpperCase(lang);
}

export function getGlossaryTerm(slug: string) {
  return GLOSSARY_TERMS.find((t) => t.slug === slug);
}

export function getGlossaryText(slug: string, lang: Locale): GlossaryText {
  const text = GLOSSARY_TEXTS[lang][slug] ?? GLOSSARY_TEXTS.es[slug];
  if (!text) throw new Error(`Término del diccionario sin texto: ${slug}`);
  return text;
}

/** Comprobación de integridad: cada término tiene texto en los 6 idiomas y sus relacionados existen. */
export function glossaryProblems(): string[] {
  const problems: string[] = [];
  const slugs = new Set(GLOSSARY_TERMS.map((t) => t.slug));
  for (const term of GLOSSARY_TERMS) {
    for (const lang of Object.keys(GLOSSARY_TEXTS) as Locale[]) {
      if (!GLOSSARY_TEXTS[lang][term.slug]) problems.push(`${term.slug}: falta el texto en ${lang}`);
    }
    for (const rel of term.related) if (!slugs.has(rel)) problems.push(`${term.slug}: relacionado inexistente ${rel}`);
  }
  for (const lang of Object.keys(GLOSSARY_TEXTS) as Locale[]) {
    for (const slug of Object.keys(GLOSSARY_TEXTS[lang])) if (!slugs.has(slug)) problems.push(`${lang}: texto sobrante ${slug}`);
  }
  return problems;
}
