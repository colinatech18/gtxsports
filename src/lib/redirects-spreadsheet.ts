import ExcelJS from "exceljs";

import { type CsvRow, REDIRECT_CSV_HEADERS } from "@/lib/redirects-csv";

export type ParsedRows = {
  rows: CsvRow[];
  /** Número da linha na planilha/arquivo de cada item de `rows` (1-based). */
  rowNumbers: number[];
};

const stripAccents = (value: string): string =>
  value.normalize("NFD").replace(/[̀-ͯ]/g, "");

const ALIASES: Record<string, string> = {
  // origem
  url: "source",
  origem: "source",
  "url de origem": "source",
  "url antiga": "source",
  "url de origem (antiga)": "source",
  // destino
  destino: "target",
  "url de destino": "target",
  "url nova": "target",
  "url para redirecionar": "target",
  redirecionar: "target",
  // código HTTP
  status: "statusCode",
  "codigo http": "statusCode",
  "codigo de status": "statusCode",
};

const CANONICAL = new Map<string, string>(
  REDIRECT_CSV_HEADERS.map((h) => [h.toLowerCase(), h]),
);

/** Converte um cabeçalho livre (ex.: "URL para redirecionar ") no nome canônico. */
export function canonicalHeader(raw: string): string {
  const key = stripAccents(raw).toLowerCase().replace(/\s+/g, " ").trim();
  if (!key) return "";
  return CANONICAL.get(key) ?? ALIASES[key] ?? raw.trim();
}

/** Reescreve as chaves de linhas já parseadas (CSV) para os nomes canônicos. */
export function canonicalizeRows(rows: CsvRow[]): CsvRow[] {
  return rows.map((row) => {
    const out: CsvRow = {};
    for (const [key, value] of Object.entries(row)) {
      const name = canonicalHeader(key);
      if (name) out[name] = value;
    }
    return out;
  });
}

const HEADER_SCAN_LIMIT = 10;

/** Texto puro de uma célula (string, rich text, hyperlink, fórmula, número…). */
function cellString(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "object") {
    const v = value as Record<string, unknown>;
    if (Array.isArray(v.richText)) {
      return (v.richText as { text?: string }[])
        .map((r) => r.text ?? "")
        .join("");
    }
    if ("text" in v) return cellString(v.text);
    if ("result" in v) return cellString(v.result);
    if ("hyperlink" in v) return cellString(v.hyperlink);
  }
  return "";
}

export async function parseXlsx(buffer: Buffer): Promise<ParsedRows> {
  const workbook = new ExcelJS.Workbook();
  try {
    // exceljs tipa `load` com o `Buffer` antigo (sem genérico); o runtime aceita Buffer.
    await workbook.xlsx.load(buffer as unknown as ExcelJS.Buffer);
  } catch {
    throw new Error(
      "Não foi possível ler o arquivo .xlsx (arquivo corrompido?)",
    );
  }

  // Usa a primeira aba que tiver um cabeçalho reconhecível.
  for (const sheet of workbook.worksheets) {
    const parsed = parseSheet(sheet);
    if (parsed) return parsed;
  }
  throw new Error(
    'Cabeçalho não encontrado. A planilha precisa ter as colunas "URL" e "URL para redirecionar".',
  );
}

function parseSheet(sheet: ExcelJS.Worksheet): ParsedRows | null {
  let headerRow = 0;
  const columns = new Map<number, string>();

  for (let r = 1; r <= Math.min(HEADER_SCAN_LIMIT, sheet.rowCount); r += 1) {
    const found = new Map<number, string>();
    sheet.getRow(r).eachCell({ includeEmpty: false }, (cell, col) => {
      const name = canonicalHeader(cellString(cell.value));
      if (name) found.set(col, name);
    });
    const names = new Set(found.values());
    if (names.has("source") && names.has("target")) {
      headerRow = r;
      for (const [col, name] of found) columns.set(col, name);
      break;
    }
  }
  if (!headerRow) return null;

  const rows: CsvRow[] = [];
  const rowNumbers: number[] = [];
  for (let r = headerRow + 1; r <= sheet.rowCount; r += 1) {
    const row = sheet.getRow(r);
    const item: CsvRow = {};
    let hasContent = false;
    for (const [col, name] of columns) {
      const text = cellString(row.getCell(col).value).trim();
      item[name] = text;
      if (text) hasContent = true;
    }
    if (!hasContent) continue;
    rows.push(item);
    rowNumbers.push(r);
  }
  return { rows, rowNumbers };
}

/** Gera a planilha-modelo (2 colunas + exemplos) para a equipe de SEO. */
export async function buildTemplateXlsx(): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Redirects");
  sheet.columns = [
    { header: "URL", key: "source", width: 80 },
    { header: "URL para redirecionar", key: "target", width: 60 },
  ];
  sheet.getRow(1).font = { bold: true };
  sheet.addRows([
    {
      source: "https://gtxsports.com.br/pagina-antiga/",
      target: "https://gtxsports.com.br/pagina-nova",
    },
    {
      source: "/futebol-americano",
      target: "/segmentos/futebol-americano",
    },
  ]);
  const data = await workbook.xlsx.writeBuffer();
  return Buffer.from(data);
}
