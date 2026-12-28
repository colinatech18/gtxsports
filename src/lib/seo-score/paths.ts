/**
 * Caminho público de cada global de página e collection com SEO.
 * Usado nos testes "palavra-chave na URL" e "tamanho da URL".
 */

const GLOBAL_PATHS: Record<string, string> = {
  "home-page": "/",
  "empresa-page": "/empresa",
  "trofeus-v2-page": "/trofeu",
  "trofeus-medalhas-page": "/trofeus-e-medalhas",
  "moedas-page": "/moedas-personalizadas",
  "bandeiras-page": "/bandeiras-bandeiroes-e-faixas",
  "politica-page": "/politica-de-privacidade",
  "segmentos-page": "/segmentos",
};

const COLLECTION_PREFIXES: Record<string, string> = {
  segmentos: "/segmentos",
};

export function getDocumentPath({
  collectionSlug,
  globalSlug,
  slug,
}: {
  collectionSlug?: string;
  globalSlug?: string;
  slug?: string | null;
}): string {
  if (globalSlug) return GLOBAL_PATHS[globalSlug] ?? "/";
  if (collectionSlug) {
    // Futebol Americano é servido na rota própria /futebol-americano/ (espelha a produção).
    if (collectionSlug === "segmentos" && slug === "futebol-americano") {
      return "/futebol-americano";
    }
    const prefix = COLLECTION_PREFIXES[collectionSlug] ?? `/${collectionSlug}`;
    return slug ? `${prefix}/${slug}` : prefix;
  }
  return "/";
}
