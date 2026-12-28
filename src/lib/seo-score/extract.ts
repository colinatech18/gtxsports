import { stripHtml } from "./text";
import type { ExtractedContent } from "./types";

/** Subconjunto dos campos da config (cliente) que o extrator precisa. */
export type FieldLike = {
  type: string;
  name?: string;
  relationTo?: unknown;
  fields?: FieldLike[];
  tabs?: { name?: string; fields: FieldLike[] }[];
};

type Obj = Record<string, unknown>;

const SKIP_NAMES = new Set([
  "id",
  "meta",
  "slug",
  "slugLock",
  "_status",
  "createdAt",
  "updatedAt",
]);

const HEADING_NAME = /^(heading|title|titulo|headline|subtitle|subtitulo)$/i;
const LINK_NAME = /(url|href|link)$/i;
const VIDEO_NAME = /video/i;
const NON_CONTENT_NAME =
  /^(icon|color|cor|email|phone|telefone|whatsapp|code|codigo|id)$/i;

function isObject(value: unknown): value is Obj {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function createContent(): ExtractedContent {
  return {
    blocks: [],
    uploadIds: [],
    videos: 0,
    links: [],
    hasRichText: false,
    hasToc: false,
  };
}

function addLink(content: ExtractedContent, href: string, nofollow = false) {
  content.links.push({ href, nofollow });
}

function addUpload(content: ExtractedContent, value: unknown) {
  const id = isObject(value) ? value.id : value;
  if (typeof id === "string" || typeof id === "number") {
    content.uploadIds.push(id);
  }
}

// ---------------------------------------------------------------- Lexical

function lexicalText(node: Obj): string {
  if (node.type === "text" && typeof node.text === "string") return node.text;
  if (node.type === "linebreak") return " ";
  const children = Array.isArray(node.children) ? node.children : [];
  return children
    .map((child) => (isObject(child) ? lexicalText(child) : ""))
    .join("");
}

function lexicalLinks(node: Obj, content: ExtractedContent) {
  if (node.type === "link" || node.type === "autolink") {
    const fields = isObject(node.fields) ? node.fields : {};
    const url = typeof fields.url === "string" ? fields.url : node.url;
    if (typeof url === "string" && url) {
      const rel = typeof fields.rel === "string" ? fields.rel : "";
      addLink(content, url, rel.includes("nofollow"));
    }
  }
  if (node.type === "upload") addUpload(content, node.value);
  const children = Array.isArray(node.children) ? node.children : [];
  for (const child of children) {
    if (isObject(child)) lexicalLinks(child, content);
  }
}

function walkLexical(node: Obj, content: ExtractedContent) {
  const children = Array.isArray(node.children) ? node.children : [];

  switch (node.type) {
    case "heading": {
      const text = stripHtml(lexicalText(node));
      if (text) content.blocks.push({ kind: "heading", text });
      lexicalLinks(node, content);
      return;
    }
    case "paragraph":
    case "quote":
    case "listitem": {
      const hasNestedList = children.some(
        (child) => isObject(child) && child.type === "list",
      );
      if (!hasNestedList) {
        const text = stripHtml(lexicalText(node));
        if (text) content.blocks.push({ kind: "paragraph", text });
        lexicalLinks(node, content);
        return;
      }
      break;
    }
    case "upload":
      addUpload(content, node.value);
      return;
    default:
      break;
  }

  for (const child of children) {
    if (isObject(child)) walkLexical(child, content);
  }
}

function extractRichText(value: unknown, content: ExtractedContent) {
  const root = isObject(value) && isObject(value.root) ? value.root : null;
  if (!root) return;
  content.hasRichText = true;
  walkLexical(root, content);

  const anchors = content.links.filter((l) => l.href.startsWith("#")).length;
  if (anchors >= 3) content.hasToc = true;
}

// ----------------------------------------------------------------- Campos

function handleText(name: string, value: unknown, content: ExtractedContent) {
  if (typeof value !== "string") return;
  const trimmed = value.trim();
  if (!trimmed) return;

  if (VIDEO_NAME.test(name) && LINK_NAME.test(name)) {
    content.videos += 1;
    return;
  }

  if (LINK_NAME.test(name)) {
    if (/^(https?:\/\/|\/)/i.test(trimmed)) addLink(content, trimmed);
    return;
  }

  if (NON_CONTENT_NAME.test(name)) return;

  const text = stripHtml(trimmed);
  if (!text) return;
  content.blocks.push({
    kind: HEADING_NAME.test(name) ? "heading" : "paragraph",
    text,
  });
}

function walkFields(
  fields: FieldLike[],
  data: unknown,
  content: ExtractedContent,
) {
  const source = isObject(data) ? data : {};

  for (const field of fields) {
    // Campos sem nome apenas agrupam outros campos (row, collapsible).
    if (!field.name) {
      if (field.type === "tabs" && field.tabs) {
        for (const tab of field.tabs) {
          const tabData = tab.name ? source[tab.name] : source;
          walkFields(tab.fields, tabData, content);
        }
      } else if (field.fields) {
        walkFields(field.fields, source, content);
      }
      continue;
    }

    if (SKIP_NAMES.has(field.name)) continue;
    const value = source[field.name];

    switch (field.type) {
      case "group":
        if (isObject(value) && value.enabled === false) break;
        if (field.fields) walkFields(field.fields, value, content);
        break;
      case "array":
        if (Array.isArray(value) && field.fields) {
          for (const item of value) walkFields(field.fields, item, content);
        }
        break;
      case "text":
      case "textarea":
        handleText(field.name, value, content);
        break;
      case "richText":
        extractRichText(value, content);
        break;
      case "upload":
        if (
          field.relationTo === "media" &&
          !NON_CONTENT_NAME.test(field.name)
        ) {
          addUpload(content, value);
        }
        break;
      default:
        break;
    }
  }
}

/**
 * Reúne o texto visível da página a partir dos dados do formulário.
 * Considera só campos de texto, rich text e uploads; seções com
 * `enabled: false` e o grupo `meta` (SEO) ficam de fora.
 */
export function extractContent(
  fields: FieldLike[],
  data: unknown,
): ExtractedContent {
  const content = createContent();
  walkFields(fields, data, content);
  return content;
}
