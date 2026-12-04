"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const WA_DEFAULT = "https://wa.me/556596021407?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20de%20tr%C3%B3feus%20e%20medalhas";

type TMData = {
  hero?: { titulo?: string; descricao?: string; ctaTexto?: string; whatsappLink?: string };
  depoimentos?: { titulo?: string; itens?: Array<{ nome: string; quem?: string; texto: string }> };
  features?: { titulo?: string; itens?: Array<{ titulo: string; descricao?: string }> };
  garantia?: { titulo?: string; descricao?: string };
  ctaFinal?: { titulo?: string; descricao?: string; whatsappLink?: string };
  seo?: { titulo?: string; descricao?: string };
};

const MEDALHAS_PORTFOLIO = [
  { src: "/img/assets/portfolio/inter-academy.jpg", alt: "Medalha Inter Academy" },
  { src: "/img/assets/portfolio/corridao-3.jpg", alt: "Medalha GTX Sports" },
  { src: "/img/assets/portfolio/sparta.jpg", alt: "Medalha Sparta" },
  { src: "/img/assets/portfolio/rotam-extreme-8.jpg", alt: "Medalha 8º Rotam Extreme" },
  { src: "/img/assets/portfolio/corrida-das-aguas.jpg", alt: "Medalha Corrida das Águas" },
  { src: "/img/assets/portfolio/p-251.jpg", alt: "Medalha GTX Sports" },
  { src: "/img/assets/portfolio/corrida-algodao.jpg", alt: "Medalha GTX Sports" },
  { src: "/img/assets/portfolio/torneio-society.jpg", alt: "Medalha Torneio Society" },
  { src: "/img/assets/portfolio/corrida-bope.jpg", alt: "Medalha Corrida Bope" },
  { src: "/img/assets/portfolio/desafio-2-falcoes.jpg", alt: "Medalha Desafio 2 Falcões" },
  { src: "/img/assets/portfolio/ct2a.jpg", alt: "Medalha CT2A" },
  { src: "/img/assets/portfolio/eu-fui.jpg", alt: "Medalha Eu Fui" },
  { src: "/img/assets/portfolio/pantanal-trail-run.jpg", alt: "Medalha Pantanal Trail Run" },
  { src: "/img/assets/portfolio/rotam.jpg", alt: "Medalha Rotam" },
  { src: "/img/assets/portfolio/copa-cuiaba-tenis.jpeg", alt: "Medalha Copa Cuiabá Tênis" },
];

const TROFEUS_PORTFOLIO = [
  { src: "/img/assets/portfolio/torneio-interno-calangos.jpg", alt: "Troféu Torneio Calangos" },
  { src: "/img/assets/portfolio/rotam-extreme-8-trofeu.jpg", alt: "Troféu 8º Rotam Extreme" },
  { src: "/img/assets/portfolio/corrida-das-aguas-7k.jpg", alt: "Troféu 7K Corrida das Águas" },
  { src: "/img/assets/portfolio/triathlon-mato-grosso.jpg", alt: "Troféu Triathlon MT" },
  { src: "/img/assets/portfolio/integracao-paralela.jpg", alt: "Troféu Integração Paralela" },
];

const LOGOS = Array.from({ length: 18 }, (_, i) => i + 1);

