/**
 * Interfaz del buscador global (se carga solo al abrirlo).
 *
 * Busca en el índice de texto completo de Pagefind (todas las páginas de la web en el
 * idioma de la página, no solo los artículos), agrupa los resultados por tipo, enseña el
 * fragmento donde aparece el término y lleva directo al apartado de la página.
 */
import searchCss from "../styles/search.css?inline";
import { SEARCH_COPY, SEARCH_KINDS, type SearchCopy, type SearchKind } from "../data/search-copy";

interface SubResult {
  title: string;
  url: string;
  excerpt: string;
  locations?: number[];
}
interface ResultData {
  url: string;
  excerpt: string;
  meta: { title?: string; kind?: string; portrait?: string };
  sub_results?: SubResult[];
}
interface PagefindResult {
  id: string;
  score: number;
  data: () => Promise<ResultData>;
}
interface PagefindSearch {
  results: PagefindResult[];
  unfilteredResultCount: number;
  totalFilters?: Record<string, Record<string, number>>;
}
type Filters = Record<string, string | { any: string[] }>;
interface Pagefind {
  options: (opts: Record<string, unknown>) => Promise<void>;
  init: () => Promise<void> | void;
  preload: (term: string, opts?: { filters?: Filters }) => Promise<void>;
  search: (term: string, opts?: { filters?: Filters }) => Promise<PagefindSearch | null>;
}
interface SiteData {
  actions: { meeting: string; contact: string; whatsapp: string; phone: string; phoneLabel: string; email: string; emailLabel: string };
  explore: { title: string; url: string; kind: string }[];
}

type Tab = "all" | SearchKind;

const FIRM_KINDS: SearchKind[] = ["area", "office", "firm", "team", "resource", "legal"];
const RECENT_KEY = "rryp_search_recent";
const PAGE_SIZE = 10;

const docLang = (document.documentElement.lang || "es").slice(0, 2).toLowerCase();
const lang = SEARCH_COPY[docLang] ? docLang : "es";
const copy: SearchCopy = SEARCH_COPY[lang];
const number = new Intl.NumberFormat(lang === "ar" ? "ar" : lang);

const ICONS: Record<SearchKind | "search" | "action" | "recent" | "arrow" | "section", string> = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  area: '<path d="M12 3v18M5 21h14M7 7h10M7 7l-3 7h6zM17 7l-3 7h6z"/>',
  case: '<rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12h18"/>',
  article: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  team: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  office: '<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
  resource: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 7h6"/>',
  firm: '<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/>',
  legal: '<path d="M12 3l7 3v6c0 4.4-3 8-7 9-4-1-7-4.6-7-9V6z"/>',
  action: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  recent: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  section: '<path d="M9 6l6 6-6 6"/>',
};

