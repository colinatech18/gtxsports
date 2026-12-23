// Parser / serializador CSV minimalista (RFC 4180-ish).

export type CsvRow = Record<string, string>;

/** Detecta `;` (Excel pt-BR) ou `,` olhando só a linha de cabeçalho. */
export function detectCsvDelimiter(input: string): string {
  const firstLine = input.split(/\r?\n/, 1)[0] ?? "";
  const semicolons = (firstLine.match(/;/g) ?? []).length;
  const commas = (firstLine.match(/,/g) ?? []).length;
  return semicolons > commas ? ";" : ",";
}

export function parseCsv(input: string, delimiter = ","): CsvRow[] {
  const rows: string[][] = [];
  let current: string[] = [];
  let value = "";
  let i = 0;
  let inQuotes = false;

  const pushValue = () => {
    current.push(value);
    value = "";
  };
  const pushRow = () => {
    if (current.length > 0 || value.length > 0) {
      current.push(value);
      value = "";
      rows.push(current);
      current = [];
    }
  };

  while (i < input.length) {
    const char = input[i];
    if (inQuotes) {
      if (char === '"') {
        if (input[i + 1] === '"') {
          value += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i += 1;
        continue;
      }
      value += char;
      i += 1;
      continue;
    }
    if (char === '"') {
      inQuotes = true;
      i += 1;
      continue;
    }
    if (char === delimiter) {
      pushValue();
      i += 1;
      continue;
    }
    if (char === "\r") {
      if (input[i + 1] === "\n") i += 1;
      pushRow();
      i += 1;
      continue;
    }
    if (char === "\n") {
      pushRow();
      i += 1;
      continue;
    }
    value += char;
    i += 1;
  }
  if (value.length > 0 || current.length > 0) {
    pushRow();
  }

  if (rows.length === 0) return [];
  const [header, ...dataRows] = rows;
  const keys = header.map((h) => h.trim());
  return dataRows
    .filter((row) => row.some((cell) => cell.trim() !== ""))
    .map((row) => {
      const obj: CsvRow = {};
      for (let k = 0; k < keys.length; k += 1) {
        obj[keys[k]] = (row[k] ?? "").trim();
      }
      return obj;
    });
}

export function serializeCsv(headers: string[], rows: CsvRow[]): string {
  const escapeCell = (cell: string) => {
    if (cell.includes(",") || cell.includes("\n") || cell.includes('"')) {
      return `"${cell.replace(/"/g, '""')}"`;
    }
    return cell;
  };
  const lines = [headers.join(",")];
  for (const row of rows) {
    lines.push(headers.map((h) => escapeCell(row[h] ?? "")).join(","));
  }
  return lines.join("\r\n");
}

export const REDIRECT_CSV_HEADERS = [
  "source",
  "target",
  "statusCode",
  "matchPattern",
  "queryHandling",
  "targetType",
  "errorCode",
  "enabled",
  "group",
  "order",
  "notes",
] as const;

export type RedirectCsvHeader = (typeof REDIRECT_CSV_HEADERS)[number];
