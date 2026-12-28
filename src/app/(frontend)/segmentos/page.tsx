/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { getSeoMetadata } from "@/lib/seo";
import { WebPageJsonLd } from "@/components/WebPageJsonLd";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const path = "/segmentos";
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "segmentos-page" });
    return getSeoMetadata(
      (data as Record<string, unknown>).meta as Parameters<typeof getSeoMetadata>[0],
      { path },
    );
  } catch {
    return getSeoMetadata(null, { path });
  }
}

const SEGMENTS_LIST = [
  { name: "Camisetas", desc: "Camisetas para eventos, times e grupos.", image: "/img/assets/imagens/camisetas.webp", href: "/segmentos/camisetas/" },
  { name: "Atléticas e Escolas", desc: "Uniformes para atléticas universitárias, cursos e escolas.", image: "/img/assets/imagens/atletica.webp", href: "/segmentos/atletica/" },
  { name: "Futebol", desc: "Camisas, shorts e meiões com sublimação total.", image: "/img/assets/imagens/futebol.webp", href: "/segmentos/futebol/" },
  { name: "Futebol Americano", desc: "Jerseys de futebol americano com design 100% da sua equipe.", image: "/img/assets/futebol-segmento.webp", href: "/futebol-americano/" },
  { name: "Ciclismo", desc: "Bretelles e jerseys com ajuste aerodinâmico.", image: "/img/assets/imagens/ciclismo.webp", href: "/segmentos/ciclismo/" },
  { name: "Fitness & Running", desc: "Tecidos leves e confortáveis para treinos.", image: "/img/assets/imagens/fitness-runing.webp", href: "/segmentos/fitness-e-running/" },
  { name: "Pesca Esportiva", desc: "Proteção UV 50+ com estampas personalizadas.", image: "/img/assets/imagens/pesca.webp", href: "/segmentos/pesca-esportiva/" },
  { name: "Corporativo", desc: "Uniformes profissionais com a marca da empresa.", image: "/img/assets/imagens/corporativo.webp", href: "/segmentos/corporativo/" },
];

export default function SegmentosIndexPage() {
  return (
    <main className="seglist">
      <WebPageJsonLd path="/segmentos/" name="Segmentos - GTX Sports" />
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
