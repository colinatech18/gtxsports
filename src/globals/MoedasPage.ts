import type { GlobalConfig } from "payload";

export const MoedasPage: GlobalConfig = {
  slug: "moedas-page",
  label: "Página Moedas Personalizadas",
  admin: { group: "Páginas" },
  fields: [
    {
      name: "hero",
      label: "Hero",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título (aceita <span>)",
          type: "text",
          defaultValue: "A moeda personalizada <span>da sua equipe</span>",
        },
        {
          name: "descricao",
          label: "Descrição",
          type: "textarea",
          defaultValue:
            "Produza moedas personalizadas exclusivas com design frente e verso, impressão UV de alta resolução e corte a laser de precisão milimétrica.",
        },
        {
          name: "ctaTexto",
          label: "Texto do botão WhatsApp",
          type: "text",
          defaultValue: "Solicitar orçamento",
        },
        {
          name: "whatsappLink",
          label: "Link WhatsApp do Hero",
          type: "text",
          defaultValue:
            "https://wa.me/556596021407?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20de%20moedas%20personalizadas",
        },
      ],
    },
    {
      name: "rotatorWords",
      label: "Palavras Rotativas (hero)",
      type: "array",
      admin: { description: "Palavras que alternam no título do hero" },
      fields: [
        { name: "palavra", label: "Palavra", type: "text", required: true },
      ],
    },
    {
      name: "tipos",
      label: "Tipos de Moedas",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título da seção",
          type: "text",
          defaultValue: "Escolha o tipo ideal para a sua moeda",
        },
        {
          name: "itens",
          label: "Tipos",
          type: "array",
          fields: [
            { name: "nome", label: "Nome", type: "text", required: true },
            { name: "descricao", label: "Descrição", type: "textarea" },
            {
              name: "imagem",
              label: "Imagem",
              type: "upload",
              relationTo: "media",
            },
          ],
        },
      ],
    },
    {
      name: "videos",
      label: "Seção de Vídeos",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "Veja nossas moedas de perto",
        },
        {
          name: "descricao",
          label: "Descrição",
          type: "textarea",
          defaultValue:
            "Cada moeda personalizada é uma peça única, com acabamento premium e atenção a cada detalhe.",
        },
      ],
    },
    {
      name: "depoimentos",
      label: "Depoimentos",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "O que dizem sobre nossas moedas",
        },
        {
          name: "itens",
          label: "Depoimentos",
          type: "array",
          fields: [
            { name: "nome", label: "Nome / Projeto", type: "text", required: true },
            { name: "quem", label: "Quem / Cidade", type: "text" },
            { name: "texto", label: "Texto", type: "textarea", required: true },
          ],
        },
      ],
    },
    {
      name: "processo",
      label: "Processo",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "Como funciona o processo",
        },
        {
          name: "etapas",
          label: "Etapas",
          type: "array",
          fields: [
            { name: "titulo", label: "Título", type: "text", required: true },
            { name: "descricao", label: "Descrição", type: "textarea" },
          ],
        },
      ],
    },
    {
      name: "faq",
      label: "FAQ",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "Perguntas frequentes",
        },
        {
          name: "perguntas",
          label: "Perguntas",
          type: "array",
          fields: [
            { name: "pergunta", label: "Pergunta", type: "text", required: true },
            { name: "resposta", label: "Resposta", type: "richText" },
          ],
        },
      ],
    },
    {
      name: "ctaFinal",
      label: "CTA Final",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "Pronto para criar a moeda da sua equipe?",
        },
        {
          name: "descricao",
          label: "Descrição",
          type: "textarea",
        },
        {
          name: "whatsappLink",
          label: "Link WhatsApp",
          type: "text",
          defaultValue:
            "https://wa.me/556596021407?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20de%20moedas%20personalizadas",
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
