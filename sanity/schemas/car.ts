import { defineField, defineType } from "sanity";

export const car = defineType({
  name: "car",
  title: "Car",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "brand",
      type: "reference",
      to: [{ type: "brand" }],
      description: "Create brands first under Brand in the left menu.",
      validation: (r) => r.required(),
    }),
    // Old free-text field, kept hidden so existing cars don't show an "unknown field" warning.
    defineField({ name: "make", type: "string", hidden: true }),
    defineField({ name: "model", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "year",
      type: "number",
      validation: (r) => r.required().integer().min(1990).max(2030),
    }),
    defineField({ name: "price", title: "Price", type: "number", validation: (r) => r.required().min(0) }),
    defineField({
      name: "currency",
      type: "string",
      initialValue: "USD",
      options: { list: ["USD", "NGN", "GBP", "EUR"] },
    }),
    defineField({ name: "mileage", title: "Mileage (km)", type: "number" }),
    defineField({
      name: "condition",
      type: "string",
      options: { list: ["Brand New", "Foreign Used", "Nigerian Used"] },
    }),
    defineField({
      name: "transmission",
      type: "string",
      options: { list: ["Automatic", "Manual"] },
    }),
    defineField({
      name: "fuel",
      type: "string",
      options: { list: ["Petrol", "Diesel", "Hybrid", "Electric"] },
    }),
    defineField({ name: "color", type: "string" }),
    defineField({ name: "vin", title: "VIN", type: "string" }),
    defineField({
      name: "images",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      validation: (r) => r.min(1),
    }),
    defineField({ name: "description", type: "text", rows: 5 }),
    defineField({
      name: "availability",
      type: "string",
      initialValue: "available",
      options: { list: ["available", "reserved", "sold"], layout: "radio" },
    }),
    defineField({ name: "featured", type: "boolean", initialValue: false }),
  ],
  preview: {
    select: { title: "title", subtitle: "brand.name", media: "images.0" },
  },
});
