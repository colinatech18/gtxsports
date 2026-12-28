/** Remove tags HTML básicas e entidades comuns. */
export function stripHtml(value: string): string {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

/** Minúsculas, sem acentos e com tudo que não é letra/número virando espaço. */
export function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function countWords(value: string): number {
  const normalized = normalize(value);
  return normalized ? normalized.split(" ").length : 0;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Regex que encontra a palavra-chave inteira (ignora acento/caixa) aceitando
 * o plural simples ("s"/"es") em cada termo. Roda sobre texto já normalizado.
 */
function keywordRegex(keyword: string): RegExp | null {
  const tokens = normalize(keyword).split(" ").filter(Boolean);
  if (tokens.length === 0) return null;
  const body = tokens.map((t) => `${escapeRegExp(t)}(?:e?s)?`).join(" ");
  return new RegExp(`(?:^| )${body}(?= |$)`, "g");
}

export function countKeyword(text: string, keyword: string): number {
  const regex = keywordRegex(keyword);
  if (!regex) return 0;
  return normalize(text).match(regex)?.length ?? 0;
}

export function hasKeyword(text: string, keyword: string): boolean {
  return countKeyword(text, keyword) > 0;
}

/** Posição (0 a 1) da primeira ocorrência da palavra-chave no texto, ou -1. */
export function keywordPosition(text: string, keyword: string): number {
  const regex = keywordRegex(keyword);
  const normalized = normalize(text);
  if (!regex || !normalized) return -1;
  const match = regex.exec(normalized);
  if (!match) return -1;
  const start = match[0].startsWith(" ") ? match.index + 1 : match.index;
  return start / normalized.length;
}
