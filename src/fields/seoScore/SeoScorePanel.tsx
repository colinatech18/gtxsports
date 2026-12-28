"use client";

import type { TestGroup, TestResult } from "@/lib/seo-score/types";

import { LEVEL_STYLE, STATUS_STYLE } from "./levels";
import { useSeoScore } from "./useSeoScore";

export const SEO_SCORE_PANEL_ID = "seo-score-panel";

const GROUPS: { id: TestGroup; label: string }[] = [
  { id: "basic", label: "SEO básico" },
  { id: "additional", label: "Adicional" },
  { id: "title", label: "Legibilidade do título" },
  { id: "readability", label: "Legibilidade do conteúdo" },
];

function TestRow({ test }: { test: TestResult }) {
  const style = STATUS_STYLE[test.status];
  return (
    <li
      style={{
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
        padding: "8px 0",
        borderTop: "1px solid var(--theme-elevation-100)",
      }}
    >
      <span
        role="img"
        aria-label={style.title}
        title={style.title}
        style={{
          flex: "none",
          width: 20,
          height: 20,
          borderRadius: "50%",
          background: style.color,
          color: "#fff",
          fontSize: 12,
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 1,
        }}
      >
        {style.icon}
      </span>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 13 }}>{test.label}</div>
        <div style={{ fontSize: 12, color: "var(--theme-elevation-600)" }}>
          {test.message}
        </div>
      </div>
    </li>
  );
}

export function SeoScorePanel() {
  const result = useSeoScore();
  const level = LEVEL_STYLE[result.level];

  return (
    <div
      id={SEO_SCORE_PANEL_ID}
      className="field-type"
      style={{
        border: "1px solid var(--theme-elevation-150)",
        borderRadius: 8,
        padding: 16,
        marginBottom: 24,
        scrollMarginTop: 80,
      }}
    >
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <div
          style={{
            flex: "none",
            width: 76,
            height: 76,
            borderRadius: "50%",
            border: `6px solid ${level.color}`,
            background: level.background,
            color: level.color,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            lineHeight: 1,
          }}
        >
          <strong style={{ fontSize: 24 }}>{result.score}</strong>
          <span style={{ fontSize: 10, opacity: 0.8 }}>/ 100</span>
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>
            Pontuação de SEO
            <span style={{ color: level.color, marginLeft: 8, fontSize: 13 }}>
              {result.hasKeyword ? level.label : ""}
            </span>
          </div>
          <div style={{ fontSize: 12, color: "var(--theme-elevation-600)" }}>
            {result.wordCount} palavras analisadas. A nota atualiza enquanto
            você edita, sem precisar salvar.
          </div>
        </div>
      </div>

      {!result.hasKeyword && (
        <p
          style={{
            margin: "16px 0 0",
            padding: "10px 12px",
            borderRadius: 6,
            background: "#fef3c7",
            color: "#92400e",
            fontSize: 13,
          }}
        >
          Informe a <strong>palavra-chave foco</strong> no campo
          "Palavras-chave" mais abaixo (a primeira da lista é a foco) para
          calcular a nota.
        </p>
      )}

      {result.keywords.length > 0 && (
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 16 }}
        >
          {result.keywords.map((item) => (
            <span
              key={`${item.primary ? "p" : "s"}-${item.keyword}`}
              title={`${item.count}x no conteúdo (${item.density
                .toFixed(2)
                .replace(".", ",")}%)`}
              style={{
                padding: "3px 10px",
                borderRadius: 999,
                fontSize: 12,
                background: item.primary
                  ? "#dcfce7"
                  : "var(--theme-elevation-100)",
                color: item.primary ? "#15803d" : "inherit",
                fontWeight: item.primary ? 700 : 400,
              }}
            >
              {item.primary ? "★ " : ""}
              {item.keyword} · {item.count}x
            </span>
          ))}
        </div>
      )}

      <div style={{ marginTop: 16 }}>
        {GROUPS.map((group) => {
          const tests = result.tests.filter((t) => t.group === group.id);
          const applicable = tests.filter((t) => t.status !== "na");
          const passed = applicable.filter((t) => t.status === "pass").length;
          return (
            <details
              key={group.id}
              open={group.id === "basic"}
              style={{ marginBottom: 8 }}
            >
              <summary
                style={{ cursor: "pointer", fontWeight: 700, fontSize: 14 }}
              >
                {group.label}{" "}
                <span
                  style={{
                    fontWeight: 400,
                    fontSize: 12,
                    color: "var(--theme-elevation-600)",
                  }}
                >
                  {passed}/{applicable.length} aprovados
                </span>
              </summary>
              <ul style={{ listStyle: "none", margin: "8px 0 0", padding: 0 }}>
                {tests.map((test) => (
                  <TestRow key={test.id} test={test} />
                ))}
              </ul>
            </details>
          );
        })}
      </div>

      <HowItWorks />
    </div>
  );
}

const MUTED = "var(--theme-elevation-500)";

function HowItWorks() {
  const sectionTitle = {
    margin: "10px 0 2px",
    fontWeight: 700,
    color: "var(--theme-elevation-600)",
  } as const;
  const list = { margin: "0 0 0 16px", padding: 0 } as const;

  return (
    <details
      style={{
        marginTop: 12,
        paddingTop: 10,
        borderTop: "1px solid var(--theme-elevation-100)",
      }}
    >
      <summary style={{ cursor: "pointer", fontSize: 12, color: MUTED }}>
        Como a pontuação é calculada
      </summary>
      <div style={{ fontSize: 12, lineHeight: 1.5, color: MUTED }}>
        <p style={{ margin: "8px 0 0" }}>
          Inspirada no Rank Math: uma lista de testes de boas práticas de SEO
          aplicada ao conteúdo desta página. É um guia, não uma garantia de
          posicionamento no Google.
        </p>

        <p style={sectionTitle}>No que se baseia</p>
        <ul style={list}>
          <li>
            A <strong>palavra-chave foco</strong>: a primeira do campo
            "Palavras-chave". As demais aparecem só como apoio e não entram na
            nota.
          </li>
          <li>
            Os campos de SEO: <strong>título</strong>,{" "}
            <strong>meta descrição</strong> e o endereço (URL) da página.
          </li>
          <li>
            O <strong>texto da página</strong>: títulos, textos, rich text e
            links cadastrados nos campos desta página. Seções desativadas e
            conteúdo que vem de fora não são contados.
          </li>
          <li>
            As <strong>imagens</strong> (inclusive o texto alternativo delas) e
            os vídeos.
          </li>
        </ul>

        <p style={sectionTitle}>Como o cálculo é feito</p>
        <ul style={list}>
          <li>
            Cada teste tem um peso. Passar vale o peso inteiro; alguns testes
            dão pontos parciais (ex.: tamanho do conteúdo, densidade, imagens).
          </li>
          <li>
            A nota é os pontos conquistados dividida pelos pontos possíveis, de
            0 a 100. Testes que não se aplicam à página ficam de fora da conta.
          </li>
          <li>
            Os testes de <strong>SEO básico</strong> são os que mais pesam.
          </li>
          <li>Sem palavra-chave foco, a nota fica em 0.</li>
        </ul>

        <p style={sectionTitle}>Cores</p>
        <ul style={list}>
          <li>Verde: acima de 80 · Laranja: 51 a 80 · Vermelho: até 50.</li>
        </ul>
      </div>
    </details>
  );
}
