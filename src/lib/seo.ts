import type { Metadata } from "next";

const BASE_URL = "https://gtxsports.com.br";

interface SeoData {
  titulo?: string | null;
  descricao?: string | null;
  ogTitulo?: string | null;
  ogDescricao?: string | null;
  imagemOg?: { url?: string } | string | null;
  urlCanonica?: string | null;
  noIndex?: boolean | null;
  noFollow?: boolean | null;
  schemaType?: string | null;
  palavraChave?: string | null;
}

interface BuildMetadataOptions {
  fallbackTitle: string;
  fallbackDescription?: string;
  path?: string;
  seo?: SeoData | null;
}

export function buildMetadata({
  fallbackTitle,
  fallbackDescription,
  path = "/",
  seo,
}: BuildMetadataOptions): Metadata {
  const title = seo?.titulo || fallbackTitle;
  const description = seo?.descricao || fallbackDescription || "";
  const ogTitle = seo?.ogTitulo || title;
  const ogDesc = seo?.ogDescricao || description;
  const canonical = seo?.urlCanonica || `${BASE_URL}${path}`;

  let ogImageUrl: string | undefined;
  if (seo?.imagemOg) {
    if (typeof seo.imagemOg === "string") {
      ogImageUrl = seo.imagemOg;
    } else if (seo.imagemOg.url) {
      ogImageUrl = seo.imagemOg.url;
    }
  }

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: ogTitle,
      description: ogDesc,
      url: canonical,
      siteName: "GTX Sports",
      locale: "pt_BR",
      type: "website",
      ...(ogImageUrl ? { images: [{ url: ogImageUrl }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDesc,
      ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
    },
    robots: {
      index: !seo?.noIndex,
      follow: !seo?.noFollow,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}
