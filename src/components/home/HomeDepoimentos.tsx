import { WA_ORCAMENTO } from "@/data/contato";
import { GoogleReviewsSlider } from "@/components/GoogleReviewsSlider";

interface Props { data: Record<string, unknown> }

type TestData = {
  titulo?: string;
  descricao?: string;
};

export function HomeDepoimentos({ data }: Props) {
  const dp = ((data as { depoimentos?: TestData }).depoimentos) ?? {} as TestData;
  const titulo = dp.titulo ?? "Empresas que já confiam na GTX";
  const descricao = dp.descricao ?? "Mais de uma década de experiência. Centenas de equipes uniformizadas com qualidade e identidade.";

  return (
    <section className="sec" id="depoimentos">
      <div className="wrap">
        <div className="sh">
          <div className="sh-tag">Depoimentos</div>
          <h2 className="sh-title">{titulo}</h2>
          <p className="sh-desc">{descricao}</p>
        </div>

        <GoogleReviewsSlider />

        <div style={{ textAlign: "center", marginTop: 32 }}>
          <a href={WA_ORCAMENTO} target="_blank" rel="noopener noreferrer" className="btn-green">Faça seu orçamento</a>
          <p style={{ fontSize: 12, color: "var(--gray)", marginTop: 10 }}>Orçamento grátis · pedidos a partir de 20 peças</p>
        </div>
      </div>
    </section>
  );
}
