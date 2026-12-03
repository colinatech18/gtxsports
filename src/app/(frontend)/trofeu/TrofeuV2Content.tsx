"use client";
import { useState, useRef, FormEvent } from "react";

const WA_TROFEUS_DEFAULT = "https://wa.me/5565993551684?text=Ol%C3%A1%21%20Quero%20um%20or%C3%A7amento%20de%20trof%C3%A9us%20personalizados.";

const GALLERY = [
  { name: "Integração Paralela", img: "/img/assets/trofeu-v2/thumb-integracao.jpg" },
  { name: "Triathlon Mato Grosso", img: "/img/assets/trofeu-v2/thumb-triathlon.jpg" },
  { name: "7K Corrida das Águas", img: "/img/assets/trofeu-v2/thumb-7k.jpg" },
  { name: "Torneio Interno Calangos", img: "/img/assets/trofeu-v2/thumb-calangos.jpg" },
  { name: "8º Rotam Extreme", img: "/img/assets/trofeu-v2/thumb-rotam.jpg" },
];

const TABS = [
  {
    id: "esporte",
    label: "Campeonatos esportivos",
    title: "Troféus para campeonatos e competições",
    desc: "Valorize quem chegou ao pódio com uma premiação que represente o campeonato.",
    checks: [
      "Reconhecimento de colocações e destaques",
      "Identidade visual da competição",
      "Referências para modalidades e categorias",
    ],
  },
  {
    id: "empresa",
    label: "Premiações corporativas",
    title: "Troféus corporativos personalizados",
    desc: "Metas alcançadas, equipes que fizeram a diferença e parcerias que merecem reconhecimento.",
    checks: [
      "Marca presente na composição da peça",
      "Premiações de resultados e equipes",
      "Homenagens a clientes e parceiros",
    ],
  },
  {
    id: "homenagem",
    label: "Eventos e homenagens",
    title: "Uma lembrança para trajetórias especiais",
    desc: "Reconheça dedicação, participação e histórias que merecem ser celebradas.",
    checks: [
      "Eventos e competições acadêmicas",
      "Cerimônias de reconhecimento",
      "Projetos alinhados ao tema da homenagem",
    ],
  },
];

const FAQS = [
  { q: "Como solicitar um orçamento?", a: "Envie a quantidade de troféus, o tipo de evento, a data desejada e a cidade de entrega. Se tiver uma referência visual, inclua também na conversa pelo WhatsApp." },
  { q: "A GTX ajuda a desenvolver o troféu?", a: "Sim. Nossa equipe auxilia na criação a partir da proposta da premiação e da identidade visual do evento ou empresa." },
  { q: "Vocês fazem troféus corporativos personalizados?", a: "Sim. Além das competições esportivas, a GTX desenvolve troféus para eventos corporativos e acadêmicos." },
  { q: "Qual é o pedido mínimo?", a: "Informe a quantidade de troféus que você precisa para consultar as condições do seu projeto com nossa equipe." },
  { q: "Qual é o prazo de produção e entrega?", a: "O prazo depende da quantidade, da complexidade do projeto e do destino. Informe a data do evento ao solicitar o orçamento." },
  { q: "Vocês entregam fora de Mato Grosso?", a: "Sim. A GTX Sports realiza envios para todo o Brasil. Consulte as condições de entrega para sua cidade." },
];

const PROCESS = [
  {
    title: "Design",
    desc: "Criamos a arte com a identidade do seu evento ou da sua empresa.",
    icon: `<path d="m12 3 9 9-5 9-9-5-4-9 9-4Z"/><path d="m3 7 8 6m1-10 1 8"/><circle cx="13" cy="13" r="2"/><path d="m16 21 5-5M2 2l3 3"/>`,
  },
  {
    title: "Produção",
    desc: "Corte a laser e impressão UV para dar forma a cada detalhe.",
    icon: `<path d="m9 3 1-2h4l1 2 3 2 2 1 2 4-1 2v3l1 2-3 4-2-1-3 1-1 2H9l-1-2-3-2-2-1-1-4 1-2V9L2 7l3-4 2 1 2-1Z"/><circle cx="12" cy="12" r="4"/>`,
  },
  {
    title: "Envio",
    desc: "Enviamos para todo o Brasil. Consulte o prazo para a sua data.",
    icon: `<path d="M2 6h13v11H7M15 10h4l3 5v2h-3M2 10h6M1 14h4M15 17h-4"/><circle cx="8" cy="18" r="3"/><circle cx="18" cy="18" r="3"/>`,
  },
];

