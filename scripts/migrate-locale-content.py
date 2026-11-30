#!/usr/bin/env python3
"""
Convierte las traducciones francesas y árabes de la web anterior (WordPress,
src/data/locale-migration/{fr,ar}.json) al formato de datos de las plantillas nuevas:

  src/data/wp/articles-i18n/{fr,ar}.json     artículos (toc + html)
  src/data/wp/cases-i18n/{fr,ar}.json        casos
  src/data/wp/specialties-i18n/{fr,ar}.json  especialidades
  src/data/wp/legal-pages-i18n/{fr,ar}.json  páginas legales
  src/data/blog-translations.json            títulos y extractos de los artículos (fr, ar)

Del HTML antiguo solo se conservan títulos, párrafos, listas, tablas, citas y énfasis;
se descartan los restos de la maquetación (textos sueltos, botones, cabeceras de la
plantilla vieja). Uso: python3 scripts/migrate-locale-content.py
"""
import json
import re
import unicodedata
from html import escape
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "src" / "data"

BLOCKS = {"h2", "h3", "h4", "p", "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td", "blockquote"}
INLINE = {"strong", "b", "em", "i", "a", "br", "sup", "sub", "code"}
DROP = {"script", "style", "svg", "button", "form", "img", "figure", "nav", "iframe"}
VOID = {"br", "img", "hr", "input", "meta", "link", "source"}


def slugify(text: str) -> str:
    text = unicodedata.normalize("NFKD", text)
    text = "".join(c for c in text if not unicodedata.combining(c)).lower()
    text = re.sub(r"[^\w]+", "-", text, flags=re.UNICODE).strip("-")
    return (text[:56].rstrip("-")) or "seccion"


