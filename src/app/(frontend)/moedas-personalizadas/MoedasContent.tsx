"use client";
import { useState, useEffect, useRef, useCallback } from "react";

/* ── Constants ── */
const WA =
  "https://wa.me/556596021407?text=" +
  encodeURIComponent("Olá, gostaria de um orçamento de moedas personalizadas");

const DIR = "/img/assets/moedas";
const SHARED = "/img/assets";

/* ══════════════════════════════════════════════════════════════
   DATA — copied verbatim from the WordPress PHP template
   ══════════════════════════════════════════════════════════════ */

const heroBullets = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v8M9 10.5c0-1.1 1.3-2 3-2s3 .9 3 2-1.3 2-3 2-3 .9-3 2 1.3 2 3 2 3-.9 3-2" />
      </svg>
    ),
    text: <>Design exclusivo com <strong>frente e verso personalizados</strong></>,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6 9 6 2 18 2 18 9" />
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <rect x="6" y="14" width="12" height="8" />
      </svg>
    ),
    text: <>Impressão digital UV de <strong>alta resolução</strong> direto no metal</>,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    text: <>Corte a laser de <strong>precisão milimétrica</strong> para qualquer formato</>,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.5-.7 1.5-1.5 0-.4-.1-.7-.4-1-.2-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16c3.3 0 6-2.7 6-6 0-5-4.5-9-10-9z" />
      </svg>
    ),
    text: <><strong>Personalização total:</strong> contorno, cores e acabamento</>,
  },
];

const heroCoins = [
  { file: "hero-coin-1.webp", alt: "Moeda personalizada Agência Local de Inteligência — BOPE" },
  { file: "hero-coin-2.webp", alt: "Moeda personalizada Batalhão de Operações Policiais Especiais" },
  { file: "hero-coin-3.webp", alt: "Moeda personalizada 13ª Brigada de Infantaria Motorizada" },
  { file: "hero-coin-4.webp", alt: "Moeda personalizada Da Selva ao Cerrado — Sempre Prompto" },
];

const rotatorWords = [
  "da sua equipe",
  "do seu batalhão",
  "da sua empresa",
  "do seu evento",
  "da sua turma",
];

const videos = [
  { file: "moeda-video-1.mp4", poster: "moeda-video-1.webp", alt: "Moeda personalizada comemorativa em relevo" },
  { file: "moeda-video-3.mp4", poster: "moeda-video-3.webp", alt: "Moeda personalizada Segurança Eletrônica Stelseg" },
  { file: "moeda-video-4.mp4", poster: "moeda-video-4.webp", alt: "Moeda personalizada BOPE — Polícia Militar de Mato Grosso" },
  { file: "moeda-video-5.mp4", poster: "moeda-video-5.webp", alt: "Moeda personalizada 13º Pelotão de Polícia do Exército" },
  { file: "moeda-video-6.mp4", poster: "moeda-video-6.webp", alt: "Moeda personalizada Conversa com Palomares" },
  { file: "moeda-video-7.mp4", poster: "moeda-video-7.webp", alt: "Moeda personalizada em expositor" },
];

const colabItems: Array<{
  type: "img" | "video";
  file: string;
  poster?: string;
  alt: string;
}> = [
  { type: "img", file: "moeda-colab-1.webp", alt: "Moeda personalizada Meta Alcançada 100K em Vendas" },
  { type: "img", file: "moeda-colab-2.webp", alt: "Moeda personalizada Vendedor Destaque Rodrigo Pacheco" },
  { type: "img", file: "moeda-colab-3.webp", alt: "Moeda personalizada Meta Alcançada 500K em Vendas" },
  { type: "video", file: "moeda-colab-video.mp4", poster: "moeda-colab-video.webp", alt: "Moeda personalizada Meta Extraordinária 1M em Vendas" },
  { type: "img", file: "moeda-colab-4.webp", alt: "Moeda personalizada Vendedor Destaque Caio Suniga" },
  { type: "img", file: "moeda-colab-5.webp", alt: "Moeda personalizada Meta Extraordinária 1M em Vendas" },
  { type: "img", file: "moeda-colab-6.webp", alt: "Moeda personalizada Vendedora Destaque Maria da Silva" },
];

