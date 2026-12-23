'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import type { SegmentData } from './segmentosData';
import { CLIENT_LOGOS } from './segmentosData';

/* Deriva um texto alternativo descritivo a partir do nome do arquivo da imagem */
function imgAlt(src: string, fallback: string): string {
  try {
    const file = decodeURIComponent(src.split('/').pop() ?? '');
    let name = file
      .replace(/\.[a-z0-9]+$/i, '')
      .replace(/^(?:c[óo]pia de\s+)+/gi, '')
      .replace(/\s*\(\d+\)\s*$/g, '')
      .replace(/\b\d{5,}\b/g, '')
      .replace(/[_-]+/g, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim();
    if (!name || /^\d+$/.test(name)) return fallback;
    name = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    name = name.replace(/\buv\b/g, 'UV');
    return `${name} — GTX Sports`;
  } catch {
    return fallback;
  }
}

/* ── SVG icon maps (matching the WordPress PHP exactly) ── */

const PROCESS_ICONS: Record<string, React.ReactNode> = {
  file: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
  pen: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/></svg>,
  check: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>,
  truck: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  users: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
};

const STAT_ICONS: React.ReactNode[] = [
  <svg key="s0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>,
  <svg key="s1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  <svg key="s2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>,
  <svg key="s3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
];

const BENEFIT_ICONS: React.ReactNode[] = [
  <svg key="b0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>,
  <svg key="b1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
  <svg key="b2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  <svg key="b3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>,
  <svg key="b4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  <svg key="b5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
];

const TECH_ICON_MAP: Record<string, React.ReactNode> = {
  sun: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>,
  wind: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2"/><path d="M17.73 6.27A2.5 2.5 0 1 1 19.5 10.5H2"/><path d="M14.5 13.5A2.5 2.5 0 1 1 16.27 17.73H2"/></svg>,
  print: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>,
  bolt: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
};

const WA_ICON = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.374 0 0 5.373 0 12c0 2.127.555 4.135 1.527 5.876L.057 23.998l6.304-1.654A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.656-.514-5.18-1.41l-.37-.22-3.744.98.997-3.648-.24-.376A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
);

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

