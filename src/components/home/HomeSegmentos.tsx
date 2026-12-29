import { SegmentosAutoScroll } from "./SegmentosAutoScroll";

interface Props { data: Record<string, unknown> }

const DEFAULT_SEGMENTS = [
  { image: "/img/assets/imagens/futebol.webp", name: "Futebol", desc: "Camisas, shorts e meiões com sublimação total.", link: "/segmentos/futebol" },
  { image: "/img/assets/imagens/pesca.webp", name: "Pesca esportiva", desc: "Proteção UV 50+ com estampas personalizadas.", link: "/segmentos/pesca-esportiva" },
  { image: "/img/assets/imagens/fitness-runing.webp", name: "Fitness & running", desc: "Tecidos leves e confortáveis para treinos.", link: "/segmentos/fitness-e-running" },
  { image: "/img/assets/imagens/ciclismo.webp", name: "Ciclismo", desc: "Bretelles e jerseys com ajuste aerodinâmico.", link: "/segmentos/ciclismo" },
  { image: "/img/assets/imagens/camisetas.webp", name: "Camisetas", desc: "Camisetas para eventos, times e grupos.", link: "/segmentos/camisetas" },
  { image: "/img/assets/imagens/corporativo.webp", name: "Corporativo", desc: "Uniformes profissionais com a marca da empresa.", link: "/segmentos/corporativo" },
  { image: "/img/assets/freepik__chat-queria-pegar-as-medalhas-e-trazer-para-uma-pe__50621.webp", name: "Medalhas e Troféus", desc: "Premiações personalizadas com acabamento premium.", link: "https://gtxtrofeusemedalhas.com.br/" },
  { image: "/img/assets/bandeiras/banner-01.jpeg", name: "Bandeiras e Faixas", desc: "Bandeiras, bandeirões e faixas personalizadas para marcas e eventos.", link: "/bandeiras-bandeiroes-e-faixas" },
];

type SegItem = { nome?: string; descricao?: string; link?: string; imagem?: { url?: string } | number | null };

export function HomeSegmentos({ data }: Props) {
  const seg = (data as { segmentos?: { titulo?: string; itens?: SegItem[] } }).segmentos ?? {};
  const titulo = seg.titulo ?? "Uniformes e camisetas para qualquer momento";

  const cmsSegments = (seg.itens ?? []).flatMap((it) => {
    const image = typeof it.imagem === "object" && it.imagem ? it.imagem.url : undefined;
    return image && it.nome && it.link
      ? [{ image, name: it.nome, desc: it.descricao ?? "", link: it.link }]
      : [];
  });
  const segments = cmsSegments.length ? cmsSegments : DEFAULT_SEGMENTS;

  return (
    <section className="sec seg-sec" id="segmentos">
      <div className="wrap">
        <div className="seg-header">
          <div>
            <div className="sh-tag sh-tag-w">Segmentos</div>
            <h2 className="sh-title sh-title-w" style={{ textAlign: "left", fontWeight: 500 }}>{titulo}</h2>
          </div>
        </div>
      </div>
      <div className="seg-track-wrap">
        <div className="seg-track" id="segTrack">
          {[0, 1].map((pass) =>
            segments.map((seg, i) => (
              <a
                key={`${pass}-${i}`}
                href={seg.link}
                className="seg-item"
                aria-hidden={pass === 1 ? "true" : undefined}
                tabIndex={pass === 1 ? -1 : undefined}
              >
                <div className="seg-thumb">
                  <img src={seg.image} alt={seg.name} loading="lazy" />
                </div>
                <div className="seg-name">{seg.name}</div>
                <div className="seg-desc">{seg.desc}</div>
              </a>
            ))
          )}
        </div>
      </div>
      <SegmentosAutoScroll />
    </section>
  );
}
