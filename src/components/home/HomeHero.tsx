"use client";
import { WA_ORCAMENTO, SIMULADOR_URL } from "@/data/contato";

interface Props { data: Record<string, unknown> }

type Hero = {
  videoUrl?: string;
  tag?: string;
  titulo?: string;
  descricao?: string;
  ctaTexto?: string;
  simuladorTexto?: string;
};

export function HomeHero({ data }: Props) {
  const h = ((data as { hero?: Hero }).hero) ?? {} as Hero;

  const videoUrl = h.videoUrl ?? "https://gtxsports.com.br/wp-content/uploads/2026/04/filme-otimizado.mp4";
  const tag = h.tag ?? "Pedido mínimo de 20 peças";
  const titulo = h.titulo ?? "Referência em camisetas e uniformes personalizados <span>em Mato Grosso</span>";
  const descricao = h.descricao ?? "Conforto de tecido esportivo, proteção UV 50+ e impressão digital que não desbota. Sua equipe padronizada, sua marca presente em todo lugar.";
  const ctaTexto = h.ctaTexto ?? "Orçamento no WhatsApp";
  const simTexto = h.simuladorTexto ?? "Simule seu uniforme";

  return (
    <header className="hero">
      <video className="hero-video" autoPlay muted loop playsInline poster="/img/assets/bg-hero.webp">
        <source src={videoUrl} type="video/mp4" />
      </video>
      <div className="hero-in">
        <div className="hero-tag">
          <div className="hero-dot" />
          {tag}
        </div>
        <h1 className="hero-title" dangerouslySetInnerHTML={{ __html: titulo }} />
        <p className="hero-desc">{descricao}</p>
        <div className="hero-actions">
          <a href={WA_ORCAMENTO} target="_blank" rel="noopener noreferrer" className="btn-green">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.374 0 0 5.373 0 12c0 2.127.555 4.135 1.527 5.876L.057 23.998l6.304-1.654A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.656-.514-5.18-1.41l-.37-.22-3.744.98.997-3.648-.24-.376A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
            </svg>
            {ctaTexto}
          </a>
          <a href={SIMULADOR_URL} target="_blank" rel="noopener noreferrer" className="btn-outline-w">{simTexto}</a>
        </div>
        <div className="hero-mini">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L6 9l-3-3"/></svg>
          Orçamento grátis · sem compromisso
        </div>
      </div>
    </header>
  );
}
