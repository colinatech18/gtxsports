"use client";

import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { WA_ORCAMENTO } from "@/data/contato";

interface Props { data: Record<string, unknown> }

type TestData = {
  titulo?: string;
  descricao?: string;
};

/* Avaliações reais do Google (mesmas exibidas no site oficial) */
const GOOGLE_REVIEWS = [
  { name: "Ediane", img: "/img/assets/depoimentos/ediane.png", text: "MUITO BOA! 4 ANOS FAZENDO NOSSOS UNIFORMES, UMA MAIS LINDA QUE A OUTRA. NOSSO GRUPO DE PESCA AS PRINCESINHAS DO PANTANAL SÓ TEM QUE AGRADECER A VOCÊS PELO CARINHO E EMPENHO DE SEMPRE\nGTX É A MELHOR. ❤️✅️🙏" },
  { name: "Paulo", img: "/img/assets/depoimentos/paulo.png", text: "Material excelente e entregam no prazo. Excelente escolha." },
  { name: "Ocilene", img: "/img/assets/depoimentos/ocilene.png", text: "Equipe ótima pra nós atender,presencial e WhatsApp,tem um ótimo atendimento.\nParabéns ,as camisetas ficaram lindas,\nEstou muito satisfeita 😀" },
  { name: "Mancos", img: "/img/assets/depoimentos/mancos.png", text: "Material excelente desde o nosso primeiro pedido 👏\nTodo mundo do time gostou... qualidade é diferenciada 💪\nGTX já se tornou a fornecedora oficial do Mancos United 🔴🟡" },
  { name: "Eduardo", img: "/img/assets/depoimentos/eduardo.png", text: "Ótima a qualidade do Material e a forma de entrega. Tudo muito bem separado com cuidado... Muito cuidadosos com os detalhes... Estão de parabéns!" },
  { name: "Ana", img: "/img/assets/depoimentos/ana.png", text: "Tive uma experiência agradável, sem preocupação, tudo foi bem combinado e a entrega foi realizada na data prevista. Os matérias das camisas são ótimos." },
  { name: "Athamir", img: "/img/assets/depoimentos/athamir.png", text: "Excelente atendimento. Pontualidade. Profissionalismo." },
  { name: "Ivair", img: "/img/assets/depoimentos/ivair.png", text: "Excelente 👏👏👏" },
  { name: "Pizzaiola", img: "/img/assets/depoimentos/pizzaiola.png", text: "Muito bom atendimento e produto rápido de qualidade 😀" },
];

const GoogleG = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 001 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

function ReviewText({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [overflow, setOverflow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (el && !open) setOverflow(el.scrollHeight > el.clientHeight + 1);
  }, [text, open]);

  return (
    <>
      <div ref={ref} className={`ti-review-content${open ? " is-open" : ""}`}>{text}</div>
      {(overflow || open) && (
        <span className="ti-read-more">
          <span role="button" tabIndex={0} onClick={() => setOpen(o => !o)} onKeyDown={e => { if (e.key === "Enter") setOpen(o => !o); }}>
            {open ? "Esconder" : "Leia mais"}
          </span>
        </span>
      )}
    </>
  );
}

export function HomeDepoimentos({ data }: Props) {
  const dp = ((data as { depoimentos?: TestData }).depoimentos) ?? {} as TestData;
  const titulo = dp.titulo ?? "Empresas que já confiam na GTX";
  const descricao = dp.descricao ?? "Mais de uma década de experiência. Centenas de equipes uniformizadas com qualidade e identidade.";

  const [progress, setProgress] = useState(0);

  const onSlide = (s: SwiperType) => {
    const total = GOOGLE_REVIEWS.length;
    setProgress(total > 1 ? s.realIndex / (total - 1) : 0);
  };

  return (
    <section className="sec" id="depoimentos">
      <div className="wrap">
        <div className="sh">
          <div className="sh-tag">Depoimentos</div>
          <h2 className="sh-title">{titulo}</h2>
          <p className="sh-desc">{descricao}</p>
        </div>

        <div className="ti-widget-container">
          <div className="ti-reviews-container">
            <div className="ti-controls">
              <div id="tiNext" className="ti-next" role="button" tabIndex={0} aria-label="Próxima avaliação" />
              <div id="tiPrev" className="ti-prev" role="button" tabIndex={0} aria-label="Avaliação anterior" />
            </div>
            <Swiper
              className="ti-swiper"
              modules={[Autoplay, Navigation]}
              loop
              slidesPerView={1}
              slidesPerGroup={1}
              spaceBetween={16}
              speed={500}
              autoplay={{ delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true }}
              breakpoints={{ 640: { slidesPerView: 2 }, 960: { slidesPerView: 3 } }}
              navigation={{ prevEl: "#tiPrev", nextEl: "#tiNext" }}
              onSlideChange={onSlide}
            >
              {GOOGLE_REVIEWS.map((r) => (
                <SwiperSlide key={r.name} className="ti-review-item">
                  <div className="ti-inner">
                    <div className="ti-review-header">
                      <div className="ti-platform-icon"><GoogleG /></div>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="ti-profile-img" src={r.img} alt={`${r.name} foto de perfil`} width={40} height={40} loading="lazy" />
                      <div className="ti-profile-details">
                        <div className="ti-name">{r.name}</div>
                      </div>
                    </div>
                    <div className="ti-stars">
                      {[0, 1, 2, 3, 4].map(i => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img key={i} className="ti-star" src="/img/assets/depoimentos/star.svg" alt="" width={17} height={17} />
                      ))}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="ti-verified-review" src="/img/assets/depoimentos/verificado.svg" alt="Avaliação verificada" width={15} height={15} />
                    </div>
                    <ReviewText text={r.text} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="ti-controls-line"><span className="dot" style={{ left: `calc((100% - 25px) * ${progress})` }} /></div>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 32 }}>
          <a href={WA_ORCAMENTO} target="_blank" rel="noopener noreferrer" className="btn-green">Faça seu orçamento</a>
          <p style={{ fontSize: 12, color: "var(--gray)", marginTop: 10 }}>Orçamento grátis · pedidos a partir de 20 peças</p>
        </div>
      </div>
    </section>
  );
}
