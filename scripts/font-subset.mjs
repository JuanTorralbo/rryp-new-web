import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import subsetFont from "subset-font";

/**
 * Recorta Fraunces e Inter a los caracteres que de verdad aparecen en la web.
 *
 * Cada @font-face se parte en dos con la misma familia, peso y estilo:
 *   1. el recorte, con unicode-range = caracteres usados (es el único que se descarga normalmente);
 *   2. la fuente completa original, con unicode-range = el resto del rango.
 * Si mañana aparece un carácter nuevo (un artículo de Sanity, algo que escribe el usuario en el buscador),
 * el navegador descarga la fuente completa solo para ese carácter: el dibujo es siempre el de la fuente original.
 *
 * El recorte lo hace HarfBuzz conservando todas las tablas OpenType (ligaduras, kerning, cifras tabulares)
 * y todas las variaciones (wght, opsz, SOFT): los contornos son idénticos a los de la fuente original.
 * Glacial Indifference no se recorta: HarfBuzz descarta su tabla 'kern' antigua (la Bold no tiene GPOS) y
 * Safari la aplica, así que recortarla podría mover el espaciado entre letras.
 */
const FONT_DIR = "assets/fonts";
const SUBSET = new Set([
  "fraunces-latin-normal",
  "fraunces-latin-ext-normal",
  "fraunces-latin-italic",
  "fraunces-latin-ext-italic",
  "inter-latin-normal",
  "inter-latin-ext-normal",
  "inter-cyrillic-normal",
]);
const TEXT_FILES = /\.(html|js|json|css|txt|xml|webmanifest)$/;
const NAMED = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", copy: "©", reg: "®", trade: "™",
  mdash: "—", ndash: "–", hellip: "…", laquo: "«", raquo: "»", lsquo: "‘", rsquo: "’", ldquo: "“",
  rdquo: "”", sbquo: "‚", bdquo: "„", euro: "€", middot: "·", bull: "•", deg: "°", iquest: "¿", iexcl: "¡",
};

const hex = (n) => n.toString(16).toUpperCase();

export function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, body) => {
    if (body[0] === "#") {
      const code = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : entity;
    }
    return NAMED[body.toLowerCase()] ?? entity;
  });
}

export function parseRange(value) {
  const set = new Set();
  for (const part of value.split(",")) {
    const match = part.trim().match(/^U\+([0-9A-F?]+)(?:-([0-9A-F]+))?$/i);
    if (!match) throw new Error(`unicode-range que no sé leer: ${part}`);
    const start = parseInt(match[1].replace(/\?/g, "0"), 16);
    const end = match[2] ? parseInt(match[2], 16) : parseInt(match[1].replace(/\?/g, "F"), 16);
    for (let code = start; code <= end; code++) set.add(code);
  }
  return set;
}

export function formatRange(codes) {
  const sorted = [...codes].sort((a, b) => a - b);
  const parts = [];
  for (let i = 0; i < sorted.length; i++) {
    let j = i;
    while (j + 1 < sorted.length && sorted[j + 1] === sorted[j] + 1) j++;
    parts.push(i === j ? `U+${hex(sorted[i])}` : `U+${hex(sorted[i])}-${hex(sorted[j])}`);
    i = j;
  }
  return parts.join(",");
}

function walk(directory, test) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) return walk(full, test);
    return test(entry.name) ? [full] : [];
  });
}

/** Todos los caracteres que puede pintar la web: texto de las páginas, scripts, datos del buscador y CSS. */
export function collectCodepoints(dir) {
  const codes = new Set();
  const add = (text) => {
    for (const char of text) {
      codes.add(char.codePointAt(0));
      // text-transform: uppercase/capitalize pinta la otra caja.
      for (const other of [char.toUpperCase(), char.toLowerCase()]) for (const c of other) codes.add(c.codePointAt(0));
    }
  };
  for (const file of walk(dir, (name) => TEXT_FILES.test(name))) {
    const text = fs.readFileSync(file, "utf8");
    add(file.endsWith(".html") ? decodeEntities(text) : text);
  }
  for (let code = 0x20; code < 0x7f; code++) codes.add(code);
  for (let code = 0x2000; code < 0x2070; code++) codes.add(code);
  return codes;
}

const CONTROL = new Set([...Array(0x20).keys(), ...Array.from({ length: 0x21 }, (_, i) => 0x7f + i)]);
const FACE = /@font-face\s*\{([^{}]*)\}/g;

