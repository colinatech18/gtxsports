import type { GlobalConfig } from "payload";
import { seoFields } from "@/fields/seo";

export const HomePage: GlobalConfig = {
  slug: "home-page",
  label: "Home",
  admin: { group: "Páginas" },
  fields: [
    seoFields,
    // ── HERO ─────────────────────────────────────
    {
      name: "hero",
      label: "Hero",
      type: "group",
      fields: [
        {
          name: "videoUrl",
          label: "URL do Vídeo (MP4)",
          type: "text",
          defaultValue: "https://gtxsports.com.br/wp-content/uploads/2026/04/filme-otimizado.mp4",
        },
        {
          name: "tag",
          label: "Tag (badge)",
          type: "text",
          defaultValue: "Pedido mínimo de 20 peças",
        },
        {
          name: "titulo",
          label: "Título (aceita <span>)",
          type: "text",
          required: true,
          defaultValue: "Referência em camisetas e uniformes personalizados <span>em Mato Grosso</span>",
        },
        {
          name: "descricao",
          label: "Descrição",
          type: "textarea",
          defaultValue: "Conforto de tecido esportivo, proteção UV 50+ e impressão digital que não desbota. Sua equipe padronizada, sua marca presente em todo lugar.",
        },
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
          defaultValue: "Simule seu uniforme",
        },
        {
          name: "simuladorLink",
          label: "Link do Simulador",
          type: "text",
          defaultValue: "https://simuladorgtxsports.com/",
        },
      ],
    },
    // ── SEGMENTOS ────────────────────────────────
    {
      name: "segmentos",
      label: "Segmentos (carrossel)",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título da seção",
          type: "text",
          defaultValue: "Uniformes e camisetas para qualquer momento",
        },
        {
          name: "itens",
          label: "Cards do carrossel",
          type: "array",
          admin: {
            description:
              "Cada card do carrossel de segmentos. Se a lista ficar vazia, o site mostra os 8 cards padrão.",
          },
          fields: [
            { name: "imagem", label: "Imagem", type: "upload", relationTo: "media", required: true },
            { name: "nome", label: "Nome", type: "text", required: true },
            { name: "descricao", label: "Descrição", type: "text" },
            { name: "link", label: "Link", type: "text", required: true },
          ],
        },
      ],
    },
    // ── COMO FUNCIONA ────────────────────────────
    {
      name: "comoFunciona",
      label: "Como Funciona",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título (aceita <br>)",
          type: "text",
          defaultValue: "Personalizamos seu uniforme e camiseta do design à entrega",
        },
        {
          name: "etapas",
          label: "Etapas",
          type: "array",
          maxRows: 4,
          fields: [
            { name: "label", label: "Título", type: "text", required: true },
            { name: "desc", label: "Descrição", type: "textarea" },
          ],
        },
      ],
    },
    // ── BENEFÍCIOS ───────────────────────────────
    {
      name: "beneficios",
      label: "Benefícios",
      type: "group",
      fields: [
        {
          name: "imagem",
          label: "Imagem",
          type: "upload",
          relationTo: "media",
        },
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "Empresa Nº1 em uniformes e camisetas personalizadas",
        },
        { name: "descricao", label: "Descrição", type: "textarea" },
        {
          name: "cards",
          label: "Cards",
          type: "array",
          maxRows: 6,
          fields: [
            { name: "title", label: "Título", type: "text", required: true },
            { name: "desc", label: "Descrição", type: "text" },
          ],
        },
      ],
    },
    // ── ESTATÍSTICAS ─────────────────────────────
    {
      name: "estatisticas",
      label: "Estatísticas",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título (aceita <span>)",
          type: "text",
          defaultValue: "A maior referência em <span>uniformes esportivos</span> personalizados do Brasil",
        },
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
        {
          name: "rodape",
          label: "Texto de rodapé",
          type: "text",
          defaultValue: "Qualidade que representa sua empresa em todo lugar",
        },
      ],
    },
    // ── DEPOIMENTOS ──────────────────────────────
    {
      name: "depoimentos",
      label: "Depoimentos",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "Empresas que já confiam na GTX",
        },
        {
          name: "descricao",
          label: "Descrição",
          type: "textarea",
          defaultValue: "Mais de uma década de experiência. Centenas de equipes uniformizadas com qualidade e identidade.",
        },
        {
          name: "itens",
          label: "Depoimentos",
          type: "array",
          fields: [
            { name: "texto", label: "Texto", type: "textarea", required: true },
            { name: "nome", label: "Nome", type: "text", required: true },
            { name: "iniciais", label: "Iniciais (avatar)", type: "text" },
            { name: "localizacao", label: "Localização", type: "text" },
          ],
        },
      ],
    },
    // ── MEDALHAS E TROFÉUS ───────────────────────
    {
      name: "medalhas",
      label: "Medalhas e Troféus",
      type: "group",
      fields: [
        { name: "preTitulo", label: "Pré-título", type: "text" },
        { name: "titulo", label: "Título", type: "text" },
        { name: "subtitulo", label: "Subtítulo", type: "text" },
        { name: "texto", label: "Texto", type: "textarea" },
        {
          name: "lista",
          label: "Itens da lista",
          type: "array",
          fields: [
            { name: "item", label: "Item", type: "text", required: true },
          ],
        },
        {
          name: "imagem",
          label: "Imagem",
          type: "upload",
          relationTo: "media",
        },
      ],
    },
    // ── PORTFOLIO ────────────────────────────────
    {
      name: "portfolio",
      label: "Portfolio (Instagram)",
      type: "group",
      fields: [
        { name: "tag", label: "Tag", type: "text", defaultValue: "Portfólio" },
        { name: "titulo", label: "Título", type: "text", defaultValue: "Últimos trabalhos" },
        {
          name: "descricao",
          label: "Descrição",
          type: "text",
          defaultValue: "Veja os criativos e uniformes mais recentes produzidos pela GTX Sports.",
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
            { name: "imagem", label: "Miniatura", type: "upload", relationTo: "media", required: true },
            { name: "link", label: "Link do vídeo (Instagram)", type: "text", required: true },
          ],
        },
        { name: "botaoTexto", label: "Texto do botão", type: "text", defaultValue: "Ver mais no Instagram" },
        { name: "botaoLink", label: "Link do botão", type: "text", defaultValue: "https://www.instagram.com/gtxsports/" },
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
          ],
        },
      ],
    },
    // ── SIMULADOR CTA ────────────────────────────
    {
      name: "simuladorCta",
      label: "Simulador CTA",
      type: "group",
      fields: [
        { name: "titulo", label: "Título", type: "text" },
        { name: "descricao", label: "Descrição", type: "textarea" },
        {
          name: "link",
          label: "Link do Simulador",
          type: "text",
          defaultValue: "https://simuladorgtxsports.com/",
        },
        {
          name: "features",
          label: "Destaques (cards)",
          type: "array",
          maxRows: 4,
          admin: {
            description:
              "Os 4 destaques ao lado do simulador. O ícone é fixo por posição. Se a lista ficar vazia, o site mostra os 4 padrão.",
          },
          fields: [
            { name: "titulo", label: "Título", type: "text", required: true },
            { name: "subtitulo", label: "Subtítulo", type: "text" },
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
        {
          name: "titulo",
          label: "Título (aceita <br> e <span>)",
          type: "text",
        },
        {
          name: "imagemFundo",
          label: "Imagem de Fundo",
          type: "upload",
          relationTo: "media",
        },
      ],
    },
    // ── FAQ ──────────────────────────────────────
    {
      name: "faq",
      label: "FAQ",
      type: "group",
      fields: [
        {
          name: "titulo",
          label: "Título",
          type: "text",
          defaultValue: "Perguntas que todos fazem",
        },
        {
          name: "descricao",
          label: "Descrição",
          type: "text",
          defaultValue: "Encontre respostas para as principais dúvidas.",
        },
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
  ],
};