const svg = (name: keyof typeof ICONS) =>
  `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));
const isKind = (k: unknown): k is SearchKind => SEARCH_KINDS.includes(k as SearchKind);

/** Rehace el extracto de Pagefind dejando pasar solo <mark>. */
function safeExcerpt(html: string) {
  const tpl = document.createElement("template");
  tpl.innerHTML = html;
  let out = "";
  tpl.content.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) out += esc(node.textContent);
    else if ((node as Element).tagName === "MARK") out += `<mark>${esc(node.textContent)}</mark>`;
    else out += esc(node.textContent);
  });
  return out;
}

function markedWords(html: string) {
  const tpl = document.createElement("template");
  tpl.innerHTML = html;
  return [...tpl.content.querySelectorAll("mark")].map((m) => (m.textContent || "").trim()).filter((w) => w.length > 1);
}

function highlight(text: string, words: string[]) {
  const unique = [...new Set(words.map((w) => w.toLowerCase()))].sort((a, b) => b.length - a.length);
  if (!unique.length) return esc(text);
  const pattern = new RegExp(`(${unique.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return text
    .split(pattern)
    .map((part, i) => (i % 2 ? `<mark>${esc(part)}</mark>` : esc(part)))
    .join("");
}

/**
 * Enlace con fragmento de texto (#:~:text=) para que el navegador resalte y centre la
 * frase encontrada al llegar. Si el navegador no lo admite, simplemente abre la página.
 */
function withTextFragment(url: string, excerpt: string) {
  // Los apartados ya llevan su ancla (#id): un fragmento de texto la anularía y el
  // navegador saltaría a la primera aparición de la palabra en la página.
  if (url.includes("#")) return url;
  const tpl = document.createElement("template");
  tpl.innerHTML = excerpt;
  const nodes = [...tpl.content.childNodes];
  const index = nodes.findIndex((n) => (n as Element).tagName === "MARK");
  if (index < 0) return url;
  const word = (nodes[index].textContent || "").trim();
  if (!word) return url;
  // Solo la palabra y la siguiente: con más contexto aumenta el riesgo de cruzar bloques
  // de la página y que el navegador no encuentre el texto.
  const next = (nodes[index + 1]?.textContent || "").split(/\s+/).filter(Boolean)[0] || "";
  const enc = (s: string) => encodeURIComponent(s).replace(/-/g, "%2D").replace(/,/g, "%2C");
  const directive = `${enc(word)}${/^[\p{Letter}\p{Number}]/u.test(next) && !/[.;:!?]$/.test(word) ? `,-${enc(next)}` : ""}`;
  return `${url}#:~:text=${directive}`;
}

function readRecent(): string[] {
  try {
    const list = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
    return Array.isArray(list) ? list.filter((x) => typeof x === "string").slice(0, 5) : [];
  } catch {
    return [];
  }
}

function saveRecent(term: string) {
  const clean = term.trim().slice(0, 80);
  if (clean.length < 2) return;
  try {
    const next = [clean, ...readRecent().filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 5);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    /* sin almacenamiento: no pasa nada */
  }
}

// ---------------------------------------------------------------------------
// Carga perezosa del índice y de los datos del idioma

let pagefindPromise: Promise<Pagefind> | null = null;
function getPagefind() {
  pagefindPromise ??= import(/* @vite-ignore */ `${"/pagefind/"}pagefind.js`).then(async (pf: Pagefind) => {
    await pf.options({ excerptLength: 24, ranking: { pageLength: 0.6, termSaturation: 1.3 } });
    await pf.init();
    return pf;
  });
  pagefindPromise.catch(() => (pagefindPromise = null));
  return pagefindPromise;
}

let siteDataPromise: Promise<SiteData | null> | null = null;
function getSiteData() {
  siteDataPromise ??= fetch(`/data/search-${lang}.json`)
    .then((r) => (r.ok ? (r.json() as Promise<SiteData>) : null))
    .catch(() => null);
  return siteDataPromise;
}

let pageCountPromise: Promise<number | null> | null = null;
function getPageCount() {
  pageCountPromise ??= fetch("/pagefind/pagefind-entry.json")
    .then((r) => (r.ok ? r.json() : null))
    .then((entry) => (entry?.languages?.[lang]?.page_count as number | undefined) ?? null)
    .catch(() => null);
  return pageCountPromise;
}

// ---------------------------------------------------------------------------
// Estructura del diálogo

let root: HTMLElement | null = null;
let input: HTMLInputElement;
let list: HTMLElement;
let tabsEl: HTMLElement;
let statusEl: HTMLElement;
let countEl: HTMLElement;
let clearBtn: HTMLButtonElement;
let lastTrigger: HTMLElement | null = null;
let activeIndex = -1;
let tab: Tab = "all";
let token = 0;
let debounce = 0;
let analyticsTimer = 0;
let shown = 0;
let currentSearch: PagefindSearch | null = null;

function build() {
  if (root) return root;
  // Estilos dentro de este módulo: así no se cuelan como hoja de estilos en cada página.
  const style = document.createElement("style");
  style.textContent = searchCss;
  document.head.appendChild(style);
  root = document.createElement("div");
  root.className = "rryp-search";
  root.hidden = true;
  root.dir = document.documentElement.dir || (lang === "ar" ? "rtl" : "ltr");
  root.innerHTML = `
    <div class="rs-backdrop" data-rs-close></div>
    <div class="rs-panel" role="dialog" aria-modal="true" aria-label="${esc(copy.dialog)}">
      <div class="rs-progress" aria-hidden="true"></div>
      <div class="rs-head">
        <span class="rs-head-icon">${svg("search")}</span>
        <input class="rs-input" type="search" role="combobox" aria-expanded="true" aria-controls="rs-list" aria-autocomplete="list"
          autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" maxlength="120"
          placeholder="${esc(copy.placeholder)}" aria-label="${esc(copy.dialog)}" />
        <button type="button" class="rs-clear" hidden aria-label="${esc(copy.clear)}">${esc(copy.clear)}</button>
        <button type="button" class="rs-close" data-rs-close aria-label="${esc(copy.close)}"><kbd>Esc</kbd><span>${esc(copy.close)}</span></button>
      </div>
      <div class="rs-tabs" role="toolbar" aria-label="${esc(copy.all)}" hidden></div>
      <div class="rs-body">
        <div class="rs-list" id="rs-list" role="listbox" aria-label="${esc(copy.dialog)}"></div>
      </div>
      <div class="rs-foot">
        <span class="rs-keys"><kbd>↑</kbd><kbd>↓</kbd> ${esc(copy.keyNavigate)}</span>
        <span class="rs-keys"><kbd>↵</kbd> ${esc(copy.keyOpen)}</span>
        <span class="rs-keys"><kbd>Esc</kbd> ${esc(copy.keyClose)}</span>
        <span class="rs-count"></span>
      </div>
      <p class="rs-status" role="status" aria-live="polite"></p>
    </div>`;
  document.body.appendChild(root);

  input = root.querySelector(".rs-input")!;
  list = root.querySelector(".rs-list")!;
  tabsEl = root.querySelector(".rs-tabs")!;
  statusEl = root.querySelector(".rs-status")!;
  countEl = root.querySelector(".rs-count")!;
  clearBtn = root.querySelector(".rs-clear")!;

  root.querySelectorAll("[data-rs-close]").forEach((el) => el.addEventListener("click", () => closeSearch(true)));
  clearBtn.addEventListener("click", () => {
    input.value = "";
    onInput();
    input.focus();
  });
  input.addEventListener("input", onInput);
  root.addEventListener("keydown", onKeydown);
  list.addEventListener("mousemove", (e) => {
    const opt = (e.target as Element).closest<HTMLElement>(".rs-opt");
    if (opt) setActive(Number(opt.dataset.idx), false);
  });
  list.addEventListener("click", onListClick);
  tabsEl.addEventListener("click", (e) => {
    const btn = (e.target as Element).closest<HTMLButtonElement>("[data-tab]");
    if (!btn) return;
    tab = btn.dataset.tab as Tab;
    void runSearch(input.value);
    input.focus();
  });

  void getPageCount().then((n) => {
    if (n) countEl.textContent = fill(copy.indexed, { n: number.format(n) });
  });
  return root;
}

// ---------------------------------------------------------------------------
// Apertura y cierre

export function prepare() {
  build();
  void getSiteData();
  void getPagefind().catch(() => undefined);
}

export function openSearch({ trigger, query }: { trigger?: HTMLElement | null; query?: string } = {}) {
  build();
  if (!root!.hidden) {
    input.focus();
    input.select();
    return;
  }
  lastTrigger = trigger ?? null;
  root!.hidden = false;
  document.documentElement.classList.add("rs-lock");
  requestAnimationFrame(() => root!.classList.add("is-open"));
  if (typeof query === "string") input.value = query;
  tab = "all";
  onInput();
  input.focus();
  if (input.value) input.select();
  void getPagefind().catch(() => undefined);
}

function closeSearch(restoreFocus: boolean) {
  if (!root || root.hidden) return;
  root.classList.remove("is-open");
  root.hidden = true;
  document.documentElement.classList.remove("rs-lock");
  if (restoreFocus && lastTrigger?.isConnected) lastTrigger.focus();
}

// ---------------------------------------------------------------------------
// Teclado y navegación

function options() {
  return [...list.querySelectorAll<HTMLElement>(".rs-opt")];
}

function setActive(index: number, scroll = true) {
  const opts = options();
  if (!opts.length) {
    activeIndex = -1;
    input.removeAttribute("aria-activedescendant");
    return;
  }
  activeIndex = Math.max(0, Math.min(index, opts.length - 1));
  opts.forEach((opt, i) => opt.setAttribute("aria-selected", String(i === activeIndex)));
  const active = opts[activeIndex];
  input.setAttribute("aria-activedescendant", active.id);
  if (scroll) active.scrollIntoView({ block: "nearest" });
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === "Escape") {
    e.preventDefault();
    closeSearch(true);
    return;
  }
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    const opts = options();
    if (!opts.length) return;
    const delta = e.key === "ArrowDown" ? 1 : -1;
    setActive(activeIndex < 0 ? (delta > 0 ? 0 : opts.length - 1) : (activeIndex + delta + opts.length) % opts.length);
    return;
  }
  if (e.key === "Enter" && e.target === input) {
    const opt = options()[activeIndex] ?? options()[0];
    if (opt) {
      e.preventDefault();
      activate(opt, e.metaKey || e.ctrlKey);
    }
    return;
  }
  if (e.key === "Tab") {
    const focusables = [...root!.querySelectorAll<HTMLElement>("input, button:not([hidden]), a[href]")].filter(
      (el) => el.offsetParent !== null,
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}

function activate(opt: HTMLElement, newTab = false) {
  if (opt.dataset.fill !== undefined) {
    input.value = opt.dataset.fill;
    onInput();
    input.focus();
    return;
  }
  if (opt.dataset.more !== undefined) {
    void showMore();
    return;
  }
  const href = opt.getAttribute("href");
  if (!href) return;
  if (input.value.trim()) saveRecent(input.value);
  if (newTab || opt.getAttribute("target") === "_blank") window.open(href, "_blank", "noopener");
  else {
    closeSearch(false);
    window.location.assign(href);
  }
}

function onListClick(e: MouseEvent) {
  const opt = (e.target as Element).closest<HTMLElement>(".rs-opt");
  if (!opt) return;
  if (opt.dataset.fill !== undefined || opt.dataset.more !== undefined) {
    e.preventDefault();
    activate(opt);
    return;
  }
  if (input.value.trim()) saveRecent(input.value);
  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && opt.getAttribute("target") !== "_blank") closeSearch(false);
}

