import { WA_ORCAMENTO } from "@/data/contato";

interface Props { data: Record<string, unknown> }

type StatsData = {
  titulo?: string;
  rodape?: string;
  itens?: Array<{ num: string; label: string }>;
};

const DEFAULT_STATS = [
  { num: "+15", label: "Anos de tradição têxtil e experiência no mercado" },
  { num: "100%", label: "Impressão digital sem limite de cores" },
  { num: "UV 50+", label: "Proteção integrada ao tecido esportivo" },
  { num: "20", label: "Peças mínimas por modelo" },
];

export function HomeStats({ data }: Props) {
  const st = ((data as { estatisticas?: StatsData }).estatisticas) ?? {} as StatsData;
  const titulo = st.titulo ?? "A maior referência em <span>uniformes esportivos</span> personalizados do Brasil";
  const rodape = st.rodape ?? "Qualidade que representa sua empresa em todo lugar";
  const itens = st.itens && st.itens.length > 0 ? st.itens : DEFAULT_STATS;

  return (
    <div className="sec">
      <div className="stats-strip">
        <div className="stats-card">
          <h2 className="stats-title" dangerouslySetInnerHTML={{ __html: titulo }} />
          <div className="stats-grid">
            {itens.map((s, i) => (
              <div className="stat-item" key={i}>
                <div className="stat-num">{s.num}</div>
                <div className="stat-lbl">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="stats-bottom">
            <div className="stats-bottom-text">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              {rodape}
            </div>
            <a href={WA_ORCAMENTO} target="_blank" rel="noopener noreferrer" className="btn-blue">Saiba mais sobre nós</a>
          </div>
        </div>
      </div>
    </div>
  );
}
