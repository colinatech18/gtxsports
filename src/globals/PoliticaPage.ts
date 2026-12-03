import type { GlobalConfig } from "payload";

export const PoliticaPage: GlobalConfig = {
  slug: "politica-page",
  label: "Política de Privacidade",
  admin: { group: "Páginas" },
  fields: [
    { name: "titulo", label: "Título da página", type: "text", defaultValue: "Política de Privacidade" },
    { name: "conteudo", label: "Conteúdo", type: "richText", required: true },
    {
      name: "seo",
      label: "SEO",
      type: "group",
      fields: [
        { name: "titulo", label: "Meta title", type: "text" },
        { name: "descricao", label: "Meta description", type: "textarea" },
      ],
    },
  ],
};