// ---------------------------------------------------------------------------
// Búsqueda

function onInput() {
  const q = input.value;
  clearBtn.hidden = !q;
  window.clearTimeout(debounce);
  if (!q.trim()) {
    tab = "all";
    token++;
    setLoading(false);
    void renderIdle();
    return;
  }
  debounce = window.setTimeout(() => void runSearch(q), 110);
}

function setLoading(on: boolean) {
  root?.classList.toggle("is-loading", on);
}

function announce(text: string) {
  statusEl.textContent = text;
}

function reportSearch(term: string, results: number) {
  window.clearTimeout(analyticsTimer);
  analyticsTimer = window.setTimeout(() => {
    window.dispatchEvent(new CustomEvent("rryp:search", { detail: { term: term.trim().slice(0, 100), results } }));
  }, 1200);
}

const norm = (text: string) => text.normalize("NFKD").replace(/\p{Mark}/gu, "").toLowerCase();

function queryTerms(q: string) {
  return (norm(q).match(/[\p{Letter}\p{Number}]+/gu) ?? []).filter((w) => !/\p{Script=Han}/u.test(w));
}

/**
 * Pagefind, si no encuentra una palabra, prueba con trozos cada vez más cortos de ella
 * («zzqxw» acaba buscando «z»). Esos resultados no sirven: solo coinciden por una o dos letras.
 */
