import { defineField, defineType } from "sanity";

export const brand = defineType({
  name: "brand",
  title: "Brand",
  type: "document",
  fields: [
    defineField({
      name: "name",
      type: "string",
      description: "e.g. Toyota, Lexus, Mercedes-Benz",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "name", maxLength: 60 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "logo",
      type: "image",
      description: "Square logo on a transparent background (PNG or SVG) looks best.",
      validation: (r) => r.required(),
    }),
  ],
  orderings: [{ title: "Name A-Z", name: "nameAsc", by: [{ field: "name", direction: "asc" }] }],
  preview: { select: { title: "name", media: "logo" } },
});
