"use client";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import { waWithMessage } from "@/lib/whatsapp";

/* ── WhatsApp CTA link (all buttons) ── */
const WA_LINK =
  "https://wa.me/556596021407?text=Ol%C3%A1%2C%20vim%20pela%20p%C3%A1gina%20de%20bandeiras%2C%20bandeir%C3%B5es%20e%20faixas%20e%20quero%20um%20or%C3%A7amento";

const IMG = "/img/assets/bandeiras";

/* ── Reusable WhatsApp SVG icon ── */
function WaIcon() {
  return (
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
}

/* ══════════════════════════════════════════════════════════════
   DATA — copied verbatim from the WordPress PHP template
   ══════════════════════════════════════════════════════════════ */

const heroSlides = [
  `${IMG}/banner-01.jpeg`,
  `${IMG}/banner-02.jpeg`,
  `${IMG}/banner-03.jpeg`,
];

const beneficios = [
  {
    t: "Alto impacto visual",
    d: "Chamam atenção de longe e destacam sua marca em qualquer lugar.",
    icon: (
      <>
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </>
    ),
  },
  {
    t: "Cores vivas e vibrantes",
    d: "Impressão digital sublimada com alto poder de destaque.",
    icon: (
      <>
        <circle cx="13.5" cy="6.5" r="2.5" />
        <circle cx="17.5" cy="10.5" r="2.5" />
        <circle cx="8.5" cy="7.5" r="2.5" />
        <circle cx="6.5" cy="12.5" r="2.5" />
        <path d="M12 2a10 10 0 0 0 0 20 2 2 0 0 0 2-2v-2a2 2 0 0 1 2-2h2a2 2 0 0 0 2-2 10 10 0 0 0-10-10z" />
      </>
    ),
  },
  {
    t: "Leves e fáceis de montar",
    d: "Simples de transportar, hastear e guardar depois do uso.",
    icon: (
      <>
        <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
        <path d="M16 8L2 22" />
        <path d="M17.5 15H9" />
      </>
    ),
  },
  {
    t: "Acabamento sob medida",
    d: "Ilhós, bainhas, mastros e tamanhos conforme o seu projeto.",
    icon: (
      <>
        <polyline points="4 7 4 4 20 4 20 7" />
        <line x1="9" y1="20" x2="15" y2="20" />
        <line x1="12" y1="4" x2="12" y2="20" />
      </>
    ),
  },
];

const instagramReelsDefault = [
  "https://www.instagram.com/reel/DaBbx2RBiWn/",
  "https://www.instagram.com/reel/DaAn5MJomJW/",
  "https://www.instagram.com/reel/DZ51nhtxQGk/",
  "https://www.instagram.com/reel/DZp5ThZo8jN/",
  "https://www.instagram.com/reel/DZXyx8oIKK1/",
  "https://www.instagram.com/reel/DZP57lPoE-Q/",
  "https://www.instagram.com/reel/DZNrXdhJah2/",
  "https://www.instagram.com/reel/DZINEyNozUD/",
];

const produtos = [
  {
    nome: "Bandeiras",
    desc: "Personalizadas para empresas, campanhas, pontos de venda e fachadas.",
    img: `${IMG}/bandeiras.jpeg`,
  },
  {
    nome: "Bandeirões",
    desc: "Gigantes para torcidas, arquibancadas, eventos e grandes ativações.",
    img: `${IMG}/bandeiroes.jpeg`,
  },
  {
    nome: "Faixas",
    desc: "Para inaugurações, promoções, homenagens, obras e comunicação rápida.",
    img: `${IMG}/faixas.jpeg`,
  },
  {
    nome: "Wind banners",
    desc: "Bandeiras verticais tipo pena, ideais para entradas de loja e eventos.",
    img: `${IMG}/wind-flags.jpeg`,
  },
  {
    nome: "Bandeiras para eventos",
    desc: "Pórticos, largadas, premiações e comunicação de patrocinadores.",
    img: `${IMG}/bandeiras-eventos.jpeg`,
  },
];

const motivos = [
  {
    t: "Visíveis de longe",
    d: "Formatos e cores pensados para máxima leitura e atenção.",
    icon: (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    t: "Acabamento resistente",
    d: "Costuras reforçadas, ilhós e bainhas prontos para uso ao ar livre.",
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
  {
    t: "Reutilizável",
    d: "Feitas para durar e voltar a ser usadas em vários eventos.",
    icon: (
      <>
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </>
    ),
  },
  {
    t: "Impressão de alto impacto",
    d: "Cores fortes, vivas e vibrantes para destacar sua identidade visual.",
    icon: (
      <>
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </>
    ),
  },
  {
    t: "Qualquer tamanho",
    d: "De bandeiras de mesa a bandeirões gigantes, tudo sob medida.",
    icon: (
      <>
        <path d="M21 3L3 21" />
        <path d="M21 3v6h-6" />
        <path d="M3 21v-6h6" />
      </>
    ),
  },
  {
    t: "Fácil de guardar",
    d: "Dobram, ocupam pouco espaço e ficam prontas para o próximo uso.",
    icon: (
      <>
        <polyline points="21 8 21 21 3 21 3 8" />
        <rect x="1" y="3" width="22" height="5" />
        <line x1="10" y1="12" x2="14" y2="12" />
      </>
    ),
  },
];

const segmentos = [
  {
    nome: "Torcidas e clubes",
    icon: (
      <>
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" y1="22" x2="4" y2="15" />
      </>
    ),
  },
  {
    nome: "Corridas e eventos esportivos",
    icon: (
      <>
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" y1="22" x2="4" y2="15" />
      </>
    ),
  },
  {
    nome: "Empresas e campanhas promocionais",
    icon: (
      <>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </>
    ),
  },
  {
    nome: "Lojas e pontos de venda",
    icon: (
      <>
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </>
    ),
  },
  {
    nome: "Feiras, shows e festivais",
    icon: (
      <>
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </>
    ),
  },
  {
    nome: "Festas e formaturas",
    icon: (
      <>
        <path d="M22 10L12 5 2 10l10 5 10-5z" />
        <path d="M6 12v5c0 1 2.7 3 6 3s6-2 6-3v-5" />
      </>
    ),
  },
  {
    nome: "Prefeituras, secretarias e instituições",
    icon: (
      <>
        <line x1="3" y1="21" x2="21" y2="21" />
        <path d="M4 21V10l8-5 8 5v11" />
        <line x1="9" y1="21" x2="9" y2="13" />
        <line x1="15" y1="21" x2="15" y2="13" />
      </>
    ),
  },
  {
    nome: "Stands, tendas e ativações de marca",
    icon: (
      <>
        <path d="M3 20l9-16 9 16" />
        <path d="M12 4v16" />
        <path d="M3 20l9-6 9 6" />
      </>
    ),
  },
];

const processo = [
  {
    t: "Envie sua ideia",
    d: "Você envia medidas, logo, referências e o tipo de uso.",
    icon: (
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    ),
  },
  {
    t: "Criamos o layout",
    d: "Nossa equipe prepara a arte com foco em impacto visual e leitura.",
    icon: (
      <>
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </>
    ),
  },
  {
    t: "Você aprova",
    d: "Antes da produção, você confere todos os detalhes.",
    icon: (
      <>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </>
    ),
  },
  {
    t: "Produzimos e entregamos",
    d: "Impressão com o acabamento ideal para a sua bandeira ou faixa.",
    icon: (
      <>
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </>
    ),
  },
];

const projetos = [
  "projeto-01.jpeg",
  "projeto-03.jpeg",
  "projeto-05.jpeg",
  "projeto-07.jpeg",
  "projeto-02.jpeg",
  "projeto-04.jpeg",
  "projeto-06.jpeg",
  "projeto-08.jpeg",
];

const autNums = [
  { num: "+15", lbl: "Anos de fábrica têxtil" },
  { num: "+1.000", lbl: "Clientes atendidos" },
  { num: "100%", lbl: "Impressão digital sublimada" },
  { num: "Brasil", lbl: "Entrega para todos os estados" },
];

const depoimentos = [
  {
    texto:
      "Material de excelência, fiquei extremamente satisfeito com a qualidade entregue.",
    nome: "Personal",
    meta: "Cliente GTX",
  },
  {
    texto:
      "Empresa top demais, sempre melhor do que eu esperava. Profissionalismo do atendimento à entrega.",
    nome: "Alonsio",
    meta: "Cliente GTX",
  },
  {
    texto:
      "Atendimento espetacular, pessoas educadas e atenciosas. Recomendo sempre.",
    nome: "Leandro",
    meta: "Cliente GTX",
  },
];

const faqs = [
  {
    q: "Quais tamanhos vocês produzem?",
    a: "Produzimos desde bandeiras pequenas até bandeirões gigantes e faixas de grande metragem, tudo sob medida conforme o seu projeto.",
  },
  {
    q: "Vocês fazem o acabamento (ilhós, bainha, mastro)?",
    a: "Sim. Definimos junto com você o acabamento ideal — ilhós, bainhas, mastros e reforços — de acordo com onde e como a peça será usada.",
  },
  {
    q: "As bandeiras aguentam uso ao ar livre?",
    a: "Sim. Usamos materiais e acabamentos pensados para uso externo, com cores resistentes e costuras reforçadas.",
  },
  {
    q: "Qual o prazo de produção?",
    a: "O prazo depende do tamanho e da quantidade. Ao enviar seu pedido pelo WhatsApp, nossa equipe informa o prazo exato para o seu caso.",
  },
  {
    q: "Vocês criam a arte?",
    a: "Sim. A equipe GTX pode desenvolver o layout da sua bandeira, bandeirão ou faixa com base na identidade visual da sua marca.",
  },
];

/* ══════════════════════════════════════════════════════════════
   COMPONENT
   ══════════════════════════════════════════════════════════════ */

export default function BandeirasContent({ data }: { data: Record<string, unknown> }) {
  const cms = data as Record<string, Record<string, unknown> | undefined>;
  const waLink = waWithMessage(
    (cms.hero?.whatsappLink as string) ?? WA_LINK,
    "Olá! Quero um orçamento de bandeiras, banners ou faixas em tecido.",
  );

  const pv = cms.provaVisual as
    | {
        tag?: string;
        titulo?: string;
        botaoTexto?: string;
        botaoLink?: string;
        itens?: Array<{ link?: string; imagem?: { url?: string } | number | null }>;
      }
    | undefined;
  const cmsReels = (pv?.itens ?? []).flatMap((it) => {
    const src = typeof it.imagem === "object" && it.imagem ? it.imagem.url : undefined;
    return src && it.link ? [{ href: it.link, src }] : [];
  });
  const instagramReels = cmsReels.length
    ? cmsReels
    : instagramReelsDefault.map((href, i) => ({ href, src: `${IMG}/instagram/reel-${i + 1}.webp` }));

  const [heroIdx, setHeroIdx] = useState(0);
  const [faqOpen, setFaqOpen] = useState<number[]>([0]);
  const toggleFaq = (idx: number) =>
    setFaqOpen((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));

  /* Hero auto-rotate every 5 seconds */
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="page-cv-tecido page-bandeiras">
      {/* ═══════════════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════════════ */}
      <header className="cv-hero">
        <div className="cv-hero__media" id="cvHeroSlides">
          {heroSlides.map((src, i) => (
            <img
              key={i}
              className={`cv-hero__slide${i === heroIdx ? " is-active" : ""}`}
              src={src}
              alt="Bandeiras, bandeirões e faixas personalizadas — GTX"
              {...(i > 0 ? { loading: "lazy" as const } : {})}
            />
          ))}
        </div>

        <div className="wrap">
          <div className="cv-hero__inner">
            <div className="cv-hero__tag">
              <span className="cv-hero__dot"></span>Bandeiras &middot;
              Bandeirões &middot; Faixas
            </div>

            <h1 className="cv-hero__title">
              Bandeiras, bandeirões e faixas que fazem a
              sua&nbsp;marca&nbsp;<span>aparecer</span>
            </h1>

            <p className="cv-hero__desc">
              Personalizadas sob medida, com cores vibrantes e acabamento
              resistente para torcidas, empresas, eventos, lojas e campanhas em
              todo o Brasil.
            </p>

            <div className="cv-hero__actions">
              <a
                href={waLink}
                className="btn-green"
                target="_blank"
                rel="noopener"
              >
                <WaIcon />
                Quero um orçamento
              </a>
              <a href="#cv-produtos" className="btn-outline-w">
                Ver possibilidades
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </a>
            </div>

            <p className="cv-hero__seal">
              Fábrica têxtil em Mato Grosso &middot; Entrega para todo o Brasil
            </p>
          </div>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════
          BENEFÍCIOS RÁPIDOS
          ═══════════════════════════════════════════════════════ */}
      <section className="cv-bene">
        <div className="wrap">
          <div className="cv-bene__grid">
            {beneficios.map((b, i) => (
              <article
                key={i}
                className={`cv-bene__item anim${i ? ` anim-delay-${i}` : ""}`}
              >
                <span className="cv-bene__ic">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {b.icon}
                  </svg>
                </span>
                <h3>{b.t}</h3>
                <p>{b.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          DESTAQUE (text | image)
          ═══════════════════════════════════════════════════════ */}
      <section className="cv-vers">
        <div className="wrap">
          <div className="cv-vers__grid">
            <div className="cv-vers__txt anim-left">
              <div className="sh-tag">Feitas para chamar atenção</div>
              <h2 className="cv-h2">
                Sua marca em <span>destaque em qualquer lugar</span>
              </h2>
              <p>
                Bandeiras, bandeirões e faixas são a forma mais direta de
                comunicar, torcer e divulgar. Produzimos peças personalizadas com
                cores vibrantes e acabamento resistente, leves para transportar,
                fáceis de hastear e prontas para brilhar em eventos, fachadas,
                arquibancadas e pontos de venda.
              </p>
              <a
                href={waLink}
                className="btn-green"
                target="_blank"
                rel="noopener"
              >
                <WaIcon />
                Fale com a gente no WhatsApp
              </a>
            </div>
            <figure className="cv-vers__img anim-right">
              <img
                src={`${IMG}/destaque.jpeg`}
                alt="Bandeirões e bandeiras personalizadas GTX em destaque"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          EVENTO (image | text) — reversed layout
          ═══════════════════════════════════════════════════════ */}
      <section className="cv-vers cv-vers--alt">
        <div className="wrap">
          <div className="cv-vers__grid">
            <figure className="cv-vers__img anim-left">
              <img
                src={`${IMG}/evento.jpeg`}
                alt="Bandeiras e faixas GTX em um evento"
                loading="lazy"
              />
            </figure>
            <div className="cv-vers__txt anim-right">
              <div className="sh-tag">Impacto de verdade</div>
              <h2 className="cv-h2">
                Quer ver a sua bandeira ou faixa no{" "}
                <span>seu evento?</span>
              </h2>
              <p>
                Bandeirões de torcida, faixas de fachada, wind banners na
                entrada da loja e bandeiras de patrocinadores transformam
                qualquer espaço em uma vitrine da sua marca. São fáceis de
                montar, leves para transportar e entregam cores vibrantes que
                chamam atenção. Veja no vídeo como a GTX faz sua marca aparecer.
              </p>
              <a
                href={waLink}
                className="btn-green"
                target="_blank"
                rel="noopener"
              >
                <WaIcon />
                Quero levar para o meu evento
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          NOSSOS PROJETOS
          ═══════════════════════════════════════════════════════ */}
      <section className="cv-proj">
        <div className="wrap">
          <div className="cv-proj__head anim">
            <div className="sh-tag sh-tag-w">Portfólio</div>
            <h2 className="cv-proj__title">
              Nossos <span>projetos</span>
            </h2>
            <p className="cv-proj__sub">
              Conheça algumas das bandeiras, bandeirões e faixas que a GTX
              entregou para marcas, torcidas e eventos em todo o Brasil.
            </p>
          </div>
        </div>

        <div className="cv-proj__grid">
          {projetos.map((img, i) => (
            <figure
              key={i}
              className={`cv-proj__card anim${i % 4 ? ` anim-delay-${i % 4}` : ""}`}
            >
              <img
                src={`${IMG}/${img}`}
                alt="Projeto de bandeiras, bandeirões e faixas — GTX"
                loading="lazy"
              />
            </figure>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          O QUE PRODUZIMOS (products grid)
          ═══════════════════════════════════════════════════════ */}
      <section className="cv-prod" id="cv-produtos">
        <div className="wrap">
          <div className="cv-head anim">
            <div className="sh-tag">O que produzimos</div>
            <h2 className="cv-h2">
              Bandeiras, bandeirões e faixas para{" "}
              <span>todo tipo de uso</span>
            </h2>
          </div>

          <Swiper
            className="cv-prod-swiper"
            modules={[Navigation]}
            slidesPerView={3}
            spaceBetween={24}
            navigation={{ prevEl: "#cvProdPrev", nextEl: "#cvProdNext" }}
            breakpoints={{
              0: { slidesPerView: 1.2, spaceBetween: 14 },
              560: { slidesPerView: 2, spaceBetween: 18 },
              768: { slidesPerView: 3, spaceBetween: 24 },
            }}
          >
            {produtos.map((p) => (
              <SwiperSlide key={p.nome}>
                <article className="cv-prod__card">
                  <div className="cv-prod__img">
                    <img src={p.img} alt={p.nome} loading="lazy" />
                  </div>
                  <div className="cv-prod__body">
                    <h3>{p.nome}</h3>
                    <p>{p.desc}</p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="cv-prod__nav">
            <button type="button" className="cv-prod__arrow" id="cvProdPrev" aria-label="Produto anterior">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button type="button" className="cv-prod__arrow" id="cvProdNext" aria-label="Próximo produto">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          POR QUE ESCOLHER (6 cards)
          ═══════════════════════════════════════════════════════ */}
      <section className="cv-why">
        <div className="wrap">
          <div className="cv-head anim">
            <div className="sh-tag">Por que a GTX?</div>
            <h2 className="cv-h2">
              Peças com impacto e <span>acabamento de fábrica</span>
            </h2>
          </div>

          <div className="cv-why__grid">
            {motivos.map((m, i) => (
              <article
                key={i}
                className={`cv-why__card anim${i % 3 ? ` anim-delay-${i % 3}` : ""}`}
              >
                <span className="cv-why__ic">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {m.icon}
                  </svg>
                </span>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SEGMENTOS ATENDIDOS (marquee)
          ═══════════════════════════════════════════════════════ */}
      <section className="cv-seg">
        <div className="wrap">
          <div className="cv-head anim">
            <div className="sh-tag">Segmentos atendidos</div>
            <h2 className="cv-h2">
              Para marcas, torcidas e eventos que{" "}
              <span>precisam aparecer</span>
            </h2>
          </div>
        </div>

        <div className="cv-seg__marquee anim">
          {(["right", "left"] as const).map((dir) => (
            <div key={dir} className={`cv-seg__row cv-seg__row--${dir}`}>
              <div className="cv-seg__track">
                {/* Items duplicated for infinite scroll */}
                {[...segmentos, ...segmentos].map((seg, j) => (
                  <div
                    key={j}
                    className="cv-seg__item"
                    {...(j >= segmentos.length
                      ? { "aria-hidden": true as unknown as boolean }
                      : {})}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {seg.icon}
                    </svg>
                    <span>{seg.nome}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          COMO FUNCIONA (4 steps)
          ═══════════════════════════════════════════════════════ */}
      <section className="process-sec" id="cv-processo">
        <div className="wrap">
          <div className="process-card">
            <div className="process-top">
              <div className="sh-tag" style={{ textAlign: "left" }}>
                Como funciona
              </div>
              <h2>
                Do layout à entrega, tudo <br /> com{" "}
                <span>suporte da GTX</span>
              </h2>
            </div>

            <div className="process-steps">
              {processo.map((step, i) => (
                <div key={i} className="process-step">
                  <div className="process-step-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {step.icon}
                    </svg>
                  </div>
                  <div className="process-step-label">{step.t}</div>
                  <p className="process-step-desc">{step.d}</p>
                </div>
              ))}
            </div>

            <div className="process-cta">
              <a
                href={waLink}
                className="btn-green"
                target="_blank"
                rel="noopener"
              >
                <WaIcon />
                Começar meu orçamento agora
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          GALERIA / INSTAGRAM
          ═══════════════════════════════════════════════════════ */}
      <section className="cv-gal">
        <div className="wrap">
          <div className="cv-head anim">
            <div className="sh-tag">{pv?.tag ?? "Prova visual"}</div>
            <h2
              className="cv-h2"
              dangerouslySetInnerHTML={{
                __html: pv?.titulo ?? "Veja como nossas peças <span>chamam atenção</span>",
              }}
            />
          </div>

          <div className="cv-ig__grid">
            {instagramReels.map(({ href, src }, i) => (
              <a
                key={`${href}-${i}`}
                href={href}
                className="cv-ig__item"
                target="_blank"
                rel="noopener nofollow"
                aria-label={`Ver vídeo ${i + 1} no Instagram da GTX Sports`}
              >
                <img src={src} alt="" loading="lazy" />
                <svg className="cv-ig__play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z" />
                </svg>
              </a>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 24 }}>
            <a
              href={pv?.botaoLink ?? "https://www.instagram.com/gtxsports/"}
              className="btn-blue"
              target="_blank"
              rel="noopener"
            >
              {pv?.botaoTexto ?? "Ver mais no Instagram"}
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          AUTORIDADE — stats + testimonials
          ═══════════════════════════════════════════════════════ */}
      <section className="cv-aut">
        <div className="wrap">
          <div className="cv-aut__head anim">
            <div className="sh-tag sh-tag-w">Por que GTX</div>
            <h2 className="cv-aut__title">
              Por que escolher a <span>GTX</span>
            </h2>
            <p className="cv-aut__sub">
              Não somos gráfica. Somos fábrica têxtil há mais de 15 anos.
            </p>
          </div>

          <div className="cv-aut__nums">
            {autNums.map((n, i) => (
              <div
                key={i}
                className={`cv-aut__num anim${i ? ` anim-delay-${i}` : ""}`}
              >
                <div className="cv-aut__num-big">{n.num}</div>
                <div className="cv-aut__num-lbl">{n.lbl}</div>
              </div>
            ))}
          </div>

          <div className="cv-aut__deps">
            {depoimentos.map((d, i) => (
              <article
                key={i}
                className={`cv-aut__dep anim${i ? ` anim-delay-${i}` : ""}`}
              >
                <div className="cv-aut__stars" aria-hidden="true">
                  ★★★★★
                </div>
                <p>{d.texto}</p>
                <div className="cv-aut__dep-by">
                  <span className="cv-aut__avatar">
                    {d.nome.charAt(0)}
                  </span>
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

      {/* ═══════════════════════════════════════════════════════
          CTA FINAL
          ═══════════════════════════════════════════════════════ */}
      <section className="cv-fcta">
        <div className="cv-fcta__content anim">
          <h2 className="cv-fcta__title">
            Pronto para <span>fazer sua marca aparecer?</span>
          </h2>
          <p className="cv-fcta__desc">
            Faça seu orçamento agora pelo WhatsApp. Resposta em minutos no
            horário comercial.
          </p>
          <a
            href={waLink}
            className="btn-green cv-fcta__btn"
            target="_blank"
            rel="noopener"
          >
            <WaIcon />
            Falar com a GTX no WhatsApp
          </a>
          <p className="cv-fcta__seal">
            Atendimento Seg-Sex 8h às 18h &middot; Sáb 8h às 12h
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          FAQ — accordion
          ═══════════════════════════════════════════════════════ */}
      <section className="faq-sec" id="cv-faq">
        <div className="wrap">
          <div className="faq-wrap">
            <div className="faq-left">
              <div className="sh-tag">FAQ</div>
              <h2 className="faq-left-ttl">Perguntas frequentes</h2>
              <p className="faq-left-desc">
                Tire suas dúvidas sobre bandeiras, bandeirões e faixas. Se ficar
                qualquer pergunta, fale com nosso time pelo WhatsApp.
              </p>
              <a
                href={waLink}
                className="btn-green"
                target="_blank"
                rel="noopener"
              >
                Falar com a GTX
              </a>
            </div>
            <div className="faq-list">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className={`faq-item${faqOpen.includes(idx) ? " open" : ""}`}
                >
                  <div
                    className="faq-q"
                    onClick={() => toggleFaq(idx)}
                  >
                    <span className="faq-num">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {faq.q}
                    <div className="faq-arrow">
                      <svg
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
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