function relevant(data: ResultData, terms: string[]) {
  if (!terms.length || terms.some((t) => t.length <= 2)) return true;
  return [data.excerpt, ...(data.sub_results ?? []).map((sub) => sub.excerpt)]
    .flatMap(markedWords)
    .some((word) => norm(word).replace(/[^\p{Letter}\p{Number}]+/gu, "").length >= 3);
}

/**
 * ¿Aparece de verdad cada palabra buscada en los resultados? Se admite que cambie el
 * final (plurales, conjugaciones), pero no el resto: si «extradicción» solo coincide con
 * «extra…», la palabra no está cubierta y conviene probar la corrección.
 */
function covered(results: ResultData[], terms: string[]) {
  const long = terms.filter((t) => t.length >= 4);
  if (!long.length) return true;
  const marks = results
    .flatMap((d) => [d.excerpt, ...(d.sub_results ?? []).map((sub) => sub.excerpt)])
    .flatMap(markedWords)
    .map((w) => norm(w).replace(/[^\p{Letter}\p{Number}]+/gu, ""));
  return long.every((t) => {
    const stem = t.slice(0, t.length <= 6 ? t.length - 1 : t.length - 2);
    return marks.some((m) => m.startsWith(stem));
  });
}

async function topRelevant(search: PagefindSearch, from: number, count: number, terms: string[]) {
  const out: ResultData[] = [];
  let next = from;
  while (out.length < count && next < search.results.length) {
    const batch = await Promise.all(search.results.slice(next, next + count).map((r) => r.data()));
    next += batch.length;
    out.push(...batch.filter((d) => relevant(d, terms)));
  }
  return { results: out.slice(0, count), next };
}

