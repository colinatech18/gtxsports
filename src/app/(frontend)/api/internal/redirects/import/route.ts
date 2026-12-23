import { NextResponse } from "next/server";

import { getPayloadClient } from "@/lib/payload";
import { detectCsvDelimiter, parseCsv } from "@/lib/redirects-csv";
import {
  type GroupRecord,
  parseHtaccess,
  parseJsonBundle,
  type RedirectRecord,
  type RedirectsBundle,
  sanitizeRecord,
} from "@/lib/redirects-formats";
import {
  hasSourceQuery,
  isValidRegex,
  normalizeExactSource,
  normalizeTarget,
} from "@/lib/redirects-normalize";
import {
  canonicalizeRows,
  type ParsedRows,
  parseXlsx,
} from "@/lib/redirects-spreadsheet";

export const runtime = "nodejs";
export const maxDuration = 300;

const MAX_ROWS = 5000;
const WRITE_CONCURRENCY = 5;
const MAX_ITEMS_IN_RESPONSE = 1000;

type ImportFormat = "xlsx" | "csv" | "json" | "htaccess";
type DuplicateStrategy = "skip" | "update" | "error";
type Action = "create" | "update" | "skip" | "error";
type StatusCode = "301" | "302" | "303" | "307" | "308";
type ErrorCode =
  | "400"
  | "401"
  | "403"
  | "404"
  | "410"
  | "418"
  | "451"
  | "500"
  | "501"
  | "502";

type ReportItem = {
  row: number;
  source: string;
  target?: string;
  action: Action;
  message?: string;
};

type ImportReport = {
  format: ImportFormat;
  dryRun: boolean;
  total: number;
  groupName?: string;
  groupsCreated: number;
  created: number;
  updated: number;
  skipped: number;
  errors: { row: number; source?: string; message: string }[];
  items: ReportItem[];
  itemsTruncated: boolean;
};

type Prepared = {
  row: number;
  key: string;
  rec: RedirectRecord & { source: string };
  statusCode: StatusCode;
  errorCode: ErrorCode;
};

const STATUS_CODES: readonly StatusCode[] = ["301", "302", "303", "307", "308"];
const ERROR_CODES: readonly ErrorCode[] = [
  "400",
  "401",
  "403",
  "404",
  "410",
  "418",
  "451",
  "500",
  "501",
  "502",
];

type PayloadClient = Awaited<ReturnType<typeof getPayloadClient>>;

