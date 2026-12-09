"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { WA_ORCAMENTO } from "@/data/contato";

interface Props { data: Record<string, unknown> }

type TestData = {
  titulo?: string;
  descricao?: string;
};

const GOOGLE_REVIEWS = [
  { text: "Ótima a qualidade do Material e a forma de entrega. Tudo muito bem separado com cuidado... Muito cuidadosos com os detalhes... Estão de parabéns!", name: "Eduardo", initial: "E", bg: "#1E88E5" },
  { text: "Tive uma experiência agradável, sem preocupação, tudo foi bem combinado e a entrega foi realizada na data prevista. Os matérias das camisas são ótimos.", name: "Ana", initial: "A", bg: "#43A047" },
  { text: "Excelente atendimento. Pontualidade. Profissionalismo.", name: "Athamir", initial: "A", bg: "#E53935" },
  { text: "Trabalho excelente, uniforme da equipe ficou perfeito. Tecido de alta qualidade e sublimação impecável.", name: "Carlos", initial: "C", bg: "#FB8C00" },
  { text: "Fiz o pedido de camisetas para o evento da empresa. Resultado surpreendente, entrega no prazo e atendimento nota 10.", name: "Patricia", initial: "P", bg: "#8E24AA" },
  { text: "Uniforme de ciclismo de primeiro nível. Acabamento perfeito e tecido muito confortável. Já é o segundo pedido!", name: "Marcos", initial: "M", bg: "#00897B" },
  { text: "Encomendei medalhas e troféus para o campeonato. Qualidade excelente e acabamento impecável.", name: "Fernanda", initial: "F", bg: "#D81B60" },
  { text: "Atendimento rápido e eficiente. As camisas de pesca ficaram incríveis. Proteção UV real e cores vibrantes.", name: "Roberto", initial: "R", bg: "#1565C0" },
];

const GoogleG = () => (
  <svg viewBox="0 0 24 24" width="20" height="20">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 001 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const VerifiedBadge = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" style={{ marginLeft: 4, flexShrink: 0 }}>
    <circle cx="8" cy="8" r="8" fill="#34A853"/>
    <path d="M6.5 11.5l-3-3 1.4-1.4L6.5 8.7l4.6-4.6 1.4 1.4z" fill="#fff"/>
  </svg>
);

export function HomeDepoimentos({ data }: Props) {
  const dp = ((data as { depoimentos?: TestData }).depoimentos) ?? {} as TestData;
  const titulo = dp.titulo ?? "O que dizem sobre a GTX Sports";
  const descricao = dp.descricao ?? "Confiança de quem já vestiu a qualidade GTX Sports.";

  const [idx, setIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const visibleCount = 3;
  const maxIdx = GOOGLE_REVIEWS.length - visibleCount;

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIdx(prev => (prev >= maxIdx ? 0 : prev + 1));
    }, 5000);
  }, [maxIdx]);

  useEffect(() => {
    resetTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [resetTimer]);

  const prev = () => { setIdx(i => (i <= 0 ? maxIdx : i - 1)); resetTimer(); };
  const next = () => { setIdx(i => (i >= maxIdx ? 0 : i + 1)); resetTimer(); };

  return (
    <section className="sec" id="depoimentos">
      <div className="wrap">
        <div className="sh">
          <div className="sh-tag">Depoimentos</div>
          <h2 className="sh-title">{titulo}</h2>
          <p className="sh-desc">{descricao}</p>
        </div>
        <div className="gr-carousel" onMouseEnter={() => { if (timerRef.current) clearInterval(timerRef.current); }} onMouseLeave={resetTimer}>
          <button className="gr-arrow gr-arrow--left" onClick={prev} aria-label="Anterior">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <div className="gr-track-wrap">
            <div className="gr-track" style={{ transform: `translateX(-${idx * (100 / visibleCount)}%)` }}>
              {GOOGLE_REVIEWS.map((r, i) => (
                <div className="gr-card" key={i}>
                  <div className="gr-card__inner">
                    <div className="gr-card__header">
                      <div className="gr-card__avatar" style={{ background: r.bg }}>{r.initial}</div>
                      <div className="gr-card__info">
                        <div className="gr-card__name">{r.name}</div>
                        <div className="gr-card__time">3 meses atrás</div>
                      </div>
                      <div className="gr-card__glogo"><GoogleG /></div>
                    </div>
                    <div className="gr-card__stars">
                      {Array(5).fill(null).map((_, si) => (
                        <svg key={si} viewBox="0 0 16 16" width="16" height="16"><path d="M8 1l2 4h5l-4 3 1.5 5L8 11l-4.5 2.5L5 8.5 1 5.5h5z" fill="#F59E0B"/></svg>
                      ))}
                      <VerifiedBadge />
                    </div>
                    <p className="gr-card__text">{r.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="gr-arrow gr-arrow--right" onClick={next} aria-label="Próximo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
        <div style={{ textAlign: "center", marginTop: 32 }}>
          <a href={WA_ORCAMENTO} target="_blank" rel="noopener noreferrer" className="btn-green">Faça seu orçamento</a>
          <p style={{ fontSize: 12, color: "var(--gray)", marginTop: 10 }}>Orçamento grátis · pedidos a partir de 20 peças</p>
        </div>
      </div>
    </section>
  );
}
