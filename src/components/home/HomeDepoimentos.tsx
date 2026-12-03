import { WA_ORCAMENTO } from "@/data/contato";

interface Props { data: Record<string, unknown> }

type TestData = {
  titulo?: string;
  descricao?: string;
  itens?: Array<{ text: string; name: string; initials: string; location: string }>;
};

const DEFAULT_TESTS = [
  { text: '"Tive uma ótima experiência com GTX, sempre um atendimento muito bom, matéria de excelência. Sempre gostei de trabalhar com a GTX!"', name: "Pancadinha Bike Shop", initials: "PB", location: "Pará" },
  { text: '"Qualidade impecável nos uniformes de ciclismo. Arte fiel ao projeto, tecido de alta performance. Nossa equipe adorou o resultado!"', name: "Equipe Ciclistas MT", initials: "EC", location: "MT" },
  { text: '"Pedimos camisetas para nossa empresa e ficamos muito satisfeitos. Prazo cumprido, cores vibrantes e o acabamento é de primeiro nível."', name: "RB Marketing Digital", initials: "RM", location: "São Paulo - SP" },
];

const STARS = Array(5).fill(null);

export function HomeDepoimentos({ data }: Props) {
  const dp = ((data as { depoimentos?: TestData }).depoimentos) ?? {} as TestData;
  const titulo = dp.titulo ?? "Empresas que já confiam na GTX";
  const descricao = dp.descricao ?? "Mais de uma década de experiência. Centenas de equipes uniformizadas com qualidade e identidade.";
  const itens = dp.itens && dp.itens.length > 0 ? dp.itens : DEFAULT_TESTS;

  return (
    <section className="sec" id="depoimentos">
      <div className="wrap">
        <div className="sh">
          <div className="sh-tag">Depoimentos</div>
          <h2 className="sh-title">{titulo}</h2>
          <p className="sh-desc">{descricao}</p>
        </div>
        <div className="test-grid">
          {itens.map((t, i) => (
            <div className="test-card" key={i}>
              <div className="test-stars">
                {STARS.map((_, si) => (
                  <svg key={si} viewBox="0 0 16 16"><path d="M8 1l2 4h5l-4 3 1.5 5L8 11l-4.5 2.5L5 8.5 1 5.5h5z" fill="currentColor"/></svg>
                ))}
              </div>
              <p className="test-text">{t.text}</p>
              <div className="test-author">
                <div className="test-avatar">{t.initials}</div>
                <div>
                  <div className="test-name">{t.name}</div>
                  <div className="test-loc">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 32 }}>
          <a href={WA_ORCAMENTO} target="_blank" rel="noopener noreferrer" className="btn-green">Faça seu orçamento</a>
          <p style={{ fontSize: 12, color: "var(--gray)", marginTop: 10 }}>Orçamento grátis · pedidos a partir de 20 peças</p>
        </div>
      </div>
    </section>
  );
}
