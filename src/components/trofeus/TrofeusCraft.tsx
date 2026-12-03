interface DetailCard {
  imagem?: { url?: string };
  titulo?: string;
  desc?: string;
}

interface CraftData {
  tag?: string;
  titulo?: string;
  descricao?: string;
  imagemPrincipal?: { url?: string };
  detalhes?: DetailCard[];
}

const DEFAULT_CRAFT: CraftData = {
  tag: "Artesanato & Acabamento",
  titulo: "Cada detalhe feito com precisão",
  descricao:
    "Nossas peças combinam tecnologia de ponta com acabamento artesanal. Impressão UV de alta resolução, corte a laser e personalização completa em cada troféu ou medalha.",
  imagemPrincipal: { url: "/img/assets/closeazul.webp" },
  detalhes: [
    { titulo: "Impressão UV", desc: "Alta resolução com cores vivas e duradouras" },
    { titulo: "Corte a laser", desc: "Precisão milimétrica em acrílico e MDF" },
    { titulo: "Personalização total", desc: "Cores, formatos e texturas à sua escolha" },
    { titulo: "Acabamento premium", desc: "Toque final que eleva qualquer premiação" },
  ],
};

export function TrofeusCraft({ data }: { data?: CraftData }) {
  const d = { ...DEFAULT_CRAFT, ...data };
  const detalhes = d.detalhes?.length ? d.detalhes : DEFAULT_CRAFT.detalhes!;

  return (
    <section className="trof-craft">
      <div className="wrap">
        <div className="trof-craft-grid">
          <div className="trof-craft-img">
            {d.imagemPrincipal?.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={d.imagemPrincipal.url} alt={d.titulo ?? "Craft GTX Sports"} loading="lazy" />
            ) : (
              <div style={{ width: "100%", height: "100%", background: "var(--border)" }} />
            )}
          </div>
          <div className="trof-craft-body">
            <div className="sh-tag">{d.tag}</div>
            <h2>{d.titulo}</h2>
            <p>{d.descricao}</p>
          </div>
        </div>

        <div className="trof-detail-cards">
          {detalhes.map((card, i) => (
            <div key={i} className="trof-detail-card">
              {card.imagem?.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={card.imagem.url} alt={card.titulo ?? ""} loading="lazy" />
              ) : (
                <div style={{ width: "100%", aspectRatio: "4/3", background: `hsl(${220 + i * 20},20%,92%)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 28 }}>{(["🏆", "🥇", "✂️", "⭐"] as string[])[i] ?? "⭐"}</span>
                </div>
              )}
              <div className="trof-detail-card-body">
                {card.titulo && <h4>{card.titulo}</h4>}
                {card.desc && <p>{card.desc}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
