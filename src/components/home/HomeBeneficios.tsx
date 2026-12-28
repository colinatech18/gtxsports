import { MobileCardsSwiper } from "./MobileCardsSwiper";

interface Props { data: Record<string, unknown> }

type Ben = { titulo?: string; descricao?: string; imagem?: string | { url?: string }; cards?: Array<{ title: string; desc: string }> };

const DEFAULT_CARDS = [
  { title: "Identidade visual coerente", desc: "Marca presente em todos os pontos de contato com o cliente." },
  { title: "Impressão 100% digital", desc: "Reprodução perfeita da logomarca. Sem limite de cores." },
  { title: "Cores que não desbotam", desc: "Durabilidade superior. Menos trocas, menos custo." },
  { title: "Entrega em todo o Brasil", desc: "Envio para qualquer estado do Brasil." },
  { title: "A partir de 20 peças", desc: "Pedido mínimo acessível para qualquer tamanho de empresa." },
  { title: "Simulador 3D online", desc: "Visualize e aprove o uniforme antes de produzir." },
];

const BEN_ICONS = [
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><polyline points="8 21 12 17 16 21"/></svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>,
  <svg key="4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  <svg key="5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-4 0v2"/></svg>,
  <svg key="6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>,
];

export function HomeBeneficios({ data }: Props) {
  const ben = ((data as { beneficios?: Ben }).beneficios) ?? {} as Ben;

  const imgSrc = ben.imagem && typeof ben.imagem === "object" ? (ben.imagem as { url?: string }).url : ben.imagem;
  const benImage = imgSrc ?? "/img/assets/homem-mulher.webp";
  const titulo = ben.titulo ?? "Empresa Nº1 em uniformes e camisetas personalizadas";
  const descricao = ben.descricao ?? "Quando você investe em um uniforme de qualidade, quem ganha é a empresa, o colaborador e o cliente que enxerga profissionalismo.";
  const cards = ben.cards && ben.cards.length > 0 ? ben.cards : DEFAULT_CARDS;

  return (
    <section className="sec" id="uniformes-esportivos">
      <div className="wrap">
        <div className="ben-grid">
          <div className="ben-img">
            <img src={benImage} alt="Uniformes esportivos GTX Sports" loading="lazy" style={{ margin: 0, zIndex: 1 }} />
          </div>
          <div className="ben-content">
            <div className="sh-tag">Benefícios</div>
            <h2 style={{ fontFamily: "var(--ff-d)", fontSize: "clamp(24px,2.8vw,36px)", fontWeight: 500, letterSpacing: "-.5px", lineHeight: 1.2, marginBottom: 24, color: "var(--black)" }}>{titulo}</h2>
            <p style={{ fontSize: 14, color: "var(--gray)", lineHeight: 1.8, marginBottom: 28 }}>{descricao}</p>
            <div className="ben-cards">
              {cards.map((card, i) => (
                <div className="ben-card" key={i}>
                  <div className="ben-card-icon">{BEN_ICONS[i] ?? BEN_ICONS[0]}</div>
                  <div className="ben-card-ttl">{card.title}</div>
                  <div className="ben-card-sub">{card.desc}</div>
                </div>
              ))}
            </div>
            <MobileCardsSwiper className="ben-cards-mobile">
              {cards.map((card, i) => (
                <div className="ben-card" key={i}>
                  <div className="ben-card-icon">{BEN_ICONS[i] ?? BEN_ICONS[0]}</div>
                  <div className="ben-card-ttl">{card.title}</div>
                  <div className="ben-card-sub">{card.desc}</div>
                </div>
              ))}
            </MobileCardsSwiper>
          </div>
        </div>
      </div>
    </section>
  );
}
