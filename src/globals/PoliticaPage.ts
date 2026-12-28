import type { GlobalConfig } from "payload";
import { seoFields } from "@/fields/seo";

export const PoliticaPage: GlobalConfig = {
  slug: "politica-page",
  label: "Política de Privacidade",
  admin: { group: "Páginas" },
  fields: [
    { name: "titulo", label: "Título da página", type: "text", defaultValue: "Política de Privacidade" },
    { name: "conteudo", label: "Conteúdo", type: "richText", required: true },
    seoFields,
  ],
};
