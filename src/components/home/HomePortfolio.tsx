"use client";

import { useEffect } from "react";

interface Props { data: Record<string, unknown> }

const INSTAGRAM_POSTS = [
  "DgYgKU_Ixli",
  "DgYPt3CBIp4",
  "DgQlw6nBi7N",
  "Df7-1-Noj4s",
  "Dfz8rcwRww_",
  "DfsRrYDCDQs",
];

export function HomePortfolio({ data }: Props) {
  const port = (data as { portfolio?: { titulo?: string; descricao?: string } }).portfolio ?? {};
  const titulo = port.titulo ?? "Últimos trabalhos";
  const descricao = port.descricao ?? "Veja os criativos e uniformes mais recentes produzidos pela GTX Sports.";

  useEffect(() => {
    if (typeof window !== "undefined" && !document.getElementById("ig-embed-script")) {
      const s = document.createElement("script");
      s.id = "ig-embed-script";
      s.src = "https://www.instagram.com/embed.js";
      s.async = true;
      document.body.appendChild(s);
    } else if (typeof window !== "undefined" && (window as unknown as Record<string, unknown>).instgrm) {
      (window as unknown as { instgrm: { Embeds: { process: () => void } } }).instgrm.Embeds.process();
    }
  }, []);

  return (
    <section className="sec sec-gray" id="portfolio">
      <div className="wrap">
        <div className="sh">
          <div className="sh-tag">Instagram</div>
          <h2 className="sh-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline", width: 28, height: 28, verticalAlign: "middle", marginRight: 8, color: "var(--blue)" }}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            {titulo}
          </h2>
          <p className="sh-desc">{descricao}</p>
        </div>
        <div className="ig-grid">
          {INSTAGRAM_POSTS.map((id) => (
            <div key={id} className="ig-grid-item">
              <blockquote
                className="instagram-media"
                data-instgrm-captioned={false}
                data-instgrm-permalink={`https://www.instagram.com/reel/${id}/`}
                data-instgrm-version="14"
                style={{
                  background: "#FFF",
                  border: 0,
                  borderRadius: 12,
                  margin: 0,
                  maxWidth: "100%",
                  minWidth: 280,
                  padding: 0,
                  width: "100%",
                }}
              />
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <a href="https://www.instagram.com/gtxsports/" className="btn-blue" target="_blank" rel="noopener noreferrer">
            Ver mais no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