export async function POST(request: Request) {
  const payload = await getPayloadClient();
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const duplicateParam = searchParams.get("duplicates");
  const duplicateStrategy: DuplicateStrategy =
    duplicateParam === "skip" || duplicateParam === "error"
      ? duplicateParam
      : "update";
  const dryRun = searchParams.get("dryRun") === "1";
  const groupName = searchParams.get("groupName")?.trim() || undefined;

  let input: { text?: string; buffer?: Buffer; filename?: string };
  try {
    input = await readInput(request);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Falha ao ler o payload",
      },
      { status: 400 },
    );
  }
  if (!input.buffer && !input.text?.trim()) {
    return NextResponse.json({ error: "Payload vazio" }, { status: 400 });
  }

  const formatParam = searchParams.get("format") as ImportFormat | null;
  const format =
    formatParam ?? detectFormat(input.filename, input.buffer, input.text);

  let bundle: RedirectsBundle;
  let rowNumbers: number[];
  try {
    ({ bundle, rowNumbers } = await parseByFormat(format, input));
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Falha ao parsear payload",
      },
      { status: 400 },
    );
  }

  if (bundle.redirects.length === 0) {
    return NextResponse.json(
      { error: "Nenhum redirecionamento encontrado no arquivo" },
      { status: 400 },
    );
  }
  if (bundle.redirects.length > MAX_ROWS) {
    return NextResponse.json(
      { error: `Limite de ${MAX_ROWS} linhas por importação excedido` },
      { status: 400 },
    );
  }

  const report: ImportReport = {
    format,
    dryRun,
    total: bundle.redirects.length,
    groupName,
    groupsCreated: 0,
    created: 0,
    updated: 0,
    skipped: 0,
    errors: [],
    items: [],
    itemsTruncated: false,
  };

  // 1) Validar/normalizar cada linha.
  const prepared: Prepared[] = [];
  const outcomes = new Map<number, ReportItem>();
  const fail = (row: number, rec: RedirectRecord, message: string) => {
    outcomes.set(row, {
      row,
      source: rec.source,
      target: rec.target,
      action: "error",
      message,
    });
  };

  bundle.redirects.forEach((rec, i) => {
    const row = rowNumbers[i] ?? i + 1;
    const result = prepareRecord(row, rec);
    if ("error" in result) fail(row, rec, result.error);
    else prepared.push(result);
  });

  // 2) Duplicados dentro do próprio arquivo.
  const byKey = new Map<string, Prepared>();
  for (const item of prepared) {
    const previous = byKey.get(item.key);
    if (!previous) {
      byKey.set(item.key, item);
      continue;
    }
    if (duplicateStrategy === "update") {
      outcomes.set(previous.row, {
        row: previous.row,
        source: previous.rec.source,
        target: previous.rec.target,
        action: "skip",
        message: `Origem repetida no arquivo; vale a linha ${item.row}`,
      });
      byKey.set(item.key, item);
    } else if (duplicateStrategy === "skip") {
      outcomes.set(item.row, {
        row: item.row,
        source: item.rec.source,
        target: item.rec.target,
        action: "skip",
        message: `Origem repetida no arquivo; vale a linha ${previous.row}`,
      });
    } else {
      fail(item.row, item.rec, `Origem repetida na linha ${previous.row}`);
    }
  }

  // 3) Cruzar com o que já existe no banco (uma única consulta).
  const existingByKey = await loadExisting(payload);
  const groupIdByName = await loadGroupIds(payload);
  if (!dryRun) {
    await upsertGroups(payload, groupIdByName, bundle.groups, report);
    if (groupName && !groupIdByName.has(groupName.toLowerCase())) {
      await createGroup(payload, groupIdByName, { name: groupName }, report);
    }
  }
  const defaultGroupId = groupName
    ? groupIdByName.get(groupName.toLowerCase())
    : undefined;

  type Plan = { item: Prepared; existingId?: string | number };
  const plans: Plan[] = [];
  for (const item of byKey.values()) {
    const existingId = existingByKey.get(item.key);
    if (existingId !== undefined) {
      if (duplicateStrategy === "skip") {
        outcomes.set(item.row, {
          row: item.row,
          source: item.rec.source,
          target: item.rec.target,
          action: "skip",
          message: "Já existe um redirect com essa origem",
        });
        continue;
      }
      if (duplicateStrategy === "error") {
        fail(item.row, item.rec, "Já existe um redirect com essa origem");
        continue;
      }
    }
    plans.push({ item, existingId });
  }

  // 4) Executar (ou apenas simular).
  await runPool(
    plans,
    dryRun ? plans.length || 1 : WRITE_CONCURRENCY,
    async (plan) => {
      const { item, existingId } = plan;
      const action: Action = existingId !== undefined ? "update" : "create";
      const base: ReportItem = {
        row: item.row,
        source: item.rec.source,
        target: item.rec.target,
        action,
      };
      if (dryRun) {
        outcomes.set(item.row, base);
        return;
      }
      try {
        const groupId = item.rec.group
          ? groupIdByName.get(item.rec.group.toLowerCase())
          : defaultGroupId;
        const data = toPayloadData(item, groupId);
        if (existingId !== undefined) {
          await payload.update({
            collection: "redirects",
            id: existingId,
            data,
            overrideAccess: true,
          });
        } else {
          await payload.create({
            collection: "redirects",
            data,
            overrideAccess: true,
          });
        }
        outcomes.set(item.row, base);
      } catch (error) {
        fail(item.row, item.rec, errorMessage(error));
      }
    },
  );

  // 5) Consolidar relatório.
  const items = [...outcomes.values()].sort((a, b) => a.row - b.row);
  for (const item of items) {
    if (item.action === "create") report.created += 1;
    else if (item.action === "update") report.updated += 1;
    else {
      report.skipped += 1;
      if (item.action === "error") {
        report.errors.push({
          row: item.row,
          source: item.source,
          message: item.message ?? "erro",
        });
      }
    }
  }
  report.itemsTruncated = items.length > MAX_ITEMS_IN_RESPONSE;
  report.items = items.slice(0, MAX_ITEMS_IN_RESPONSE);

  return NextResponse.json({ ok: true, report });
}

// --- leitura / parsing ---------------------------------------------------

