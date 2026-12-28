interface Props { data: Record<string, unknown> }

type PortfolioData = {
  tag?: string;
  titulo?: string;
  descricao?: string;
  botaoTexto?: string;
  botaoLink?: string;
  itens?: Array<{ link?: string; imagem?: { url?: string } | number | null }>;
};

const IG = "/img/assets/bandeiras/instagram";

const REELS_DEFAULT = [
  "https://www.instagram.com/reel/DaBbx2RBiWn/",
  "https://www.instagram.com/reel/DaAn5MJomJW/",
  "https://www.instagram.com/reel/DZ51nhtxQGk/",
  "https://www.instagram.com/reel/DZp5ThZo8jN/",
  "https://www.instagram.com/reel/DZXyx8oIKK1/",
  "https://www.instagram.com/reel/DZP57lPoE-Q/",
  "https://www.instagram.com/reel/DZNrXdhJah2/",
  "https://www.instagram.com/reel/DZINEyNozUD/",
];

export function HomePortfolio({ data }: Props) {
  const port = ((data as { portfolio?: PortfolioData }).portfolio) ?? {};
  const tag = port.tag ?? "Portfólio";
  const titulo = port.titulo ?? "Últimos trabalhos";
  const descricao = port.descricao ?? "Veja os criativos e uniformes mais recentes produzidos pela GTX Sports.";

  const cmsReels = (port.itens ?? []).flatMap((it) => {
    const src = typeof it.imagem === "object" && it.imagem ? it.imagem.url : undefined;
    return src && it.link ? [{ href: it.link, src }] : [];
  });
  const reels = cmsReels.length
    ? cmsReels
    : REELS_DEFAULT.map((href, i) => ({ href, src: `${IG}/reel-${i + 1}.webp` }));

  return (
    <section className="sec sec-gray" id="portfolio">
      <div className="wrap">
        <div className="sh">
          <div className="sh-tag">{tag}</div>
          <h2 className="sh-title">{titulo}</h2>
          <p className="sh-desc">{descricao}</p>
        </div>

        <div className="cv-ig__grid" style={{ marginTop: 0 }}>
          {reels.map(({ href, src }, i) => (
            <a
              key={`${href}-${i}`}
              href={href}
              className="cv-ig__item"
              target="_blank"
              rel="noopener nofollow"
              aria-label={`Ver vídeo ${i + 1} no Instagram da GTX Sports`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" />
              <svg className="cv-ig__play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z" />
              </svg>
            </a>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 24 }}>
          <a
            href={port.botaoLink ?? "https://www.instagram.com/gtxsports/"}
            className="btn-blue"
            target="_blank"
            rel="noopener noreferrer"
          >
            {port.botaoTexto ?? "Ver mais no Instagram"}
          </a>
        </div>
      </div>
    </section>
  );
}
