import type { GlobalConfig } from "payload";

export const TrofeusV2Page: GlobalConfig = {
  slug: "trofeus-v2-page",
  label: "Página Troféus (V2)",
  admin: { group: "Páginas" },
  fields: [
    // ── HERO ─────────────────────────────────────
    {
      name: "hero",
      label: "Hero",
      type: "group",
      fields: [
        {
          name: "tag",
          label: "Tag (badge)",
          type: "text",
          defaultValue: "Design exclusivo · GTX Sports",
        },
        {
          name: "titulo",
          label: "Título (aceita <span class=\"blue\">)",
          type: "text",
          defaultValue: 'Troféus personalizados <span class="blue">para grandes conquistas.</span>',
        },
        {
          name: "descricao",
          label: "Descrição (aceita <strong>)",
          type: "textarea",
          defaultValue:
            "Do campeonato à homenagem da empresa, dê à premiação a identidade do seu evento. Troféus personalizados com <strong>design exclusivo, corte a laser e impressão UV.</strong>",
        },
        {
          name: "imagemDesktop",
          label: "Imagem (desktop)",
          type: "upload",
          relationTo: "media",
        },
        {
          name: "imagemMobile",
          label: "Imagem (mobile)",
          type: "upload",
          relationTo: "media",
        },
      ],
    },

    // ── BENEFÍCIOS (rail) ────────────────────────
    {
      name: "beneficios",
      label: "Benefícios (rail rápido)",
      type: "array",
      maxRows: 4,
      fields: [
        { name: "icone", label: "Ícone (SVG inline ou nome)", type: "text" },
        { name: "texto", label: "Texto", type: "text", required: true },
      ],
    },

    // ── APLICAÇÕES (tabs) ────────────────────────
    {
      name: "aplicacoes",
      label: "Aplicações (tabs)",
      type: "group",
      fields: [
        { name: "titulo", label: "Título da seção", type: "text" },
        {
          name: "tabs",
          label: "Tabs",
          type: "array",
          fields: [
            { name: "label", label: "Label da tab", type: "text", required: true },
            { name: "titulo", label: "Título do conteúdo", type: "text" },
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

    // ── GALERIA ───────────────────────────────────
    {
      name: "galeria",
      label: "Galeria com miniaturas",
      type: "group",
      fields: [
        { name: "titulo", label: "Título da seção", type: "text" },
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
              required: true,
            },
            { name: "nome", label: "Nome do troféu", type: "text" },
          ],
        },
      ],
    },

    // ── CRAFT (personalização) ───────────────────
    {
      name: "craft",
      label: "Personalização (seção craft)",
      type: "group",
      fields: [
        { name: "tag", label: "Tag", type: "text" },
        { name: "titulo", label: "Título", type: "text" },
        { name: "descricao", label: "Descrição", type: "textarea" },
        {
          name: "imagemPrincipal",
          label: "Imagem principal",
          type: "upload",
          relationTo: "media",
        },
        {
          name: "detalhes",
          label: "Cards de detalhe",
          type: "array",
          maxRows: 4,
          fields: [
            {
              name: "imagem",
              label: "Imagem",
              type: "upload",
              relationTo: "media",
            },
            { name: "titulo", label: "Título", type: "text" },
            { name: "desc", label: "Descrição", type: "text" },
          ],
        },
      ],
    },

    // ── ORÇAMENTO (formulário) ───────────────────
    {
      name: "orcamento",
      label: "Seção de Orçamento",
      type: "group",
      fields: [
        { name: "titulo", label: "Título", type: "text" },
        { name: "descricao", label: "Descrição", type: "textarea" },
        { name: "whatsapp", label: "WhatsApp destino (com DDI)", type: "text" },
      ],
    },

    // ── FAQ ──────────────────────────────────────
    {
      name: "faq",
      label: "FAQ",
      type: "group",
      fields: [
        { name: "titulo", label: "Título", type: "text" },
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

    // ── SEO ──────────────────────────────────────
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
