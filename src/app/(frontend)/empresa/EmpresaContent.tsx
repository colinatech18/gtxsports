"use client";

const WA_LINK_DEFAULT =
  "https://wa.me/556596021407?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20gostaria%20de%20um%20or%C3%A7amento";
const SIM_LINK = "https://simuladorgtxsports.com/";

type EmpresaData = {
  hero?: { tag?: string; titulo?: string; descricao?: string };
  historia?: { titulo?: string };
  valores?: { titulo?: string; itens?: Array<{ titulo: string; desc?: string }> };
  stats?: { itens?: Array<{ num: string; label: string }> };
  seo?: { titulo?: string; descricao?: string };
};

const DEFAULT_VALUES = [
  { titulo: "Qualidade total", desc: "Cada peça passa por rigoroso controle de qualidade antes de sair da fábrica. Usamos os melhores tecidos e tintas do mercado." },
  { titulo: "Inovação", desc: "Investimos constantemente em tecnologia de sublimação digital e novos processos para entregar o melhor resultado." },
  { titulo: "Foco no cliente", desc: "Atendimento personalizado do primeiro contato à entrega. Cada projeto é único e tratamos assim." },
  { titulo: "Compromisso com prazos", desc: "Sabemos que o uniforme tem data para chegar. Respeitamos cada prazo como se fosse nosso próprio jogo." },
  { titulo: "Paixão pelo esporte", desc: "O esporte é nossa essência. Cada uniforme que produzimos carrega a energia e a emoção de quem veste." },
  { titulo: "Alcance nacional", desc: "Entregamos em todos os estados com logística eficiente e segura." },
  { titulo: "Produção própria", desc: "Fábrica própria com equipamentos de ponta. Do design à costura, tudo é feito internamente." },
  { titulo: "Ética e transparência", desc: "Relações honestas com clientes, fornecedores e colaboradores. Transparência em cada etapa do processo." },
];

const DEFAULT_STATS = [
  { num: "+15", label: "Anos de experiência no mercado têxtil esportivo" },
  { num: "50k+", label: "Uniformes produzidos e entregues em todo o Brasil" },
  { num: "26", label: "Estados atendidos com logística própria e parceiros" },
  { num: "10", label: "Produzimos a partir de 10 peças por modelo" },
];

const VALUE_ICONS = [
  <svg key="qi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  <svg key="in" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>,
  <svg key="fc" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></svg>,
  <svg key="cp" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" /></svg>,
  <svg key="pe" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
  <svg key="an" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></svg>,
  <svg key="pp" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" /></svg>,
  <svg key="et" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>,
];

