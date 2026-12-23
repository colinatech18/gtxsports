// Normalização compartilhada entre a collection `redirects` e o import em massa.

const LEGACY_HOSTS = ["gtxsports.com.br"];

const stripWww = (host: string): string =>
  host.toLowerCase().replace(/^www\./, "");

const getInternalHosts = (): Set<string> => {
  const hosts = new Set<string>(LEGACY_HOSTS);
  const site = process.env.NEXT_PUBLIC_SERVER_URL;
  if (site) {
    try {
      hosts.add(stripWww(new URL(site).hostname));
    } catch {
      // ignora URL inválida no env
    }
  }
  return hosts;
};

const isAbsoluteUrl = (value: string): boolean => /^https?:\/\//i.test(value);

/** Codifica espaços e caracteres não-ASCII sem recodificar `%XX` existentes. */
const encodeUnsafe = (value: string): string =>
  value.replace(/[^\x21-\x7e]/gu, (char) => encodeURIComponent(char));

const splitPathAndQuery = (value: string): { path: string; query: string } => {
  const withoutHash = value.split("#")[0];
  const idx = withoutHash.indexOf("?");
  if (idx === -1) return { path: withoutHash, query: "" };
  return { path: withoutHash.slice(0, idx), query: withoutHash.slice(idx + 1) };
};

/**
 * Normaliza a origem de um redirect "exato":
 * - aceita URL absoluta (usa só path + query) ou caminho;
 * - path em minúsculas e sem barra final; espaços viram %20;
 * - a query é preservada exatamente (case-sensitive), pois é comparada
 *   literalmente quando `queryHandling = exact`.
 */
export const normalizeExactSource = (raw: string): string => {
  const trimmed = raw.trim();
  if (!trimmed) return trimmed;

  let path: string;
  let query: string;
  if (isAbsoluteUrl(trimmed)) {
    try {
      const url = new URL(trimmed);
      path = url.pathname;
      query = url.search.replace(/^\?/, "");
    } catch {
      return trimmed;
    }
  } else {
    ({ path, query } = splitPathAndQuery(trimmed));
    path = encodeUnsafe(path);
    query = encodeUnsafe(query);
  }

  let normalizedPath = path.toLowerCase().replace(/\/+$/, "");
  if (!normalizedPath) normalizedPath = "/";
  return query ? `${normalizedPath}?${query}` : normalizedPath;
};

export const hasSourceQuery = (source: string): boolean =>
  normalizeExactSource(source).includes("?");

/**
 * Normaliza o destino: URLs absolutas do próprio site viram caminho relativo
 * (funciona em qualquer domínio/ambiente); URLs externas são mantidas.
 */
export const normalizeTarget = (raw: string): string => {
  const trimmed = raw.trim();
  if (!trimmed) return trimmed;

  if (isAbsoluteUrl(trimmed)) {
    try {
      const url = new URL(trimmed);
      if (getInternalHosts().has(stripWww(url.hostname))) {
        return `${url.pathname}${url.search}${url.hash}`;
      }
      return url.toString();
    } catch {
      return trimmed;
    }
  }
  return encodeUnsafe(trimmed);
};

export const isValidRegex = (value: string): boolean => {
  try {
    new RegExp(value, "i");
    return true;
  } catch {
    return false;
  }
};
