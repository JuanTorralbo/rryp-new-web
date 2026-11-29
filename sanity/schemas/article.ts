import { defineType, defineField } from "sanity";

/**
 * Articulo multilingue de RRYP Legal Intelligence.
 * Regla de calidad: cada idioma tiene estado de revision (draft / reviewed / published)
 * para que un articulo nunca se mezcle en espanol dentro de /en/, /de/, /pt/, /ru/, /zh/, /fr/ o /ar/.
 * El articulo base es el espanol; cada traduccion indica en "Traducción de" el slug del espanol.
 */

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const articleSchema = defineType({
  name: "legalArticle",
  title: "RRYP Legal Intelligence, Artículos",
  type: "document",
  fields: [
    defineField({
      name: "language",
      title: "Idioma del artículo",
      type: "string",
      options: {
        list: [
          { title: "Español (es)", value: "es" },
          { title: "English (en)", value: "en" },
          { title: "Deutsch (de)", value: "de" },
          { title: "Português (pt)", value: "pt" },
          { title: "Русский (ru)", value: "ru" },
          { title: "中文 (zh)", value: "zh" },
          { title: "Français (fr)", value: "fr" },
          { title: "العربية (ar)", value: "ar" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "editorialStatus",
      title: "Estado de revisión lingüística",
      type: "string",
      initialValue: "draft",
      options: {
        list: [
          { title: "Borrador IA (no visible en web)", value: "draft" },
          { title: "Revisado con glosario jurídico", value: "reviewed" },
          { title: "Publicado", value: "published" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "pillar",
      title: "Pilar jurídico",
      type: "string",
      options: {
        list: [
          { title: "Private Clients", value: "private-clients" },
          { title: "Private Wealth", value: "private-wealth" },
          { title: "Business Disputes", value: "business-disputes" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "translationOf",
      title: "Traducción de",
      description: "Slug del artículo en español que traduce este documento (por ejemplo: divorcio-internacional-en-espana).",
      type: "string",
      hidden: ({ document }) => document?.language === "es",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if ((context.document as { language?: string } | undefined)?.language === "es") return true;
          if (!value) return "Obligatorio en las traducciones";
          return SLUG_PATTERN.test(String(value)) || "Usa el slug exacto del artículo en español";
        }),
    }),
    defineField({ name: "title", title: "Titular", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "author", title: "Autor", type: "string", initialValue: "RRYP Global" }),
    defineField({ name: "category", title: "Categoría", description: "Opcional. Si se deja vacía se usa el nombre del pilar.", type: "string" }),
    defineField({ name: "slug", title: "Slug limpio", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "publishedAt", title: "Fecha de publicación", type: "datetime", validation: (Rule) => Rule.required() }),
    defineField({ name: "excerpt", title: "Resumen editorial", type: "text", rows: 3, validation: (Rule) => Rule.required().max(220) }),
    defineField({
      name: "body",
      title: "Contenido",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Título 2", value: "h2" },
            { title: "Título 3", value: "h3" },
            { title: "Título 4", value: "h4" },
            { title: "Cita", value: "blockquote" },
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
});
