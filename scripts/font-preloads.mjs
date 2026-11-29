import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { walkHtml } from "./sitemap.mjs";

/**
 * Precarga la Fraunces cursiva solo en las páginas cuyo titular principal la usa
 * (<h1> con <em>). En el resto se descarga solo si hace falta, sin competir con el
 * primer pintado. La plantilla no puede saberlo de antemano porque los titulares
 * llegan desde los diccionarios y los datos editoriales.
 */
const FRAUNCES = '<link rel="preload" href="/assets/fonts/fraunces-latin-normal.woff2" as="font" type="font/woff2" crossorigin>';
const ITALIC = '<link rel="preload" href="/assets/fonts/fraunces-latin-italic.woff2" as="font" type="font/woff2" crossorigin>';

export function addItalicPreload(html) {
  if (html.includes(ITALIC) || !html.includes(FRAUNCES)) return html;
  const h1 = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  if (!h1 || !/<em\b/i.test(h1[1])) return html;
  return html.replace(FRAUNCES, FRAUNCES + ITALIC);
}

export default function fontPreloads() {
  return {
    name: "rryp:font-preloads",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        let count = 0;
        for (const file of walkHtml(fileURLToPath(dir))) {
          const html = fs.readFileSync(file, "utf8");
          const next = addItalicPreload(html);
          if (next !== html) {
            fs.writeFileSync(file, next);
            count++;
          }
        }
        logger.info(`Fraunces cursiva precargada en ${count} páginas con titular en cursiva`);
      },
    },
  };
}
