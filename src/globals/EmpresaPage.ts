import type { GlobalConfig } from "payload";

export const EmpresaPage: GlobalConfig = {
  slug: "empresa-page",
  label: "Página Empresa",
  admin: { group: "Páginas" },
  fields: [
    {
      name: "hero",
      label: "Hero",
      type: "group",
      fields: [
        {
          name: "imagemFundo",
          label: "Imagem de Fundo",
          type: "upload",
          relationTo: "media",
        },
        {
          name: "tag",
          label: "Tag (badge)",
          type: "text",
          defaultValue: "Desde 2011",
        },
        {
          name: "titulo",
          label: "Título (aceita <span> e <br />)",
          type: "text",
          defaultValue: "Mais de 15 anos vestindo <br /><span>a identidade do esporte</span>",
        },
        {
          name: "descricao",
          label: "Descrição",
          type: "textarea",
          defaultValue:
            "De uma pequena confecção a uma das maiores fabricantes de uniformes esportivos do Centro-Oeste. Conheça a história, a missão e os valores que movem a GTX Sports.",
        },
      ],
    },
    {
      name: "historia",
      label: "Nossa História",
      type: "group",
      fields: [
        { name: "titulo", label: "Título", type: "text" },
        { name: "texto", label: "Texto", type: "richText" },
        {
          name: "imagem",
          label: "Imagem",
          type: "upload",
          relationTo: "media",
        },
      ],
    },
    {
      name: "valores",
      label: "Valores",
      type: "group",
      fields: [
        { name: "titulo", label: "Título", type: "text" },
        {
          name: "itens",
          label: "Valores",
          type: "array",
          fields: [
            { name: "titulo", label: "Título", type: "text", required: true },
            { name: "desc", label: "Descrição", type: "textarea" },
          ],
        },
      ],
    },
    {
      name: "stats",
      label: "Números",
      type: "group",
      fields: [
        {
          name: "itens",
          label: "Itens",
          type: "array",
          maxRows: 4,
          fields: [
            { name: "num", label: "Número", type: "text", required: true },
            { name: "label", label: "Descrição", type: "text", required: true },
          ],
        },
      ],
    },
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
