import { getPayloadClient } from "@/lib/payload";

export type QueryHandling = "exact" | "ignore" | "pass";
export type TargetType = "url" | "passthrough" | "error" | "nothing";
export type StatusCode = 301 | 302 | 303 | 307 | 308;
export type ErrorCode =
  | 400
  | 401
  | 403
  | 404
  | 410
  | 418
  | 451
  | 500
  | 501
  | 502;

export type CachedRedirectBase = {
  id: string | number;
  target: string | null;
  statusCode: StatusCode;
  errorCode: ErrorCode;
  targetType: TargetType;
  queryHandling: QueryHandling;
  order: number;
};

export type CachedExactRedirect = CachedRedirectBase & {
  matchPattern: "exact";
  sourceKey: string;
  sourceQuery: string | null;
};

export type CachedRegexRedirect = CachedRedirectBase & {
  matchPattern: "regex";
  sourceRaw: string;
  regex: RegExp;
};

export type CachedRedirect = CachedExactRedirect | CachedRegexRedirect;

export type RedirectMatch = {
  rule: CachedRedirect;
  captures: string[];
};

const CACHE_TTL_MS = 60_000;

type CacheState = {
  exactByKey: Map<string, CachedExactRedirect[]>;
  regexRules: CachedRegexRedirect[];
  loadedAt: number;
};

const globalRef = globalThis as unknown as {
  __redirectsCache?: CacheState | null;
  __redirectsCacheLoad?: Promise<CacheState> | null;
};

export const normalizePath = (value: string): string => {
  if (!value) return "/";
  const withoutQuery = value.split("?")[0].split("#")[0];
  const lower = withoutQuery.toLowerCase();
  if (lower === "/" || lower === "") return "/";
  return lower.replace(/\/+$/, "");
};

const extractSourceQuery = (raw: string): string | null => {
  const idx = raw.indexOf("?");
  if (idx === -1) return null;
  const query = raw.slice(idx + 1).split("#")[0];
  return query ? query : null;
};

const coerceStatusCode = (value: unknown): StatusCode => {
  const n = Number(value);
  if (n === 301 || n === 302 || n === 303 || n === 307 || n === 308) return n;
  return 301;
};

const coerceErrorCode = (value: unknown): ErrorCode => {
  const n = Number(value);
  const allowed: ErrorCode[] = [
    400, 401, 403, 404, 410, 418, 451, 500, 501, 502,
  ];
  if (allowed.includes(n as ErrorCode)) return n as ErrorCode;
  return 410;
};

const coerceTargetType = (value: unknown): TargetType => {
  if (
    value === "url" ||
    value === "passthrough" ||
    value === "error" ||
    value === "nothing"
  ) {
    return value;
  }
  return "url";
};

const coerceQueryHandling = (value: unknown): QueryHandling => {
  if (value === "exact" || value === "ignore" || value === "pass") return value;
  return "pass";
};

async function loadCache(): Promise<CacheState> {
  const payload = await getPayloadClient();

  const groups = await payload.find({
    collection: "redirect-groups",
    where: { enabled: { not_equals: false } },
    limit: 10_000,
    depth: 0,
    pagination: false,
  });
  const enabledGroupIds = new Set<string | number>(
    groups.docs.map((g) => g.id as string | number),
  );

  const result = await payload.find({
    collection: "redirects",
    where: { enabled: { not_equals: false } },
    limit: 10_000,
    depth: 0,
    pagination: false,
    sort: "order",
  });

  const exactByKey = new Map<string, CachedExactRedirect[]>();
  const regexRules: CachedRegexRedirect[] = [];

  for (const doc of result.docs) {
    if (typeof doc.source !== "string") continue;

    const groupId =
      typeof doc.group === "object" && doc.group
        ? (doc.group as { id: string | number }).id
        : (doc.group as string | number | null | undefined);
    if (groupId && !enabledGroupIds.has(groupId)) continue;

    const base: CachedRedirectBase = {
      id: doc.id as string | number,
      target: typeof doc.target === "string" ? doc.target : null,
      statusCode: coerceStatusCode(doc.statusCode),
      errorCode: coerceErrorCode(doc.errorCode),
      targetType: coerceTargetType(doc.targetType),
      queryHandling: coerceQueryHandling(doc.queryHandling),
      order: typeof doc.order === "number" ? doc.order : 0,
    };

    if (doc.matchPattern === "regex") {
      try {
        regexRules.push({
          ...base,
          matchPattern: "regex",
          sourceRaw: doc.source,
          regex: new RegExp(doc.source, "i"),
        });
      } catch (error) {
        console.error(
          "[redirects-cache] regex inválida ignorada",
          doc.source,
          error,
        );
      }
      continue;
    }

    const key = normalizePath(doc.source);
    const entry: CachedExactRedirect = {
      ...base,
      matchPattern: "exact",
      sourceKey: key,
      sourceQuery: extractSourceQuery(doc.source),
    };
    const bucket = exactByKey.get(key);
    if (bucket) {
      bucket.push(entry);
    } else {
      exactByKey.set(key, [entry]);
    }
  }

  // No mesmo caminho, regras que casam uma query específica precisam vir antes
  // das genéricas (senão `/cadastro` sem query "engoliria" `/cadastro?x=1`).
  // O sort é estável, então a ordem por `order` é mantida dentro de cada grupo.
  for (const bucket of exactByKey.values()) {
    bucket.sort(
      (a, b) => Number(b.sourceQuery !== null) - Number(a.sourceQuery !== null),
    );
  }

  return {
    exactByKey,
    regexRules: regexRules.sort((a, b) => a.order - b.order),
    loadedAt: Date.now(),
  };
}

async function getCache(): Promise<CacheState> {
  const current = globalRef.__redirectsCache;
  if (current && Date.now() - current.loadedAt < CACHE_TTL_MS) {
    return current;
  }
  if (globalRef.__redirectsCacheLoad) {
    return globalRef.__redirectsCacheLoad;
  }
  const loading = loadCache()
    .then((state) => {
      globalRef.__redirectsCache = state;
      globalRef.__redirectsCacheLoad = null;
      return state;
    })
    .catch((error) => {
      globalRef.__redirectsCacheLoad = null;
      throw error;
    });
  globalRef.__redirectsCacheLoad = loading;
  return loading;
}

const queryMatchesExact = (
  requestSearch: string,
  sourceQuery: string | null,
): boolean => {
  const req = requestSearch.startsWith("?")
    ? requestSearch.slice(1)
    : requestSearch;
  return req === (sourceQuery ?? "");
};

export async function matchRedirect(
  pathname: string,
  search: string,
): Promise<RedirectMatch | null> {
  try {
    const cache = await getCache();
    const key = normalizePath(pathname);

    const bucket = cache.exactByKey.get(key);
    if (bucket) {
      for (const rule of bucket) {
        if (
          rule.queryHandling === "exact" &&
          !queryMatchesExact(search, rule.sourceQuery)
        ) {
          continue;
        }
        return { rule, captures: [] };
      }
    }

    for (const rule of cache.regexRules) {
      const match = rule.regex.exec(key);
      if (!match) continue;
      if (rule.queryHandling === "exact" && !queryMatchesExact(search, null)) {
        continue;
      }
      return { rule, captures: match.slice(1) };
    }

    return null;
  } catch (error) {
    console.error("[redirects-cache] falha ao carregar", error);
    return null;
  }
}

export function flushRedirectsCache(): void {
  globalRef.__redirectsCache = null;
  globalRef.__redirectsCacheLoad = null;
}
