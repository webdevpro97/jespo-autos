import { defineField, defineType } from "sanity";
import { SHIPMENT_STAGES } from "../stages";

function generateTrackingCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return `TRK-${out}`;
}

export const shipment = defineType({
  name: "shipment",
  title: "Shipment",
  type: "document",
  fields: [
    defineField({
      name: "trackingCode",
      type: "string",
      description: "Give this to the customer. They use it on the Track page.",
      initialValue: generateTrackingCode,
      validation: (r) => r.required().regex(/^[A-Z0-9-]{6,20}$/, { name: "tracking code" }),
    }),
    defineField({
      name: "customerName",
      type: "string",
      description: "Internal only. Never shown on the public tracking page.",
    }),
    defineField({ name: "customerPhone", type: "string", description: "Internal only." }),
    defineField({
      name: "car",
      type: "reference",
      to: [{ type: "car" }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "status",
      title: "Current stage",
      type: "string",
      options: { list: SHIPMENT_STAGES },
      initialValue: SHIPMENT_STAGES[0],
      validation: (r) => r.required(),
    }),
    defineField({ name: "originPort", type: "string" }),
    defineField({ name: "destinationPort", type: "string", initialValue: "Apapa, Lagos" }),
    defineField({ name: "vessel", title: "Vessel / Container no.", type: "string" }),
    defineField({ name: "estimatedArrival", type: "date" }),
    defineField({
      name: "updates",
      title: "Progress updates",
      description: "Add a new entry every time the shipment moves.",
      type: "array",
      of: [
        {
          type: "object",
          name: "update",
          fields: [
            defineField({
              name: "stage",
              type: "string",
              options: { list: SHIPMENT_STAGES },
              validation: (r) => r.required(),
            }),
            defineField({
              name: "date",
              type: "datetime",
              initialValue: () => new Date().toISOString(),
              validation: (r) => r.required(),
            }),
            defineField({ name: "location", type: "string" }),
            defineField({ name: "note", type: "text", rows: 2 }),
          ],
          preview: {
            select: { title: "stage", subtitle: "location", date: "date" },
            prepare: ({ title, subtitle, date }) => ({
              title,
              subtitle: [subtitle, date ? new Date(date).toLocaleDateString() : ""]
                .filter(Boolean)
                .join(" · "),
            }),
          },
        },
      ],
    }),
  ],
  preview: {
    select: { title: "trackingCode", subtitle: "customerName", status: "status" },
    prepare: ({ title, subtitle, status }) => ({
      title,
      subtitle: `${subtitle ?? "No customer"} · ${status ?? ""}`,
    }),
  },
});
