// Representação neutra usada pelos import/export para transitar entre formatos.

export type RedirectRecord = {
  source: string;
  target?: string;
  statusCode?: string;
  matchPattern?: "exact" | "regex";
  queryHandling?: "exact" | "ignore" | "pass";
  targetType?: "url" | "passthrough" | "error" | "nothing";
  errorCode?: string;
  enabled?: boolean;
  group?: string;
  order?: number;
  notes?: string;
};

export type GroupRecord = {
  name: string;
  description?: string;
  enabled?: boolean;
  position?: number;
};

export type RedirectsBundle = {
  groups: GroupRecord[];
  redirects: RedirectRecord[];
};

export function parseBool(raw: string | undefined, fallback: boolean): boolean {
  if (raw === undefined || raw === "") return fallback;
  const normalized = raw.toLowerCase();
  if (["true", "1", "sim", "yes", "on"].includes(normalized)) return true;
  if (["false", "0", "nao", "não", "no", "off"].includes(normalized))
    return false;
  return fallback;
}

export function sanitizeRecord(raw: Partial<RedirectRecord>): RedirectRecord {
  const source = (raw.source ?? "").trim();
  const targetType = raw.targetType ?? "url";
  return {
    source,
    target: raw.target?.trim() || undefined,
    statusCode: raw.statusCode ? String(raw.statusCode).trim() : undefined,
    matchPattern: raw.matchPattern === "regex" ? "regex" : "exact",
    queryHandling:
      raw.queryHandling === "exact" || raw.queryHandling === "ignore"
        ? raw.queryHandling
        : "pass",
    targetType,
    errorCode: raw.errorCode ? String(raw.errorCode).trim() : undefined,
    enabled: raw.enabled !== false,
    group: raw.group?.trim() || undefined,
    order: typeof raw.order === "number" ? raw.order : undefined,
    notes: raw.notes?.toString().trim() || undefined,
  };
}

// --- JSON ---------------------------------------------------------------

export function parseJsonBundle(input: string): RedirectsBundle {
  let parsed: unknown;
  try {
    parsed = JSON.parse(input);
  } catch {
    throw new Error("JSON inválido");
  }
  if (!parsed || typeof parsed !== "object") {
    throw new Error("JSON vazio ou formato inesperado");
  }
  const obj = parsed as Record<string, unknown>;
  const version = obj.version;
  if (version !== undefined && version !== 1) {
    throw new Error(`Versão de JSON não suportada: ${String(version)}`);
  }
  const groups: GroupRecord[] = Array.isArray(obj.groups)
    ? (obj.groups as Array<Record<string, unknown>>).map((g) => ({
        name: String(g.name ?? "").trim(),
        description: g.description ? String(g.description) : undefined,
        enabled: g.enabled !== false,
        position: typeof g.position === "number" ? g.position : undefined,
      }))
    : [];
  const redirects: RedirectRecord[] = Array.isArray(obj.redirects)
    ? (obj.redirects as Array<Record<string, unknown>>).map((r) =>
        sanitizeRecord({
          source: String(r.source ?? ""),
          target: r.target ? String(r.target) : undefined,
          statusCode: r.statusCode ? String(r.statusCode) : undefined,
          matchPattern: r.matchPattern === "regex" ? "regex" : "exact",
          queryHandling:
            r.queryHandling === "exact" || r.queryHandling === "ignore"
              ? r.queryHandling
              : "pass",
          targetType:
            r.targetType === "passthrough" ||
            r.targetType === "error" ||
            r.targetType === "nothing"
              ? r.targetType
              : "url",
          errorCode: r.errorCode ? String(r.errorCode) : undefined,
          enabled: r.enabled !== false,
          group: r.group ? String(r.group) : undefined,
          order: typeof r.order === "number" ? r.order : undefined,
          notes: r.notes ? String(r.notes) : undefined,
        }),
      )
    : [];
  return { groups, redirects };
}

export function serializeJsonBundle(bundle: RedirectsBundle): string {
  return `${JSON.stringify({ version: 1, ...bundle }, null, 2)}\n`;
}

// --- Apache .htaccess ---------------------------------------------------

export function parseHtaccess(input: string): RedirectRecord[] {
  const out: RedirectRecord[] = [];
  const lines = input.split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const upper = line.toUpperCase();
    if (upper.startsWith("REDIRECTMATCH")) {
      // RedirectMatch [code] source target
      const parts = splitHtaccessArgs(line).slice(1);
      let code = "302";
      if (parts[0] && /^\d{3}$/.test(parts[0])) {
        code = parts.shift() ?? code;
      }
      const [source, target] = parts;
      if (!source || !target) continue;
      out.push(
        sanitizeRecord({
          source,
          target,
          statusCode: code,
          matchPattern: "regex",
          targetType: "url",
        }),
      );
      continue;
    }
    if (
      upper.startsWith("REDIRECTPERMANENT") ||
      upper.startsWith("REDIRECT ")
    ) {
      const parts = splitHtaccessArgs(line).slice(1);
      let code = upper.startsWith("REDIRECTPERMANENT") ? "301" : "302";
      if (parts[0] && /^\d{3}$/.test(parts[0])) {
        code = parts.shift() ?? code;
      }
      const [source, target] = parts;
      if (!source || !target) continue;
      out.push(
        sanitizeRecord({
          source,
          target,
          statusCode: code,
          matchPattern: "exact",
          targetType: "url",
        }),
      );
    }
  }
  return out;
}

function splitHtaccessArgs(line: string): string[] {
  return line.split(/\s+/).filter(Boolean);
}

export function serializeHtaccess(records: RedirectRecord[]): string {
  const lines: string[] = [];
  for (const r of records) {
    if (!r.enabled) continue;
    if (r.targetType !== "url" || !r.target) {
      lines.push(
        `# skipped (${r.targetType ?? "url"}): ${r.source} -> ${r.target ?? ""}`,
      );
      continue;
    }
    const code = r.statusCode ?? "301";
    if (r.matchPattern === "regex") {
      lines.push(`RedirectMatch ${code} ${r.source} ${r.target}`);
    } else {
      lines.push(`Redirect ${code} ${r.source} ${r.target}`);
    }
  }
  return `${lines.join("\n")}\n`;
}

// --- Nginx --------------------------------------------------------------

export function serializeNginx(records: RedirectRecord[]): string {
  const lines: string[] = [];
  for (const r of records) {
    if (!r.enabled) continue;
    if (r.targetType !== "url" || !r.target) {
      lines.push(`# skipped (${r.targetType ?? "url"}): ${r.source}`);
      continue;
    }
    const code = r.statusCode ?? "301";
    const flag =
      code === "301" ? "permanent" : code === "302" ? "redirect" : null;
    if (!flag) {
      lines.push(
        `# skipped (status ${code} não mapeável em nginx rewrite): ${r.source}`,
      );
      continue;
    }
    const pattern =
      r.matchPattern === "regex" ? r.source : `^${escapeNginx(r.source)}$`;
    lines.push(`rewrite ${pattern} ${r.target} ${flag};`);
  }
  return `${lines.join("\n")}\n`;
}

function escapeNginx(value: string): string {
  return value.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
}
