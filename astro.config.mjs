import { defineConfig } from "astro/config";
import sitemap from "./scripts/sitemap.mjs";
import fontPreloads from "./scripts/font-preloads.mjs";
import fontSubset from "./scripts/font-subset.mjs";
import searchIndex from "./scripts/search-index.mjs";
import rtlNumbers from "./scripts/rtl-numbers.mjs";

export default defineConfig({
  // El orden importa: font-preloads añade precargas con los nombres originales y font-subset los cambia por los recortes.
  integrations: [fontPreloads(), fontSubset(), rtlNumbers(), searchIndex(), sitemap()],
  site: "https://rrypglobal.com",
  trailingSlash: "always",
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: "hover",
  },
  i18n: {
    defaultLocale: "en",
    locales: ["es", "en", "de", "pt", "ru", "zh"],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  build: {
    inlineStylesheets: "auto",
  },
});