function PortfolioCarousel({ items, prevId, nextId }: { items: { src: string; alt: string }[]; prevId: string; nextId: string }) {
  const [current, setCurrent] = useState(0);
  const goTo = (n: number) => setCurrent((n + items.length) % items.length);
  const prevIdx = (current - 1 + items.length) % items.length;
  const nextIdx = (current + 1) % items.length;
  const slides = [
    { ...items[prevIdx], cls: "is-adjacent", key: prevIdx },
    { ...items[current], cls: "is-active", key: current },
    { ...items[nextIdx], cls: "is-adjacent", key: nextIdx },
  ];

  return (
    <div className="tm-port8__row">
      <button id={prevId} className="tm-port8__arrow" onClick={() => goTo(current - 1)} aria-label="Anterior">
        <svg aria-hidden="true" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" style={{ width: 24, height: 24 }}>
          <path d="M646 125C629 125 613 133 604 142L308 442C296 454 292 471 292 487 292 504 296 521 308 533L604 854C617 867 629 875 646 875 663 875 679 871 692 858 704 846 713 829 713 812 713 796 708 779 692 767L438 487 692 225C700 217 708 204 708 187 708 171 704 154 692 142 675 129 663 125 646 125Z" />
        </svg>
      </button>
      <div className="tm-port8__carousel-wrap">
        <div className="tm-port8__slides-row">
          {slides.map((s, i) => (
            <div key={`${s.key}-${i}`} className={`tm-port8__slide ${s.cls}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.alt} className="tm-port8__img" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
      <button id={nextId} className="tm-port8__arrow" onClick={() => goTo(current + 1)} aria-label="Próximo">
        <svg aria-hidden="true" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" style={{ width: 24, height: 24 }}>
          <path d="M696 533C708 521 713 504 713 487 713 471 708 454 696 446L400 146C388 133 375 125 354 125 338 125 325 129 313 142 300 154 292 171 292 187 292 204 296 221 308 233L563 492 304 771C292 783 288 800 288 817 288 833 296 850 308 863 321 871 338 875 354 875 371 875 388 867 400 854L696 533Z" />
        </svg>
      </button>
    </div>
  );
}

const GOOGLE_REVIEWS_TM = [
  { text: "Ótima a qualidade do Material e a forma de entrega. Tudo muito bem separado com cuidado... Muito cuidadosos com os detalhes... Estão de parabéns!", name: "Eduardo", initial: "E", bg: "#1E88E5" },
  { text: "Tive uma experiência agradável, sem preocupação, tudo foi bem combinado e a entrega foi realizada na data prevista. Os matérias das camisas são ótimos.", name: "Ana", initial: "A", bg: "#43A047" },
  { text: "Excelente atendimento. Pontualidade. Profissionalismo.", name: "Athamir", initial: "A", bg: "#E53935" },
  { text: "Trabalho excelente, uniforme da equipe ficou perfeito. Tecido de alta qualidade e sublimação impecável.", name: "Carlos", initial: "C", bg: "#FB8C00" },
  { text: "Fiz o pedido de camisetas para o evento da empresa. Resultado surpreendente, entrega no prazo e atendimento nota 10.", name: "Patricia", initial: "P", bg: "#8E24AA" },
  { text: "Uniforme de ciclismo de primeiro nível. Acabamento perfeito e tecido muito confortável. Já é o segundo pedido!", name: "Marcos", initial: "M", bg: "#00897B" },
  { text: "Encomendei medalhas e troféus para o campeonato. Qualidade excelente e acabamento impecável.", name: "Fernanda", initial: "F", bg: "#D81B60" },
  { text: "Atendimento rápido e eficiente. As camisas de pesca ficaram incríveis. Proteção UV real e cores vibrantes.", name: "Roberto", initial: "R", bg: "#1565C0" },
];

const GoogleGTM = () => (
  <svg viewBox="0 0 24 24" width="20" height="20">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 001 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const VerifiedBadgeTM = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" style={{ marginLeft: 4, flexShrink: 0 }}>
    <circle cx="8" cy="8" r="8" fill="#34A853"/>
    <path d="M6.5 11.5l-3-3 1.4-1.4L6.5 8.7l4.6-4.6 1.4 1.4z" fill="#fff"/>
  </svg>
);

function DepoimentosCarousel() {
  const [idx, setIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const maxIdx = GOOGLE_REVIEWS_TM.length - 3;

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
    <div className="gr-carousel" style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px' }}
      onMouseEnter={() => { if (timerRef.current) clearInterval(timerRef.current); }}
      onMouseLeave={resetTimer}>
      <button className="gr-arrow gr-arrow--left" onClick={prev} aria-label="Anterior">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <div className="gr-track-wrap">
        <div className="gr-track" style={{ transform: `translateX(-${idx * (100 / 3)}%)` }}>
          {GOOGLE_REVIEWS_TM.map((r, i) => (
            <div className="gr-card" key={i}>
              <div className="gr-card__inner">
                <div className="gr-card__header">
                  <div className="gr-card__avatar" style={{ background: r.bg }}>{r.initial}</div>
                  <div className="gr-card__info">
                    <div className="gr-card__name">{r.name}</div>
                    <div className="gr-card__time">3 meses atrás</div>
                  </div>
                  <div className="gr-card__glogo"><GoogleGTM /></div>
                </div>
                <div className="gr-card__stars">
                  {Array(5).fill(null).map((_, si) => (
                    <svg key={si} viewBox="0 0 16 16" width="16" height="16"><path d="M8 1l2 4h5l-4 3 1.5 5L8 11l-4.5 2.5L5 8.5 1 5.5h5z" fill="#F59E0B"/></svg>
                  ))}
                  <VerifiedBadgeTM />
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
  );
}

function LogosTrack() {
  const trackRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let pos = 0;
    let raf: number;
    const step = () => {
      pos += 0.5;
      const half = el.scrollWidth / 2;
      if (pos >= half) pos = 0;
      el.scrollLeft = pos;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="tm-clientes__track-wrap" ref={trackRef}>
      <div className="tm-clientes__track">
        {[...LOGOS, ...LOGOS].map((n, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src={`/img/assets/empresas-eventos-${n}.webp`}
            alt={i < 18 ? `Logo ${n}` : ""}
            className="tm-clientes__logo"
            loading="lazy"
            aria-hidden={i >= 18 ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}

function VideoFacade() {
  const [playing, setPlaying] = useState(false);
  return (
    <div
      className={`tm-video__facade${playing ? " is-playing" : ""}`}
      style={{ backgroundImage: "url('https://i.ytimg.com/vi/yWdGo5E3mhM/maxresdefault.jpg')" }}
      onClick={() => setPlaying(true)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === "Enter" && setPlaying(true)}
      aria-label="Reproduzir vídeo de apresentação GTX Sports"
    >
      {playing ? (
        <iframe
          src="https://www.youtube.com/embed/yWdGo5E3mhM?autoplay=1"
          allow="autoplay; fullscreen"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
          title="GTX Sports"
        />
      ) : (
        <span className="tm-video__play" aria-hidden="true">
          <svg viewBox="0 0 68 48" xmlns="http://www.w3.org/2000/svg">
            <path className="tm-video__play-bg" d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" />
            <path d="M45 24 27 14v20z" fill="#fff" />
          </svg>
        </span>
      )}
    </div>
  );
}

export function TrofeusMedalhasPage({ data = {} }: { data?: Record<string, unknown> }) {
  const d = data as TMData;
  const WA = d.hero?.whatsappLink ?? WA_DEFAULT;

  return (
    <main className="page-trofeus-medalhas">

      {/* 1. HERO */}
      <header className="section section-hero tm-hero">
        <div className="wrap tm-hero__wrap">
          <div className="tm-hero__content">
            <div className="tm-hero__brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/assets/LOGO-GTX-medalha.webp" alt="GTX Sports" className="tm-hero__brand-logo" />
            </div>
            <h1 className="tm-hero__title" dangerouslySetInnerHTML={{ __html: d.hero?.titulo ?? "Medalhas e troféus personalizados para premiações memoráveis" }} />
            <p className="tm-hero__subtitle" dangerouslySetInnerHTML={{ __html: d.hero?.descricao ?? 'Medalhas e troféus personalizados, produzidos com tecnologia de ponta para garantir um acabamento impecável e durabilidade superior. <strong>Transforme conquistas em lembranças eternas!</strong>' }} />
            <ul className="tm-hero__benefits">
              <li className="tm-hero__benefit">🏅 Medalhas e troféus com <strong>design exclusivo</strong></li>
              <li className="tm-hero__benefit">🖨️ Impressão digital UV de <strong>alta resolução</strong></li>
              <li className="tm-hero__benefit">⚙️ Corte a laser de <strong>precisão milimétrica</strong></li>
              <li className="tm-hero__benefit">🎨 <strong>Personalização total:</strong> formato, cores, texturas e fita</li>
            </ul>
            <div className="tm-hero__actions">
              <a href={WA} className="btn tm-hero__cta" target="_blank" rel="noopener">
                {d.hero?.ctaTexto ?? "SOLICITE UM ORÇAMENTO AGORA"}
              </a>
            </div>
          </div>
          <div className="tm-hero__media">
            <div className="tm-hero__image-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/assets/img-hero.webp" alt="Medalhas personalizadas GTX Sports" className="tm-hero__image" loading="eager" />
            </div>
          </div>
        </div>
      </header>

      {/* 1.5 PROVA SOCIAL */}
      <section className="section tm-prova">
        <div className="wrap tm-prova__header">
          <p className="tm-prova__eyebrow">Não somos nós que estamos falando</p>
          <h2 className="tm-prova__title" dangerouslySetInnerHTML={{ __html: d.depoimentos?.titulo ?? 'Quem confia e o que dizem sobre a <strong>GTX Sports</strong>' }} />
        </div>
        <div className="tm-prova__logos">
          <span className="tm-prova__logos-fade tm-prova__logos-fade--left" aria-hidden="true" />
          <span className="tm-prova__logos-fade tm-prova__logos-fade--right" aria-hidden="true" />
          <LogosTrack />
        </div>
        <DepoimentosCarousel />
      </section>

      {/* 1.7 VÍDEO */}
      <section className="section tm-video">
        <div className="wrap tm-video__wrap">
          <header className="tm-video__header anim">
            <p className="tm-video__pretitle">VEJA NA PRÁTICA</p>
            <h2 className="tm-video__title">Conheça a qualidade GTX Sports em movimento</h2>
            <p className="tm-video__subtitle">Assista ao vídeo e descubra como transformamos cada premiação em uma peça única do design ao acabamento premium.</p>
          </header>
          <div className="tm-video__player">
            <VideoFacade />
          </div>
        </div>
      </section>

      {/* 2. IMPORTÂNCIA */}
      <section className="section section-importancia tm-importancia">
        <div className="wrap tm-importancia__wrap">
          <div className="tm-importancia__media anim-left">
            <div className="tm-importancia__image-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/assets/porque-premiacoes-image.webp" alt="Medalha personalizada GTX Sports" className="tm-importancia__image" loading="lazy" />
            </div>
          </div>
          <div className="tm-importancia__content anim-right">
            <h2 className="tm-importancia__title">Por que suas premiações merecem o melhor?</h2>
            <p>A premiação de um evento não é apenas um detalhe: é a materialização do esforço, da dedicação e do talento dos participantes.</p>
            <p>Seja para um campeonato esportivo, um evento corporativo ou uma competição estudantil, o momento da entrega das medalhas e troféus precisa ser memorável.</p>
            <p>Aqui na GTX Sports, nós oferecemos soluções totalmente personalizadas, com alta qualidade e inovação, para que sua premiação tenha o reconhecimento que merece.</p>
          </div>
        </div>
      </section>

      {/* 2.5 STRIP */}
      <section className="tm-strip">
        <div className="tm-strip__dark">
          <div className="wrap">
            <div className="tm-strip__cards">
              {[
                { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 5H4a2 2 0 0 0 0 4h1M17 5h3a2 2 0 0 1 0 4h-1"/></svg>, text: "Atendemos desde pequenos eventos a grandes competições." },
                { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5"/></svg>, text: "Atendemos desde pequenos eventos a grandes competições." },
                { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>, text: "Atendemos desde pequenos eventos a grandes competições." },
                { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M11 3 8 9l4 12 4-12-3-6M2 9h20"/></svg>, text: "Atendemos desde pequenos eventos a grandes competições." },
              ].map((card, i) => (
                <div key={i} className="tm-strip__card">
                  <div className="tm-strip__icon">{card.icon}</div>
                  <div className="tm-strip__line" />
                  <p className="tm-strip__text">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="tm-strip__white">
          <div className="wrap tm-strip__cta-wrap">
            <a href={WA} target="_blank" rel="noopener" className="tm-strip__btn tm-strip__btn--sm">
              SOLICITE UM ORÇAMENTO AGORA
            </a>
          </div>
        </div>
      </section>

      {/* 3. METAL PRINT */}
      <section className="section section-metal-print tm-metal-print">
        <div className="wrap tm-metal-print__wrap">
          <div className="tm-metal-print__deco tm-metal-print__deco--left" aria-hidden="true" />
          <div className="tm-metal-print__card">
            <div className="tm-metal-print__body">
              <div className="tm-metal-print__photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/assets/img-medalha-print.webp" alt="Medalha Metal Print personalizada" className="tm-metal-print__photo-img" loading="lazy" />
              </div>
              <div className="tm-metal-print__content">
                <h2 className="tm-metal-print__title">
                  MEDALHA METAL PRINT:<br />
                  <span className="tm-metal-print__title-blue">O QUE HÁ DE MAIS MODERNO</span>
                </h2>
                <p className="tm-metal-print__intro">
                  <strong>Esqueça as medalhas convencionais e sem identidade.</strong> A Medalha Metal Print é o que há de mais moderno no mercado de premiações, garantindo personalização total e liberdade criativa:
                </p>
                <ul className="tm-metal-print__list">
                  <li>Qualquer formato — seja um logotipo, uma silhueta especial ou um design único, você escolhe.</li>
                  <li>Impressão digital direta no metal, sem adesivos ou limitações de cor.</li>
                  <li>Cores vibrantes e acabamento premium, para uma medalha que se destaca.</li>
                  <li>Fita 100% personalizada, com a identidade do evento.</li>
                  <li>Durabilidade superior, sem desbotamento ou desgaste precoce.</li>
                </ul>
              </div>
            </div>
            <div className="tm-metal-print__banner">
              🏅 Seja qual for o seu evento, temos a medalha perfeita para ele! 🏅
            </div>
          </div>
          <div className="tm-metal-print__deco tm-metal-print__deco--right" aria-hidden="true" />
        </div>
      </section>

      {/* 3.5 TROFÉU DISPLAY */}
      <section className="section tm-trofeu-display">
        <div className="tm-trofeu-display__watermark" aria-hidden="true">GTX</div>
        <div className="wrap">
          <header className="tm-trofeu-display__header anim">
            <h2 className="tm-trofeu-display__title">Troféus Personalizados para todo tipo de evento</h2>
            <p className="tm-trofeu-display__subtitle">Além das medalhas, criamos troféus exclusivos para eventos esportivos, corporativos e acadêmicos. Seu troféu pode ter:</p>
          </header>
          <div className="tm-trofeu-display__stage">
            <div className="tm-trofeu-display__side tm-trofeu-display__side--left">
              <div className="tm-trofeu-display__callout tm-trofeu-display__callout--tl">
                <div className="tm-trofeu-display__box">Corte a laser preciso para formas únicas</div>
              </div>
              <div className="tm-trofeu-display__callout tm-trofeu-display__callout--bl">
                <div className="tm-trofeu-display__box">Impressão UV digital com detalhes vibrantes</div>
              </div>
            </div>
            <div className="tm-trofeu-display__center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/assets/rotam-trofeu.webp" alt="Troféu personalizado GTX Sports" className="tm-trofeu-display__trophy-img" loading="lazy" />
            </div>
            <div className="tm-trofeu-display__side tm-trofeu-display__side--right">
              <div className="tm-trofeu-display__callout tm-trofeu-display__callout--tr">
                <div className="tm-trofeu-display__box">Acabamentos sofisticados para um visual premium</div>
              </div>
              <div className="tm-trofeu-display__callout tm-trofeu-display__callout--br">
                <div className="tm-trofeu-display__box">Personalização total sem custos adicionais</div>
              </div>
            </div>
            {/* Mobile callouts */}
            <div className="tm-trofeu-display__mobile">
              <div className="tm-trofeu-display__callout tm-trofeu-display__callout--tl"><div className="tm-trofeu-display__box">Corte a laser preciso para formas únicas</div></div>
              <div className="tm-trofeu-display__callout tm-trofeu-display__callout--bl"><div className="tm-trofeu-display__box">Impressão UV digital com detalhes vibrantes</div></div>
              <div className="tm-trofeu-display__callout tm-trofeu-display__callout--tr"><div className="tm-trofeu-display__box">Acabamentos sofisticados para um visual premium</div></div>
              <div className="tm-trofeu-display__callout tm-trofeu-display__callout--br"><div className="tm-trofeu-display__box">Personalização total sem custos adicionais</div></div>
            </div>
          </div>
          <p className="tm-trofeu-display__cta-text anim">
            Destaque os vencedores com um<br />
            <span className="tm-trofeu-display__cta-hl">troféu tão especial</span> quanto a conquista!
          </p>
        </div>
        <div className="tm-trofeu-display__dark-curve" aria-hidden="true" />
      </section>

      {/* Blue dark section */}
      <div className="bg-azul-escuro-image">

        {/* 5. COMO TRABALHAMOS */}
        <section className="section tm-como-trabalhamos">
          <div className="wrap">
            <h2 className="tm-como-trabalhamos__title">Como Trabalhamos:</h2>
            <div className="tm-como-trabalhamos__grid">
              <div className="tm-como-trabalhamos__top">
                {[
                  { src: "/img/assets/como-trabalhamos-1.jpg", alt: "Medalhas em metal cortadas a laser", text: <><strong>Medalhas em metal,</strong> cortadas a laser para formatos precisos e diferenciados.</> },
                  { src: "/img/assets/como-trabalhamos-2.jpg", alt: "Impressão digital UV de alta resolução", text: <><strong>Impressão digital UV de alta resolução,</strong> garantindo cores vivas e detalhes nítidos.</> },
                ].map((card, i) => (
                  <div key={i} className="tm-como-trabalhamos__card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={card.src} alt={card.alt} className="tm-como-trabalhamos__img" loading="lazy" />
                    <div className="tm-como-trabalhamos__overlay"><p>{card.text}</p></div>
                  </div>
                ))}
              </div>
              <div className="tm-como-trabalhamos__bottom">
                {[
                  { src: "/img/assets/como-trabalhamos-3.jpg", alt: "Efeitos avançados de acabamento", text: <><strong>Efeitos avançados como relevo simulado,</strong> profundidade visual e acabamentos exclusivos (brilho, fosco, verniz).</> },
                  { src: "/img/assets/como-trabalhamos-4.jpg", alt: "Design totalmente personalizado", text: <>Design <strong>totalmente personalizado</strong> sem custos adicionais por cortes complexos ou detalhes minuciosos.</> },
                ].map((card, i) => (
                  <div key={i} className="tm-como-trabalhamos__card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={card.src} alt={card.alt} className="tm-como-trabalhamos__img" loading="lazy" />
                    <div className="tm-como-trabalhamos__overlay"><p>{card.text}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="tm-como-trabalhamos__cta">
              <a href={WA} target="_blank" rel="noopener" className="tm-como-trabalhamos__btn">ENTRE EM CONTATO AGORA</a>
            </div>
          </div>
        </section>

        {/* 6. DIFERENCIAIS */}
        <section className="section tm-dif6">
          <div className="wrap">
            <h2 className="tm-dif6__title">O que nos diferencia da concorrência?</h2>
            <div className="tm-dif6__compare">
              <div className="tm-dif6__card tm-dif6__card--gtx">
                <div className="tm-dif6__card-header"><strong>GTX SPORTS</strong></div>
                <div className="tm-dif6__panel">
                  <span className="tm-dif6__accent-line" />
                  <ul className="tm-dif6__list">
                    <li className="tm-dif6__item tm-dif6__item--check">Impressão UV direta no metal</li>
                    <li className="tm-dif6__item tm-dif6__item--check">Cortes a laser de alta precisão</li>
                    <li className="tm-dif6__item tm-dif6__item--check">Personalização total sem custos extras</li>
                    <li className="tm-dif6__item tm-dif6__item--check">Acabamentos premium (verniz, brilho, relevo)</li>
                  </ul>
                </div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/assets/closeazul.webp" alt="VS" className="tm-dif6__vs" />
              <div className="tm-dif6__card tm-dif6__card--others">
                <div className="tm-dif6__card-header tm-dif6__card-header--red"><strong>CONCORRÊNCIA</strong></div>
                <div className="tm-dif6__panel">
                  <span className="tm-dif6__accent-line" />
                  <ul className="tm-dif6__list">
                    <li className="tm-dif6__item tm-dif6__item--cross">Impressão adesiva colada</li>
                    <li className="tm-dif6__item tm-dif6__item--cross">Corte mecânico limitado</li>
                    <li className="tm-dif6__item tm-dif6__item--cross">Formatos padrão com pouca flexibilidade</li>
                    <li className="tm-dif6__item tm-dif6__item--cross">Impressão simples e menos durável</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="tm-dif6__summary">
              <div className="tm-dif6__summary-icon" aria-hidden="true">🏆</div>
              <span className="tm-dif6__summary-line" />
              <p className="tm-dif6__summary-text"><strong>Mais resistência, mais impacto,</strong> mais exclusividade!</p>
            </div>
          </div>
        </section>

      </div>

      {/* 8. PORTFÓLIO */}
      <section className="tm-port8">
        <div className="wrap">
          <h2 className="tm-port8__title">Medalhas e Troféus que contam histórias...</h2>
          <p className="tm-port8__desc">Aqui na GTX Sports, acreditamos que cada premiação deve carregar a identidade do evento e <strong>refletir a grandiosidade da conquista.</strong> Nada de medalhas e troféus genéricos ou sem personalidade! Confira algumas das nossas criações abaixo:</p>
        </div>
        <PortfolioCarousel items={MEDALHAS_PORTFOLIO} prevId="port8MedPrev" nextId="port8MedNext" />
        <PortfolioCarousel items={TROFEUS_PORTFOLIO} prevId="port8TrofPrev" nextId="port8TrofNext" />
        <div className="wrap tm-port8__cta-wrap">
          <a href={WA} className="tm-port8__cta-btn">SOLICITE UM ORÇAMENTO AGORA</a>
        </div>
      </section>

      {/* Blue gradient section */}
      <div className="bg-blue-dark-linear">

        {/* 10. GARANTIA */}
        <section className="section section-garantia tm-garantia">
          <div className="tm-garantia__inner">
            <div className="tm-garantia__shield" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/assets/garantia.webp" alt="Escudo GTX Sports — Garantia e Qualidade" className="tm-garantia__shield-img" loading="lazy" />
            </div>
            <div className="tm-garantia__card anim-right">
              <p className="tm-garantia__pretitle">GARANTIA E QUALIDADE</p>
              <h2 className="tm-garantia__title">{d.garantia?.titulo ?? "GTX SPORTS"}</h2>
              <p className="tm-garantia__intro" dangerouslySetInnerHTML={{ __html: d.garantia?.descricao ?? 'Na GTX Sports, <strong>qualidade não é um diferencial — é um compromisso.</strong>' }} />
              <ul className="tm-garantia__list">
                <li className="tm-garantia__item">Produtos testados para máxima durabilidade.</li>
                <li className="tm-garantia__item">Materiais inovadores e acabamento impecável.</li>
                <li className="tm-garantia__item">Produzimos com tecnologia de ponta.</li>
                <li className="tm-garantia__item">Criamos o design e ajustamos juntos.</li>
                <li className="tm-garantia__item">Compromisso com qualidade e inovação.</li>
                <li className="tm-garantia__item">Entrega rápida e segura para todo o Brasil.</li>
                <li className="tm-garantia__item">Atendimento próximo e personalizado.</li>
              </ul>
              <a href={WA} className="tm-garantia__cta" target="_blank" rel="noopener">ENTRE EM CONTATO AGORA</a>
            </div>
          </div>
        </section>

        {/* 12. CTA FINAL */}
        <section className="section section-cta-final tm-cta-final">
          <div className="wrap tm-cta-final__wrap">
            <p className="tm-cta-final__text anim" dangerouslySetInnerHTML={{ __html: d.ctaFinal?.titulo ?? "Quando você escolhe GTX&nbsp;Sports,<br />escolhe excelência em cada detalhe!" }} />
            <div className="tm-cta-final__actions anim anim-delay-2">
              <a href={WA} className="btn tm-cta-final__button" target="_blank" rel="noopener">ENTRE EM CONTATO AGORA</a>
            </div>
          </div>
        </section>

        {/* 11. FAQ */}
        <section className="section section-faq tm-faq">
          <div className="wrap">
            <h2 className="tm-faq__title">PERGUNTAS FREQUENTES</h2>
            <div className="tm-faq__list">
              {[
                { q: "Qual o pedido mínimo?", a: "Produzimos a partir de 50 unidades." },
                { q: "Os formatos são realmente personalizados?", a: "Sim! Podemos criar qualquer formato sem custo adicional." },
                { q: "Vocês auxiliam na criação da peça?", a: "Sim! Estamos envolvidos no processo do início ao fim - nossa entrega é completa." },
                { q: "Vocês enviam para todo o Brasil?", a: "Sim, entregamos para qualquer região com segurança e rapidez." },
                { q: "As medalhas desbotam com o tempo?", a: "Não! Nossa impressão digital UV garante cores vibrantes e resistência superior." },
                { q: "Quais são os prazos de entrega?", a: "Depende da quantidade e complexidade do projeto, mas garantimos prazos competitivos sem comprometer a qualidade." },
                { q: "Posso escolher a cor e estampa da fita da medalha?", a: "Sim! A fita é totalmente personalizada com o logotipo, cor e identidade do evento." },
                { q: "Vocês fazem troféus personalizados além das medalhas?", a: "Sim! Criamos troféus exclusivos com os mesmos padrões de qualidade e inovação." },
              ].map((item, i) => (
                <details key={i} className="tm-faq__item">
                  <summary className="tm-faq__question">
                    <span className="tm-faq__question-icon" aria-hidden="true">?</span>
                    {item.q}
                    <span className="tm-faq__chevron" aria-hidden="true" />
                  </summary>
                  <div className="tm-faq__answer"><p>{item.a}</p></div>
                </details>
              ))}
            </div>
            <div className="tm-faq__cta">
              <a href={WA} className="btn tm-faq__cta-btn" target="_blank" rel="noopener">SOLICITE UM ORÇAMENTO AGORA</a>
            </div>
          </div>
        </section>

      </div>

    </main>
  );
}