async function readInput(
  request: Request,
): Promise<{ text?: string; buffer?: Buffer; filename?: string }> {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("multipart/form-data")) {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      throw new Error("campo 'file' obrigatório");
    }
    const buffer = Buffer.from(await file.arrayBuffer());
    const isXlsx = /\.xls[xm]$/i.test(file.name);
    return {
      filename: file.name,
      buffer: isXlsx ? buffer : undefined,
      text: isXlsx ? undefined : buffer.toString("utf8").replace(/^﻿/, ""),
    };
  }
  return { text: (await request.text()).replace(/^﻿/, "") };
}

function detectFormat(
  filename: string | undefined,
  buffer: Buffer | undefined,
  text: string | undefined,
): ImportFormat {
  if (buffer) return "xlsx";
  const lowerName = filename?.toLowerCase() ?? "";
  if (lowerName.endsWith(".csv")) return "csv";
  if (lowerName.endsWith(".json")) return "json";
  if (lowerName.endsWith(".htaccess")) return "htaccess";
  const trimmed = (text ?? "").trimStart();
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) return "json";
  if (/^\s*(Redirect|RedirectMatch|RedirectPermanent)/im.test(trimmed))
    return "htaccess";
  return "csv";
}

async function parseByFormat(
  format: ImportFormat,
  input: { text?: string; buffer?: Buffer },
): Promise<{ bundle: RedirectsBundle; rowNumbers: number[] }> {
  if (format === "json") {
    const bundle = parseJsonBundle(input.text ?? "");
    return { bundle, rowNumbers: bundle.redirects.map((_, i) => i + 1) };
  }
  if (format === "htaccess") {
    const redirects = parseHtaccess(input.text ?? "");
    return {
      bundle: { groups: [], redirects },
      rowNumbers: redirects.map((_, i) => i + 1),
    };
  }

  let parsed: ParsedRows;
  if (format === "xlsx") {
    if (!input.buffer) throw new Error("Arquivo .xlsx não recebido");
    parsed = await parseXlsx(input.buffer);
  } else {
    const text = input.text ?? "";
    const rows = canonicalizeRows(parseCsv(text, detectCsvDelimiter(text)));
    if (rows.length > 0 && !("source" in rows[0] && "target" in rows[0])) {
      throw new Error(
        'Cabeçalho não encontrado. O arquivo precisa ter as colunas "URL" e "URL para redirecionar" (ou "source" e "target").',
      );
    }
    parsed = { rows, rowNumbers: rows.map((_, i) => i + 2) };
  }

  const redirects: RedirectRecord[] = parsed.rows.map((row) =>
    sanitizeRecord({
      source: row.source ?? "",
      target: row.target || undefined,
      statusCode: row.statusCode || undefined,
      matchPattern: row.matchPattern === "regex" ? "regex" : "exact",
      queryHandling:
        row.queryHandling === "exact" || row.queryHandling === "ignore"
          ? row.queryHandling
          : "pass",
      targetType:
        row.targetType === "passthrough" ||
        row.targetType === "error" ||
        row.targetType === "nothing"
          ? row.targetType
          : "url",
      errorCode: row.errorCode || undefined,
      enabled: row.enabled
        ? !["false", "0", "nao", "não", "no"].includes(
            row.enabled.toLowerCase(),
          )
        : true,
      group: row.group || undefined,
      order: row.order ? Number(row.order) || 0 : undefined,
      notes: row.notes || undefined,
    }),
  );
  return { bundle: { groups: [], redirects }, rowNumbers: parsed.rowNumbers };
}

// --- validação -----------------------------------------------------------

