/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  fallbackTitle: "Segmentos - GTX Sports",
  fallbackDescription:
    "Conheça os segmentos de uniformes e camisetas personalizados da GTX Sports: camisetas, atléticas e escolas, futebol, futebol americano, ciclismo, fitness & running, pesca esportiva e corporativo.",
  path: "/segmentos",
});

const SEGMENTS_LIST = [
  { name: "Camisetas", desc: "Camisetas para eventos, times e grupos.", image: "/img/assets/imagens/camisetas.webp", href: "/segmentos/camisetas/" },
  { name: "Atléticas e Escolas", desc: "Uniformes para atléticas universitárias, cursos e escolas.", image: "/img/assets/imagens/atletica.webp", href: "/segmentos/atletica/" },
  { name: "Futebol", desc: "Camisas, shorts e meiões com sublimação total.", image: "/img/assets/imagens/futebol.webp", href: "/segmentos/futebol/" },
  { name: "Futebol Americano", desc: "Jerseys de futebol americano com design 100% da sua equipe.", image: "/img/assets/futebol-segmento.webp", href: "/segmentos/futebol-americano/" },
  { name: "Ciclismo", desc: "Bretelles e jerseys com ajuste aerodinâmico.", image: "/img/assets/imagens/ciclismo.webp", href: "/segmentos/ciclismo/" },
  { name: "Fitness & Running", desc: "Tecidos leves e confortáveis para treinos.", image: "/img/assets/imagens/fitness-runing.webp", href: "/segmentos/fitness-e-running/" },
  { name: "Pesca Esportiva", desc: "Proteção UV 50+ com estampas personalizadas.", image: "/img/assets/imagens/pesca.webp", href: "/segmentos/pesca-esportiva/" },
  { name: "Corporativo", desc: "Uniformes profissionais com a marca da empresa.", image: "/img/assets/imagens/corporativo.webp", href: "/segmentos/corporativo/" },
];

export default function SegmentosIndexPage() {
  return (
    <main className="seglist">
      <div className="wrap">
        <div className="seglist-head">
          <div className="sh-tag sh-tag-w">Segmentos</div>
          <h1 className="sh-title sh-title-w">Uniformes e camisetas para cada segmento</h1>
          <p className="seglist-intro">
            Fabricante de uniformes esportivos personalizados há mais de 15 anos. Escolha
            o segmento ideal para o seu time, evento, grupo ou empresa.
          </p>
        </div>
        <div className="seglist-grid">
          {SEGMENTS_LIST.map((seg) => (
            <a key={seg.href} href={seg.href} className="seg-item">
              <div className="seg-thumb">
                <img src={seg.image} alt={`${seg.name} — GTX Sports`} loading="lazy" />
              </div>
              <div className="seg-name">{seg.name}</div>
              <div className="seg-desc">{seg.desc}</div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