/** Devuelve el CSS con cada @font-face recortable partido en recorte + fuente completa para el resto. */
export function rewriteFaces(css, subsets) {
  return css.replace(FACE, (whole, body) => {
    const url = body.match(/url\(\s*["']?\/assets\/fonts\/([^"')]+)\.woff2["']?\s*\)/);
    const info = url && subsets.get(url[1]);
    if (!info) return whole;
    const rangeMatch = body.match(/unicode-range\s*:\s*([^;}]+)/);
    if (!rangeMatch) throw new Error(`${url[1]} no declara unicode-range`);
    const range = parseRange(rangeMatch[1]);
    const subsetRange = [...range].filter((code) => info.used.has(code) || CONTROL.has(code));
    const rest = [...range].filter((code) => !info.used.has(code) && !CONTROL.has(code));
    if (!subsetRange.some((code) => info.used.has(code))) return whole;
    const withRange = (text, codes) => text.replace(rangeMatch[0], `unicode-range:${formatRange(codes)}`);
    const subsetBody = withRange(body.replace(`/assets/fonts/${url[1]}.woff2`, `/assets/fonts/${info.file}`), subsetRange);
    return `@font-face{${subsetBody}}` + (rest.length ? `@font-face{${withRange(body, rest)}}` : "");
  });
}

export default function fontSubset() {
  return {
    name: "rryp:font-subset",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const fontDir = path.join(root, FONT_DIR);
        const codes = collectCodepoints(root);

        // Qué fuentes usa el CSS y con qué rango, para recortar solo lo que cae dentro.
        const cssFiles = walk(path.join(root, "_astro"), (name) => name.endsWith(".css"));
        const ranges = new Map();
        for (const file of cssFiles) {
          for (const [, body] of fs.readFileSync(file, "utf8").matchAll(FACE)) {
            const name = body.match(/\/assets\/fonts\/([^"')]+)\.woff2/)?.[1];
            const range = body.match(/unicode-range\s*:\s*([^;}]+)/)?.[1];
            if (name && SUBSET.has(name) && range) ranges.set(name, parseRange(range));
          }
        }

        const subsets = new Map();
        let before = 0;
        let after = 0;
        for (const [name, range] of ranges) {
          const used = new Set([...range].filter((code) => codes.has(code)));
          if (!used.size) continue;
          const original = fs.readFileSync(path.join(fontDir, `${name}.woff2`));
          const buffer = await subsetFont(original, String.fromCodePoint(...used), { targetFormat: "woff2" });
          const file = `${name}.${crypto.createHash("sha256").update(buffer).digest("hex").slice(0, 10)}.woff2`;
          fs.writeFileSync(path.join(fontDir, file), buffer);
          subsets.set(name, { file, used });
          before += original.length;
          after += buffer.length;
        }

        // El CSS de /_astro se sirve como inmutable: si cambia su contenido, cambia también su nombre.
        const renamed = new Map();
        for (const file of cssFiles) {
          const css = fs.readFileSync(file, "utf8");
          const next = rewriteFaces(css, subsets);
          if (next === css) continue;
          const hash = crypto.createHash("sha256").update(next).digest("hex").slice(0, 8);
          const target = file.replace(/\.css$/, `.${hash}.css`);
          fs.writeFileSync(target, next);
          fs.rmSync(file);
          renamed.set(`/_astro/${path.basename(file)}`, `/_astro/${path.basename(target)}`);
        }

        let pages = 0;
        for (const file of walk(root, (name) => name.endsWith(".html"))) {
          const html = fs.readFileSync(file, "utf8");
          let next = html.replace(/(href="\/assets\/fonts\/)([^".]+)\.woff2"/g, (match, prefix, name) =>
            subsets.has(name) ? `${prefix}${subsets.get(name).file}"` : match,
          );
          for (const [from, to] of renamed) next = next.replaceAll(`"${from}"`, `"${to}"`);
          next = next.replace(/<style([^>]*)>([\s\S]*?)<\/style>/g, (match, attrs, css) =>
            css.includes("@font-face") ? `<style${attrs}>${rewriteFaces(css, subsets)}</style>` : match,
          );
          if (next !== html) {
            fs.writeFileSync(file, next);
            pages++;
          }
        }
        logger.info(
          `${subsets.size} fuentes recortadas a los caracteres usados: ${Math.round(before / 1024)} KB -> ${Math.round(after / 1024)} KB; ${renamed.size} CSS y ${pages} páginas actualizadas`,
        );
      },
    },
  };
}
