"use client";

import { LEVEL_STYLE } from "./levels";
import { SEO_SCORE_PANEL_ID } from "./SeoScorePanel";
import { useSeoScore } from "./useSeoScore";

/** Selo "NN / 100" ao lado dos botões do documento; clica e rola até o painel. */
export function SeoScoreBadge() {
  const { score, level, hasKeyword } = useSeoScore();
  const style = LEVEL_STYLE[level];

  return (
    <button
      type="button"
      onClick={() =>
        document
          .getElementById(SEO_SCORE_PANEL_ID)
          ?.scrollIntoView({ behavior: "smooth", block: "start" })
      }
      title={
        hasKeyword
          ? `Pontuação de SEO: ${style.label}`
          : "Defina a palavra-chave foco para calcular a pontuação de SEO"
      }
      style={{
        cursor: "pointer",
        border: `1px solid ${style.color}`,
        background: style.background,
        color: style.color,
        borderRadius: 4,
        padding: "4px 10px",
        fontSize: 13,
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      SEO {score} / 100
    </button>
  );
}