const stripCards = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v8M9 10.5c0-1.1 1.3-2 3-2s3 .9 3 2-1.3 2-3 2-3 .9-3 2 1.3 2 3 2 3-.9 3-2" />
      </svg>
    ),
    text: "Da ideia ao metal, sem perder nenhum detalhe do projeto",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.5-.7 1.5-1.5 0-.4-.1-.7-.4-1-.2-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16c3.3 0 6-2.7 6-6 0-5-4.5-9-10-9z" />
      </svg>
    ),
    text: "Cores e acabamento que não desbotam nem descascam",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    text: "Corte a laser para qualquer contorno, sem limite de formato",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    text: "Produção para lotes pequenos e grandes pedidos corporativos",
  },
];

const callouts = {
  tl: "Estojo personalizado para valorizar a entrega",
  bl: "Produção combinando peças esportivas e institucionais no mesmo pedido",
  tr: "Design ajustado junto com você antes da produção",
  br: "Personalização total sem custo adicional",
};

const comoTrabalhamos = [
  { img: "como-trabalhamos-1.webp", alt: "Moeda personalizada em metal cortada a laser", strong: "Moedas em metal,", resto: " cortadas a laser em qualquer contorno e espessura." },
  { img: "como-trabalhamos-2.webp", alt: "Impressão digital UV de alta resolução na moeda", strong: "Impressão digital UV de alta resolução,", resto: " com cores fiéis à sua marca." },
  { img: "como-trabalhamos-3.webp", alt: "Acabamentos avançados em moeda personalizada", strong: "Acabamentos avançados,", resto: " como relevo simulado, brilho, fosco ou verniz." },
  { img: "como-trabalhamos-4.webp", alt: "Moeda com design totalmente personalizado", strong: "Design totalmente personalizado,", resto: " sem custo extra por detalhes complexos." },
];

const difGtx = [
  "Impressão UV direta no metal",
  "Corte a laser de alta precisão",
  "Frente e verso 100% personalizados",
  "Acabamento premium sem custo extra",
];
const difOutros = [
  "Impressão adesiva colada",
  "Corte mecânico limitado",
  "Verso padrão, sem personalização",
  "Acabamento simples e menos durável",
];

const depoimentos = [
  { nome: "BELLE 21 ANOS (ANIVERSÁRIO)", quem: "Izabelle / Nova Lima - MG", texto: "Passando só para agradecer pelo atendimento excelente de vocês da GTX. Com certeza voltarei a comprar sempre que eu precisar. Fiquei muito satisfeita com a atenção e sua disposição para me ajudar em todos os detalhes que eu precisei." },
  { nome: "ACADEMIA KANTO", quem: "Hudson / Angra dos Reis - RJ", texto: "Achei ótimas! O tamanho bem maior do que eu imaginava. A fita personalizada muito bonita e de boa qualidade. O peso da medalha ficou o ideal para o meu evento. A impressão também é de muita qualidade. Estou muito satisfeito. Confesso que depois que peguei uma na mão me arrependi de não ter encomendado mais. Quem receber uma dessas vai ficar muito feliz." },
  { nome: "C2 FUNCIONAL", quem: "Cassio / Recife - PE", texto: "Ficaram muito boas, acabamento impecável, material muito bom. Todos gostaram, com certeza em outros projetos pediremos mais." },
  { nome: "CORRIDA PANTANUS RUNNERS BRASIL", quem: "Junior / Anastácio - MS", texto: "Irmão, chegou por aqui o pacote. Impecável as peças, trabalho perfeito, agradeço a sua atenção, agradeça por mim a equipe. E que possamos trabalhar mais vezes." },
];