const trophySvg = `<path d="M7 3h10v6a5 5 0 0 1-10 0V3ZM7 5H3v3a4 4 0 0 0 4 4m10-7h4v3a4 4 0 0 1-4 4M12 14v6m-5 1h10"/>`;

type TrofeuData = {
  hero?: { tag?: string; titulo?: string; descricao?: string };
  orcamento?: { titulo?: string; descricao?: string; whatsapp?: string };
  faq?: { perguntas?: Array<{ pergunta: string; resposta?: unknown }> };
  seo?: { titulo?: string; descricao?: string };
};

export function TrofeuV2Content({ data = {} }: { data?: Record<string, unknown> }) {
  const d = data as TrofeuData;
  const WA_TROFEUS = d.orcamento?.whatsapp ?? WA_TROFEUS_DEFAULT;
  const [gIdx, setGIdx] = useState(0);
  const [gFade, setGFade] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState(-1);
  const stageRef = useRef<HTMLElement>(null);
  const txRef = useRef<number | null>(null);

  function gShow(i: number) {
    const idx = ((i % GALLERY.length) + GALLERY.length) % GALLERY.length;
    setGFade(true);
    setTimeout(() => {
      setGIdx(idx);
      setGFade(false);
    }, 200);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const date = String(fd.get("data")).split("-").reverse().join("/");
    const text = `Olá! Gostaria de um orçamento de troféus personalizados.\nEvento/empresa: ${fd.get("evento")}\nQuantidade: ${fd.get("quantidade")}\nData do evento: ${date}\nEntrega: ${fd.get("cidade")}`;
    window.location.href = "https://wa.me/5565993551684?text=" + encodeURIComponent(text);
  }

  return (
    <main id="conteudo" className="tv2">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="wrap split">
          <div>
            <span className="eyebrow hero-badge">{d.hero?.tag ?? "Design exclusivo · GTX Sports"}</span>
            <h1 dangerouslySetInnerHTML={{ __html: d.hero?.titulo ?? 'Troféus personalizados <span class="blue">para grandes conquistas.</span>' }} />
            <p dangerouslySetInnerHTML={{ __html: d.hero?.descricao ?? 'Do campeonato à homenagem da empresa, dê à premiação a identidade do seu evento. Troféus personalizados com <strong>design exclusivo, corte a laser e impressão UV.</strong>' }} />
            <div className="actions">
              <a className="btn wa" href={WA_TROFEUS} target="_blank" rel="noopener noreferrer">Solicitar orçamento de troféus</a>
              <a className="link-more" href="#galeria">Ver modelos <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
        <picture className="hero-media">
          <source media="(max-width:900px)" srcSet="/img/assets/trofeu-v2/hero-mobile.webp" width={900} height={773} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/assets/trofeu-v2/hero-desktop.webp" alt="Troféu Rotam Extreme em cenário escuro com iluminação azul" width={1942} height={809} />
        </picture>
      </section>

      {/* ── BENEFIT RAIL ── */}
      <div className="benefit-rail wrap" aria-label="Diferenciais GTX">
        <div>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 3 9 9-5 9-9-5-4-9 9-4Z"/><path d="m3 7 8 6m1-10 1 8"/><circle cx="13" cy="13" r="2"/><path d="m16 21 5-5M2 2l3 3"/></svg>
          <span>Arte personalizada</span>
        </div>
        <div>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6Z"/><path d="M17 12h1"/></svg>
          <span>Impressão digital UV</span>
        </div>
        <div>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 3h10v6a5 5 0 0 1-10 0V3ZM7 5H3v3a4 4 0 0 0 4 4m10-7h4v3a4 4 0 0 1-4 4M12 14v6m-5 1h10"/></svg>
          <span>Formatos exclusivos</span>
        </div>
        <div>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 6h13v11H7M15 10h4l3 5v2h-3M2 10h6M1 14h4M15 17h-4"/><circle cx="8" cy="18" r="3"/><circle cx="18" cy="18" r="3"/></svg>
          <span>Envio para todo o Brasil</span>
        </div>
      </div>

      {/* ── TRUST / CATEGORIES ── */}
      <section className="trust center">
        <div className="wrap">
          <span className="eyebrow">Cada conquista tem sua história</span>
          <h2>Uma premiação para cada grande momento.</h2>
          <div className="pills">
            <span>Campeonatos esportivos</span>
            <span>Premiações corporativas</span>
            <span>Eventos acadêmicos</span>
            <span>Homenagens</span>
          </div>
        </div>
      </section>

      {/* ── RECOGNITION ── */}
      <section className="section recognition">
        <div className="wrap split">
          <div className="product-stage">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="product" src="/img/assets/trofeu-v2/trofeu-triathlon.jpg" alt="Troféu Triathlon Mato Grosso Estadual 2025 desenvolvido pela GTX" width={413} height={412} loading="lazy" />
          </div>
          <div>
            <span className="eyebrow">Reconhecimento que fica</span>
            <h2>A competição termina.<br /><span className="blue">A conquista continua.</span></h2>
            <p>O troféu acompanha quem chegou ao pódio muito depois do evento. Ele guarda o esforço, a superação e a história daquele dia.</p>
            <p>Em campeonatos, premiações de empresas ou homenagens, escolha uma peça que represente o significado desse momento.</p>
            <a className="btn wa" href={WA_TROFEUS} target="_blank" rel="noopener noreferrer">Planejar minha premiação</a>
            <div className="tagline">Da ideia ao acabamento, a identidade do seu evento em cada detalhe.</div>
          </div>
        </div>
      </section>

      {/* ── CRAFT / PERSONALIZATION ── */}
      <section className="section craft" id="personalizacao">
        <div className="wrap">
          <div className="craft-head center">
            <span className="eyebrow">Personalização GTX</span>
            <h2>Seu projeto ganha forma.<br /><span className="blue">Do desenho ao acabamento.</span></h2>
            <p>Traga uma referência ou conte o que você imaginou. Nossa equipe ajuda a desenvolver uma peça alinhada à identidade da sua premiação.</p>
          </div>
          <div className="craft-grid">
            <figure className="craft-main">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/assets/trofeu-v2/trofeu-calangos.jpg" alt="Troféu Torneio Interno Calangos com formato personalizado" width={413} height={412} loading="lazy" />
              <figcaption>Torneio Interno Calangos · formato exclusivo</figcaption>
            </figure>
            <div className="craft-details">
              <article>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/assets/trofeu-v2/detail-recorte.webp" alt="Detalhe do contorno recortado a laser no troféu Calangos" width={170} height={170} loading="lazy" />
                <div>
                  <h3>Recortes precisos</h3>
                  <p>O corte a laser acompanha o contorno do desenho da premiação.</p>
                </div>
              </article>
              <article>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/assets/trofeu-v2/detail-impressao.webp" alt="Detalhe da impressão UV no troféu 7K Corrida das Águas" width={190} height={190} loading="lazy" />
                <div>
                  <h3>Impressão digital UV</h3>
                  <p>Cores e elementos gráficos com presença visual na peça.</p>
                </div>
              </article>
              <article>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/assets/trofeu-v2/detail-base.webp" alt="Detalhe da base com placa dourada de 1º lugar" width={230} height={150} loading="lazy" />
                <div>
                  <h3>Base e placa de colocação</h3>
                  <p>Acabamento que completa a peça e identifica cada conquista.</p>
                </div>
              </article>
            </div>
          </div>
          <div className="craft-cta">
            <a className="btn wa" href={WA_TROFEUS} target="_blank" rel="noopener noreferrer">Desenvolver meu troféu</a>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="section" id="galeria">
        <div className="wrap">
          <div className="g-head">
            <span className="eyebrow">Portfólio GTX Sports</span>
            <h2>Troféus que <span className="blue">contam histórias.</span></h2>
            <p>Explore formatos e referências para a sua premiação. As imagens mostram produtos do portfólio da GTX.</p>
          </div>
          <div className="g-layout">
            <figure
              className="g-stage"
              ref={stageRef}
              aria-live="polite"
              onTouchStart={(e) => { txRef.current = e.touches[0].clientX; }}
              onTouchEnd={(e) => {
                if (txRef.current === null) return;
                const dx = e.changedTouches[0].clientX - txRef.current;
                if (Math.abs(dx) > 40) gShow(gIdx + (dx < 0 ? 1 : -1));
                txRef.current = null;
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={gFade ? "fade" : ""}
                src={GALLERY[gIdx].img}
                alt={`Troféu personalizado ${GALLERY[gIdx].name} da GTX Sports`}
                width={413}
                height={412}
              />
              <button type="button" className="g-arrow prev" onClick={() => gShow(gIdx - 1)} aria-label="Troféu anterior">‹</button>
              <button type="button" className="g-arrow next" onClick={() => gShow(gIdx + 1)} aria-label="Próximo troféu">›</button>
            </figure>
            <div className="g-info">
              <span className="g-count">{String(gIdx + 1).padStart(2, "0")} / {String(GALLERY.length).padStart(2, "0")}</span>
              <h3>{GALLERY[gIdx].name}</h3>
              <p>Cada projeto parte da identidade do evento: formato, cores e acabamento pensados para aquela conquista.</p>
              <div className="g-thumbs">
                {GALLERY.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    aria-pressed={i === gIdx}
                    onClick={() => gShow(i)}
                    aria-label={`Ver ${item.name}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.img} alt="" width={413} height={412} loading="lazy" />
                  </button>
                ))}
              </div>
              <a className="btn wa" href={WA_TROFEUS} target="_blank" rel="noopener noreferrer">Quero um troféu para meu evento</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── APPLICATIONS / PRODUCTS ── */}
      <section className="section applications">
        <div className="wrap">
          <div className="intro center">
            <span className="eyebrow">Para cada momento de reconhecimento</span>
            <h2>Uma premiação para <span className="blue">cada conquista.</span></h2>
            <p>Do pódio à homenagem, encontre o ponto de partida para o seu projeto.</p>
          </div>
          <div className="application-tabs" role="tablist" aria-label="Tipos de premiação">
            {TABS.map((tab, i) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-controls={`panel-${tab.id}`}
                aria-selected={activeTab === i}
                tabIndex={activeTab === i ? 0 : -1}
                onClick={() => setActiveTab(i)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {TABS.map((tab, i) => (
            <div
              key={tab.id}
              className="application-panel"
              role="tabpanel"
              id={`panel-${tab.id}`}
              aria-labelledby={`tab-${tab.id}`}
              tabIndex={0}
              hidden={activeTab !== i}
            >
              <div>
                <h3>{tab.title}</h3>
                <p>{tab.desc}</p>
                <ul className="checks">
                  {tab.checks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <a className="btn" href="#orcamento">Solicitar orçamento</a>
              </div>
              <div className="application-art">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: trophySvg }} />
                <p>O seu evento.<br />A sua identidade.<br /><strong>A sua conquista.</strong></p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROCESS / COMPLETE ── */}
      <section className="section complete" id="solucao">
        <div className="wrap center">
          <span className="eyebrow">Da ideia à premiação</span>
          <h2>Solução completa</h2>
          <p className="complete-lead">Criação de arte, produção e envio para todo o Brasil.</p>
          <div className="complete-grid">
            {PROCESS.map((step) => (
              <article key={step.title}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: step.icon }} />
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
          <a className="btn wa" href={WA_TROFEUS} target="_blank" rel="noopener noreferrer">Orçamento via WhatsApp</a>
        </div>
      </section>

      {/* ── QUALITY ── */}
      <section className="section quality">
        <div className="wrap split">
          <figure className="close-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/assets/trofeu-v2/close-acabamento.webp" alt="Close do acabamento: impressão UV, placa de colocação e base do troféu" width={560} height={330} loading="lazy" />
            <figcaption>Detalhe real: impressão UV, placa e base.</figcaption>
          </figure>
          <div>
            <span className="eyebrow">O cuidado GTX Sports</span>
            <h2>Uma ideia sua.<br />Um projeto construído juntos.</h2>
            <p>Compartilhe a proposta da premiação, as referências e a identidade visual. Nossa equipe orienta o desenvolvimento do troféu.</p>
            <ul className="checks">
              <li>Suporte na criação da peça</li>
              <li>Atendimento próximo durante o projeto</li>
              <li>Envio para todo o Brasil</li>
            </ul>
            <a className="btn" href="#orcamento">Conversar sobre meu projeto</a>
          </div>
        </div>
      </section>

      {/* ── QUOTE FORM ── */}
      <section className="quote" id="orcamento">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Vamos tirar a ideia do papel</span>
            <h2>Troféus personalizados em Mato Grosso, <span className="blue">para todo o Brasil.</span></h2>
            <p>Conte como será seu evento. Com a quantidade de peças, a data e a cidade de entrega, nossa equipe pode orientar as possibilidades e preparar o orçamento.</p>
            <p><strong>Já tem uma referência?</strong><br />Envie a imagem e sua logomarca na conversa pelo WhatsApp.</p>
          </div>
          <form id="brief" onSubmit={handleSubmit}>
            <h3>Como será sua premiação?</h3>
            <div className="field-grid">
              <label className="full">Nome do evento ou empresa<input name="evento" autoComplete="organization" required placeholder="Ex.: Corrida da cidade" /></label>
              <label>Quantidade de troféus<input name="quantidade" type="number" inputMode="numeric" min={1} step={1} required placeholder="Ex.: 30" /></label>
              <label>Data do evento<input name="data" type="date" required /></label>
              <label className="full">Cidade e estado de entrega<input name="cidade" autoComplete="address-level2" required placeholder="Ex.: Cuiabá / MT" /></label>
            </div>
            <button className="btn" type="submit">Continuar no WhatsApp</button>
            <p className="micro" style={{ marginBottom: 0 }}>Você revisa a mensagem no WhatsApp antes de enviar. Nenhum dado é enviado por este formulário.</p>
          </form>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section faq-section">
        <div className="wrap">
          <div className="faq-layout">
            <div>
              <span className="eyebrow">Tire suas dúvidas</span>
              <h2>Tudo o que você<br /><span className="blue">precisa saber.</span></h2>
              <p>As principais dúvidas antes de criar os troféus do seu evento.</p>
              <a className="btn" href="#orcamento">Fale conosco</a>
            </div>
            <div className="faq">
              {FAQS.map((faq, i) => (
                <details key={i} open={openFaq === i} onClick={(e) => { e.preventDefault(); setOpenFaq(openFaq === i ? -1 : i); }}>
                  <summary>{faq.q}</summary>
                  {openFaq === i && <p>{faq.a}</p>}
                </details>
              ))}
            </div>
          </div>
          <div className="final-cta">
            <h2>A próxima conquista já tem data.<br /><span className="blue">Vamos pensar na premiação?</span></h2>
            <p>Conte como será seu evento e solicite uma proposta.</p>
            <a className="btn wa" href={WA_TROFEUS} target="_blank" rel="noopener noreferrer">Solicitar meu orçamento</a>
          </div>
        </div>
      </section>
    </main>
  );
}
