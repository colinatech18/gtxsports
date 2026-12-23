import { APIError, type CollectionConfig, type FieldHook } from "payload";

import { flushRedirectsCache } from "@/lib/redirects-cache";
import {
  hasSourceQuery,
  isValidRegex,
  normalizeExactSource,
  normalizeTarget,
} from "@/lib/redirects-normalize";

const normalizeSourceHook: FieldHook = ({ value, data }) => {
  if (typeof value !== "string") return value;
  if (data?.matchPattern === "regex") return value.trim();
  return normalizeExactSource(value);
};

const isTargetTypeUrl = (data: Record<string, unknown> | undefined) =>
  !data || data.targetType === undefined || data.targetType === "url";
const isTargetTypeError = (data: Record<string, unknown> | undefined) =>
  data?.targetType === "error";
const hasStatusCode = (data: Record<string, unknown> | undefined) => {
  const type = data?.targetType;
  return type === undefined || type === "url" || type === "passthrough";
};

export const Redirects: CollectionConfig = {
  slug: "redirects",
  labels: {
    singular: "Redirect",
    plural: "Redirects",
  },
  trash: true,
  admin: {
    group: "Administração",
    useAsTitle: "source",
    components: {
      beforeListTable: ["/components/admin/RedirectsImport#RedirectsImport"],
    },
    defaultColumns: [
      "source",
      "matchPattern",
      "targetType",
      "target",
      "statusCode",
      "hits",
      "lastHitAt",
      "enabled",
    ],
    description:
      "Redirecionamentos de URL. Suporta origem exata ou regex, com múltiplos target types (URL, pass-through, erro HTTP, apenas rastrear).",
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data;
        const isRegex = data.matchPattern === "regex";
        const source =
          typeof data.source === "string"
            ? isRegex
              ? data.source.trim()
              : normalizeExactSource(data.source)
            : undefined;

        // Origem exata com query só faz sentido casando a query literalmente.
        if (source && !isRegex && hasSourceQuery(source)) {
          data.queryHandling = "exact";
        }

        if (data.targetType === "url") {
          const target =
            typeof data.target === "string"
              ? normalizeTarget(data.target)
              : undefined;
          if (
            source &&
            target &&
            !isRegex &&
            source === normalizeExactSource(target)
          ) {
            throw new APIError(
              "URL de origem e destino não podem ser iguais (causaria loop).",
              400,
              undefined,
              true,
            );
          }
        }
        return data;
      },
    ],
    afterChange: [
      () => {
        flushRedirectsCache();
      },
    ],
    afterDelete: [
      () => {
        flushRedirectsCache();
      },
    ],
  },
  fields: [
    {
      name: "enabled",
      type: "checkbox",
      label: "Ativo",
      defaultValue: true,
    },
    {
      name: "group",
      type: "relationship",
      relationTo: "redirect-groups",
      label: "Grupo",
      admin: {
        description:
          "Opcional. Desativar o grupo pausa todos os redirects dele.",
      },
    },
    {
      name: "matchPattern",
      type: "select",
      label: "Tipo de match",
      required: true,
      defaultValue: "exact",
      options: [
        { label: "URL exata", value: "exact" },
        { label: "Expressão regular", value: "regex" },
      ],
      admin: {
        description:
          "Em regex, o target pode usar $1, $2… para referenciar grupos capturados.",
      },
    },
    {
      name: "source",
      type: "text",
      label: "URL de origem",
      required: true,
      index: true,
      admin: {
        description:
          "Exata: caminho começando com / (pode incluir ?query, que então é comparada literalmente). Regex: padrão JS (ex.: ^/blog/(.*)$). Caminho case-insensitive e sem barra final.",
      },
      hooks: {
        beforeValidate: [normalizeSourceHook],
      },
      validate: (value: unknown, options: { siblingData?: unknown }) => {
        if (typeof value !== "string" || !value.trim()) {
          return "URL de origem é obrigatória.";
        }
        const data = options.siblingData as Record<string, unknown> | undefined;
        if (data?.matchPattern === "regex") {
          if (!isValidRegex(value)) {
            return "Regex inválida.";
          }
          return true;
        }
        if (!value.startsWith("/")) {
          return "URL de origem deve começar com /.";
        }
        if (/\s/.test(value)) {
          return "URL de origem não pode conter espaços.";
        }
        if (value.includes("#")) {
          return "URL de origem não pode conter fragmento (#).";
        }
        return true;
      },
    },
    {
      name: "queryHandling",
      type: "select",
      label: "Query string",
      required: true,
      defaultValue: "pass",
      options: [
        { label: "Pass — anexa a query ao destino", value: "pass" },
        { label: "Ignore — descarta a query", value: "ignore" },
        {
          label: "Exact — só casa com a query codificada no source",
          value: "exact",
        },
      ],
    },
    {
      name: "targetType",
      type: "select",
      label: "Ação",
      required: true,
      defaultValue: "url",
      options: [
        { label: "Redirecionar para URL", value: "url" },
        { label: "Pass-through (rewrite interno)", value: "passthrough" },
        { label: "Devolver erro HTTP", value: "error" },
        { label: "Não fazer nada (apenas rastrear)", value: "nothing" },
      ],
    },
    {
      name: "target",
      type: "text",
      label: "URL de destino",
      admin: {
        description:
          "Caminho relativo (/nova) ou URL absoluta (https://…). Para regex, use $1, $2… para capturas.",
        condition: (data) =>
          isTargetTypeUrl(data) || data?.targetType === "passthrough",
      },
      validate: (value: unknown, options: { siblingData?: unknown }) => {
        const data = options.siblingData as Record<string, unknown> | undefined;
        const needs =
          data?.targetType === "url" || data?.targetType === "passthrough";
        if (!needs) return true;
        if (typeof value !== "string" || !value.trim()) {
          return "URL de destino é obrigatória para este tipo de ação.";
        }
        const trimmed = value.trim();
        if (!trimmed.startsWith("/") && !/^https?:\/\//i.test(trimmed)) {
          return "URL de destino deve começar com / ou http(s)://.";
        }
        return true;
      },
    },
    {
      name: "statusCode",
      type: "select",
      label: "Código HTTP",
      defaultValue: "301",
      options: [
        { label: "301 — Movido permanentemente", value: "301" },
        { label: "302 — Encontrado (temporário)", value: "302" },
        { label: "303 — See Other", value: "303" },
        { label: "307 — Redirect temporário (preserva método)", value: "307" },
        { label: "308 — Redirect permanente (preserva método)", value: "308" },
      ],
      admin: {
        condition: (data) => hasStatusCode(data),
      },
    },
    {
      name: "errorCode",
      type: "select",
      label: "Código de erro",
      defaultValue: "410",
      options: [
        { label: "400 — Bad Request", value: "400" },
        { label: "401 — Unauthorized", value: "401" },
        { label: "403 — Forbidden", value: "403" },
        { label: "404 — Not Found", value: "404" },
        { label: "410 — Gone", value: "410" },
        { label: "418 — I'm a teapot", value: "418" },
        { label: "451 — Unavailable For Legal Reasons", value: "451" },
        { label: "500 — Internal Server Error", value: "500" },
        { label: "501 — Not Implemented", value: "501" },
        { label: "502 — Bad Gateway", value: "502" },
      ],
      admin: {
        condition: (data) => isTargetTypeError(data),
      },
    },
    {
      name: "order",
      type: "number",
      label: "Ordem",
      defaultValue: 0,
      admin: {
        description:
          "Menor valor é avaliado primeiro. Regras regex são testadas na ordem após as exact.",
      },
    },
    {
      name: "notes",
      type: "textarea",
      label: "Notas internas",
    },
    {
      name: "hits",
      type: "number",
      label: "Acessos",
      defaultValue: 0,
      admin: { readOnly: true },
    },
    {
      name: "lastHitAt",
      type: "date",
      label: "Último acesso",
      admin: {
        readOnly: true,
        date: {
          pickerAppearance: "dayAndTime",
          displayFormat: "dd/MM/yyyy HH:mm",
        },
      },
    },
  ],
};
