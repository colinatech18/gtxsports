import type { GlobalConfig } from "payload";

export const TrofeusMedalhasPage: GlobalConfig = {
  slug: "trofeus-medalhas-page",
  label: "Página Troféus e Medalhas",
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
          defaultValue:
            "Medalhas e troféus personalizados para premiações memoráveis",
        },
        {
          name: "descricao",
          label: "Descrição (aceita <strong>)",
          type: "textarea",
          defaultValue:
            "Medalhas e troféus personalizados, produzidos com tecnologia de ponta para garantir um acabamento impecável e durabilidade superior. <strong>Transforme conquistas em lembranças eternas!</strong>",
        },
        {
          name: "ctaTexto",
          label: "Texto do botão WhatsApp",
          type: "text",
          defaultValue: "SOLICITE UM ORÇAMENTO AGORA",
        },
        {
          name: "whatsappLink",
          label: "Link WhatsApp",
          type: "text",
          defaultValue:
            "https://wa.me/556596021407?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20de%20tr%C3%B3feus%20e%20medalhas",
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
          defaultValue: "O que dizem sobre nossos produtos",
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
      name: "portfolioMedalhas",
      label: "Portfólio Medalhas",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "Medalhas",
        },
        {
          name: "imagens",
          label: "Imagens",
          type: "array",
          fields: [
            {
              name: "imagem",
              label: "Imagem",
              type: "upload",
              relationTo: "media",
            },
            { name: "legenda", label: "Legenda", type: "text" },
          ],
        },
      ],
    },
    {
      name: "portfolioTrofeus",
      label: "Portfólio Troféus",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "Troféus",
        },
        {
          name: "imagens",
          label: "Imagens",
          type: "array",
          fields: [
            {
              name: "imagem",
              label: "Imagem",
              type: "upload",
              relationTo: "media",
            },
            { name: "legenda", label: "Legenda", type: "text" },
          ],
        },
      ],
    },
    {
      name: "features",
      label: "Diferenciais",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "Por que escolher a GTX Sports?",
        },
        {
          name: "itens",
          label: "Itens",
          type: "array",
          fields: [
            { name: "titulo", label: "Título", type: "text", required: true },
            { name: "descricao", label: "Descrição", type: "textarea" },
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
          defaultValue: "Como funciona",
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
      name: "garantia",
      label: "Garantia",
      type: "group",
      fields: [
        {
          name: "pretitulo",
          label: "Pré-título",
          type: "text",
          defaultValue: "GARANTIA E QUALIDADE",
        },
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "GTX SPORTS",
        },
        {
          name: "descricao",
          label: "Descrição (aceita <strong>)",
          type: "textarea",
          defaultValue:
            "Na GTX Sports, <strong>qualidade não é um diferencial — é um compromisso.</strong>",
        },
        {
          name: "itens",
          label: "Itens (bullets)",
          type: "array",
          labels: { singular: "Item", plural: "Itens" },
          defaultValue: [
            { texto: "Produtos testados para máxima durabilidade." },
            { texto: "Materiais inovadores e acabamento impecável." },
            { texto: "Produzimos com tecnologia de ponta." },
            { texto: "Criamos o design e ajustamos juntos." },
            { texto: "Compromisso com qualidade e inovação." },
            { texto: "Entrega rápida e segura para todo o Brasil." },
            { texto: "Atendimento próximo e personalizado." },
          ],
          fields: [{ name: "texto", label: "Texto", type: "text", required: true }],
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
          label: "Título (aceita <br />)",
          type: "text",
          defaultValue:
            "Quando você escolhe GTX&nbsp;Sports,<br />escolhe excelência em cada detalhe!",
        },
        { name: "descricao", label: "Descrição", type: "textarea" },
        {
          name: "whatsappLink",
          label: "Link WhatsApp",
          type: "text",
          defaultValue:
            "https://wa.me/556596021407?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20de%20tr%C3%B3feus%20e%20medalhas",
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
