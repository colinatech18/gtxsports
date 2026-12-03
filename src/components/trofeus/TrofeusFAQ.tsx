"use client";

import { useState } from "react";

interface FAQItem {
  pergunta: string;
  resposta?: unknown;
}

const DEFAULT_FAQ: FAQItem[] = [
  { pergunta: "Qual é o pedido mínimo de troféus?", resposta: "Trabalhamos com pedidos a partir de 1 unidade. Para quantidades maiores, temos preços especiais — solicite um orçamento pelo WhatsApp." },
  { pergunta: "Qual é o prazo de entrega?", resposta: "O prazo varia conforme a quantidade e personalização. Geralmente de 7 a 15 dias úteis após aprovação da arte. Consulte disponibilidade para datas urgentes." },
  { pergunta: "Posso enviar meu próprio design?", resposta: "Sim! Você pode enviar um arquivo com seu design ou deixar nossa equipe criar do zero. Aceitamos AI, CDR, PDF e imagens de alta resolução." },
  { pergunta: "Vocês entregam para todo o Brasil?", resposta: "Sim, entregamos para todos os estados brasileiros via transportadora ou Correios. O frete é calculado no momento do orçamento." },
  { pergunta: "Como funciona a prova antes de produzir?", resposta: "Enviamos uma arte digital (mockup) para aprovação antes de iniciar a produção. Só avançamos após sua confirmação." },
];

function getAnswerText(resposta: unknown): string {
  if (typeof resposta === "string") return resposta;
  if (resposta && typeof resposta === "object") {
    const rich = resposta as { root?: { children?: Array<{ children?: Array<{ text?: string }> }> } };
    const texts: string[] = [];
    rich.root?.children?.forEach((block) => {
      block.children?.forEach((node) => { if (node.text) texts.push(node.text); });
    });
    return texts.join(" ");
  }
  return "";
}

export function TrofeusFAQ({ data }: { data?: { titulo?: string; perguntas?: FAQItem[] } }) {
  const [open, setOpen] = useState<number | null>(null);
  const titulo = data?.titulo ?? "Perguntas frequentes";
  const items = data?.perguntas?.length ? data.perguntas : DEFAULT_FAQ;

  return (
    <section className="sec">
      <div className="wrap">
        <div className="sh" style={{ marginBottom: 32 }}>
          <div className="sh-tag">FAQ</div>
          <h2 className="sh-title">{titulo}</h2>
        </div>

        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          {items.map((item, i) => (
            <div key={i} className="faq-item">
              <button
                className="faq-q"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                {item.pergunta}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  style={{ flexShrink: 0, transform: open === i ? "rotate(180deg)" : "none", transition: ".2s" }}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {open === i && (
                <div className="faq-a">
                  <p>{getAnswerText(item.resposta)}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
