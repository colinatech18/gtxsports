import type { GlobalConfig } from "payload";

/**
 * Página de listagem de segmentos (/segmentos). O conteúdo da grade é estático
 * no front; este global existe para o SEO ser gerenciável no Payload (o grupo
 * `meta` é injetado pelo @payloadcms/plugin-seo via payload.config.ts).
 */
export const SegmentosPage: GlobalConfig = {
  slug: "segmentos-page",
  label: "Segmentos (listagem)",
  admin: {
    group: "Páginas",
    description: "SEO da página de listagem de segmentos (/segmentos).",
  },
  fields: [],
};
