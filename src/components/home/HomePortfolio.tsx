interface Props { data: Record<string, unknown> }

export function HomePortfolio({ data }: Props) {
  const port = (data as { portfolio?: { titulo?: string; descricao?: string } }).portfolio ?? {};
  const titulo = port.titulo ?? "Últimos trabalhos";
  const descricao = port.descricao ?? "Veja os criativos e uniformes mais recentes produzidos pela GTX Sports.";

  return (
    <section className="sec sec-gray" id="portfolio">
      <div className="wrap">
        <div className="sh">
          <div className="sh-tag">Portfólio</div>
          <h2 className="sh-title">{titulo}</h2>
          <p className="sh-desc">{descricao}</p>
        </div>
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <a href="https://www.instagram.com/gtxsports/" className="btn-blue" target="_blank" rel="noopener noreferrer">
            Ver mais no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