class Cleaner(HTMLParser):
    """Reescribe el HTML dejando solo bloques de contenido y enlaces seguros."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out: list[str] = []
        self.stack: list[str] = []  # bloques abiertos que se emiten
        self.drop_depth = 0
        self.summary = False

    def in_block(self):
        return any(t in BLOCKS for t in self.stack)

    def handle_starttag(self, tag, attrs):
        if self.drop_depth or tag in DROP:
            if tag not in VOID:
                self.drop_depth += 1
            return
        attrs = dict(attrs)
        if tag == "summary":
            self.out.append("<h3>")
            self.stack.append("h3")
            self.summary = True
            return
        if tag in BLOCKS:
            # un bloque dentro de un párrafo abierto cierra el párrafo
            if tag in {"p", "h2", "h3", "h4", "ul", "ol", "table", "blockquote"} and self.stack and self.stack[-1] == "p":
                self.out.append("</p>")
                self.stack.pop()
            self.out.append(f"<{tag}>")
            self.stack.append(tag)
        elif tag in INLINE and self.in_block():
            if tag == "a":
                href = attrs.get("href") or ""
                if re.match(r"^(https?:|/|mailto:|tel:|#)", href):
                    external = href.startswith("http") and "rrypglobal.com" not in href
                    extra = ' target="_blank" rel="noopener noreferrer"' if external else ""
                    self.out.append(f'<a href="{escape(href, quote=True)}"{extra}>')
                    self.stack.append("a")
                else:
                    self.stack.append("a-skip")
            elif tag == "br":
                self.out.append("<br>")
            else:
                norm = {"b": "strong", "i": "em"}.get(tag, tag)
                self.out.append(f"<{norm}>")
                self.stack.append(norm)

    def handle_endtag(self, tag):
        if self.drop_depth:
            if tag in DROP or tag not in VOID:
                self.drop_depth -= 1
            return
        if tag == "summary" and self.summary:
            self._close("h3")
            self.summary = False
            return
        norm = {"b": "strong", "i": "em"}.get(tag, tag)
        if norm in BLOCKS or norm in {"strong", "em", "a", "sup", "sub", "code"}:
            if norm == "a" and "a-skip" in self.stack and (not self.stack or self.stack[-1] == "a-skip"):
                self.stack.pop()
                return
            self._close(norm)

    def _close(self, tag):
        if tag not in self.stack:
            return
        while self.stack:
            t = self.stack.pop()
            if t != "a-skip":
                self.out.append(f"</{t}>")
            if t == tag:
                break

    def handle_data(self, data):
        if self.drop_depth or not self.in_block():
            return  # texto suelto de la maqueta antigua
        self.out.append(escape(data, quote=False))

    def result(self):
        while self.stack:
            t = self.stack.pop()
            if t != "a-skip":
                self.out.append(f"</{t}>")
        html = "".join(self.out)
        html = re.sub(r"\s+", " ", html)
        html = re.sub(r"<(p|li|h2|h3|h4|blockquote)>\s*</\1>", "", html)
        html = re.sub(r"<(ul|ol)>\s*</\1>", "", html)
        html = re.sub(r">\s+<", "><", html)
        html = re.sub(r"<(p|h2|h3|h4|li)>\s+", r"<\1>", html)
        html = re.sub(r"\s+</(p|h2|h3|h4|li)>", r"</\1>", html)
        return html.strip()


def clean(html: str) -> str:
    c = Cleaner()
    c.feed(html)
    c.close()
    return c.result()


def strip_hero(html: str) -> str:
    """Quita la primera <section> si no tiene títulos: era la cabecera de la plantilla vieja."""
    m = re.search(r"<section\b[^>]*>(.*?)</section>", html, re.S)
    if m and not re.search(r"<h[2-4]\b", m.group(1)):
        return html[: m.start()] + html[m.end():]
    return html


def strip_self_title(html: str) -> str:
    """Algunos artículos empiezan con su propio título enlazado (resto del listado del blog)."""
    return re.sub(r"^<h2><a [^>]*>[^<]*</a></h2>", "", html)


def with_ids(html: str, es_toc: list[dict]):
    """Pone id a los <h2> (los del español si coinciden en número) y devuelve el índice."""
    heads = re.findall(r"<h2>(.*?)</h2>", html)
    use_es = len(heads) == len(es_toc)
    used: set[str] = set()
    toc = []
    idx = 0

    def repl(m):
        nonlocal idx
        inner = m.group(1)
        text = re.sub(r"<[^>]+>", "", inner).strip()
        base = es_toc[idx]["id"] if use_es else slugify(text)
        hid = base
        n = 2
        while hid in used:
            hid = f"{base}-{n}"
            n += 1
        used.add(hid)
        idx += 1
        toc.append({"id": hid, "text": text})
        return f'<h2 id="{hid}">{inner}</h2>'

    return re.sub(r"<h2>(.*?)</h2>", repl, html), toc


def plain(html: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", html)).strip()


PILLAR_LABELS = {
    "fr": {
        "private-clients": "Clients privés",
        "private-wealth": "Patrimoine",
        "business-disputes": "Entreprise et litiges",
        "penal": "Pénal des affaires et extradition",
        "malaga": "Malaga et Costa del Sol",
    },
    "ar": {
        "private-clients": "العملاء الأفراد",
        "private-wealth": "الثروات",
        "business-disputes": "الشركات والنزاعات",
        "penal": "القانون الجنائي الاقتصادي والتسليم",
        "malaga": "مالقة وكوستا ديل سول",
    },
}


def main():
    articles = {a["slug"]: a for a in json.loads((DATA / "wp" / "articles.json").read_text())}
    cases = {c["slug"]: c for c in json.loads((DATA / "wp" / "cases.json").read_text())}
    specialties = {s["slug"]: s for s in json.loads((DATA / "wp" / "specialties.json").read_text())}
    legal = {l["slug"]: l for l in json.loads((DATA / "wp" / "legal-pages.json").read_text())}
    posts = json.loads((DATA / "blog-posts.json").read_text())
    post_ids = {}
    for p in posts:
        slug = p["url"].rstrip("/").split("/")[-1]
        post_ids[slug] = p["id"]
    translations_path = DATA / "blog-translations.json"
    translations = json.loads(translations_path.read_text())

    for lang in ("fr", "ar"):
        pages = json.loads((DATA / "locale-migration" / f"{lang}.json").read_text())
        out_articles, out_cases, out_specs, out_legal = {}, {}, {}, {}
        titles = {}
        for page in pages:
            es = page["es"]
            m = re.match(r"^/es/(legal-intelligence|casos|especialidades|legal)/([^/]+)/$", es)
            if not m:
                continue
            kind, slug = m.groups()
            heading = re.sub(r"\s+[-|–]\s+[^-|–]*RRYP[^-|–]*$", "", (page.get("heading") or page.get("title") or "").strip())
            lead = page.get("description") or ""
            if kind == "legal-intelligence" and slug in articles:
                html = strip_self_title(clean(page["html"]))
                html, toc = with_ids(html, articles[slug].get("toc", []))
                if len(plain(html)) < 200:
                    continue
                out_articles[slug] = {"toc": toc, "html": html}
                if slug in post_ids:
                    titles[str(post_ids[slug])] = {"t": heading, "e": lead}
            elif kind == "casos" and slug in cases:
                html = clean(strip_hero(page["html"]))
                html, toc = with_ids(html, cases[slug].get("toc", []))
                out_cases[slug] = {"title": heading, "pillarLabel": PILLAR_LABELS[lang].get(cases[slug]["pillar"], ""), "lead": lead, "toc": toc, "html": html}
            elif kind == "especialidades" and slug in specialties:
                html = clean(strip_hero(page["html"]))
                html, toc = with_ids(html, specialties[slug].get("toc", []))
                out_specs[slug] = {"title": heading, "pillarLabel": PILLAR_LABELS[lang].get(specialties[slug]["pillar"], ""), "lead": lead, "toc": toc, "html": html}
            elif kind == "legal" and slug in legal:
                html = clean(strip_hero(page["html"]))
                html, toc = with_ids(html, legal[slug].get("toc", []))
                out_legal[slug] = {"title": heading, "lead": lead, "toc": toc, "html": html}

        for folder, data in (
            ("articles-i18n", out_articles),
            ("cases-i18n", out_cases),
            ("specialties-i18n", out_specs),
            ("legal-pages-i18n", out_legal),
        ):
            path = DATA / "wp" / folder / f"{lang}.json"
            path.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n")
        translations[lang] = titles

        # Páginas de la web anterior sin plantilla equivalente (categorías, autores, recursos).
        documents = {}
        for page in pages:
            if page["es"] == "/" or page["es"].startswith("/es/"):
                continue
            html = clean(strip_hero(page["html"]))
            html, toc = with_ids(html, [])
            documents[page["path"]] = {"toc": toc, "html": html}
        (DATA / "locale-migration" / f"documents-{lang}.json").write_text(json.dumps(documents, ensure_ascii=False, indent=1) + "\n")
        print(f"{lang}: {len(out_articles)} artículos, {len(out_cases)} casos, {len(out_specs)} especialidades, {len(out_legal)} legales, {len(titles)} títulos")

    translations_path.write_text(json.dumps(translations, ensure_ascii=False) + "\n")

    # Diccionario: nombre corto traducido a mano (scripts/dictionary-terms-fr-ar.json);
    # pregunta y extracto, del artículo ya traducido de cada término.
    terms = json.loads((ROOT / "scripts" / "dictionary-terms-fr-ar.json").read_text())
    dictionary = json.loads((DATA / "wp" / "dictionary.json").read_text())
    for i, lang in enumerate(("fr", "ar")):
        pages = {p["es"]: p for p in json.loads((DATA / "locale-migration" / f"{lang}.json").read_text())}
        out = {}
        for entry in dictionary:
            term = terms[entry["term"]][i]
            page = pages.get(f"/es/legal-intelligence/{entry['slug']}/")
            title = re.sub(r"\s+[-|–]\s+[^-|–]*RRYP[^-|–]*$", "", (page or {}).get("heading") or term).strip()
            excerpt = (page or {}).get("description") or entry["excerpt"]
            first = re.sub(r"^ال", "", term) if lang == "ar" else term
            letter = unicodedata.normalize("NFKD", first)[0].upper()
            out[entry["slug"]] = {"term": term, "letter": letter, "title": title, "excerpt": excerpt}
        (DATA / "wp" / "dictionary-i18n" / f"{lang}.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n")
        print(f"{lang}: {len(out)} términos del diccionario")


if __name__ == "__main__":
    main()
