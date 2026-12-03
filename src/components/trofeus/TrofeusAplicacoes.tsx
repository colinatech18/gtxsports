"use client";

import { useState } from "react";
import { WA_MEDALHAS } from "@/data/contato";

interface TabItem {
  label: string;
  titulo?: string;
  descricao?: string;
  imagem?: { url?: string };
}

const DEFAULT_TABS: TabItem[] = [
  {
    label: "Esportivo",
    titulo: "Troféus para Eventos Esportivos",
    descricao:
      "Medalhas e troféus personalizados para campeonatos de futebol, corridas, natação, ciclismo e todos os tipos de competição esportiva. Peças que valorizam o esforço dos atletas.",
    imagem: { url: "/img/assets/atleta-com-medalhas.webp" },
  },
  {
    label: "Corporativo",
    titulo: "Premiações Corporativas",
    descricao:
      "Troféus e placas personalizadas para reconhecer colaboradores, marcar conquistas empresariais e fortalecer a cultura organizacional. Acabamento premium que representa sua marca.",
    imagem: { url: "/img/assets/empresas-eventos-1.webp" },
  },
  {
    label: "Escolar",
    titulo: "Medalhas para Eventos Escolares",
    descricao:
      "Medalhas e troféus para olimpíadas, feiras de ciências, formações e eventos escolares. Peças que ficam na memória de estudantes e professores.",
    imagem: { url: "/img/assets/rotam-trofeu.webp" },
  },
  {
    label: "Show & Entretenimento",
    titulo: "Premiações para Shows e Eventos",
    descricao:
      "Troféus exclusivos para festivais, concursos culturais, premiações artísticas e eventos de entretenimento. Design diferenciado que eleva qualquer cerimônia.",
    imagem: { url: "/img/assets/Mask-group-1.webp" },
  },
];

export function TrofeusAplicacoes({ data }: { data?: { titulo?: string; tabs?: TabItem[] } }) {
  const [active, setActive] = useState(0);
  const titulo = data?.titulo ?? "Aplicações";
  const tabs = data?.tabs?.length ? data.tabs : DEFAULT_TABS;
  const waLink = `${WA_MEDALHAS}?text=${encodeURIComponent("Olá, vim pelo site e gostaria de um orçamento")}`;

  return (
    <section className="trof-tabs-sec">
      <div className="wrap">
        <div className="sh" style={{ marginBottom: 32 }}>
          <div className="sh-tag">{titulo}</div>
          <h2 className="sh-title">Para cada tipo de evento</h2>
        </div>

        <nav className="trof-tabs-nav" role="tablist" aria-label="Tipos de aplicação">
          {tabs.map((tab, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={active === i}
              className={`trof-tab-btn${active === i ? " active" : ""}`}
              onClick={() => setActive(i)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {tabs.map((tab, i) => (
          <div
            key={i}
            role="tabpanel"
            className={`trof-tab-panel${active === i ? " active" : ""}`}
          >
            <div className="trof-tab-img">
              {tab.imagem?.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={tab.imagem.url} alt={tab.titulo ?? tab.label} loading="lazy" />
              ) : (
                <div style={{ width: "100%", height: "100%", background: "var(--border)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ color: "var(--gray)", opacity: .3 }}>
                    <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9l4-4 4 4 4-4 4 4" /><circle cx="8.5" cy="13.5" r="1.5" />
                  </svg>
                </div>
              )}
            </div>
            <div className="trof-tab-body">
              <div className="sh-tag">{tab.label}</div>
              <h3>{tab.titulo ?? tab.label}</h3>
              <p>{tab.descricao}</p>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-green">
                Pedir orçamento
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
