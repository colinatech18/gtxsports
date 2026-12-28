import type { Field } from "payload";

/** Painel de pontuação de SEO. Vai no topo do grupo SEO (ver `payload.config.ts`). */
export const seoScoreField: Field = {
  name: "seoScore",
  type: "ui",
  admin: {
    components: {
      Field: "@/fields/seoScore/SeoScorePanel#SeoScorePanel",
    },
  },
};

/**
 * Campos extras de SEO, adicionados aos campos padrão do @payloadcms/plugin-seo
 * (meta.title, meta.description, meta.image). Portado do emobi e adaptado ao GTX:
 * - sem `localized` (o site é só pt-BR);
 * - adiciona canonicalUrl / noIndex / noFollow (a produção/Yoast usa canonical em
 *   todas as páginas; o GTX precisa manter essa paridade);
 * - openGraph.type controla o og:type por página (a produção usa "article" nas
 *   internas e "website" só na home);
 * - o `schema` do emobi NÃO foi portado: o JSON-LD do GTX é montado à parte
 *   (Organization/WebSite/WebPage) para casar com a produção.
 */
export const seoExtraFields: Field[] = [
  {
    name: "keywords",
    type: "text",
    label: "Palavra-chave foco",
    admin: {
      description:
        "Palavra-chave principal da página, usada para calcular a pontuação de SEO. Para secundárias (apoio, não entram na nota), separe por vírgula.",
    },
  },
  {
    name: "canonicalUrl",
    type: "text",
    label: "URL canônica",
    admin: {
      description:
        "Deixe vazio para usar a URL padrão da página. Preencha só para apontar a canônica para outra URL.",
    },
  },
  {
    type: "row",
    fields: [
      {
        name: "noIndex",
        type: "checkbox",
        defaultValue: false,
        label: "Não indexar (noindex)",
        admin: {
          description: "Impede que o Google indexe esta página.",
          width: "50%",
        },
      },
      {
        name: "noFollow",
        type: "checkbox",
        defaultValue: false,
        label: "Não seguir links (nofollow)",
        admin: {
          description: "Impede que o Google siga os links desta página.",
          width: "50%",
        },
      },
    ],
  },
  {
    name: "openGraph",
    type: "group",
    label: "Open Graph (Facebook, LinkedIn, WhatsApp)",
    admin: {
      description:
        "Campos vazios usam o título, a descrição e a imagem do SEO padrão.",
    },
    fields: [
      { name: "title", type: "textarea", label: "Título" },
      { name: "description", type: "textarea", label: "Descrição" },
      { name: "image", type: "upload", relationTo: "media", label: "Imagem" },
      {
        name: "type",
        type: "select",
        label: "Tipo (og:type)",
        enumName: "seo_og_type",
        defaultValue: "website",
        options: [
          { label: "Website", value: "website" },
          { label: "Artigo", value: "article" },
        ],
      },
    ],
  },
  {
    name: "twitter",
    type: "group",
    label: "X (Twitter)",
    admin: {
      description:
        "Campos vazios usam o título, a descrição e a imagem do SEO padrão.",
    },
    fields: [
      {
        name: "card",
        type: "select",
        label: "Tipo de card",
        enumName: "seo_twitter_card",
        defaultValue: "summary_large_image",
        options: [
          { label: "Resumo com imagem grande", value: "summary_large_image" },
          { label: "Resumo", value: "summary" },
        ],
      },
      { name: "title", type: "textarea", label: "Título" },
      { name: "description", type: "textarea", label: "Descrição" },
      { name: "image", type: "upload", relationTo: "media", label: "Imagem" },
      {
        name: "creator",
        type: "text",
        label: "Perfil do autor",
        admin: { description: "Ex.: @gtxsports" },
      },
    ],
  },
];