function prepareRecord(
  row: number,
  raw: RedirectRecord,
): Prepared | { error: string } {
  if (!raw.source?.trim()) return { error: "URL de origem vazia" };

  const matchPattern = raw.matchPattern === "regex" ? "regex" : "exact";
  const targetType = raw.targetType ?? "url";
  const needsTarget = targetType === "url" || targetType === "passthrough";

  let source: string;
  if (matchPattern === "regex") {
    source = raw.source.trim();
    if (!isValidRegex(source)) return { error: "Regex inválida" };
  } else {
    source = normalizeExactSource(raw.source);
    if (!source.startsWith("/")) {
      return { error: "Origem deve ser um caminho (/...) ou URL do site" };
    }
    if (/\s/.test(source)) return { error: "Origem não pode conter espaços" };
  }

  let target: string | undefined;
  if (needsTarget) {
    if (!raw.target?.trim()) return { error: "URL de destino vazia" };
    target = normalizeTarget(raw.target);
    if (!target.startsWith("/") && !/^https?:\/\//i.test(target)) {
      return { error: "Destino deve começar com / ou http(s)://" };
    }
    if (
      targetType === "url" &&
      matchPattern === "exact" &&
      source === normalizeExactSource(target)
    ) {
      return { error: "Origem e destino iguais (causaria loop)" };
    }
  }

  const statusRaw = raw.statusCode?.trim() || "301";
  if (!(STATUS_CODES as readonly string[]).includes(statusRaw)) {
    return { error: `Código HTTP inválido: ${statusRaw}` };
  }
  const errorRaw = raw.errorCode?.trim() || "410";
  if (!(ERROR_CODES as readonly string[]).includes(errorRaw)) {
    return { error: `Código de erro inválido: ${errorRaw}` };
  }

  const queryHandling =
    matchPattern === "exact" && hasSourceQuery(source)
      ? "exact"
      : (raw.queryHandling ?? "pass");

  return {
    row,
    key: `${matchPattern}|${source}`,
    rec: { ...raw, source, target, matchPattern, targetType, queryHandling },
    statusCode: statusRaw as StatusCode,
    errorCode: errorRaw as ErrorCode,
  };
}

function toPayloadData(item: Prepared, groupId: string | number | undefined) {
  const { rec } = item;
  return {
    source: rec.source,
    target: rec.target,
    statusCode: item.statusCode,
    errorCode: item.errorCode,
    matchPattern: (rec.matchPattern ?? "exact") as "exact" | "regex",
    queryHandling: (rec.queryHandling ?? "pass") as "exact" | "ignore" | "pass",
    targetType: (rec.targetType ?? "url") as
      | "url"
      | "passthrough"
      | "error"
      | "nothing",
    enabled: rec.enabled !== false,
    order: rec.order ?? 0,
    notes: rec.notes,
    ...(typeof groupId === "number" ? { group: groupId } : {}),
  };
}

// --- banco ---------------------------------------------------------------

async function loadExisting(
  payload: PayloadClient,
): Promise<Map<string, string | number>> {
  const result = await payload.find({
    collection: "redirects",
    limit: 0,
    pagination: false,
    depth: 0,
    select: { source: true, matchPattern: true },
  });
  const map = new Map<string, string | number>();
  for (const doc of result.docs) {
    if (typeof doc.source !== "string") continue;
    const pattern = doc.matchPattern === "regex" ? "regex" : "exact";
    const source =
      pattern === "regex" ? doc.source : normalizeExactSource(doc.source);
    map.set(`${pattern}|${source}`, doc.id as string | number);
  }
  return map;
}

async function loadGroupIds(
  payload: PayloadClient,
): Promise<Map<string, string | number>> {
  const idByName = new Map<string, string | number>();
  const allGroups = await payload.find({
    collection: "redirect-groups",
    limit: 0,
    depth: 0,
    pagination: false,
  });
  for (const g of allGroups.docs) {
    if (typeof g.name === "string") {
      idByName.set(g.name.toLowerCase(), g.id as string | number);
    }
  }
  return idByName;
}

async function createGroup(
  payload: PayloadClient,
  idByName: Map<string, string | number>,
  g: GroupRecord,
  report: ImportReport,
) {
  const created = await payload.create({
    collection: "redirect-groups",
    data: {
      name: g.name,
      description: g.description,
      enabled: g.enabled !== false,
      position: g.position ?? 0,
    },
    overrideAccess: true,
  });
  idByName.set(g.name.toLowerCase(), created.id as string | number);
  report.groupsCreated += 1;
}

async function upsertGroups(
  payload: PayloadClient,
  idByName: Map<string, string | number>,
  groups: GroupRecord[],
  report: ImportReport,
) {
  for (const g of groups) {
    if (!g.name || idByName.has(g.name.toLowerCase())) continue;
    await createGroup(payload, idByName, g, report);
  }
}

// --- utilidades ----------------------------------------------------------

async function runPool<T>(
  items: T[],
  size: number,
  fn: (item: T) => Promise<void>,
) {
  let cursor = 0;
  const workers = Array.from(
    { length: Math.min(size, items.length) },
    async () => {
      while (cursor < items.length) {
        const index = cursor;
        cursor += 1;
        await fn(items[index]);
      }
    },
  );
  await Promise.all(workers);
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
