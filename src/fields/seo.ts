import type { Field } from "payload";

export const seoFields: Field = {
  name: "seo",
  label: "SEO",
  type: "group",
  admin: {
    description:
      "Configurações de SEO da página (similar ao Rank Math / Yoast SEO)",
  },
  fields: [
    {
      name: "titulo",
      label: "Meta Title",
      type: "text",
      admin: {
        description:
          "Título que aparece na aba do navegador e nos resultados do Google. Ideal: 50–60 caracteres.",
      },
    },
    {
      name: "descricao",
      label: "Meta Description",
      type: "textarea",
      admin: {
        description:
          "Descrição exibida nos resultados de busca. Ideal: 150–160 caracteres.",
      },
    },
    {
      name: "palavraChave",
      label: "Palavra-chave foco",
      type: "text",
      admin: {
        description:
          "Palavra-chave principal da página (referência para otimização).",
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "urlCanonica",
          label: "URL Canônica",
          type: "text",
          admin: {
            description: "Deixe vazio para usar a URL padrão da página.",
            width: "50%",
          },
        },
        {
          name: "imagemOg",
          label: "Imagem Open Graph / Social",
          type: "upload",
          relationTo: "media",
          admin: {
            description: "Imagem exibida ao compartilhar no Facebook, WhatsApp, LinkedIn etc. Ideal: 1200×630px.",
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "ogTitulo",
          label: "OG Title (redes sociais)",
          type: "text",
          admin: {
            description: "Se vazio, usa o Meta Title.",
            width: "50%",
          },
        },
        {
          name: "ogDescricao",
          label: "OG Description (redes sociais)",
          type: "textarea",
          admin: {
            description: "Se vazio, usa a Meta Description.",
            width: "50%",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "noIndex",
          label: "Não indexar (noindex)",
          type: "checkbox",
          defaultValue: false,
          admin: {
            description: "Impede que o Google indexe esta página.",
            width: "33%",
          },
        },
        {
          name: "noFollow",
          label: "Não seguir links (nofollow)",
          type: "checkbox",
          defaultValue: false,
          admin: {
            description: "Impede que o Google siga os links desta página.",
            width: "33%",
          },
        },
      ],
    },
    {
      name: "schemaType",
      label: "Schema Type (JSON-LD)",
      type: "select",
      defaultValue: "WebPage",
      options: [
        { label: "WebPage", value: "WebPage" },
        { label: "Organization", value: "Organization" },
        { label: "Product", value: "Product" },
        { label: "Article", value: "Article" },
        { label: "FAQPage", value: "FAQPage" },
        { label: "Service", value: "Service" },
        { label: "LocalBusiness", value: "LocalBusiness" },
      ],
      admin: {
        description: "Tipo de schema markup para a página.",
      },
    },
  ],
};
