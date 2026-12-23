import type { CollectionConfig } from "payload";

export const Redirect404Logs: CollectionConfig = {
  slug: "redirect-404-logs",
  labels: {
    singular: "Log 404",
    plural: "Logs 404",
  },
  trash: true,
  admin: {
    group: "Administração",
    useAsTitle: "url",
    defaultColumns: ["url", "count", "lastSeenAt", "ip", "referer"],
    description:
      "URLs que retornaram 404 no site. Agrupadas por path (upsert). Use para criar redirects a partir das mais acessadas.",
  },
  access: {
    create: () => true,
  },
  fields: [
    {
      name: "url",
      type: "text",
      label: "URL acessada",
      required: true,
      index: true,
      admin: { readOnly: true },
    },
    {
      name: "count",
      type: "number",
      label: "Ocorrências",
      defaultValue: 1,
      admin: { readOnly: true },
    },
    {
      name: "lastSeenAt",
      type: "date",
      label: "Último acesso",
      admin: {
        readOnly: true,
        date: {
          pickerAppearance: "dayAndTime",
          displayFormat: "dd/MM/yyyy HH:mm",
        },
      },
    },
    {
      name: "ip",
      type: "text",
      label: "IP",
      admin: { readOnly: true },
    },
    {
      name: "method",
      type: "text",
      label: "Método HTTP",
      admin: { readOnly: true },
    },
    {
      name: "referer",
      type: "text",
      label: "Referer",
      admin: { readOnly: true },
    },
    {
      name: "userAgent",
      type: "text",
      label: "User-Agent",
      admin: { readOnly: true },
    },
    {
      name: "locale",
      type: "text",
      label: "Locale",
      admin: { readOnly: true },
    },
  ],
};
