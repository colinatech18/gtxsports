import type { CollectionConfig } from "payload";

export const Segmentos: CollectionConfig = {
  slug: "segmentos",
  labels: { singular: "Segmento", plural: "Segmentos" },
  admin: {
    group: "Conteúdo",
    useAsTitle: "nome",
    defaultColumns: ["nome", "slug", "updatedAt"],
  },
  fields: [
    // ── Identificação ─────────────────────────────
    {
      name: "nome",
      label: "Nome do Segmento",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      label: "Slug (URL)",
      type: "text",
      required: true,
      unique: true,
      admin: { description: "Ex: pesca-esportiva, ciclismo, futebol" },
    },
    {
      name: "icone",
      label: "Ícone (imagem pequena para menu/dropdown)",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "waTexto",
      label: "Texto do WhatsApp (assunto)",
      type: "text",
      admin: { description: "Ex: Camisas de Pesca, Uniformes de Ciclismo" },
    },
    {
      name: "isExtended",
      label: "Layout Estendido",
      type: "checkbox",
      defaultValue: false,
      admin: {
        description:
          "Ativa seções extras: Tecnologia, Segmento Fit, Prova Social, Vitrine",
      },
    },
    {
      name: "minPcs",
      label: "Mínimo de peças",
      type: "number",
      defaultValue: 20,
    },

    // ── HERO ─────────────────────────────────────
    {
      name: "hero",
      label: "Hero",
      type: "group",
      fields: [
        {
          name: "imagemFundo",
          label: "Imagem de Fundo (upload)",
          type: "upload",
          relationTo: "media",
        },
        {
          name: "imagemUrl",
          label: "Imagem de Fundo (URL externa)",
          type: "text",
          admin: {
            description:
              "URL direta de imagem. Usado quando a imagem está em servidor externo.",
          },
        },
        {
          name: "videoUrl",
          label: "URL do Vídeo (hero)",
          type: "text",
          admin: { description: "URL de vídeo de fundo (opcional)" },
        },
        { name: "tag", label: "Tag (badge)", type: "text" },
        {
          name: "titulo",
          label: "Título (aceita <span> e <br>)",
          type: "text",
          required: true,
        },
        { name: "descricao", label: "Descrição", type: "textarea" },
        {
          name: "ctaTexto",
          label: "Texto do botão WhatsApp",
          type: "text",
          defaultValue: "Orçamento no WhatsApp",
        },
        {
          name: "simuladorTexto",
          label: "Texto do botão Simulador",
          type: "text",
          defaultValue: "Simule seu Uniforme",
        },
        {
          name: "simuladorLink",
          label: "Link do Simulador",
          type: "text",
          defaultValue: "https://simuladorgtxsports.com/",
        },
      ],
    },

    // ── LOGOS DE CLIENTES ────────────────────────
    {
      name: "logos",
      label: "Logos de Clientes",
      type: "group",
      fields: [
        { name: "titulo", label: "Título (aceita <span>)", type: "text" },
        {
          name: "imagens",
          label: "Logos",
          type: "array",
          fields: [
            {
              name: "logo",
              label: "Logo",
              type: "upload",
              relationTo: "media",
              required: true,
            },
            { name: "nome", label: "Nome da empresa", type: "text" },
          ],
        },
      ],
    },

    // ── ESTATÍSTICAS ─────────────────────────────
    {
      name: "stats",
      label: "Estatísticas",
      type: "group",
      fields: [
        { name: "titulo", label: "Título (aceita <span>)", type: "text" },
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
        { name: "rodape", label: "Texto de rodapé", type: "text" },
      ],
    },

    // ── PROCESSO ─────────────────────────────────
    {
      name: "processo",
      label: "Processo",
      type: "group",
      fields: [
        { name: "tag", label: "Tag", type: "text" },
        { name: "titulo", label: "Título (aceita <span>)", type: "text" },
        {
          name: "imagemUrl",
          label: "Imagem do Processo (URL)",
          type: "text",
          admin: { description: "URL da imagem lateral da seção de processo" },
        },
        {
          name: "etapas",
          label: "Etapas",
          type: "array",
          maxRows: 5,
          fields: [
            {
              name: "icone",
              label: "Ícone",
              type: "select",
              options: [
                { label: "Arquivo", value: "file" },
                { label: "Caneta", value: "pen" },
                { label: "Check", value: "check" },
                { label: "Entrega", value: "truck" },
                { label: "Grupo", value: "users" },
              ],
            },
            { name: "label", label: "Título", type: "text", required: true },
            { name: "desc", label: "Descrição", type: "textarea" },
          ],
        },
      ],
    },

    // ── GALERIA ───────────────────────────────────
    {
      name: "galeria",
      label: "Galeria de Produtos",
      type: "group",
      fields: [
        {
          name: "ativo",
          label: "Ativar carrossel de galeria",
          type: "checkbox",
          defaultValue: false,
        },
        { name: "tag", label: "Tag", type: "text" },
        {
          name: "titulo",
          label: "Título (aceita <span> e <br>)",
          type: "text",
        },
        {
          name: "descricao",
          label: "Descrição",
          type: "textarea",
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
              required: true,
            },
            { name: "legenda", label: "Legenda", type: "text" },
          ],
        },
      ],
    },

    // ── DESTAQUES / BENEFÍCIOS ───────────────────
    {
      name: "destaques",
      label: "Destaques / Benefícios",
      type: "group",
      fields: [
        { name: "tag", label: "Tag", type: "text" },
        { name: "titulo", label: "Título (aceita <span>)", type: "text" },
        { name: "descricao", label: "Descrição", type: "textarea" },
        {
          name: "itens",
          label: "Itens",
          type: "array",
          fields: [
            { name: "titulo", label: "Título", type: "text", required: true },
            { name: "desc", label: "Descrição", type: "text" },
          ],
        },
        {
          name: "imagem",
          label: "Imagem (upload)",
          type: "upload",
          relationTo: "media",
        },
        {
          name: "imagemUrl",
          label: "Imagem (URL externa)",
          type: "text",
          admin: {
            description: "URL da imagem de benefícios (benImage)",
          },
        },
      ],
    },

    // ── PROVA SOCIAL ─────────────────────────────
    {
      name: "prova",
      label: "Prova Social",
      type: "group",
      fields: [
        { name: "titulo", label: "Título (aceita <span> e <br>)", type: "text" },
        { name: "descricao", label: "Descrição", type: "textarea" },
        { name: "citacao", label: "Citação / Depoimento", type: "textarea" },
        { name: "autor", label: "Nome do Autor", type: "text" },
        { name: "cargo", label: "Cargo / Função", type: "text" },
      ],
    },

    // ── VITRINE (SHOWCASE) ───────────────────────
    {
      name: "vitrine",
      label: "Vitrine (Showcase)",
      type: "group",
      fields: [
        { name: "titulo", label: "Título (aceita <span> e <br>)", type: "text" },
        {
          name: "itens",
          label: "Itens",
          type: "array",
          maxRows: 6,
          fields: [
            { name: "titulo", label: "Título", type: "text", required: true },
            { name: "descricao", label: "Descrição", type: "text" },
          ],
        },
        {
          name: "imagens",
          label: "Imagens",
          type: "array",
          maxRows: 6,
          fields: [
            {
              name: "url",
              label: "URL da Imagem",
              type: "text",
            },
          ],
        },
      ],
    },

    // ── SIMULADOR CTA ────────────────────────────
    {
      name: "simuladorCta",
      label: "CTA do Simulador",
      type: "group",
      fields: [
        { name: "titulo", label: "Título", type: "text" },
        { name: "descricao", label: "Descrição", type: "textarea" },
      ],
    },

    // ── FAQ ──────────────────────────────────────
    {
      name: "faq",
      label: "FAQ",
      type: "group",
      fields: [
        { name: "titulo", label: "Título", type: "text" },
        { name: "descricao", label: "Descrição", type: "textarea" },
        {
          name: "perguntas",
          label: "Perguntas",
          type: "array",
          fields: [
            { name: "pergunta", label: "Pergunta", type: "text", required: true },
            {
              name: "resposta",
              label: "Resposta (aceita HTML)",
              type: "textarea",
              admin: {
                description:
                  "Pode usar tags HTML como <strong>, <em>, <br> etc.",
              },
            },
          ],
        },
      ],
    },

    // ── CTA FINAL ────────────────────────────────
    {
      name: "ctaFinal",
      label: "CTA Final",
      type: "group",
      fields: [
        { name: "titulo", label: "Título (aceita <span> e <br>)", type: "text" },
        { name: "descricao", label: "Descrição", type: "textarea" },
        {
          name: "imagemFundo",
          label: "Imagem de Fundo",
          type: "upload",
          relationTo: "media",
        },
      ],
    },

    // ── TECNOLOGIA (somente segmentos estendidos) ─
    {
      name: "tecnologia",
      label: "Tecnologia",
      type: "group",
      admin: {
        condition: (data) => data?.isExtended,
        description: "Seção visível apenas para segmentos com layout estendido",
      },
      fields: [
        {
          name: "imagemUrl",
          label: "Imagem (URL)",
          type: "text",
          admin: { description: "URL da imagem principal da seção tecnologia" },
        },
        { name: "tag", label: "Tag", type: "text" },
        { name: "titulo", label: "Título (aceita <span>)", type: "text" },
        { name: "descricao", label: "Descrição", type: "textarea" },
        {
          name: "features",
          label: "Features",
          type: "array",
          maxRows: 6,
          fields: [
            {
              name: "icone",
              label: "Ícone",
              type: "select",
              options: [
                { label: "Sol (UV)", value: "sun" },
                { label: "Vento (respirável)", value: "wind" },
                { label: "Impressão", value: "print" },
                { label: "Raio (resistência)", value: "bolt" },
              ],
            },
            { name: "titulo", label: "Título", type: "text", required: true },
            { name: "descricao", label: "Descrição", type: "textarea" },
          ],
        },
      ],
    },

    // ── SEGMENTO FIT (somente segmentos estendidos) ─
    {
      name: "segmentoFit",
      label: "Segmento Fit (Tabs)",
      type: "group",
      admin: {
        condition: (data) => data?.isExtended,
        description: "Seção visível apenas para segmentos com layout estendido",
      },
      fields: [
        { name: "titulo", label: "Título (aceita <span>)", type: "text" },
        { name: "subtitulo", label: "Subtítulo", type: "textarea" },
        {
          name: "tabs",
          label: "Tabs",
          type: "array",
          fields: [
            {
              name: "chave",
              label: "Chave (identificador único)",
              type: "text",
              required: true,
              admin: { description: "Ex: pesca, ciclismo, fitness" },
            },
            {
              name: "tabLabel",
              label: "Label da Tab",
              type: "text",
              required: true,
            },
            {
              name: "tabIcon",
              label: "Ícone SVG da Tab",
              type: "textarea",
              admin: {
                description: "Cole o SVG inline da tab (ex: <svg ...>...</svg>)",
              },
            },
            {
              name: "panelTitle",
              label: "Título do Painel",
              type: "text",
            },
            {
              name: "imagemUrl",
              label: "Imagem (URL)",
              type: "text",
            },
            {
              name: "features",
              label: "Features",
              type: "array",
              maxRows: 6,
              fields: [
                { name: "titulo", label: "Título", type: "text", required: true },
                { name: "descricao", label: "Descrição", type: "text" },
              ],
            },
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
        { name: "titulo", label: "Título da página (meta title)", type: "text" },
        {
          name: "descricao",
          label: "Descrição (meta description)",
          type: "textarea",
        },
        {
          name: "imagemOg",
          label: "Imagem Open Graph",
          type: "upload",
          relationTo: "media",
        },
      ],
    },
  ],
};