const garantiaItems = [
  "Produtos testados para máxima durabilidade.",
  "Materiais inovadores e acabamento impecável.",
  "Produzimos com tecnologia de ponta.",
  "Criamos o design e ajustamos juntos.",
  "Compromisso com qualidade e inovação.",
  "Entrega rápida e segura para todo o Brasil.",
  "Atendimento próximo e personalizado.",
];

const faqs = [
  { q: "Qual o pedido mínimo para moedas personalizadas?", a: "Produzimos moedas personalizadas a partir de 30 unidades, o que atende tanto equipes pequenas quanto grandes pedidos corporativos." },
  { q: "Posso personalizar frente e verso com designs diferentes?", a: "Sim. Cada lado da moeda é tratado como uma arte independente — você pode usar o logotipo em uma face e a arte do evento, uma data comemorativa ou uma mensagem na outra." },
  { q: "Quais formatos de moeda vocês produzem?", a: "Qualquer formato. O corte a laser permite moedas redondas, no contorno do seu logotipo, em silhuetas ou em recortes exclusivos, sem custo extra por complexidade." },
  { q: "As moedas desbotam ou descascam com o tempo?", a: "Não. Usamos impressão digital UV direta no metal, sem adesivos colados. As cores ficam integradas à peça, com resistência muito superior à impressão adesiva." },
  { q: "Vocês ajudam a criar o design da moeda?", a: "Sim. Nossa equipe desenvolve o layout a partir da sua ideia, logo ou referências e ajusta com você até a aprovação final, antes de a peça entrar em produção." },
  { q: "Qual o prazo de entrega?", a: "O prazo depende da quantidade e da complexidade do projeto. Ao falar com a nossa equipe pelo WhatsApp você recebe o prazo exato para o seu caso, já com a produção reservada." },
  { q: "Vocês entregam para todo o Brasil?", a: "Sim, entregamos para todos os estados a partir da nossa fábrica em Mato Grosso, com envio rastreado e embalagem protegida." },
  { q: "Vocês também fazem medalhas e troféus?", a: "Sim. Moedas, medalhas e troféus saem da mesma linha de produção, então você pode combinar as peças em um único pedido e manter a identidade visual do evento em todas elas." },
];

/* ── Chevron arrows for carousels ── */
function ChevronLeft() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
      <path d="M646 125C629 125 613 133 604 142L308 442C296 454 292 471 292 487 292 504 296 521 308 533L604 854C617 867 629 875 646 875 663 875 679 871 692 858 704 846 713 829 713 812 713 796 708 779 692 767L438 487 692 225C700 217 708 204 708 187 708 171 704 154 692 142 675 129 663 125 646 125Z" />
    </svg>
  );
}
function ChevronRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
      <path d="M696 533C708 521 713 504 713 487 713 471 708 454 696 446L400 146C388 133 375 125 354 125 338 125 325 129 313 142 300 154 292 171 292 187 292 204 296 221 308 233L563 492 304 771C292 783 288 800 288 817 288 833 296 850 308 863 321 871 338 875 354 875 371 875 388 867 400 854L696 533Z" />
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════
   COMPONENT
   ══════════════════════════════════════════════════════════════ */

