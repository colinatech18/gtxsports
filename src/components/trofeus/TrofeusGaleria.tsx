"use client";

import { useState } from "react";

interface GaleriaItem {
  imagem: { url?: string };
  nome?: string;
}

const DEFAULT_GALERIA: GaleriaItem[] = [
  { imagem: { url: "/img/assets/rotam-trofeu.webp" }, nome: "Troféu GTX" },
  { imagem: { url: "/img/assets/freepik__chat-queria-pegar-as-medalhas-e-trazer-para-uma-pe__50621.webp" }, nome: "Medalhas e Troféus" },
  { imagem: { url: "/img/assets/img-medalha-print.webp" }, nome: "Medalha Personalizada" },
  { imagem: { url: "/img/assets/atleta-com-medalhas.webp" }, nome: "Atleta com Medalhas" },
  { imagem: { url: "/img/assets/porque-premiacoes-image.webp" }, nome: "Premiação Premium" },
  { imagem: { url: "/img/assets/Mask-group-1.webp" }, nome: "Troféu Especial" },
];

export function TrofeusGaleria({ data }: { data?: { titulo?: string; imagens?: GaleriaItem[] } }) {
  const [active, setActive] = useState(0);
  const titulo = data?.titulo ?? "Galeria";
  const items = data?.imagens?.length ? data.imagens : DEFAULT_GALERIA;
  const sideIdx = (active + 1) % items.length;

  const prev = () => setActive((p) => (p - 1 + items.length) % items.length);
  const next = () => setActive((p) => (p + 1) % items.length);

  if (items.length === 0) return null;

  return (
    <section style={{ background: "#fff", paddingTop: 0 }}>
      <div className="wrap" style={{ paddingTop: 16, paddingBottom: 8 }}>
        <div className="sh">
          <div className="sh-tag">{titulo}</div>
          <h2 className="sh-title">Nossas criações</h2>
        </div>
      </div>

      <div className="gtxgal">
        <div className="gtxgal__inner">
          <div className="gtxgal__stage">
            {/* Main large slide */}
            <div className="gtxgal__main">
              {items.map((item, i) => (
                <div key={i} className={`gtxgal__slide${active === i ? " is-active" : ""}`}>
                  {item.imagem?.url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.imagem.url} alt={item.nome ?? `Troféu ${i + 1}`} loading="lazy" />
                  ) : (
                    <div style={{ width: "100%", height: "100%", background: "var(--offwhite)" }} />
                  )}
                </div>
              ))}
              <div className="gtxgal__counter">{active + 1} / {items.length}</div>
              <button className="gtxgal__arrow gtxgal__arrow--prev" onClick={prev} aria-label="Anterior">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
              </button>
              <button className="gtxgal__arrow gtxgal__arrow--next" onClick={next} aria-label="Próximo">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
              </button>
            </div>

            {/* Side secondary slide */}
            <div className="gtxgal__side" onClick={next}>
              <div className="gtxgal__slide is-active">
                {items[sideIdx]?.imagem?.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={items[sideIdx].imagem.url} alt={items[sideIdx].nome ?? ""} loading="lazy" />
                ) : (
                  <div style={{ width: "100%", height: "100%", background: "var(--offwhite)" }} />
                )}
              </div>
              {items[sideIdx]?.nome && (
                <div className="gtxgal__badge">{items[sideIdx].nome}</div>
              )}
            </div>
          </div>

          {/* Thumbnails */}
          <div className="gtxgal__thumbs" role="tablist">
            {items.map((item, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={active === i}
                className={`gtxgal__thumb${active === i ? " is-active" : ""}`}
                onClick={() => setActive(i)}
                aria-label={item.nome ?? `Imagem ${i + 1}`}
              >
                {item.imagem?.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.imagem.url} alt="" loading="lazy" />
                ) : (
                  <div style={{ width: "100%", height: "100%", background: "var(--border)" }} />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