export default function EmpresaContent({ data }: { data: EmpresaData }) {
  const heroTag = data?.hero?.tag ?? "Desde 2011";
  const heroTitulo = data?.hero?.titulo ?? "Mais de 15 anos vestindo <br /><span>a identidade do esporte</span>";
  const heroDesc = data?.hero?.descricao ?? "De uma pequena confecção a uma das maiores fabricantes de uniformes esportivos do Centro-Oeste. Conheça a história, a missão e os valores que movem a GTX Sports.";

  const valoresItens = data?.valores?.itens && data.valores.itens.length > 0
    ? data.valores.itens
    : DEFAULT_VALUES;

  const statsItens = data?.stats?.itens && data.stats.itens.length > 0
    ? data.stats.itens
    : DEFAULT_STATS;

  return (
    <main>
      {/* HERO */}
      <header className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="hero-bg"
          src="/img/assets/homem-mulher.webp"
          alt="Equipe GTX Sports - Fabrica de uniformes"
        />
        <div className="hero-in">
          <div className="hero-tag">
            <div className="hero-dot" />
            {heroTag}
          </div>
          <h1 className="hero-title" dangerouslySetInnerHTML={{ __html: heroTitulo }} />
          <p className="hero-desc">{heroDesc}</p>
          <div className="hero-actions">
            <a
              href={WA_LINK_DEFAULT}
              className="btn-green"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.374 0 0 5.373 0 12c0 2.127.555 4.135 1.527 5.876L.057 23.998l6.304-1.654A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.656-.514-5.18-1.41l-.37-.22-3.744.98.997-3.648-.24-.376A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              Fale conosco
            </a>
            <a
              href="#historia"
              className="btn-outline"
              style={{ color: "#fff", borderColor: "#fff" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
              Nossa história
            </a>
          </div>
        </div>
      </header>

      {/* ABOUT INTRO */}
      <section className="about-sec">
        <div className="wrap">
          <div className="about-grid">
            <div className="about-img anim-left">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/assets/duas-pessoas.webp"
                alt="Equipe GTX Sports trabalhando na produção de uniformes"
              />
            </div>
            <div className="about-content anim-right">
              <div className="sh-tag">Quem somos</div>
              <h2>
                A GTX Sports é <span>referência</span> em uniformes esportivos
              </h2>
              <p>
                Fundada em 2011 em Mato Grosso, a GTX Sports nasceu do sonho de
                democratizar o acesso a uniformes esportivos de alta qualidade. O
                que começou como uma pequena confecção familiar, hoje é uma das
                maiores fabricantes de uniformes personalizados do Centro-Oeste
                brasileiro.
              </p>
              <p>
                Com mais de 15 anos de experiência, já uniformizamos milhares de
                times, empresas e eventos em todo o Brasil. Nosso compromisso é
                entregar peças com tecnologia de sublimação digital, durabilidade
                e acabamento impecável.
              </p>
              <p>
                Atuamos em diversos segmentos: futebol, ciclismo, fitness,
                running, pesca esportiva e uniformes corporativos, sempre com
                atendimento personalizado e entrega para todo o país.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION / VISION / VALUES */}
      <section className="mvv-sec">
        <div className="wrap">
          <div className="mvv-layout">
            <div className="mvv-left anim-left">
              <div className="sh-tag">Nosso propósito</div>
              <h2>
                Missão, visão e <span>valores</span>
              </h2>
              <p>
                Os pilares que guiam cada decisão, cada peça e cada
                relacionamento que construímos ao longo de mais de 15 anos.
              </p>
            </div>
            <div className="mvv-grid">
              <div className="mvv-card anim-right">
                <div className="mvv-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </div>
                <div>
                  <h3>Missão</h3>
                  <p>
                    Produzir uniformes esportivos e corporativos de alta
                    qualidade, unindo tecnologia, design e atendimento
                    personalizado para vestir a identidade de cada cliente com
                    orgulho e excelência.
                  </p>
                </div>
              </div>
              <div className="mvv-card anim-right">
                <div className="mvv-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
                <div>
                  <h3>Visão</h3>
                  <p>
                    Ser a maior e mais reconhecida marca de uniformes esportivos
                    personalizados do Brasil, referência em inovação, qualidade e
                    satisfação do cliente em cada região do país.
                  </p>
                </div>
              </div>
              <div className="mvv-card anim-right">
                <div className="mvv-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                  </svg>
                </div>
                <div>
                  <h3>Valores</h3>
                  <p>
                    Qualidade sem compromisso, inovação constante, respeito ao
                    cliente, ética em cada relação, compromisso com prazos e
                    paixão pelo esporte que nos move todos os dias.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES DETAIL */}
      <section className="values-sec">
        <div className="wrap">
          <div className="sh">
            <div className="sh-tag">O que nos move</div>
            <h2 className="sh-title">
              Nossos <span style={{ color: "var(--blue)" }}>valores</span> na prática
            </h2>
          </div>
          <div className="values-grid">
            {valoresItens.map((v, i) => (
              <div className="value-card anim" key={i}>
                <div className="value-card-icon">
                  {VALUE_ICONS[i % VALUE_ICONS.length]}
                </div>
                <h4>{v.titulo}</h4>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="timeline-sec" id="historia">
        <div className="wrap">
          <div className="sh">
            <div className="sh-tag">Nossa trajetória</div>
            <h2 className="sh-title">
              Mais de 15 anos de{" "}
              <span style={{ color: "var(--blue)" }}>história</span>
            </h2>
            <p className="sh-desc">
              Marcos importantes que construíram a GTX Sports que você conhece hoje.
            </p>
          </div>
          <div className="timeline">
            <div className="tl-item anim">
              <div className="tl-content">
                <div className="tl-year">2011</div>
                <div className="tl-title">O começo de tudo</div>
                <p className="tl-desc">
                  A GTX Sports nasce em Mato Grosso como uma pequena confecção
                  focada em uniformes para times amadores da região.
                </p>
              </div>
              <div className="tl-center"><div className="tl-dot" /></div>
              <div className="tl-right" />
            </div>
            <div className="tl-item anim">
              <div className="tl-left" />
              <div className="tl-center"><div className="tl-dot" /></div>
              <div className="tl-content">
                <div className="tl-year">2000</div>
                <div className="tl-title">Expansão regional</div>
                <p className="tl-desc">
                  Com a crescente demanda, a empresa amplia sua produção e começa
                  a atender clubes e escolas de todo o estado de Mato Grosso.
                </p>
              </div>
            </div>
            <div className="tl-item anim">
              <div className="tl-content">
                <div className="tl-year">2008</div>
                <div className="tl-title">Tecnologia de sublimação</div>
                <p className="tl-desc">
                  Investimento em tecnologia de sublimação digital, elevando a
                  qualidade das estampas e abrindo novas possibilidades de personalização.
                </p>
              </div>
              <div className="tl-center"><div className="tl-dot" /></div>
              <div className="tl-right" />
            </div>
            <div className="tl-item anim">
              <div className="tl-left" />
              <div className="tl-center"><div className="tl-dot" /></div>
              <div className="tl-content">
                <div className="tl-year">2014</div>
                <div className="tl-title">Novos segmentos</div>
                <p className="tl-desc">
                  Expansão para ciclismo, fitness, pesca esportiva e uniformes
                  corporativos. A GTX passa a ser uma marca multi-segmento.
                </p>
              </div>
            </div>
            <div className="tl-item anim">
              <div className="tl-content">
                <div className="tl-year">2018</div>
                <div className="tl-title">Alcance nacional</div>
                <p className="tl-desc">
                  Começo das entregas para todo o Brasil, com logística
                  estruturada e atendimento digital, atingindo clientes em todos os 26 estados.
                </p>
              </div>
              <div className="tl-center"><div className="tl-dot" /></div>
              <div className="tl-right" />
            </div>
            <div className="tl-item anim">
              <div className="tl-left" />
              <div className="tl-center"><div className="tl-dot" /></div>
              <div className="tl-content">
                <div className="tl-year">2022</div>
                <div className="tl-title">Simulador online</div>
                <p className="tl-desc">
                  Lançamento do simulador digital, permitindo que clientes criem
                  seus próprios uniformes online com visualização em tempo real.
                </p>
              </div>
            </div>
            <div className="tl-item anim">
              <div className="tl-content">
                <div className="tl-year">2025</div>
                <div className="tl-title">Liderança no Centro-Oeste</div>
                <p className="tl-desc">
                  Consolidação como uma das maiores fabricantes de uniformes
                  esportivos da região, com milhares de clientes atendidos e produção em escala.
                </p>
              </div>
              <div className="tl-center"><div className="tl-dot" /></div>
              <div className="tl-right" />
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <div className="sec" style={{ background: "var(--offwhite)" }}>
        <div className="stats-strip">
          <div className="stats-card">
            <h2 className="stats-title anim">
              Mais de 15 anos de <span>tradição têxtil</span> uniformizando o Brasil inteiro
            </h2>
            <div className="stats-grid">
              {statsItens.map((s, i) => (
                <div className="stat-item anim" key={i}>
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="stats-bottom">
              <div className="stats-bottom-text">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                7+ segmentos esportivos e corporativos atendidos com excelência
              </div>
              <a href={WA_LINK_DEFAULT} className="btn-blue" target="_blank" rel="noopener noreferrer">
                Fale com a gente
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* STRUCTURE */}
      <section className="structure-sec">
        <div className="wrap">
          <div className="sh">
            <div className="sh-tag">Nossa estrutura</div>
            <h2 className="sh-title">
              Equipamentos e processos de{" "}
              <span style={{ color: "var(--blue)" }}>ponta</span>
            </h2>
            <p className="sh-desc">
              Uma estrutura completa para garantir qualidade, agilidade e escala em cada pedido.
            </p>
          </div>
          <div className="structure-grid">
            <div className="str-card anim">
              <div className="str-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <h3>Design digital</h3>
              <p>Equipe de designers especializados em arte esportiva, criando layouts personalizados com as últimas tendências do mercado.</p>
            </div>
            <div className="str-card anim">
              <div className="str-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
                </svg>
              </div>
              <h3>Sublimação digital</h3>
              <p>Impressoras de última geração que garantem cores vibrantes, alta definição e durabilidade mesmo após centenas de lavagens.</p>
            </div>
            <div className="str-card anim">
              <div className="str-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
                </svg>
              </div>
              <h3>Corte e costura</h3>
              <p>Maquinário industrial de alta precisão para corte e costura, garantindo acabamento profissional em cada peça produzida.</p>
            </div>
            <div className="str-card anim">
              <div className="str-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h3>Controle de qualidade</h3>
              <p>Inspeção peça a peça antes do envio. Verificamos estampa, costura, medidas e acabamento para garantir a excelência.</p>
            </div>
            <div className="str-card anim">
              <div className="str-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              </div>
              <h3>Logística nacional</h3>
              <p>Parcerias com as melhores transportadoras do país para garantir entregas rápidas e seguras em todos os estados brasileiros.</p>
            </div>
            <div className="str-card anim">
              <div className="str-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                </svg>
              </div>
              <h3>Atendimento dedicado</h3>
              <p>Equipe de consultores especializados que acompanham cada projeto do briefing até a entrega final do pedido.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="fcta">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="fcta-bg"
          src="/img/assets/futebol-segmento.webp"
          alt="Uniformes esportivos GTX Sports"
        />
        <div className="fcta-content anim">
          <h2>
            Pronto para vestir a <span>identidade do seu time</span>?
          </h2>
          <p>
            Fale com nossos consultores e descubra como a GTX Sports pode
            transformar a imagem da sua equipe, empresa ou evento.
          </p>
          <div className="fcta-actions">
            <a href={WA_LINK_DEFAULT} className="btn-green" target="_blank" rel="noopener noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.374 0 0 5.373 0 12c0 2.127.555 4.135 1.527 5.876L.057 23.998l6.304-1.654A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.656-.514-5.18-1.41l-.37-.22-3.744.98.997-3.648-.24-.376A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              Orçamento no WhatsApp
            </a>
            <a href={SIM_LINK} className="btn-blue" target="_blank" rel="noopener noreferrer">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
              </svg>
              Abrir simulador
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
