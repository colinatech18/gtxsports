import type { Metadata } from "next";

const BASE_URL = "https://gtxsports.com.br";

/** Imagem resolvida do Payload (upload com depth >= 1) ou id não populado. */
type MediaLike = { url?: string | null; alt?: string | null };
type MediaRef = number | null | MediaLike | undefined;

/**
 * Metadados vindos do grupo `meta` do @payloadcms/plugin-seo (campos padrão
 * title/description/image + os extras de `@/fields/seoExtras`). Tudo vem do
 * CMS — não há fallback de conteúdo no código. Campos vazios simplesmente não
 * são emitidos (mantendo a paridade com a produção, que omite a meta descrição
 * em algumas páginas).
 */
type SeoMeta =
  | {
      title?: string | null;
      description?: string | null;
      image?: MediaRef;
      canonicalUrl?: string | null;
      noIndex?: boolean | null;
      noFollow?: boolean | null;
      openGraph?: {
        title?: string | null;
        description?: string | null;
        image?: MediaRef;
        type?: "website" | "article" | null;
      } | null;
      twitter?: {
        card?: "summary_large_image" | "summary" | null;
        title?: string | null;
        description?: string | null;
        image?: MediaRef;
        creator?: string | null;
      } | null;
    }
  | null
  | undefined;

function getMedia(image: MediaRef) {
  return image && typeof image === "object" && image.url ? image : null;
}

export function getSeoMetadata(
  meta: SeoMeta,
  { path = "/" }: { path?: string } = {},
): Metadata {
  const image = getMedia(meta?.image);
  const ogImage = getMedia(meta?.openGraph?.image) ?? image;
  const twitterImage = getMedia(meta?.twitter?.image) ?? ogImage;

  const title = meta?.title || undefined;
  const description = meta?.description || undefined;
  const ogTitle = meta?.openGraph?.title || title;
  const ogDescription = meta?.openGraph?.description || description;

  const canonical = meta?.canonicalUrl || `${BASE_URL}${path}`;

  // A produção (Yoast) não emite <meta name="keywords">; mantemos a paridade e
  // não a emitimos aqui. O campo keywords serve só para a pontuação de SEO.
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: meta?.openGraph?.type || "website",
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      siteName: "GTX Sports",
      locale: "pt_BR",
      images: ogImage?.url
        ? [{ url: ogImage.url, alt: ogImage.alt ?? undefined }]
        : undefined,
    },
    twitter: {
      card: meta?.twitter?.card || "summary_large_image",
      title: meta?.twitter?.title || ogTitle,
      description: meta?.twitter?.description || ogDescription,
      creator: meta?.twitter?.creator || undefined,
      images: twitterImage?.url ? [twitterImage.url] : undefined,
    },
    robots: {
      index: !meta?.noIndex,
      follow: !meta?.noFollow,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}
