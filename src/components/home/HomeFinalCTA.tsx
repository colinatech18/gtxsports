import { WA_ORCAMENTO } from "@/data/contato";

interface Props { data: Record<string, unknown> }

export function HomeFinalCTA({ data }: Props) {
  const cta = (data as { ctaFinal?: { titulo?: string; imagemFundo?: string | { url?: string } } }).ctaFinal ?? {};
  const titulo = typeof cta.titulo === "string" ? cta.titulo : "Vista sua equipe<br>com a qualidade.<br><span>Só na GTX Sports.</span>";
  const imgObj = cta.imagemFundo;
  const imagem = typeof imgObj === "object" && imgObj !== null ? (imgObj as { url?: string }).url : imgObj;
  const bgImage = (imagem as string | undefined) ?? "/img/assets/atleta-2.webp";

  return (
    <section className="fcta">
      <img className="fcta-bg" src={bgImage} alt="Atleta GTX Sports" />
      <div className="fcta-top">
        <h2 dangerouslySetInnerHTML={{ __html: titulo }} />
      </div>
      <div className="fcta-bottom">
        <a href={WA_ORCAMENTO} target="_blank" rel="noopener noreferrer" className="btn-green">
          Quero um Orçamento Gratuito
        </a>
        <p>Peça seu orçamento gratuito agora. Sem compromisso. Nossa equipe entra em contato rapidamente.</p>
      </div>
    </section>
  );
}
