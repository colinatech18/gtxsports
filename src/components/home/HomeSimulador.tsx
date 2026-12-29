import { SIMULADOR_URL } from "@/data/contato";

interface Props { data: Record<string, unknown> }

type SimData = {
  titulo?: string;
  descricao?: string;
  features?: Array<{ titulo?: string; subtitulo?: string }>;
};

const ICONS = [
  <svg key="0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
];

const DEFAULT_FEATURES = [
  { ttl: "Personalize em tempo real", sub: "Cores, estampas e logomarca" },
  { ttl: "Aprove antes de produzir", sub: "Zero surpresas na entrega" },
  { ttl: "100% online", sub: "Sem precisar ir até a loja" },
  { ttl: "Suporte de designer", sub: "Dedicado ao seu pedido" },
];

export function HomeSimulador({ data }: Props) {
  const sim = ((data as { simuladorCta?: SimData }).simuladorCta) ?? {} as SimData;
  const titulo = sim.titulo ?? "Veja seu Uniforme antes de Produzir";
  const descricao = sim.descricao ?? "Acesse o simulador 3D da GTX Sports. Use sua imaginação para criar do seu jeito — sem precisar ir até a loja.";

  const cmsFeatures = (sim.features ?? []).flatMap((f) =>
    f.titulo ? [{ ttl: f.titulo, sub: f.subtitulo ?? "" }] : [],
  );
  const features = cmsFeatures.length ? cmsFeatures : DEFAULT_FEATURES;

  return (
    <section className="sec" id="simulador-3d">
      <div className="wrap">
        <div className="sim-grid">
          <div className="sim-left">
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "rgba(255,255,255,.7)", marginBottom: 10 }}>Simulador 3D</p>
            <h2 className="sim-ttl">{titulo}</h2>
            <p className="sim-sub">{descricao}</p>
            <a href={SIMULADOR_URL} target="_blank" rel="noopener noreferrer" className="btn-outline-w">Acesse o simulador 3D</a>
          </div>
          <div className="sim-right">
            {features.map((f, i) => (
              <div className="sim-feat" key={i}>
                {ICONS[i] ?? ICONS[0]}
                <div className="sim-feat-ttl">{f.ttl}</div>
                <div className="sim-feat-sub">{f.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
