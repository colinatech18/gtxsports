"use client";

import {
  useAllFormFields,
  useConfig,
  useDocumentInfo,
  useLocale,
} from "@payloadcms/ui";
import { reduceFieldsToValues } from "payload/shared";
import { useEffect, useMemo, useState } from "react";

import { analyzeSeo } from "@/lib/seo-score/analyze";
import { extractContent, type FieldLike } from "@/lib/seo-score/extract";
import { getDocumentPath } from "@/lib/seo-score/paths";
import type { SeoScoreResult } from "@/lib/seo-score/types";

type Obj = Record<string, unknown>;

const DEBOUNCE_MS = 400;

/** Cache de `alt` por mídia, compartilhado entre o painel e o selo. */
const altCache = new Map<string, string>();

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function toKeywords(value: unknown): string[] {
  // No GTX a palavra-chave foco é um campo de texto único; secundárias podem
  // ser separadas por vírgula. Também aceita array (compatibilidade).
  if (typeof value === "string") {
    return value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (!Array.isArray(value)) return [];
  return value
    .map((item) =>
      typeof item === "string"
        ? item
        : typeof item === "object" && item !== null && "value" in item
          ? asString((item as Obj).value)
          : "",
    )
    .filter(Boolean);
}

function useDebounced<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

/**
 * Calcula a nota de SEO do documento aberto no admin, ao vivo, a partir dos
 * valores atuais do formulário (inclusive alterações ainda não salvas).
 */
export function useSeoScore(): SeoScoreResult {
  const [fields] = useAllFormFields();
  const { collectionSlug, globalSlug } = useDocumentInfo();
  const { config, getEntityConfig } = useConfig();
  const locale = useLocale();

  const data = useDebounced(
    useMemo(() => reduceFieldsToValues(fields, true) as Obj, [fields]),
    DEBOUNCE_MS,
  );

  const entity = getEntityConfig({ collectionSlug, globalSlug });
  const entityFields = (entity?.fields ?? []) as unknown as FieldLike[];

  const content = useMemo(
    () => extractContent(entityFields, data),
    [entityFields, data],
  );
  const uploadIds = useMemo(
    () => Array.from(new Set(content.uploadIds.map(String))),
    [content],
  );

  // Busca o texto alternativo das mídias usadas no conteúdo.
  const [, setAltVersion] = useState(0);
  const idsKey = uploadIds.join(",");
  // biome-ignore lint/correctness/useExhaustiveDependencies: `idsKey` representa `uploadIds`
  useEffect(() => {
    const missing = uploadIds.filter((id) => !altCache.has(id));
    if (missing.length === 0) return;

    const controller = new AbortController();
    const params = new URLSearchParams({
      depth: "0",
      limit: String(missing.length),
      "where[id][in]": missing.join(","),
    });
    const base = `${config.serverURL ?? ""}${config.routes.api}`;

    fetch(`${base}/media?${params.toString()}`, {
      credentials: "include",
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (json: { docs?: { id: string | number; alt?: string }[] } | null) => {
          for (const id of missing) altCache.set(id, "");
          for (const doc of json?.docs ?? []) {
            altCache.set(String(doc.id), asString(doc.alt));
          }
          setAltVersion((v) => v + 1);
        },
      )
      .catch(() => {});

    return () => controller.abort();
  }, [idsKey]);

  const meta = (data.meta ?? {}) as Obj;
  const siteUrl =
    process.env.NEXT_PUBLIC_SERVER_URL ||
    (typeof window !== "undefined" ? window.location.origin : "");

  return analyzeSeo({
    keywords: toKeywords(meta.keywords),
    seoTitle: asString(meta.title),
    seoDescription: asString(meta.description),
    path: getDocumentPath({
      collectionSlug,
      globalSlug,
      slug: asString(data.slug) || null,
    }),
    siteUrl,
    locale: locale?.code ?? "pt-BR",
    content,
    imageAlts: uploadIds.map((id) => altCache.get(id) ?? ""),
  });
}