// Corrector: vocabulario de la propia web en este idioma (se descarga solo si hace falta).
interface Vocabulary {
  forms: string[];
  keys: string[];
  known: Set<string>;
}
let vocabPromise: Promise<Vocabulary | null> | null = null;
function getVocabulary() {
  vocabPromise ??= fetch(`/data/search-vocab-${lang}.json`)
    .then((r) => (r.ok ? (r.json() as Promise<string[]>) : null))
    .then((forms) => {
      if (!forms) return null;
      const keys = forms.map(norm);
      return { forms, keys, known: new Set(keys) };
    })
    .catch(() => null);
  return vocabPromise;
}

/** Distancia de edición (con transposiciones), cortando en cuanto supera el máximo. */
function editDistance(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev2: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let value = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) value = Math.min(value, prev2[j - 2] + 1);
      row.push(value);
      best = Math.min(best, value);
    }
    if (best > max) return max + 1;
    prev2 = prev;
    prev = row;
  }
  return prev[b.length];
}

async function correct(query: string) {
  const vocab = await getVocabulary();
  if (!vocab) return null;
  let changed = false;
  const fixed = query.replace(/\p{Letter}{4,}/gu, (word) => {
    if (/\p{Script=Han}/u.test(word)) return word;
    const key = norm(word);
    if (vocab.known.has(key)) return word;
    const max = key.length <= 6 ? 1 : 2;
    let best = -1;
    let bestDistance = max + 1;
    // El vocabulario va de más a menos frecuente: en caso de empate gana la palabra más usada.
    for (let i = 0; i < vocab.keys.length && bestDistance > 1; i++) {
      const d = editDistance(key, vocab.keys[i], max);
      if (d < bestDistance) {
        bestDistance = d;
        best = i;
      }
    }
    if (best < 0) return word;
    changed = true;
    return vocab.forms[best];
  });
  return changed ? fixed : null;
}

function correctedNote(corrected?: string) {
  return corrected ? `<p class="rs-note">${esc(fill(copy.corrected, { q: corrected }))}</p>` : "";
}

