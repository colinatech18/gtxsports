import type { GlobalConfig } from "payload";

export const BandeirasPage: GlobalConfig = {
  slug: "bandeiras-page",
  label: "Página Bandeiras e Faixas",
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
            "Bandeiras, bandeirões e faixas <span>personalizadas</span>",
        },
        {
          name: "descricao",
          label: "Descrição",
          type: "textarea",
          defaultValue:
            "Bandeiras e faixas personalizadas sob medida, com cores vibrantes e acabamento resistente para torcidas, empresas, eventos, lojas e campanhas em todo o Brasil.",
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
            "https://wa.me/556596021407?text=Ol%C3%A1%2C%20vim%20pela%20p%C3%A1gina%20de%20bandeiras%2C%20bandeir%C3%B5es%20e%20faixas%20e%20quero%20um%20or%C3%A7amento",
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
          defaultValue: "Por que escolher nossas bandeiras?",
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
      name: "tipos",
      label: "Tipos de Produtos",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título da seção",
          type: "text",
          defaultValue: "O que produzimos",
        },
        {
          name: "itens",
          label: "Tipos",
          type: "array",
          fields: [
            { name: "titulo", label: "Título", type: "text", required: true },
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
      name: "provaVisual",
      label: "Prova visual (Instagram)",
      type: "group",
      fields: [
        {
          name: "tag",
          label: "Tag",
          type: "text",
          defaultValue: "Prova visual",
        },
        {
          name: "titulo",
          label: "Título (aceita <span>)",
          type: "text",
          defaultValue: "Veja como nossas peças <span>chamam atenção</span>",
        },
        {
          name: "itens",
          label: "Vídeos",
          type: "array",
          labels: { singular: "Vídeo", plural: "Vídeos" },
          admin: {
            description:
              "Miniatura + link do reel no Instagram. Se a lista ficar vazia, o site mostra os 8 vídeos padrão.",
          },
          fields: [
            {
              name: "imagem",
              label: "Miniatura",
              type: "upload",
              relationTo: "media",
              required: true,
            },
            {
              name: "link",
              label: "Link do vídeo (Instagram)",
              type: "text",
              required: true,
            },
          ],
        },
        {
          name: "botaoTexto",
          label: "Texto do botão",
          type: "text",
          defaultValue: "Ver mais no Instagram",
        },
        {
          name: "botaoLink",
          label: "Link do botão",
          type: "text",
          defaultValue: "https://www.instagram.com/gtxsports/",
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
          defaultValue: "O que dizem sobre nossas bandeiras",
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
            "https://wa.me/556596021407?text=Ol%C3%A1%2C%20vim%20pela%20p%C3%A1gina%20de%20bandeiras%2C%20bandeir%C3%B5es%20e%20faixas%20e%20quero%20um%20or%C3%A7amento",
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
