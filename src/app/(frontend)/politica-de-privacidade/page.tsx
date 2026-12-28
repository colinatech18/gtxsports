import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { buildMetadata } from "@/lib/seo";
import { WebPageJsonLd } from "@/components/WebPageJsonLd";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "politica-page" });
    return buildMetadata({
      fallbackTitle: "Política de Privacidade - GTX Sports",
      fallbackDescription: "A sua privacidade é importante para nós. É política do GTX Sports respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no",
      path: "/politica-de-privacidade",
      ogType: "article",
      seo: (data as Record<string, unknown>).seo as Parameters<typeof buildMetadata>[0]["seo"],
    });
  } catch {
    return buildMetadata({
      fallbackTitle: "Política de Privacidade - GTX Sports",
      fallbackDescription: "A sua privacidade é importante para nós. É política do GTX Sports respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no",
      path: "/politica-de-privacidade",
      ogType: "article",
    });
  }
}

type PoliticaDoc = { titulo?: string; conteudo?: unknown; seo?: Record<string, unknown> };

export default async function PoliticaPage() {
  let doc: PoliticaDoc = {};
  try {
    const payload = await getPayload({ config: configPromise });
    doc = (await payload.findGlobal({ slug: "politica-page" })) as PoliticaDoc;
  } catch { /* use defaults */ }

  const titulo = doc.titulo ?? "Política de Privacidade";

  return (
    <main style={{ paddingTop: 112 }}>
      <WebPageJsonLd path="/politica-de-privacidade/" name="Política de Privacidade - GTX Sports" />
      <section className="sec">
        <div className="wrap" style={{ maxWidth: 800 }}>
          <h1 style={{ fontFamily: "var(--ff-d)", fontSize: "clamp(28px,3vw,42px)", fontWeight: 700, color: "var(--black)", marginBottom: 32 }}>
            {titulo}
          </h1>
          {doc.conteudo ? (
            <div style={{ fontSize: 15, color: "var(--gray)", lineHeight: 1.8 }}>
              <p>O conteúdo desta página está disponível no painel administrativo do Payload CMS.</p>
            </div>
          ) : (
            <div style={{ fontSize: 15, color: "var(--gray)", lineHeight: 1.8 }}>
              <p>A sua privacidade é importante para nós. É política da GTX Sports respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site <strong>gtxsports.com.br</strong>, e outros sites que possuímos e operamos.</p>

              <p>Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.</p>

              <p>Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, protegemos dentro de meios comercialmente aceitáveis para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.</p>

              <p>Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.</p>

              <p>O nosso site pode ter links para sites externos que não são operados por nós. Esteja ciente de que não temos controle sobre o conteúdo e práticas desses sites e não podemos aceitar responsabilidade por suas respectivas <a href="https://politicaprivacidade.com" target="_blank" rel="noopener noreferrer">políticas de privacidade</a>.</p>

              <p>Você é livre para recusar a nossa solicitação de informações pessoais, entendendo que talvez não possamos fornecer alguns dos serviços desejados.</p>

              <p>O uso continuado de nosso site será considerado como aceitação de nossas práticas em torno de privacidade e informações pessoais. Se você tiver alguma dúvida sobre como lidamos com dados do usuário e informações pessoais, entre em contato conosco.</p>

              <h2 style={{ fontFamily: "var(--ff-d)", fontSize: 20, fontWeight: 600, color: "var(--black)", margin: "24px 0 12px" }}>Publicidade e Cookies</h2>
              <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
                <li style={{ marginBottom: 8 }}>O serviço Google AdSense que usamos para veicular publicidade usa um cookie DoubleClick para veicular anúncios mais relevantes em toda a Web e limitar o número de vezes que um determinado anúncio é exibido para você.</li>
                <li style={{ marginBottom: 8 }}>Para mais informações sobre o Google AdSense, consulte as FAQs oficiais sobre privacidade do Google AdSense.</li>
                <li style={{ marginBottom: 8 }}>Utilizamos anúncios para compensar os custos de funcionamento deste site e fornecer financiamento para futuros desenvolvimentos. Os cookies de publicidade comportamental usados por este site foram projetados para garantir que você forneça os anúncios mais relevantes sempre que possível, rastreando anonimamente seus interesses e apresentando coisas semelhantes que possam ser do seu interesse.</li>
                <li style={{ marginBottom: 8 }}>Vários parceiros anunciam em nosso nome e os cookies de rastreamento de afiliados simplesmente nos permitem ver se nossos clientes acessaram o site através de um dos sites de nossos parceiros, para que possamos creditá-los adequadamente e, quando aplicável, permitir que nossos parceiros afiliados ofereçam qualquer promoção que possa fornecê-lo para fazer uma compra.</li>
              </ul>

              <h2 style={{ fontFamily: "var(--ff-d)", fontSize: 20, fontWeight: 600, color: "var(--black)", margin: "24px 0 12px" }}>Compromisso do Usuário</h2>
              <p>O usuário se compromete a fazer uso adequado dos conteúdos e da informação que a GTX Sports oferece no site e com caráter enunciativo, mas não limitativo:</p>
              <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
                <li style={{ marginBottom: 8 }}>A) Não se envolver em atividades que sejam ilegais ou contrárias à boa-fé e à ordem pública;</li>
                <li style={{ marginBottom: 8 }}>B) Não difundir propaganda ou conteúdo de natureza racista, xenofóbica, jogos de azar, qualquer tipo de pornografia ilegal, de apologia ao terrorismo ou contra os direitos humanos;</li>
                <li style={{ marginBottom: 8 }}>C) Não causar danos aos sistemas físicos (hardwares) e lógicos (softwares) da GTX Sports, de seus fornecedores ou terceiros, para introduzir ou disseminar vírus informáticos ou quaisquer outros sistemas de hardware ou software que sejam capazes de causar danos anteriormente mencionados.</li>
              </ul>

              <h2 style={{ fontFamily: "var(--ff-d)", fontSize: 20, fontWeight: 600, color: "var(--black)", margin: "24px 0 12px" }}>Mais informações</h2>
              <p>Esperamos que esteja esclarecido e, como mencionado anteriormente, se houver algo que você não tem certeza se precisa ou não, geralmente é mais seguro deixar os cookies ativados, caso interaja com um dos recursos que usamos em nosso site.</p>

              <p style={{ marginTop: 24, fontSize: 13, color: "var(--gray2, #999)" }}>Esta política é efetiva a partir de <strong>14 de abril de 2026, às 18:58</strong>.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
