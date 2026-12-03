"use client";

import { useState, useEffect, useCallback } from "react";

/* ── WhatsApp ── */
const WA_BASE = "https://wa.me/556596021407";
const WA_ORCAMENTO_DEFAULT =
  WA_BASE +
  "?text=" +
  encodeURIComponent(
    "Olá, vim pela página de comunicação visual em tecido e quero um orçamento"
  );
const WA_ORCAMENTO_FINAL_DEFAULT =
  "https://wa.me/5565996021407?text=" +
  encodeURIComponent(
    "Olá, vim pela página de comunicação visual em tecido e quero fazer um orçamento"
  );

/* ── SVG do WhatsApp reutilizado nos CTAs ── */
const WaSvg = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.374 0 0 5.373 0 12c0 2.127.555 4.135 1.527 5.876L.057 23.998l6.304-1.654A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.656-.514-5.18-1.41l-.37-.22-3.744.98.997-3.648-.24-.376A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

/* ── HERO — banners rotativos ── */
const heroBanners = [
  "/img/assets/comunicacao-visual/novos/banner-01.jpg",
  "/img/assets/comunicacao-visual/novos/banner-02.jpg",
  "/img/assets/comunicacao-visual/novos/banner-03.jpg",
  "/img/assets/comunicacao-visual/novos/banner-05.jpg",
  "/img/assets/comunicacao-visual/novos/banner-07.jpg",
  "/img/assets/comunicacao-visual/novos/banner-08.png",
];

/* ── SEÇÃO 2 — Benefícios rápidos ── */
const beneficios = [
  {
    t: "Mais leve que lona",
    d: "Fácil de transportar, montar e armazenar.",
    icon: '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><path d="M16 8L2 22"/><path d="M17.5 15H9"/>',
  },
  {
    t: "Não amassa fácil",
    d: "Pode ser dobrado sem perder a apresentação.",
    icon: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',
  },
  {
    t: "Cores vivas e vibrantes",
    d: "Impressão digital com alto impacto visual.",
    icon: '<circle cx="13.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="10.5" r="2.5"/><circle cx="8.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="12.5" r="2.5"/><path d="M12 2a10 10 0 0 0 0 20 2 2 0 0 0 2-2v-2a2 2 0 0 1 2-2h2a2 2 0 0 0 2-2 10 10 0 0 0-10-10z"/>',
  },
  {
    t: "Pode ser lavado",
    d: "Mais praticidade para reutilizar em vários eventos.",
    icon: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
  },
];

/* ── SEÇÃO DOR — Por que a lona te decepciona ── */
const dores = [
  {
    t: "Chega vincada",
    d: "Lona dobrada por dias mantém marcas que não saem nem com calor.",
    icon: '<path d="M3 6c4 4 14 4 18 0v12c-4 4-14 4-18 0V6z"/><path d="M3 12c4 4 14 4 18 0"/>',
  },
  {
    t: "Brilho artificial",
    d: "Reflete luz de forma irregular e estraga foto de evento.",
    icon: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  },
  {
    t: "Logística pesada",
    d: "Tubo grande, frete caro, difícil de transportar pra qualquer canto.",
    icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/>',
  },
];

/* ── SEÇÃO 4 — O que produzimos ── */
const produtos = [
  {
    nome: "Bandeiras e bandeirões",
    desc: "Para empresas, eventos esportivos, campanhas, fachadas e ativações.",
    img: "/img/assets/comunicacao-visual/bandeiras.png",
  },
  {
    nome: "Backdrops e painéis",
    desc: "Perfeitos para fotos, recepções, palcos e espaços instagramáveis.",
    img: "/img/assets/comunicacao-visual/backdrops.jpeg",
  },
  {
    nome: "Comunicação para feiras",
    desc: "Testeiras, fundos de stand, displays em tecido e materiais leves.",
    img: "/img/assets/comunicacao-visual/comunicacao-para-feiras.png",
  },
  {
    nome: "Festas e shows",
    desc: "Cenografia, decoração visual, sinalização e ambientação personalizada.",
    img: "/img/assets/comunicacao-visual/festas-show.png",
  },
  {
    nome: "Eventos esportivos",
    desc: "Pórticos, gradis, áreas de premiação, tendas e comunicação de patrocinadores.",
    img: "/img/assets/comunicacao-visual/eventos.png",
  },
];