export default function SegmentoContent({ data }: { data: SegmentData }) {
  const [faqOpen, setFaqOpen] = useState(0);
  const [activeTab, setActiveTab] = useState('');
  const [galIndex, setGalIndex] = useState(0);
  const [revIdx, setRevIdx] = useState(0);
  const revTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const revMaxIdx = GOOGLE_REVIEWS.length - 3;

  const waMessage = data.waText
    ? `Olá, vim pelo site e gostaria de um orçamento de ${data.waText}`
    : 'Olá, vim pelo site e gostaria de um orçamento';
  const waUrl = `https://wa.me/556596021407?text=${encodeURIComponent(waMessage)}`;

  const tabKeys = useMemo(
    () => (data.segmentsTabs ? Object.keys(data.segmentsTabs) : []),
    [data.segmentsTabs],
  );

  useEffect(() => {
    if (tabKeys.length > 0 && !activeTab) setActiveTab(tabKeys[0]);
  }, [tabKeys, activeTab]);

  /* SegFit tabs auto-rotate */
  const tabTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const resetTabTimer = useCallback(() => {
    if (tabTimer.current) clearInterval(tabTimer.current);
    if (tabKeys.length < 2) return;
    tabTimer.current = setInterval(() => {
      setActiveTab((prev) => {
        const idx = tabKeys.indexOf(prev);
        return tabKeys[(idx + 1) % tabKeys.length];
      });
    }, 6000);
  }, [tabKeys]);

  useEffect(() => {
    resetTabTimer();
    return () => { if (tabTimer.current) clearInterval(tabTimer.current); };
  }, [resetTabTimer]);

  /* Gallery auto-rotate */
  const galTotal = data.galleryImages.length;
  const galNext = useCallback(() => {
    setGalIndex((p) => (p + 1) % galTotal);
  }, [galTotal]);
  const galPrev = useCallback(() => {
    setGalIndex((p) => (p - 1 + galTotal) % galTotal);
  }, [galTotal]);

  useEffect(() => {
    if (!data.hasGalleryCarousel || galTotal === 0) return;
    const id = setInterval(galNext, 5000);
    return () => clearInterval(id);
  }, [data.hasGalleryCarousel, galTotal, galNext]);

  const sideIndex = (galIndex + 1) % galTotal;

  const resetRevTimer = useCallback(() => {
    if (revTimer.current) clearInterval(revTimer.current);
    revTimer.current = setInterval(() => {
      setRevIdx(prev => (prev >= revMaxIdx ? 0 : prev + 1));
    }, 5000);
  }, [revMaxIdx]);

  useEffect(() => {
    resetRevTimer();
    return () => { if (revTimer.current) clearInterval(revTimer.current); };
  }, [resetRevTimer]);

  const revPrev = () => { setRevIdx(i => (i <= 0 ? revMaxIdx : i - 1)); resetRevTimer(); };
  const revNext = () => { setRevIdx(i => (i >= revMaxIdx ? 0 : i + 1)); resetRevTimer(); };

  return (
    <main>
      {/* ── HERO ── */}
      <header className="hero">
        {data.heroVideo ? (
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={data.heroImage}
          >
            <source src={data.heroVideo} type="video/mp4" />
          </video>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="hero-video" src={data.heroImage} alt={`${data.waText} — GTX Sports`} />
        )}
        <div className="hero-in">
          <div className="hero-tag"><div className="hero-dot" />{data.heroTag}</div>
          <h1 className="hero-title" dangerouslySetInnerHTML={{ __html: data.heroTitle }} />
          <p className="hero-desc">{data.heroDesc}</p>
          <div className="hero-actions">
            <a href={waUrl} className="btn-green" target="_blank" rel="noopener noreferrer">
              {WA_ICON}
              {data.heroCta}
            </a>
            <a href={data.simLink} className="btn-outline-w" target="_blank" rel="noopener noreferrer">
              {data.heroSimText}
            </a>
          </div>
          <div className="hero-mini">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L6 9l-3-3"/></svg>
            Orçamento grátis · sem compromisso
          </div>
        </div>
      </header>

      {/* ── DIFERENCIAIS (extended only) ── */}
      {data.isExtended && (
        <section className="dif-sec">
          <div className="wrap">
            <div className="dif-card">
              <div className="dif-item">
                <div className="dif-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
                </div>
                <div className="dif-label">Proteção UV 50+</div>
              </div>
              <div className="dif-item">
                <div className="dif-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
                </div>
                <div className="dif-label">Arte 100% Personalizada</div>
              </div>
              <div className="dif-item">
                <div className="dif-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                </div>
                <div className="dif-label">Estampa digital que não desbota</div>
              </div>
              <div className="dif-item">
                <div className="dif-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>
                </div>
                <div className="dif-label">Criamos a arte para você</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── CLIENT LOGOS ── */}
      <section className="logos-sec">
        <div className="wrap">
          <div className="logos-header">
            <h2 dangerouslySetInnerHTML={{ __html: data.logosTitle }} />
          </div>
        </div>
        <div className="gtxcli">
          <div className="gtxcli__track">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((url, i) => (
              <span key={i}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="gtxcli__item"><img src={url} alt="Cliente GTX" /></div>
                <div className="gtxcli__sep" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH SECTION (extended only) ── */}
      {data.isExtended && data.techImage && (
        <section className={`tech-sec tech-sec--${data.slug}`}>
          <div className="tech-bg-dots" aria-hidden="true" />
          {data.slug === 'futebol' && <div className="tech-bg-grass" aria-hidden="true" />}
          <div className="wrap">
            <div className="tech-grid">
              <div className="tech-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={data.techImage} alt={`${data.waText} em tecido tecnológico — GTX Sports`} />
              </div>
              <div className="tech-content">
                <div className="tech-tag">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/></svg>
                  {data.techTag}
                </div>
                <h2 className="tech-title" dangerouslySetInnerHTML={{ __html: data.techTitle! }} />
                <p className="tech-desc">{data.techDesc}</p>
                <div className="tech-feats">
                  {data.techFeatures!.map((feat, i) => (
                    <div className="tech-feat" key={i}>
                      <div className="tech-feat-icon">{TECH_ICON_MAP[feat.icon]}</div>
                      <div className="tech-feat-ttl">{feat.ttl}</div>
                      <p className="tech-feat-desc">{feat.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="tech-cta">
                  <a href={waUrl} className="btn-green" target="_blank" rel="noopener noreferrer">
                    {WA_ICON}
                    Solicitar Orçamento
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── STATS STRIP ── */}
      <div className="sec segmentos" style={{ background: 'var(--offwhite)' }}>
        <div className="stats-strip">
          <div className="stats-card">
            <h2 className="stats-title" dangerouslySetInnerHTML={{ __html: data.statsTitle }} />
            <div className="stats-grid">
              {data.stats.map((stat, idx) => (
                <div className="stat-item" key={idx}>
                  {STAT_ICONS[idx] && <div className="stat-icon">{STAT_ICONS[idx]}</div>}
                  <div className="stat-text">
                    <div className="stat-num">{stat.num}</div>
                    <div className="stat-lbl">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="stats-bottom">
              <div className="stats-bottom-text">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                {data.statsBottomText}
              </div>
              <a href={waUrl} className={`specialist-cta${data.isExtended ? ' specialist-cta--green' : ''}`} target="_blank" rel="noopener noreferrer">
                <span className="specialist-cta__avatar">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/img/assets/especialista-gtx.png" alt="Especialista GTX" />
                </span>
                <span className="specialist-cta__label">Faça seu orçamento</span>
                <svg className="specialist-cta__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── PROCESS ── */}
      <section className={`process-sec${data.isExtended ? ' process-sec--flat' : ''} process-sec--${data.slug}`} id="process-sec">
        <div className="wrap">
          <div className="process-card">
            {data.isExtended ? (
              <div className="process-grid">
                <div className="process-content">
                  <div className="process-top">
                    <div className="sh-tag" style={{ textAlign: 'left' }}>{data.processTag}</div>
                    <h2 dangerouslySetInnerHTML={{ __html: data.processTitle }} />
                  </div>
                  <div className="process-steps">
                    {data.processSteps.map((step, i) => (
                      <div className="process-step" key={i}>
                        <div className="process-step-icon">{PROCESS_ICONS[step.icon]}</div>
                        <div className="process-step-label">{step.label}</div>
                        <p className="process-step-desc">{step.desc}</p>
                      </div>
                    ))}
                  </div>
                  <div className="process-cta">
                    <a href={waUrl} className="btn-green" target="_blank" rel="noopener noreferrer">Orçamento rápido no WhatsApp</a>
                  </div>
                </div>
                <div className="process-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={data.processImage!} alt={`Produção de ${data.waText.toLowerCase()} — GTX Sports`} />
                </div>
              </div>
            ) : (
              <>
                <div className="process-top">
                  <div className="sh-tag" style={{ textAlign: 'left' }}>{data.processTag}</div>
                  <h2 dangerouslySetInnerHTML={{ __html: data.processTitle }} />
                </div>
                <div className="process-steps">
                  {data.processSteps.map((step, i) => (
                    <div className="process-step" key={i}>
                      <div className="process-step-icon">{PROCESS_ICONS[step.icon]}</div>
                      <div className="process-step-label">{step.label}</div>
                      <p className="process-step-desc">{step.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="process-cta">
                  <a href={waUrl} className="btn-green" target="_blank" rel="noopener noreferrer">Orçamento rápido no WhatsApp</a>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── SEGMENT-FIT TABS (extended only) ── */}
      {data.isExtended && data.segmentsTabs && tabKeys.length > 0 && (
        <section className="segfit">
          <div className="segfit__bg" aria-hidden="true" />
          <div className="wrap">
            <div className="segfit__head">
              <h2 className="segfit__title" dangerouslySetInnerHTML={{ __html: data.segfitTitle! }} />
              <p className="segfit__subtitle">{data.segfitSubtitle}</p>
            </div>

            <div className="segfit__nav" role="tablist" style={{ '--tabs': tabKeys.length } as React.CSSProperties}>
              {tabKeys.map((key) => {
                const tab = data.segmentsTabs![key];
                return (
                  <button
                    key={key}
                    className={`segfit__tab${activeTab === key ? ' is-active' : ''}`}
                    data-tab={key}
                    role="tab"
                    type="button"
                    onClick={() => { setActiveTab(key); resetTabTimer(); }}
                  >
                    <span className="segfit__tab-icon" dangerouslySetInnerHTML={{ __html: tab.tabIcon }} />
                    <span className="segfit__tab-label">{tab.tabLabel}</span>
                    <span className="segfit__tab-progress" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div className="segfit__panels">
              {tabKeys.map((key) => {
                const tab = data.segmentsTabs![key];
                return (
                  <div key={key} className={`segfit__panel${activeTab === key ? ' is-active' : ''}`} data-panel={key} role="tabpanel">
                    <div className="segfit__panel-grid">
                      <div className="segfit__panel-content">
                        <h3 className="segfit__panel-title">{tab.panelTitle}</h3>
                        <ul className="segfit__list">
                          {tab.features.map((f, fi) => (
                            <li className="segfit__item" key={fi}>
                              <span className="segfit__check">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                              </span>
                              <div className="segfit__item-body">
                                <strong>{f.t}</strong>
                                <p>{f.d}</p>
                              </div>
                            </li>
                          ))}
                        </ul>
                        <a href={waUrl} className="btn-green" target="_blank" rel="noopener noreferrer">Orçamento no WhatsApp</a>
                      </div>
                      <div className="segfit__panel-image">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={tab.image} alt={tab.panelTitle} loading="lazy" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── GALLERY CAROUSEL ── */}
      {data.hasGalleryCarousel && data.galleryImages.length > 0 && (
        <section className="gtxgal" aria-label="Galeria de Produtos GTX">
          <div className="gtxgal__inner">
            <div className="process-top">
              {data.galleryTag && <div className="sh-tag" style={{ textAlign: 'left' }}>{data.galleryTag}</div>}
              <h2 dangerouslySetInnerHTML={{ __html: data.galleryTitle }} />
              {data.galleryDesc && <p className="gtxgal__desc">{data.galleryDesc}</p>}
            </div>
            <div className="gtxgal__stage">
              {/* MAIN PANEL */}
              <div className="gtxgal__main" id="gtxgalMain">
                <span className="gtxgal__badge">Em Destaque</span>
                {data.galleryImages.map((img, idx) => (
                  <div key={idx} className={`gtxgal__slide${idx === galIndex ? ' is-active' : ''}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt={imgAlt(img, data.waText)} />
                  </div>
                ))}
                <button className="gtxgal__arrow gtxgal__arrow--prev" onClick={galPrev} aria-label="Anterior" type="button">
                  <svg viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="#0d0d0d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </div>
              {/* SIDE PANEL */}
              <div className="gtxgal__side" id="gtxgalSide" onClick={galNext}>
                <span className="gtxgal__counter" id="gtxgalCounter">{sideIndex + 1} / {galTotal}</span>
                {data.galleryImages.map((_, idx) => {
                  const si = (idx + 1) % galTotal;
                  return (
                    <div key={idx} className={`gtxgal__slide${idx === galIndex ? ' is-active' : ''}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={data.galleryImages[si]} alt={imgAlt(data.galleryImages[si], data.waText)} />
                    </div>
                  );
                })}
                <button className="gtxgal__arrow gtxgal__arrow--next" onClick={galNext} aria-label="Próximo" type="button">
                  <svg viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="#0d0d0d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
                <div className="gtxgal__side-overlay" id="gtxgalSideOverlay">
                  <span className="gtxgal__side-hint">
                    <svg viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    Ver próxima
                  </span>
                </div>
              </div>
            </div>
            {/* THUMBNAILS */}
            <div className="gtxgal__thumbs" id="gtxgalThumbs">
              {data.galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  className={`gtxgal__thumb${idx === galIndex ? ' is-active' : ''}${idx === sideIndex ? ' is-next' : ''}`}
                  data-index={idx}
                  onClick={() => setGalIndex(idx)}
                  type="button"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={imgAlt(img, data.waText)} />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── BENEFITS ── */}
      <section className={`ben-sec ben-sec--${data.slug}`}>
        <div className="wrap">
          <div className="ben-header">
            <h2 dangerouslySetInnerHTML={{ __html: data.benefitsTitle }} />
            <p style={{ fontSize: '14px', color: 'var(--gray)', lineHeight: 1.8 }}>{data.benefitsSubtitle}</p>
          </div>
          {data.isExtended && data.benImage ? (
            <div className="ben-grid">
              <div className="ben-image">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={data.benImage} alt={`Benefícios de ${data.waText.toLowerCase()} — GTX Sports`} loading="lazy" />
              </div>
              <ul className="ben-list">
                {data.benefits.map((ben, idx) => (
                  <li className="ben-list-item" key={idx}>
                    <div className="ben-list-icon">{BENEFIT_ICONS[idx]}</div>
                    <div className="ben-list-body">
                      <strong>{ben.title}</strong>
                      <p>{ben.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="ben-cards">
              {data.benefits.map((ben, idx) => (
                <div className="ben-card" key={idx}>
                  <div className="ben-card-icon">{BENEFIT_ICONS[idx]}</div>
                  <div className="ben-card-ttl">{ben.title}</div>
                  <div className="ben-card-sub">{ben.desc}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── TESTIMONIALS (Google Reviews Carousel) ── */}
      <section className="proof-sec" id="depoimentos">
        <div className="wrap">
          <div className="sh">
            <div className="sh-tag sh-tag-w">Depoimentos</div>
            <h2 className="sh-title sh-title-w">O que dizem sobre a GTX Sports</h2>
            <p className="sh-desc sh-desc-w">Confiança de quem já vestiu a qualidade GTX Sports.</p>
          </div>
          <div className="gr-carousel" onMouseEnter={() => { if (revTimer.current) clearInterval(revTimer.current); }} onMouseLeave={resetRevTimer}>
            <button className="gr-arrow gr-arrow--left" onClick={revPrev} aria-label="Anterior">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div className="gr-track-wrap">
              <div className="gr-track" style={{ transform: `translateX(-${revIdx * (100 / 3)}%)` }}>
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
            <button className="gr-arrow gr-arrow--right" onClick={revNext} aria-label="Próximo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <a href={waUrl} className="btn-green" target="_blank" rel="noopener noreferrer">Faça seu orçamento</a>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,.6)', marginTop: '10px' }}>Orçamento grátis · pedidos a partir de {data.minPcs} peças</p>
          </div>
        </div>
      </section>

      {/* ── SIMULATOR CTA ── */}
      <section className="sim-sec">
        <div className="wrap">
          <div className="sim-card">
            <div className="sim-card__content">
              <span className="sim-card__tag">Simulador 3D</span>
              <h2 className="sim-card__title">{data.simTitle}</h2>
              <p className="sim-card__desc">{data.simDesc}</p>
              <a href={data.simLink} className="sim-card__btn" target="_blank" rel="noopener noreferrer">
                Acesse o simulador 3D
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg>
              </a>
            </div>
            <div className="sim-card__media" aria-hidden="true">
              <video className="sim-card__shirt" autoPlay muted loop playsInline preload="metadata">
                <source src="https://gtxsports.com.br/wp-content/uploads/2026/04/magnific_preciso-desse-mesmo-video_2892072462.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="faq-sec" id="perguntas-frequentes">
        <div className="wrap">
          <div className="faq-wrap">
            <div className="faq-left">
              <div className="sh-tag">Tire suas dúvidas</div>
              <h2 className="faq-left-ttl">{data.faqTitle}</h2>
              <p className="faq-left-desc">{data.faqDesc}</p>
              <a href={waUrl} className="btn-green" target="_blank" rel="noopener noreferrer">Fale conosco</a>
            </div>
            <div className="faq-list">
              {data.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className={`faq-item${faqOpen === idx ? ' open' : ''}`}
                  onClick={() => setFaqOpen(faqOpen === idx ? -1 : idx)}
                >
                  <div className="faq-q">
                    {faq.q}
                    <div className="faq-arrow"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 4l4 4 4-4"/></svg></div>
                  </div>
                  <div className="faq-a" dangerouslySetInnerHTML={{ __html: faq.a }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
