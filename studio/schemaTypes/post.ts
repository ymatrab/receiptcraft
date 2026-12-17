import { defineField, defineType } from "sanity";

export const post = defineType({
  name: "post",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      description: "Short summary shown in listings and meta description fallback.",
    }),
    defineField({ name: "mainImage", title: "Main image", type: "image", options: { hotspot: true } }),
    defineField({ name: "category", title: "Category", type: "reference", to: [{ type: "category" }] }),
    defineField({ name: "author", title: "Author", type: "reference", to: [{ type: "author" }] }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      description: "Set a future date to schedule the post.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "contentUpdatedAt",
      title: "Content updated",
      type: "datetime",
      description:
        "Set only when text a reader sees really changed (a rewrite, a corrected fact, a new section). Leave it alone for link swaps, typos and formatting. It is shown as \"Updated\" on the post and sent to search engines, so a date with no real change is a false freshness claim.",
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [
        { type: "block" },
        { type: "image", options: { hotspot: true } },
        {
          type: "object",
          name: "table",
          title: "Table",
          fields: [
            defineField({
              name: "rows",
              title: "Rows",
              type: "array",
              of: [
                {
                  type: "object",
                  name: "tableRow",
                  fields: [
                    defineField({ name: "cells", title: "Cells", type: "array", of: [{ type: "string" }] }),
                  ],
                  preview: { select: { cells: "cells" }, prepare: ({ cells }) => ({ title: (cells ?? []).join(" | ") }) },
                },
              ],
            }),
          ],
          preview: { prepare: () => ({ title: "Table" }) },
        },
      ],
    }),
    defineField({ name: "seoTitle", title: "SEO title", type: "string" }),
    defineField({ name: "seoDescription", title: "SEO description", type: "text", rows: 2 }),
    defineField({
      name: "faqs",
      title: "FAQ (rendered with FAQPage schema for AI/rich results)",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "question", title: "Question", type: "string", validation: (r) => r.required() }),
            defineField({ name: "answer", title: "Answer", type: "text", rows: 3, validation: (r) => r.required() }),
          ],
          preview: { select: { title: "question" } },
        },
      ],
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "publishedAt", media: "mainImage" },
  },
});