export default function MoedasContent({ data }: { data: Record<string, unknown> }) {
  const cms = data as Record<string, Record<string, unknown> | undefined>;
  const heroWa = (cms.hero?.whatsappLink as string) ?? WA;
  const ctaWa = (cms.ctaFinal?.whatsappLink as string) ?? WA;

  /* ── Hero coin crossfade ── */
  const [activeCoin, setActiveCoin] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setActiveCoin((prev) => (prev + 1) % heroCoins.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  /* ── Hero rotator ── */
  const [rotatorIdx, setRotatorIdx] = useState(0);
  const [exitIdx, setExitIdx] = useState<number | null>(null);
  useEffect(() => {
    const id = setInterval(() => {
      setExitIdx(rotatorIdx);
      setRotatorIdx((prev) => (prev + 1) % rotatorWords.length);
    }, 2800);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rotatorIdx]);

  /* ── FAQ accordion ── */
  const [openFaq, setOpenFaq] = useState(0);

  /* ── Colab carousel ── */
  const [colabIdx, setColabIdx] = useState(0);
  const colabPrev = () => setColabIdx((p) => (p - 1 + colabItems.length) % colabItems.length);
  const colabNext = () => setColabIdx((p) => (p + 1) % colabItems.length);

  /* ── Depoimentos carousel ── */
  const [depIdx, setDepIdx] = useState(0);
  const depPrev = () => setDepIdx((p) => (p - 1 + depoimentos.length) % depoimentos.length);
  const depNext = () => setDepIdx((p) => (p + 1) % depoimentos.length);

  /* ── Video lightbox ── */
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const lightboxRef = useRef<HTMLVideoElement>(null);

  const openLightbox = useCallback((src: string) => {
    setLightboxSrc(src);
  }, []);

  const closeLightbox = useCallback(() => {
    if (lightboxRef.current) lightboxRef.current.pause();
    setLightboxSrc(null);
  }, []);

  useEffect(() => {
    if (lightboxSrc && lightboxRef.current) {
      lightboxRef.current.src = lightboxSrc;
      lightboxRef.current.play().catch(() => {});
    }
  }, [lightboxSrc]);

  return (
    <main className="page-trofeus-medalhas page-moedas-metal">

      {/* ══════════════════════════════════════════════════════
          1. HERO
          ══════════════════════════════════════════════════════ */}
      <header className="section section-hero tm-hero">
        <div className="wrap tm-hero__wrap">

          {/* Left column: text */}
          <div className="tm-hero__content">
            <div className="tm-hero__badge">
              <span className="tm-hero__badge-mark" aria-hidden="true">&#x1FA99;</span>
              <span className="tm-hero__badge-text">GTX SPORTS &bull; MOEDAS PERSONALIZADAS</span>
            </div>

            <h1 className="tm-hero__title">
              Reconheça as conquistas{" "}
              <span className="hero-rotator" id="heroRotator">
                {rotatorWords.map((w, i) => (
                  <span
                    key={i}
                    className={`hero-rotator__word${i === rotatorIdx ? " active" : ""}${i === exitIdx ? " exit" : ""}`}
                  >
                    {w}{" "}
                  </span>
                ))}
              </span>{" "}
              com moedas personalizadas
            </h1>

            <p className="tm-hero__subtitle">
              Moedas personalizadas em metal, produzidas com a mesma tecnologia de
              impressão digital UV e corte a laser das medalhas GTX Sports. Cada moeda
              carrega a identidade completa do seu evento, empresa ou marca, do primeiro
              ao último detalhe.
            </p>

            <div className="tm-hero__actions">
              <a href={heroWa} className="btn tm-hero__cta" target="_blank" rel="noopener">
                SOLICITE UM ORÇAMENTO AGORA
              </a>
            </div>
          </div>

          {/* Right column: coin crossfade */}
          <div className="tm-hero__media">
            <div className="tm-hero__image-frame tm-hero__coins" id="heroCoins">
              {heroCoins.map((c, i) => (
                <img
                  key={i}
                  src={`${DIR}/${c.file}`}
                  alt={c.alt}
                  className={`tm-hero__coin${i === activeCoin ? " is-active" : ""}`}
                  loading={i === 0 ? "eager" : "lazy"}
                />
              ))}
            </div>
          </div>
        </div>
      </header>


      {/* ══════════════════════════════════════════════════════
          1.5 TRUST BAR
          ══════════════════════════════════════════════════════ */}
      <div className="tm-trust">
        <div className="tm-trust__track">
          {[...heroBullets, ...heroBullets].map((b, i) => (
            <div className="tm-trust__item" key={i}>
              <span className="tm-trust__icon" aria-hidden="true">{b.icon}</span>
              <span className="tm-trust__text">{b.text}</span>
            </div>
          ))}
        </div>
      </div>


      {/* ══════════════════════════════════════════════════════
          1.7 VIDEO STRIP
          ══════════════════════════════════════════════════════ */}
      <section className="section tm-video-gal">
        <div className="wrap">
          <header className="tm-video__header anim">
            <p className="tm-video__pretitle">VEJA NA PRÁTICA</p>
            <h2 className="tm-video__title">Conheça a qualidade GTX Sports em movimento</h2>
            <p className="tm-video__subtitle">
              Moedas personalizadas de verdade, entregues para os nossos clientes.
              Veja de perto o acabamento, o brilho e o relevo direto de quem já
              recebeu a peça.
            </p>
          </header>
        </div>

        <div className="tm-video-strip">
          <div className="tm-video-strip__track-wrap" id="videoStripWrap">
            <div className="tm-video-strip__track" id="videoStripTrack">
              {[0, 1].map((set) =>
                videos.map((v, i) => (
                  <div
                    key={`${set}-${i}`}
                    className="tm-video-gal__card tm-video-gal__card--story"
                    aria-hidden={set === 1 ? true : undefined}
                  >
                    <video
                      className="tm-video-gal__video"
                      playsInline
                      muted
                      loop
                      preload="none"
                      poster={`${DIR}/videos/${v.poster}`}
                    >
                      <source src={`${DIR}/videos/${v.file}`} type="video/mp4" />
                    </video>
                    <button
                      type="button"
                      className="tm-video-gal__play"
                      aria-label={`Reproduzir vídeo — ${v.alt}`}
                      tabIndex={set === 1 ? -1 : 0}
                      onClick={() => openLightbox(`${DIR}/videos/${v.file}`)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Video lightbox */}
      {lightboxSrc !== null && (
        <div
          className="tm-video-lightbox"
          id="videoGalLightbox"
          onClick={closeLightbox}
        >
          <button type="button" className="tm-video-lightbox__close" aria-label="Fechar vídeo" onClick={closeLightbox}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
          </button>
          <video
            ref={lightboxRef}
            className="tm-video-lightbox__video"
            playsInline
            controls
            loop
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}


      {/* ══════════════════════════════════════════════════════
          2. UMA MOEDA NÃO É SÓ UM BRINDE
          ══════════════════════════════════════════════════════ */}
      <section className="section section-importancia tm-importancia">
        <div className="wrap tm-importancia__wrap">
          <div className="tm-importancia__media anim-left">
            <div className="tm-importancia__image-frame">
              <img
                src={`${DIR}/moeda-destaque.webp`}
                alt="Moeda personalizada da 13ª Brigada de Infantaria Motorizada"
                className="tm-importancia__image"
                loading="lazy"
              />
            </div>
          </div>

          <div className="tm-importancia__content anim-right">
            <h2 className="tm-importancia__title">
              Uma moeda personalizada não é só um brinde
            </h2>
            <p>
              Uma moeda personalizada fica no bolso, na estante, na carteira. Diferente
              de um troféu, ela viaja com quem a recebe, e continua contando a história
              do evento muito depois que ele termina.
            </p>
            <p>
              Seja para uma competição esportiva, uma data comemorativa da empresa ou um
              reconhecimento interno, cada moeda carrega os dois lados de uma história:
              o design que representa a marca e o motivo que a fez existir.
            </p>
            <p>
              Na GTX Sports, aplicamos na moeda a mesma estrutura de produção que já
              validamos em medalhas: impressão digital direto no metal, corte a laser
              e acabamento sem limite de complexidade.
            </p>
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════
          2.5 STRIP CARDS + CTA
          ══════════════════════════════════════════════════════ */}
      <section className="tm-strip">
        <div className="tm-strip__dark">
          <div className="wrap">
            <div className="tm-strip__cards">
              <div className="tm-strip__cards-inner">
                {stripCards.map((card, i) => (
                  <div className="tm-strip__card" key={i}>
                    <div className="tm-strip__icon">{card.icon}</div>
                    <div className="tm-strip__line" />
                    <p className="tm-strip__text">{card.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="tm-strip__white">
          <div className="wrap tm-strip__cta-wrap">
            <a href={heroWa} target="_blank" rel="noopener" className="tm-strip__btn tm-strip__btn--sm">
              SOLICITE UM ORÇAMENTO AGORA
            </a>
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════
          3.5 BRINDE INSTITUCIONAL (callout display)
          ══════════════════════════════════════════════════════ */}
      <section className="section tm-trofeu-display">
        <div className="tm-trofeu-display__watermark" aria-hidden="true">GTX</div>
        <div className="wrap">
          <header className="tm-trofeu-display__header anim">
            <h2 className="tm-trofeu-display__title">
              Veja os detalhes da nossa <br />moeda personalizada
            </h2>
            <p className="tm-trofeu-display__subtitle">
              Além de eventos esportivos, a moeda personalizada virou um dos brindes mais usados por
              empresas: aniversário de fundação, datas comemorativas, reconhecimento de equipe ou
              presente para cliente.
            </p>
          </header>

          <div className="tm-trofeu-display__stage">
            {/* Left callouts */}
            <div className="tm-trofeu-display__side tm-trofeu-display__side--left">
              <div className="tm-trofeu-display__callout tm-trofeu-display__callout--tl">
                <div className="tm-trofeu-display__box">{callouts.tl}</div>
              </div>
              <div className="tm-trofeu-display__callout tm-trofeu-display__callout--bl">
                <div className="tm-trofeu-display__box">{callouts.bl}</div>
              </div>
            </div>

            {/* Center image */}
            <div className="tm-trofeu-display__center">
              <img
                src={`${DIR}/port-5.webp`}
                alt="Moeda personalizada comemorativa GTX Sports"
                className="tm-trofeu-display__trophy-img"
                loading="lazy"
              />
            </div>

            {/* Right callouts */}
            <div className="tm-trofeu-display__side tm-trofeu-display__side--right">
              <div className="tm-trofeu-display__callout tm-trofeu-display__callout--tr">
                <div className="tm-trofeu-display__box">{callouts.tr}</div>
              </div>
              <div className="tm-trofeu-display__callout tm-trofeu-display__callout--br">
                <div className="tm-trofeu-display__box">{callouts.br}</div>
              </div>
            </div>

            {/* Mobile callouts (rendered as simple list) */}
            <div className="tm-trofeu-display__mobile">
              {Object.entries(callouts).map(([pos, texto]) => (
                <div key={pos} className={`tm-trofeu-display__callout tm-trofeu-display__callout--${pos}`}>
                  <div className="tm-trofeu-display__box">{texto}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="tm-trofeu-display__dark-curve" aria-hidden="true" />
      </section>


      <div className="bg-azul-escuro-image">

        {/* ══════════════════════════════════════════════════════
            5. COMO TRABALHAMOS
            ══════════════════════════════════════════════════════ */}
        <section className="section tm-como-trabalhamos">
          <div className="wrap">
            <h2 className="tm-como-trabalhamos__title">Como Trabalhamos:</h2>

            <div className="tm-como-trabalhamos__grid">
              <div className="tm-como-trabalhamos__top">
                {comoTrabalhamos.slice(0, 2).map((c, i) => (
                  <div className="tm-como-trabalhamos__card" key={i}>
                    <img
                      src={`${DIR}/${c.img}`}
                      alt={c.alt}
                      className="tm-como-trabalhamos__img"
                      loading="lazy"
                    />
                    <div className="tm-como-trabalhamos__overlay">
                      <p><strong>{c.strong}</strong>{c.resto}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="tm-como-trabalhamos__bottom">
                {comoTrabalhamos.slice(2, 4).map((c, i) => (
                  <div className="tm-como-trabalhamos__card" key={i}>
                    <img
                      src={`${DIR}/${c.img}`}
                      alt={c.alt}
                      className="tm-como-trabalhamos__img"
                      loading="lazy"
                    />
                    <div className="tm-como-trabalhamos__overlay">
                      <p><strong>{c.strong}</strong>{c.resto}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="tm-como-trabalhamos__cta">
              <a href={heroWa} target="_blank" rel="noopener" className="tm-como-trabalhamos__btn">
                ENTRE EM CONTATO AGORA
              </a>
            </div>
          </div>
        </section>


        {/* ══════════════════════════════════════════════════════
            1.9 MOEDAS PARA COLABORADORES
            ══════════════════════════════════════════════════════ */}
        <section className="section tm-video-gal">
          <div className="wrap">
            <header className="tm-video__header anim">
              <p className="tm-video__pretitle">Reconhecimento interno</p>
              <h2 className="tm-video__title">
                Crie moedas de reconhecimento com nome <br />dos seus colaboradores
              </h2>
              <p className="tm-video__subtitle">
                Metas batidas, destaques do mês, tempo de casa: crie moedas únicas para reconhecer
                seu time, com a personalização do nome do seu colaborador
              </p>
            </header>

            <div className="tm-video-gal__row">
              <button className="tm-port8__arrow" aria-label="Anterior" onClick={colabPrev}>
                <ChevronLeft />
              </button>
              <div className="tm-video-gal__carousel-wrap">
                <div
                  className="tm-video-gal__carousel-track"
                  style={{ transform: `translateX(-${colabIdx * (100 / 3)}%)` }}
                >
                  {colabItems.map((item, i) => (
                    <div className="tm-video-gal__carousel-slide" key={i}>
                      <div className="tm-video-gal__card">
                        {item.type === "video" ? (
                          <>
                            <video
                              className="tm-video-gal__video"
                              playsInline
                              muted
                              loop
                              preload="none"
                              poster={`${DIR}/colaboradores/${item.poster}`}
                            >
                              <source src={`${DIR}/colaboradores/${item.file}`} type="video/mp4" />
                            </video>
                            <button
                              type="button"
                              className="tm-video-gal__play"
                              aria-label={`Reproduzir vídeo — ${item.alt}`}
                              onClick={() => openLightbox(`${DIR}/colaboradores/${item.file}`)}
                            >
                              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                            </button>
                          </>
                        ) : (
                          <img
                            className="tm-video-gal__video"
                            src={`${DIR}/colaboradores/${item.file}`}
                            alt={item.alt}
                            loading="lazy"
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <button className="tm-port8__arrow" aria-label="Próximo" onClick={colabNext}>
                <ChevronRight />
              </button>
            </div>

            <div className="tm-coin-types__cta-wrap">
              <a href={heroWa} className="tm-port8__cta-btn" target="_blank" rel="noopener">
                QUERO PREMIAR MINHA EQUIPE
              </a>
            </div>
          </div>
        </section>


        {/* ══════════════════════════════════════════════════════
            PROVA SOCIAL — LOGOS + DEPOIMENTOS
            ══════════════════════════════════════════════════════ */}
        <section className="section tm-prova">
          <div className="wrap tm-prova__header">
            <p className="tm-prova__eyebrow">Não somos nós que estamos falando</p>
            <h2 className="tm-prova__title">
              Quem confia e o que dizem sobre a <strong>GTX Sports</strong>
            </h2>
          </div>

          {/* Logo strip */}
          <div className="tm-prova__logos">
            <span className="tm-prova__logos-fade tm-prova__logos-fade--left" aria-hidden="true" />
            <span className="tm-prova__logos-fade tm-prova__logos-fade--right" aria-hidden="true" />
            <div className="tm-clientes__track-wrap" id="tmClientesWrap">
              <div className="tm-clientes__track" id="tmClientesTrack">
                {[0, 1].map((set) =>
                  Array.from({ length: 18 }, (_, i) => i + 1).map((n) => (
                    <img
                      key={`${set}-${n}`}
                      src={`${SHARED}/empresas-eventos-${n}.webp`}
                      alt={set === 0 ? `Logo ${n}` : ""}
                      className="tm-clientes__logo"
                      loading="lazy"
                      aria-hidden={set === 1 ? true : undefined}
                    />
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Depoimentos carousel */}
          <div className="wrap tm-prova__carousel">
            <div className="tm-prova__swiper-wrap">
              {depoimentos.map((d, i) => (
                <article
                  key={i}
                  className="tm-prova__card"
                  style={{ display: i === depIdx ? "block" : "none" }}
                >
                  <span className="tm-prova__quote-mark" aria-hidden="true">&ldquo;</span>
                  <p className="tm-prova__text">{d.texto}</p>
                  <div className="tm-prova__author">
                    <strong className="tm-prova__name">{d.nome}</strong>
                    <span className="tm-prova__who">{d.quem}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="tm-prova__nav">
              <button className="tm-prova__prev" aria-label="Anterior" onClick={depPrev}>
                <ChevronLeft />
              </button>
              <button className="tm-prova__next" aria-label="Próximo" onClick={depNext}>
                <ChevronRight />
              </button>
            </div>
          </div>
        </section>

      </div>{/* /bg-azul-escuro-image */}


      <div className="bg-blue-dark-linear">

        {/* ══════════════════════════════════════════════════════
            10. GARANTIA E QUALIDADE
            ══════════════════════════════════════════════════════ */}
        <section className="section section-garantia tm-garantia">
          <video
            className="tm-garantia__video"
            autoPlay
            muted
            loop
            playsInline
            poster={`${SHARED}/garantia.webp`}
          >
            <source src="https://gtxsports.com.br/wp-content/uploads/2026/04/filme-otimizado.mp4" type="video/mp4" />
          </video>
          <div className="tm-garantia__overlay" aria-hidden="true" />

          <div className="tm-garantia__inner">
            <div className="tm-garantia__lead anim">
              <p className="tm-garantia__pretitle">GARANTIA E QUALIDADE</p>
              <h2 className="tm-garantia__title">
                Mais de 15 anos criando<br />
                <span className="tm-garantia__title-grad">moedas personalizadas</span><br />
                para todo o Brasil.
              </h2>
              <p className="tm-garantia__intro">
                <strong>Cuidamos de cada pedido do começo ao fim:</strong> você fala direto com
                quem produz, aprova a arte antes de tudo e recebe a moeda pronta
                no prazo combinado.
              </p>
              <a href={heroWa} className="btn tm-garantia__cta" target="_blank" rel="noopener">
                FALAR COM UM ESPECIALISTA
              </a>
            </div>
          </div>
        </section>


        {/* ══════════════════════════════════════════════════════
            11. FAQ
            ══════════════════════════════════════════════════════ */}
        <section className="faq-sec" id="moedas-faq">
          <div className="wrap">
            <div className="faq-wrap">
              <div className="faq-left">
                <div className="sh-tag">FAQ</div>
                <h2 className="faq-left-ttl">Perguntas frequentes</h2>
                <p className="faq-left-desc">
                  Tire suas dúvidas sobre moedas personalizadas. Se ficar qualquer pergunta,
                  fale com nosso time pelo WhatsApp.
                </p>
                <a href={heroWa} className="btn-green" target="_blank" rel="noopener">
                  Falar com a GTX
                </a>
              </div>
              <div className="faq-list">
                {faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className={`faq-item${idx === openFaq ? " open" : ""}`}
                    onClick={() => setOpenFaq(idx === openFaq ? -1 : idx)}
                  >
                    <div className="faq-q">
                      <span className="faq-num">{String(idx + 1).padStart(2, "0")}</span>
                      {faq.q}
                      <div className="faq-arrow">
                        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M2 4l4 4 4-4" />
                        </svg>
                      </div>
                    </div>
                    <div className="faq-a">{faq.a}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      </div>{/* /bg-blue-dark-linear */}

    </main>
  );
}
