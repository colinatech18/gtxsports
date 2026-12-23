import type { CollectionConfig } from "payload";

export const RedirectLogs: CollectionConfig = {
  slug: "redirect-logs",
  labels: {
    singular: "Log de redirect",
    plural: "Logs de redirect",
  },
  trash: true,
  admin: {
    group: "Administração",
    useAsTitle: "sourcePath",
    defaultColumns: [
      "sourcePath",
      "statusCode",
      "resolvedTarget",
      "ip",
      "createdAt",
    ],
    description:
      "Histórico completo de cada acesso que casou com uma regra. Rotação automática pelo teto REDIRECT_LOG_LIMIT.",
  },
  access: {
    create: () => true,
  },
  fields: [
    {
      name: "redirect",
      type: "relationship",
      relationTo: "redirects",
      label: "Regra",
      admin: { readOnly: true },
    },
    {
      name: "sourcePath",
      type: "text",
      label: "Caminho acessado",
      required: true,
      index: true,
      admin: { readOnly: true },
    },
    {
      name: "resolvedTarget",
      type: "text",
      label: "Destino resolvido",
      admin: { readOnly: true },
    },
    {
      name: "statusCode",
      type: "text",
      label: "Status HTTP",
      admin: { readOnly: true },
    },
    {
      name: "ip",
      type: "text",
      label: "IP",
      admin: { readOnly: true },
    },
    {
      name: "userAgent",
      type: "text",
      label: "User-Agent",
      admin: { readOnly: true },
    },
    {
      name: "referer",
      type: "text",
      label: "Referer",
      admin: { readOnly: true },
    },
    {
      name: "method",
      type: "text",
      label: "Método HTTP",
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
