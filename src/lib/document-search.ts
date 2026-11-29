export interface SearchDocument {
  title: string;
  excerpt?: string;
  category?: string;
}

export const MAX_QUERY_LENGTH = 1800;

const stopWords = new Set(
  ("que como cual cuales quien cuando donde para por con del las los una unos sus este esta sobre el la al en y o de " +
   "what how who when where which for from the and can could should would about with have a an at to in of " +
   "was wie wer wann wo welche welcher und oder der die das ein eine mit von fur ist im zu " +
   "qual quais quem onde porque para que uma um em nao dos das sobre " +
   "что как кто когда где какие для или при про это можно можете мой мои мне " +
   "dans avec pour quel quelle quelles quels quoi est les des aux par une sur entre peut pouvez comment quand voici " +
   "كيف ماذا متى اين الذي التي يمكن يجوز اذا هذا هذه عند على الى عن بين مع هل").split(" "),
);

const spanishEquivalents: Record<string, string> = {
  divorce: "divorcio", scheidung: "divorcio", divorcio: "divorcio", развод: "divorcio", 离婚: "divorcio",
  custody: "custodia", sorgerecht: "custodia", guarda: "custodia", опека: "custodia", 监护: "custodia",
  abduction: "sustraccion menores", entfuhrung: "sustraccion menores", rapto: "sustraccion menores", похищение: "sustraccion menores", 绑架: "sustraccion menores",
  inheritance: "herencia sucesiones", erbe: "herencia", heranca: "herencia", наследство: "herencia", 继承: "herencia",
  extradition: "extradicion", auslieferung: "extradicion", extradicao: "extradicion", экстрадиция: "extradicion", 引渡: "extradicion",
  contract: "contrato", vertrag: "contrato", контракт: "contrato", 合同: "contrato",
  insolvency: "insolvencia concurso", insolvenz: "insolvencia", банкротство: "insolvencia", 破产: "insolvencia",
  garde: "custodia", succession: "herencia sucesiones", enlevement: "sustraccion menores",
  contrat: "contrato", litige: "litigio", insolvabilite: "insolvencia",
  طلاق: "divorcio", الطلاق: "divorcio", حضانة: "custodia", الحضانة: "custodia",
  ميراث: "herencia", الميراث: "herencia", تركة: "herencia", عقد: "contrato", العقد: "contrato", تسليم: "extradicion",
};

let chinese: Intl.Segmenter | undefined;
const normalizedDocuments = new WeakMap<SearchDocument, { title: string; titleTerms: Set<string>; excerptTerms: Set<string> }>();

function normalize(text: string): string {
  return text.normalize("NFKD").toLowerCase().replace(/\p{Mark}/gu, "");
}

function terms(text: string): Set<string> {
  const matches = text.match(/\p{Script=Han}+|[\p{Letter}\p{Number}]+/gu) ?? [];
  return new Set(matches.flatMap((word) =>
    /\p{Script=Han}/u.test(word)
      ? [...(chinese ??= new Intl.Segmenter("zh", { granularity: "word" })).segment(word)].map(({ segment }) => segment)
      : word.length >= 3 && !stopWords.has(word) ? [word] : [],
  ));
}

export function spanishSearchTerms(query: string): string {
  return [...terms(normalize(query))].map((word) => spanishEquivalents[word] ?? word).join(" ");
}

export function rankDocuments<T extends SearchDocument>(query: string, documents: readonly T[], limit: number): T[] {
  const phrase = normalize(query.slice(0, MAX_QUERY_LENGTH)).trim();
  const queryTerms = terms(phrase);
  if (!queryTerms.size) return [];

  return documents.map((document) => {
    let text = normalizedDocuments.get(document);
    if (!text) {
      const title = normalize(document.title);
      text = {
        title,
        titleTerms: terms(title),
        excerptTerms: terms(normalize(`${document.category ?? ""} ${document.excerpt ?? ""}`)),
      };
      normalizedDocuments.set(document, text);
    }
    const { title, titleTerms, excerptTerms } = text;
    let score = title.includes(phrase) ? 8 : 0;
    for (const word of queryTerms) {
      if (titleTerms.has(word)) score += 5;
      else if (excerptTerms.has(word)) score += 2;
      else if (word.length >= 4 && title.includes(word)) score += 3;
    }
    return { score, document };
  })
  .filter(({ score }) => score > 0)
  .sort((a, b) => b.score - a.score)
  .slice(0, limit)
  .map(({ document }) => document);
}

export interface EditorialSource extends SearchDocument {
  kind: "article" | "case" | "specialty";
  url: string;
  lang: string;
}
