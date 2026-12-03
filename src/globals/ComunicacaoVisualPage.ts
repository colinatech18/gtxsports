import type { GlobalConfig } from "payload";

export const ComunicacaoVisualPage: GlobalConfig = {
  slug: "comunicacao-visual-page",
  label: "Página Comunicação Visual em Tecido",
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
            "Comunicação visual <span>em tecido</span>",
        },
        {
          name: "descricao",
          label: "Descrição",
          type: "textarea",
          defaultValue:
            "Backdrops, banners, faixas e painéis em tecido com impressão digital de alta resolução. Mais leve, mais bonito e mais prático que a lona.",
        },
        {
          name: "ctaTexto",
          label: "Texto do botão WhatsApp",
          type: "text",
          defaultValue: "Solicitar orçamento",
        },
        {
          name: "whatsappLink",
          label: "Link WhatsApp",
          type: "text",
          defaultValue:
            "https://wa.me/556596021407?text=Ol%C3%A1%2C%20vim%20pela%20p%C3%A1gina%20de%20comunica%C3%A7%C3%A3o%20visual%20em%20tecido%20e%20quero%20um%20or%C3%A7amento",
        },
      ],
    },
    {
      name: "beneficios",
      label: "Benefícios",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título da seção",
          type: "text",
          defaultValue: "Por que tecido em vez de lona?",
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
      name: "dores",
      label: "Seção Dor (Lona)",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "Por que a lona te decepciona",
        },
        {
          name: "itens",
          label: "Dores",
          type: "array",
          fields: [
            { name: "titulo", label: "Título", type: "text", required: true },
            { name: "descricao", label: "Descrição", type: "textarea" },
          ],
        },
      ],
    },
    {
      name: "produtos",
      label: "Produtos",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título da seção",
          type: "text",
          defaultValue: "O que produzimos em tecido",
        },
        {
          name: "itens",
          label: "Produtos",
          type: "array",
          fields: [
            { name: "titulo", label: "Nome do produto", type: "text", required: true },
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
      name: "comparacao",
      label: "Comparação Tecido vs Lona",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "Tecido vs Lona",
        },
        {
          name: "itens",
          label: "Critérios",
          type: "array",
          fields: [
            { name: "criterio", label: "Critério", type: "text", required: true },
            { name: "tecido", label: "Tecido", type: "text" },
            { name: "lona", label: "Lona", type: "text" },
          ],
        },
      ],
    },
    {
      name: "portfolio",
      label: "Portfólio",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "Nossos trabalhos",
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
          defaultValue: "Solicite seu orçamento agora",
        },
        { name: "descricao", label: "Descrição", type: "textarea" },
        {
          name: "whatsappLink",
          label: "Link WhatsApp",
          type: "text",
          defaultValue:
            "https://wa.me/5565996021407?text=Ol%C3%A1%2C%20vim%20pela%20p%C3%A1gina%20de%20comunica%C3%A7%C3%A3o%20visual%20em%20tecido%20e%20quero%20fazer%20um%20or%C3%A7amento",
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
