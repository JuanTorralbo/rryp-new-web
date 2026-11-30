import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { walkHtml } from "./sitemap.mjs";

/**
 * En las páginas en árabe (dir="rtl"), los teléfonos y otros números con espacios se
 * mostrarían con los grupos al revés («952 858 957 34+»). Aquí se aíslan como texto de
 * izquierda a derecha con <bdi dir="ltr">, solo en el texto visible (no en atributos).
 */
const PHONE = /\+\d{1,3}(?:[  ]\d{2,4}){2,4}/g;

export function isolateNumbers(html) {
  // Los bloques <script>, <style> y <textarea> se dejan intactos (datos estructurados, código).
  return html
    .split(/(<(?:script|style|textarea)\b[\s\S]*?<\/(?:script|style|textarea)>)/i)
    .map((part, i) =>
      i % 2
        ? part
        : part.replace(/>([^<]+)</g, (whole, text) =>
            text.search(PHONE) >= 0 ? `>${text.replace(PHONE, (n) => `<bdi dir="ltr">${n}</bdi>`)}<` : whole,
          ),
    )
    .join("");
}

export default function rtlNumbers() {
  return {
    name: "rryp:rtl-numbers",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        let count = 0;
        for (const file of walkHtml(fileURLToPath(dir))) {
          const html = fs.readFileSync(file, "utf8");
          if (!/<html[^>]*dir="rtl"/.test(html)) continue;
          const head = html.indexOf("<body");
          const next = html.slice(0, head) + isolateNumbers(html.slice(head)).replace(/<bdi dir="ltr"><bdi dir="ltr">([^<]*)<\/bdi><\/bdi>/g, '<bdi dir="ltr">$1</bdi>');
          if (next !== html) {
            fs.writeFileSync(file, next);
            count++;
          }
        }
        logger.info(`Números aislados de izquierda a derecha en ${count} páginas en árabe`);
      },
    },
  };
}