async function runSearch(q: string, corrected?: string): Promise<void> {
  const my = ++token;
  const original = q.trim().slice(0, 120);
  const term = corrected ?? original;
  if (!term) return;
  setLoading(true);
  let pf: Pagefind;
  try {
    pf = await getPagefind();
  } catch {
    if (my === token) renderUnavailable();
    return;
  }
  const terms = queryTerms(term);
  /** Si alguna palabra no aparece de verdad, prueba la corrección; si no hay, sigue con lo que hay. */
  const tryCorrection = async (results: ResultData[]) => {
    if (corrected || covered(results, terms)) return false;
    const fix = await correct(original);
    if (my !== token || !fix || norm(fix) === norm(original)) return my !== token;
    void runSearch(q, fix);
    return true;
  };
  try {
    if (tab === "all") {
      const [firm, cases, articles] = await Promise.all([
        pf.search(term, { filters: { kind: { any: FIRM_KINDS } } }),
        pf.search(term, { filters: { kind: "case" } }),
        pf.search(term, { filters: { kind: "article" } }),
      ]);
      if (my !== token || !firm || !cases || !articles) return;
      const groups: [string, Tab, PagefindSearch, number][] = [
        [copy.groupFirm, "all", firm, 4],
        [copy.groupCases, "case", cases, 3],
        [copy.groupArticles, "article", articles, 5],
      ];
      const loaded = await Promise.all(groups.map(([, , s, n]) => topRelevant(s, 0, n, terms).then((r) => r.results)));
      if (my !== token) return;
      if (await tryCorrection(loaded.flat())) return;
      const found = loaded.reduce((sum, l) => sum + l.length, 0);
      if (!found) return renderEmpty(original);
      const total = firm.unfilteredResultCount;
      renderTabs(firm.totalFilters?.kind ?? {}, total);
      let html = correctedNote(corrected);
      let idx = 0;
      groups.forEach(([label, groupTab, s], g) => {
        if (!loaded[g].length) return;
        const more =
          s.results.length > loaded[g].length && groupTab !== "all"
            ? `<button type="button" class="rs-group-more" data-tab="${groupTab}">${esc(fill(copy.seeAll, { n: number.format(s.results.length) }))}</button>`
            : "";
        html += `<section class="rs-group"><header class="rs-group-head"><h3>${esc(label)}</h3>${more}</header>`;
        for (const data of loaded[g]) {
          const out = hitHtml(data, idx, idx === 0 ? 2 : 1);
          idx = out.next;
          html += out.html;
        }
        html += "</section>";
      });
      list.innerHTML = html;
      list.querySelectorAll<HTMLButtonElement>(".rs-group-more").forEach((b) =>
        b.addEventListener("click", () => {
          tab = b.dataset.tab as Tab;
          void runSearch(input.value);
          input.focus();
        }),
      );
      afterRender(total, original);
    } else {
      const search = await pf.search(term, { filters: { kind: tab } });
      if (my !== token || !search) return;
      const first = await topRelevant(search, 0, PAGE_SIZE, terms);
      if (my !== token) return;
      if (await tryCorrection(first.results)) return;
      if (!first.results.length) return renderEmpty(original);
      currentSearch = search;
      currentTerms = terms;
      shown = 0;
      renderTabs(search.totalFilters?.kind ?? {}, search.unfilteredResultCount);
      list.innerHTML = `${correctedNote(corrected)}<section class="rs-group"><header class="rs-group-head"><h3>${esc(copy.kindPlural[tab])}</h3><span class="rs-group-count">${esc(
        search.results.length === 1 ? copy.oneResult : fill(copy.results, { n: number.format(search.results.length) }),
      )}</span></header><div class="rs-flat"></div></section>`;
      appendHits(first.results, first.next);
      afterRender(search.results.length, original);
    }
  } finally {
    if (my === token) setLoading(false);
  }
}

let currentTerms: string[] = [];

async function showMore(my = token) {
  const search = currentSearch;
  if (!search) return;
  const page = await topRelevant(search, shown, PAGE_SIZE, currentTerms);
  if (my !== token) return;
  const firstNew = options().length - 1;
  appendHits(page.results, page.next);
  if (firstNew > 0) setActive(firstNew);
}

function appendHits(results: ResultData[], next: number) {
  const flat = list.querySelector(".rs-flat");
  if (!flat || !currentSearch) return;
  list.querySelector(".rs-more")?.remove();
  let idx = options().length;
  let html = "";
  for (const data of results) {
    const out = hitHtml(data, idx, idx === 0 ? 2 : 1);
    idx = out.next;
    html += out.html;
  }
  shown = next;
  if (shown < currentSearch.results.length) {
    html += `<button type="button" class="rs-opt rs-more" role="option" id="rs-o-${idx}" data-idx="${idx}" data-more>${esc(copy.more)}</button>`;
  }
  flat.insertAdjacentHTML("beforeend", html);
}

