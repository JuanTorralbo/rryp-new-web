import { getLocalizedPosts } from "./blog";
import { WP_ARTICLES } from "./wp";

export const CATEGORY_ARCHIVES = [
  ["asuntos-representativos", "Asuntos representativos"],
  ["empresa-internacional", "Empresa internacional"],
  ["empresa-internacional/conflictos-economicos-transfronterizos", "Conflictos empresariales transfronterizos"],
  ["empresa-internacional/contratos-internacionales-y-tecnologia", "Contratos internacionales y tecnológicos"],
  ["empresa-internacional/cumplimiento-normativo", "Cumplimiento normativo"],
  ["empresa-internacional/inteligencia-artificial-y-otras-tecnologias", "Inteligencia artificial y otras tecnologías"],
  ["familia-internacional", "Familia internacional"],
  ["familia-internacional/custodia", "Custodia internacional"],
  ["familia-internacional/divorcio", "Divorcio internacional"],
  ["familia-internacional/sustraccion-internacional", "Sustracción internacional"],
  ["patrimonio-internacional", "Patrimonio internacional"],
  ["patrimonio-internacional/criptomonedas-y-criptoactivos", "Criptomonedas y criptoactivos"],
  ["patrimonio-internacional/herencias-internacionales", "Herencias internacionales"],
  ["patrimonio-internacional/insolvencia", "Insolvencia y crisis patrimonial internacional"],
  ["patrimonio-internacional/liquidacion-de-bienes-conyugales", "Liquidación internacional de bienes conyugales"],
  ["delitos", "Delitos internacionales"],
  ["procesos-judiciales-internacionales-en-espana", "Derecho comparado internacional"],
  ["preguntas-frecuentes-internacionales", "Diccionario jurídico internacional"],
  ["noticias", "Noticias de RRYP Global"],
] as const;

const spanishPosts = getLocalizedPosts("es");
const articlesBySlug = new Map(WP_ARTICLES.map((article) => [article.slug, article]));
const normalize = (text: string) => text.normalize("NFC").toLowerCase();

export function postsInCategory(path: string) {
  const categories = new Set(CATEGORY_ARCHIVES
    .filter(([slug]) => slug === path || slug.startsWith(`${path}/`))
    .map(([slug, label]) => normalize(slug === "noticias" ? "Noticias" : label)));

  return spanishPosts.filter(({ slug }) => {
    const article = articlesBySlug.get(slug);
    return article && [article.category, ...(article.categories ?? [])].some((name) => categories.has(normalize(name)));
  });
}

export function postsByAuthor(name: string) {
  return spanishPosts.filter(({ slug }) => articlesBySlug.get(slug)?.author === name);
}