/* ── SEÇÃO 5 — Por que escolher tecido ── */
const motivos = [
  {
    t: "Transporte fácil",
    d: "O material pode ser dobrado e levado com muito mais praticidade.",
    icon: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  },
  {
    t: "Acabamento elegante",
    d: "O tecido tem caimento mais bonito e aparência mais sofisticada.",
    icon: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>',
  },
  {
    t: "Reutilizável",
    d: "Ideal para marcas que participam de vários eventos ao longo do ano.",
    icon: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
  },
  {
    t: "Impressão de alto impacto",
    d: "Cores fortes, vivas e vibrantes para destacar sua identidade visual.",
    icon: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
  },
  {
    t: "Fácil de guardar",
    d: "Ocupa menos espaço que materiais rígidos ou lonas enroladas.",
    icon: '<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>',
  },
];

/* ── SEÇÃO 6 — Segmentos atendidos ── */
const segmentos = [
  { nome: "Feiras e exposições", icon: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>' },
  { nome: "Shows e festivais", icon: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>' },
  { nome: "Corridas e eventos esportivos", icon: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>' },
  { nome: "Empresas e campanhas promocionais", icon: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>' },
  { nome: "Festas e formaturas", icon: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1 2.7 3 6 3s6-2 6-3v-5"/>' },
  { nome: "Lojas e pontos de venda", icon: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>' },
  { nome: "Prefeituras, secretarias e instituições", icon: '<line x1="3" y1="21" x2="21" y2="21"/><path d="M4 21V10l8-5 8 5v11"/><line x1="9" y1="21" x2="9" y2="13"/><line x1="15" y1="21" x2="15" y2="13"/>' },
  { nome: "Stands, tendas e ativações de marca", icon: '<path d="M3 20l9-16 9 16"/><path d="M12 4v16"/><path d="M3 20l9-6 9 6"/>' },
];

/* ── SEÇÃO 7 — Como funciona ── */
const processo = [
  { icon: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>', t: "Envie sua ideia", d: "Você envia medidas, logo, referências e o tipo de evento." },
  { icon: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>', t: "Criamos o layout", d: "Nossa equipe prepara a arte com foco em impacto visual e leitura." },
  { icon: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>', t: "Você aprova", d: "Antes da produção, você confere todos os detalhes." },
  { icon: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>', t: "Produzimos e entregamos", d: "Impressão em tecido com acabamento conforme a necessidade do projeto." },
];

/* ── Comparativo — Tecido GTX vs Lona ── */
const comparativo = [
  { crit: "Acabamento", lona: "Brilho plástico irregular", gtx: "Premium fosco, visual editorial" },
  { crit: "Vincos e dobras", lona: "Marcas permanentes", gtx: "Não vinca, abre liso" },
  { crit: "Transporte", lona: "Tubo rígido, frete caro", gtx: "Dobra e cabe em caixa pequena" },
  { crit: "Peso", lona: "Pesado", gtx: "Leve" },
  { crit: "Cores", lona: "Saturação artificial", gtx: "Sublimação HD sem limite de cores" },
  { crit: "Reuso", lona: "Difícil rearmar", gtx: "Lava, dobra e usa de novo" },
  { crit: "Aparência em foto", lona: "Reflete e atrapalha", gtx: "Absorve luz, valoriza imagem" },
  { crit: "Durabilidade", lona: "Trinca com dobras", gtx: "Tecido resistente, longa vida" },
];

/* ── Autoridade — números ── */
const autNums = [
  { num: "+15", lbl: "Anos de fábrica têxtil" },
  { num: "+1.000", lbl: "Clientes atendidos" },
  { num: "100%", lbl: "Impressão digital sublimada" },
  { num: "Brasil", lbl: "Entrega para todos os estados" },
];

/* ── Depoimentos ── */
const depoimentos = [
  { texto: "Material de excelência, fiquei extremamente satisfeito com a qualidade entregue.", nome: "Personal", meta: "Cliente GTX" },
  { texto: "Empresa top demais, sempre melhor do que eu esperava. Profissionalismo do atendimento à entrega.", nome: "Alonsio", meta: "Cliente GTX" },
  { texto: "Atendimento espetacular, pessoas educadas e atenciosas. Recomendo sempre.", nome: "Leandro", meta: "Cliente GTX" },
];

/* ── SEÇÃO — Nossos projetos (vídeos) ── */
const projVideoBase = "https://gtxsports.com.br/wp-content/uploads/2026/06/";
const projVideoTotal = 8;
const projetosBase = Array.from({ length: projVideoTotal }, (_, i) => ({
  video: `${projVideoBase}Case-${i + 1}.mp4`,
}));
const projetos = [...projetosBase];
if (projetos.length % 4 !== 0) {
  const faltam = 4 - (projetos.length % 4);
  for (let i = 0; i < faltam; i++) {
    projetos.push(projetosBase[i]);
  }
}

/* ── FAQ ── */
const faqs = [
  { q: "O tecido substitui a lona?", a: "Em muitos casos, sim. Ele é mais leve, fácil de transportar, pode ser dobrado e oferece um acabamento visual mais sofisticado." },
  { q: "Pode lavar?", a: "Sim, dependendo do tipo de tecido e acabamento. Nossa equipe orienta o cuidado ideal para cada projeto." },
  { q: "O tecido amassa?", a: "Ele é muito mais prático para transporte e armazenamento, podendo ser dobrado com facilidade." },
  { q: "Quais tipos de eventos vocês atendem?", a: "Feiras, shows, festas, corridas, eventos corporativos, esportivos, ativações de marca e muito mais." },
  { q: "Vocês criam a arte?", a: "Sim. A equipe GTX pode desenvolver o layout com base na identidade visual da sua marca." },
];

/* ================================================================
   COMPONENT
   ================================================================ */
export default function ComunicacaoVisualContent({ data }: { data: Record<string, unknown> }) {
  const cms = data as Record<string, Record<string, unknown> | undefined>;
  const WA_ORCAMENTO = (cms.hero?.whatsappLink as string) ?? WA_ORCAMENTO_DEFAULT;
  const WA_ORCAMENTO_FINAL = (cms.ctaFinal?.whatsappLink as string) ?? WA_ORCAMENTO_FINAL_DEFAULT;

  /* ── Hero slide rotation ── */
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (heroBanners.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  /* ── FAQ accordion ── */
  const [openFaq, setOpenFaq] = useState(0);
  const toggleFaq = useCallback((idx: number) => {
    setOpenFaq((prev) => (prev === idx ? -1 : idx));
  }, []);

  /* ── Products carousel (simple) ── */
  const maxProdIdx = Math.max(0, produtos.length - 3);
  const [prodIndex, setProdIndex] = useState(0);
  const prodPrev = useCallback(() => {
    setProdIndex((prev) => (prev <= 0 ? maxProdIdx : prev - 1));
  }, [maxProdIdx]);
  const prodNext = useCallback(() => {
    setProdIndex((prev) => (prev >= maxProdIdx ? 0 : prev + 1));
  }, [maxProdIdx]);

  return (
    <main className="page-cv-tecido">
      {/* SEÇÃO 1 — HERO */}
      <header className="cv-hero">
        <div className="cv-hero__media" id="cvHeroSlides">
          {heroBanners.map((src, i) => (
            <img
              key={src}
              className={`cv-hero__slide${i === activeSlide ? " is-active" : ""}`}
              src={src}
              alt="Comunicação visual em tecido — GTX"
              {...(i > 0 ? { loading: "lazy" as const } : {})}
            />
          ))}
        </div>

        <div className="wrap">
          <div className="cv-hero__inner">
            <div className="cv-hero__tag">
              <span className="cv-hero__dot"></span>Substitua a lona
            </div>

            <h1 className="cv-hero__title">
              Comunicação visual em <span>tecido</span> para eventos, feiras,
              festas e grandes marcas
            </h1>

            <p className="cv-hero__desc">
              Bandeiras, bandeirões, painéis, testeiras, backdrops e estruturas
              visuais impressas em tecidos leves, vibrantes e muito mais
              versáteis que a lona.
            </p>

            <div className="cv-hero__actions">
              <a href={WA_ORCAMENTO} className="btn-green" target="_blank" rel="noopener">
                <WaSvg />
                Quero um orçamento
              </a>
              <a href="#cv-produtos" className="btn-outline-w">
                Ver possibilidades
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </a>
            </div>

            <p className="cv-hero__seal">
              Fábrica têxtil em Mato Grosso · Entrega para todo o Brasil
            </p>
          </div>
        </div>
      </header>

      {/* SEÇÃO 2 — FAIXA DE BENEFÍCIOS RÁPIDOS */}
      <section className="cv-bene">
        <div className="wrap">
          <div className="cv-bene__grid">
            {beneficios.map((b, i) => (
              <article key={i} className={`cv-bene__item anim${i ? ` anim-delay-${i}` : ""}`}>
                <span className="cv-bene__ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: b.icon }} />
                </span>
                <h3>{b.t}</h3>
                <p>{b.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO — DOR */}
      <section className="cv-dor">
        <div className="wrap">
          <div className="cv-head anim">
            <div className="sh-tag">Por que trocar</div>
            <h2 className="cv-h2">Você já <span>passou por isso?</span></h2>
          </div>
          <div className="cv-dor__grid">
            {dores.map((dor, i) => (
              <article key={i} className={`cv-dor__card anim${i ? ` anim-delay-${i}` : ""}`}>
                <span className="cv-dor__ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: dor.icon }} />
                </span>
                <h3>{dor.t}</h3>
                <p>{dor.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 3 — O TECIDO MUDOU A COMUNICAÇÃO VISUAL */}
      <section className="cv-vers">
        <div className="wrap">
          <div className="cv-vers__grid">
            <div className="cv-vers__txt anim-left">
              <div className="sh-tag">O tecido mudou tudo</div>
              <h2 className="cv-h2">Muito mais versátil que a <span>lona tradicional</span></h2>
              <p>
                A comunicação visual em tecido é ideal para quem precisa de
                impacto, praticidade e acabamento premium. Além de ser mais leve
                e fácil de transportar, o tecido pode ser dobrado, ocupa menos
                espaço, tem excelente caimento e entrega cores muito mais vivas
                para destacar sua marca em qualquer ambiente.
              </p>
              <a href={WA_ORCAMENTO} className="btn-green" target="_blank" rel="noopener">
                <WaSvg />
                Fale com a gente no WhatsApp
              </a>
            </div>
            <figure className="cv-vers__img anim-right">
              <iframe
                src="https://www.youtube.com/embed/BcNOl7WnPTI?autoplay=1&amp;mute=1&amp;loop=1&amp;playlist=BcNOl7WnPTI&amp;playsinline=1&amp;rel=0"
                title="Backdrop em tecido GTX"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </figure>
          </div>
        </div>
      </section>

      {/* SEÇÃO 3.5 — O TECIDO NO SEU EVENTO (invertida) */}
      <section className="cv-vers cv-vers--alt">
        <div className="wrap">
          <div className="cv-vers__grid">
            <figure className="cv-vers__img anim-left">
              <iframe
                src="https://www.youtube.com/embed/00OFJIKKc1Y?autoplay=1&amp;mute=1&amp;loop=1&amp;playlist=00OFJIKKc1Y&amp;playsinline=1&amp;rel=0"
                title="Comunicação visual em tecido GTX em eventos"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </figure>
            <div className="cv-vers__txt anim-right">
              <div className="sh-tag">Comunicação que impacta</div>
              <h2 className="cv-h2">Quer entender como o tecido pode estar no{" "}<span>seu evento?</span></h2>
              <p>
                Backdrops, totens, balcões e painéis em tecido transformam
                qualquer espaço em uma experiência de marca. São fáceis de
                montar, leves para transportar e entregam cores vibrantes que
                chamam atenção em feiras, ativações, estandes e eventos
                corporativos. Veja no vídeo como a comunicação visual da GTX
                impacta de verdade.
              </p>
              <a href={WA_ORCAMENTO} className="btn-green" target="_blank" rel="noopener">
                <WaSvg />
                Quero levar para o meu evento
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO — COMPARATIVO */}
      <section className="cv-comp">
        <div className="wrap">
          <div className="cv-head anim">
            <div className="sh-tag">Comparativo</div>
            <h2 className="cv-h2">Tecido GTX vs Lona: a <span>diferença em cada detalhe</span></h2>
            <p className="cv-sub">Mesma arte. Resultado completamente diferente.</p>
          </div>

          <div className="cv-comp__table anim">
            <div className="cv-comp__row cv-comp__row--head">
              <div className="cv-comp__cell cv-comp__cell--crit">Critério</div>
              <div className="cv-comp__cell cv-comp__cell--lona">Lona</div>
              <div className="cv-comp__cell cv-comp__cell--gtx">Tecido GTX</div>
            </div>
            {comparativo.map((row, i) => (
              <div key={i} className="cv-comp__row">
                <div className="cv-comp__cell cv-comp__cell--crit">{row.crit}</div>
                <div className="cv-comp__cell cv-comp__cell--lona">
                  <span className="cv-comp__x" aria-hidden="true">✕</span>
                  {row.lona}
                </div>
                <div className="cv-comp__cell cv-comp__cell--gtx">
                  <span className="cv-comp__check" aria-hidden="true">✓</span>
                  {row.gtx}
                </div>
              </div>
            ))}
          </div>

          <div className="cv-comp__cta anim">
            <a href={WA_ORCAMENTO} className="btn-green" target="_blank" rel="noopener">
              <WaSvg />
              Quero meu material em tecido
            </a>
          </div>
        </div>
      </section>

      {/* SEÇÃO — NOSSOS PROJETOS */}
      <section className="cv-proj">
        <div className="wrap">
          <div className="cv-proj__head anim">
            <div className="sh-tag sh-tag-w">Portfólio</div>
            <h2 className="cv-proj__title">Nossos <span>projetos</span></h2>
            <p className="cv-proj__sub">
              Conheça alguns dos projetos em comunicação visual em tecido que a
              GTX entregou para marcas e eventos em todo o Brasil.
            </p>
          </div>
        </div>

        <div className="cv-proj__grid">
          {projetos.map((pj, i) => (
            <figure key={i} className={`cv-proj__card anim${i % 4 ? ` anim-delay-${i % 4}` : ""}`}>
              <video src={pj.video} autoPlay muted loop playsInline preload="metadata"></video>
            </figure>
          ))}
        </div>
      </section>

      {/* SEÇÃO 4 — O QUE PRODUZIMOS */}
      <section className="cv-prod" id="cv-produtos">
        <div className="wrap">
          <div className="cv-head anim">
            <div className="sh-tag">O que produzimos</div>
            <h2 className="cv-h2">Soluções para todos os <span>tipos de eventos</span></h2>
          </div>

          <div className="cv-prod__carousel swiper cv-prod-swiper">
            <div
              className="swiper-wrapper"
              style={{
                transform: `translateX(-${prodIndex * (100 / 3)}%)`,
                transition: "transform 0.4s ease",
              }}
            >
              {produtos.map((p, i) => (
                <article key={i} className="cv-prod__card swiper-slide">
                  <div className="cv-prod__img">
                    <img src={p.img} alt={p.nome} loading="lazy" />
                  </div>
                  <div className="cv-prod__body">
                    <h3>{p.nome}</h3>
                    <p>{p.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="cv-prod__nav">
            <button type="button" className="cv-prod__arrow" id="cvProdPrev" aria-label="Produto anterior" onClick={prodPrev}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button type="button" className="cv-prod__arrow" id="cvProdNext" aria-label="Próximo produto" onClick={prodNext}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* SEÇÃO 5 — POR QUE ESCOLHER TECIDO? */}
      <section className="cv-why">
        <div className="wrap">
          <div className="cv-head anim">
            <div className="sh-tag">Por que tecido?</div>
            <h2 className="cv-h2">Visual premium com <span>praticidade real</span></h2>
          </div>

          <div className="cv-why__grid">
            {motivos.map((m, i) => (
              <article key={i} className={`cv-why__card anim${i % 3 ? ` anim-delay-${i % 3}` : ""}`}>
                <span className="cv-why__ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: m.icon }} />
                </span>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 6 — SEGMENTOS ATENDIDOS */}
      <section className="cv-seg">
        <div className="wrap">
          <div className="cv-head anim">
            <div className="sh-tag">Segmentos atendidos</div>
            <h2 className="cv-h2">Para marcas, eventos e negócios que{" "}<span>precisam aparecer</span></h2>
          </div>
        </div>

        <div className="cv-seg__marquee anim">
          {(["right", "left"] as const).map((dir) => (
            <div key={dir} className={`cv-seg__row cv-seg__row--${dir}`}>
              <div className="cv-seg__track">
                {[...segmentos, ...segmentos].map((seg, j) => (
                  <div key={j} className="cv-seg__item" {...(j >= segmentos.length ? { "aria-hidden": "true" as const } : {})}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: seg.icon }} />
                    <span>{seg.nome}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SEÇÃO 7 — COMO FUNCIONA */}
      <section className="process-sec" id="cv-processo">
        <div className="wrap">
          <div className="process-card">
            <div className="process-top">
              <div className="sh-tag" style={{ textAlign: "left" }}>Como funciona</div>
              <h2>Do layout à entrega, tudo <br /> com{" "}<span>suporte da GTX</span></h2>
            </div>

            <div className="process-steps">
              {processo.map((step, i) => (
                <div key={i} className="process-step">
                  <div className="process-step-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: step.icon }} />
                  </div>
                  <div className="process-step-label">{step.t}</div>
                  <p className="process-step-desc">{step.d}</p>
                </div>
              ))}
            </div>

            <div className="process-cta">
              <a href={WA_ORCAMENTO} className="btn-green" target="_blank" rel="noopener">
                <WaSvg />
                Começar meu orçamento agora
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 8 — PROVA VISUAL */}
      <section className="cv-gal">
        <div className="wrap">
          <div className="cv-head anim">
            <div className="sh-tag">Prova visual</div>
            <h2 className="cv-h2">Veja como o tecido <span>transforma qualquer ambiente</span></h2>
          </div>

          <div
            className="instagram-feed-placeholder"
            style={{ minHeight: 200, display: "flex", alignItems: "center", justifyContent: "center", color: "#999", fontSize: 14, border: "1px dashed #ddd", borderRadius: 12, margin: "24px 0" }}
          />

          <div style={{ textAlign: "center", marginTop: 24 }}>
            <a href="https://www.instagram.com/gtxsports/" className="btn-blue" target="_blank" rel="noopener">
              Ver mais no Instagram
            </a>
          </div>
        </div>
      </section>

      {/* SEÇÃO — AUTORIDADE */}
      <section className="cv-aut">
        <div className="wrap">
          <div className="cv-aut__head anim">
            <div className="sh-tag sh-tag-w">Por que GTX</div>
            <h2 className="cv-aut__title">Por que escolher a <span>GTX</span></h2>
            <p className="cv-aut__sub">Não somos gráfica. Somos fábrica têxtil há mais de 15 anos.</p>
          </div>

          <div className="cv-aut__nums">
            {autNums.map((n, i) => (
              <div key={i} className={`cv-aut__num anim${i ? ` anim-delay-${i}` : ""}`}>
                <div className="cv-aut__num-big">{n.num}</div>
                <div className="cv-aut__num-lbl">{n.lbl}</div>
              </div>
            ))}
          </div>

          <div className="cv-aut__deps">
            {depoimentos.map((d, i) => (
              <article key={i} className={`cv-aut__dep anim${i ? ` anim-delay-${i}` : ""}`}>
                <div className="cv-aut__stars" aria-hidden="true">★★★★★</div>
                <p>{d.texto}</p>
                <div className="cv-aut__dep-by">
                  <span className="cv-aut__avatar">{d.nome.charAt(0)}</span>
                  <span className="cv-aut__dep-id">
                    <strong>{d.nome}</strong>
                    <small>{d.meta}</small>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 9 — CTA FINAL */}
      <section className="cv-fcta">
        <div className="cv-fcta__content anim">
          <h2 className="cv-fcta__title">Pronto para <span>substituir a lona?</span></h2>
          <p className="cv-fcta__desc">
            Faça seu orçamento agora pelo WhatsApp. Resposta em minutos no
            horário comercial.
          </p>
          <a href={WA_ORCAMENTO_FINAL} className="btn-green cv-fcta__btn" target="_blank" rel="noopener">
            <WaSvg />
            Falar com a GTX no WhatsApp
          </a>
          <p className="cv-fcta__seal">
            Atendimento Seg-Sex 8h às 18h · Sáb 8h às 12h
          </p>
        </div>
      </section>

      {/* SEÇÃO 10 — FAQ */}
      <section className="faq-sec" id="cv-faq">
        <div className="wrap">
          <div className="faq-wrap">
            <div className="faq-left">
              <div className="sh-tag">FAQ</div>
              <h2 className="faq-left-ttl">Perguntas frequentes</h2>
              <p className="faq-left-desc">
                Tire suas dúvidas sobre comunicação visual em tecido. Se ficar
                qualquer pergunta, fale com nosso time pelo WhatsApp.
              </p>
              <a href={WA_ORCAMENTO} className="btn-green" target="_blank" rel="noopener">
                Falar com a GTX
              </a>
            </div>
            <div className="faq-list">
              {faqs.map((faq, idx) => (
                <div key={idx} className={`faq-item${openFaq === idx ? " open" : ""}`} onClick={() => toggleFaq(idx)}>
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
    </main>
  );
}