function hitHtml(data: ResultData, start: number, maxSubs = 1) {
  const kind = isKind(data.meta.kind) ? data.meta.kind : "firm";
  const title = data.meta.title || data.url;
  const words = markedWords(data.excerpt);
  let idx = start;
  let html = `<a class="rs-opt rs-hit" role="option" id="rs-o-${idx}" data-idx="${idx}" href="${esc(withTextFragment(data.url, data.excerpt))}">
    ${
      data.meta.portrait && data.meta.portrait.startsWith("/assets/")
        ? `<span class="rs-ico rs-portrait" data-kind="${kind}"><img src="${esc(data.meta.portrait)}" alt="" width="38" height="38" decoding="async"></span>`
        : `<span class="rs-ico" data-kind="${kind}">${svg(kind)}</span>`
    }
    <span class="rs-main">
      <span class="rs-kind">${esc(copy.kind[kind])}</span>
      <span class="rs-title">${highlight(title, words)}</span>
      <span class="rs-excerpt">${safeExcerpt(data.excerpt)}</span>
    </span>
    <span class="rs-enter" aria-hidden="true">${svg("arrow")}</span>
  </a>`;
  idx++;
  const subs = (data.sub_results ?? [])
    .filter((s) => s.url.includes("#") && s.title && s.title !== title && markedWords(s.excerpt).length)
    .sort((a, b) => (b.locations?.length ?? 0) - (a.locations?.length ?? 0))
    .slice(0, maxSubs);
  for (const sub of subs) {
    html += `<a class="rs-opt rs-sub" role="option" id="rs-o-${idx}" data-idx="${idx}" href="${esc(sub.url)}">
      <span class="rs-sub-icon">${svg("section")}</span>
      <span class="rs-main">
        <span class="rs-sub-title"><span class="rs-sub-label">${esc(copy.section)}</span>${highlight(sub.title, markedWords(sub.excerpt))}</span>
        <span class="rs-excerpt">${safeExcerpt(sub.excerpt)}</span>
      </span>
    </a>`;
    idx++;
  }
  return { html, next: idx };
}

function afterRender(total: number, term: string) {
  activeIndex = -1;
  setActive(0, false);
  list.scrollTop = 0;
  const text = total === 1 ? copy.oneResult : fill(copy.results, { n: number.format(total) });
  announce(text);
  reportSearch(term, total);
}

function renderTabs(totals: Record<string, number>, total: number) {
  const items: [Tab, string, number][] = [["all", copy.all, total]];
  for (const kind of SEARCH_KINDS) if (totals[kind]) items.push([kind, copy.kindPlural[kind], totals[kind]]);
  if (tab !== "all" && !totals[tab]) items.push([tab, copy.kindPlural[tab], 0]);
  tabsEl.hidden = total === 0 && tab === "all";
  tabsEl.innerHTML = items
    .map(
      ([key, label, n]) =>
        `<button type="button" class="rs-tab" data-tab="${key}" aria-pressed="${key === tab}">${esc(label)}<span>${esc(number.format(n))}</span></button>`,
    )
    .join("");
}

// ---------------------------------------------------------------------------
// Estados sin resultados

function actionsHtml(data: SiteData | null, start: number) {
  if (!data) return { html: "", next: start };
  const a = data.actions;
  const rows: [string, string, string, boolean][] = [
    [copy.actions.meeting, a.meeting, "", /^https?:/.test(a.meeting)],
    [copy.actions.whatsapp, a.whatsapp, "", true],
    [copy.actions.call, a.phone, a.phoneLabel, false],
    [copy.actions.email, a.email, a.emailLabel, false],
  ];
  let idx = start;
  const html = rows
    .map(([label, href, detail, external]) => {
      const out = `<a class="rs-opt rs-action" role="option" id="rs-o-${idx}" data-idx="${idx}" href="${esc(href)}"${
        external ? ' target="_blank" rel="noopener noreferrer"' : ""
      }><span class="rs-action-icon">${svg("action")}</span><span class="rs-action-label">${esc(label)}</span>${
        detail ? `<span class="rs-action-detail" dir="ltr">${esc(detail)}</span>` : ""
      }</a>`;
      idx++;
      return out;
    })
    .join("");
  return { html, next: idx };
}

