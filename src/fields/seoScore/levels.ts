import type { ScoreLevel, TestStatus } from "@/lib/seo-score/types";

export const LEVEL_STYLE: Record<
  ScoreLevel,
  { color: string; background: string; label: string }
> = {
  good: {
    color: "#15803d",
    background: "#dcfce7",
    label: "Muito bom",
  },
  ok: {
    color: "#b45309",
    background: "#fef3c7",
    label: "Pode melhorar",
  },
  poor: {
    color: "#b91c1c",
    background: "#fee2e2",
    label: "Precisa de atenção",
  },
};

export const STATUS_STYLE: Record<
  TestStatus,
  { color: string; icon: string; title: string }
> = {
  pass: { color: "#15803d", icon: "✓", title: "Aprovado" },
  warn: { color: "#b45309", icon: "!", title: "Pode melhorar" },
  fail: { color: "#b91c1c", icon: "✕", title: "Reprovado" },
  na: { color: "#6b7280", icon: "–", title: "Não se aplica" },
};