async function renderIdle() {
  const my = token;
  tabsEl.hidden = true;
  const data = await getSiteData();
  if (my !== token || input.value.trim()) return;
  let idx = 0;
  let html = "";
  const recent = readRecent();
  if (recent.length) {
    html += `<section class="rs-group"><header class="rs-group-head"><h3>${esc(copy.recent)}</h3></header>`;
    for (const term of recent) {
      html += `<button type="button" class="rs-opt rs-recent" role="option" id="rs-o-${idx}" data-idx="${idx}" data-fill="${esc(term)}">${svg("recent")}<span>${esc(term)}</span></button>`;
      idx++;
    }
    html += "</section>";
  }
  html += `<section class="rs-group"><header class="rs-group-head"><h3>${esc(copy.topics)}</h3></header><div class="rs-chips">`;
  for (const term of copy.suggestions) {
    html += `<button type="button" class="rs-opt rs-chip" role="option" id="rs-o-${idx}" data-idx="${idx}" data-fill="${esc(term)}">${esc(term)}</button>`;
    idx++;
  }
  html += "</div></section>";
  if (data?.explore.length) {
    html += `<section class="rs-group"><header class="rs-group-head"><h3>${esc(copy.explore)}</h3></header><div class="rs-explore">`;
    for (const link of data.explore) {
      const kind = isKind(link.kind) ? link.kind : "firm";
      html += `<a class="rs-opt rs-tile" role="option" id="rs-o-${idx}" data-idx="${idx}" href="${esc(link.url)}"><span class="rs-ico" data-kind="${kind}">${svg(kind)}</span><span>${esc(link.title)}</span></a>`;
      idx++;
    }
    html += "</div></section>";
  }
  const actions = actionsHtml(data, idx);
  if (actions.html) html += `<section class="rs-group"><header class="rs-group-head"><h3>${esc(copy.quick)}</h3></header><div class="rs-actions">${actions.html}</div></section>`;
  list.innerHTML = html;
  activeIndex = -1;
  input.removeAttribute("aria-activedescendant");
  announce("");
}

async function renderEmpty(term: string) {
  const data = await getSiteData();
  tabsEl.hidden = tab === "all";
  let idx = 0;
  let html = `<div class="rs-empty"><p class="rs-empty-title">${esc(fill(copy.noResultsTitle, { q: term }))}</p><p>${esc(copy.noResultsText)}</p></div>`;
  html += `<section class="rs-group"><header class="rs-group-head"><h3>${esc(copy.topics)}</h3></header><div class="rs-chips">`;
  for (const t of copy.suggestions) {
    html += `<button type="button" class="rs-opt rs-chip" role="option" id="rs-o-${idx}" data-idx="${idx}" data-fill="${esc(t)}">${esc(t)}</button>`;
    idx++;
  }
  html += "</div></section>";
  const actions = actionsHtml(data, idx);
  if (actions.html) html += `<section class="rs-group"><header class="rs-group-head"><h3>${esc(copy.quick)}</h3></header><div class="rs-actions">${actions.html}</div></section>`;
  list.innerHTML = html;
  activeIndex = -1;
  input.removeAttribute("aria-activedescendant");
  announce(fill(copy.noResultsTitle, { q: term }));
  reportSearch(term, 0);
  setLoading(false);
}

function renderUnavailable() {
  setLoading(false);
  tabsEl.hidden = true;
  list.innerHTML = `<div class="rs-empty"><p class="rs-empty-title">${esc(copy.unavailable)}</p></div>`;
  void getSiteData().then((data) => {
    const actions = actionsHtml(data, 0);
    if (actions.html) list.insertAdjacentHTML("beforeend", `<div class="rs-actions">${actions.html}</div>`);
  });
}
