"use client";
import { useState } from "react";
import { WA_ORCAMENTO } from "@/data/contato";

interface Props { data: Record<string, unknown> }

type FaqItem = { q: string; a: string };
type FaqData = { titulo?: string; descricao?: string; perguntas?: Array<{ pergunta?: string; resposta?: string }> };

const DEFAULT_FAQS: FaqItem[] = [
  { q: "Qual é o pedido mínimo?", a: "O pedido mínimo é de <strong>20 peças</strong> por pedido. Esse modelo nos permite oferecer personalização completa com custo acessível para equipes de qualquer tamanho." },
  { q: "Quanto tempo leva para entregar?", a: "O prazo médio é de <strong>15 a 25 dias úteis</strong> após a aprovação do layout, dependendo da quantidade e do estado de destino." },
  { q: "Vocês entregam para todo o Brasil?", a: "Sim! Entregamos para todos os estados brasileiros através das principais transportadoras." },
  { q: "Como funciona a personalização?", a: "Nossa equipe de designers cria a arte com a identidade visual da sua empresa. Você <strong>aprova 100% do layout</strong> antes da produção iniciar. Zero surpresas na entrega." },
  { q: "Posso pedir tamanhos variados no mesmo pedido?", a: "Sim! Você pode misturar tamanhos (P, M, G, GG, XG) no mesmo pedido, desde que o total seja de no mínimo 20 peças." },
  { q: "Qual tipo de tecido é usado?", a: "Utilizamos tecidos de <strong>alta performance esportiva</strong> com proteção UV 50+, leves, respiráveis e com sublimação digital que não desbota, mesmo após muitas lavagens." },
  { q: "Como solicito um orçamento?", a: "É simples! Clique no botão <strong>Orçamento no WhatsApp</strong>, envie as informações básicas (quantidade, modelo, cores) e nossa equipe retorna em instantes." },
  { q: "As cores da logo serão reproduzidas fielmente?", a: "Sim! Nossa impressão digital sublimada reproduz qualquer cor com fidelidade. Envie o arquivo com os códigos das cores (Pantone ou CMYK) para garantir a precisão." },
];

export function HomeFAQ({ data }: Props) {
  const [openIdx, setOpenIdx] = useState(0);
  const faqData = (data as { faq?: FaqData }).faq ?? {} as FaqData;
  const titulo = faqData.titulo ?? "Perguntas que todos fazem";
  const descricao = faqData.descricao ?? "Encontre respostas para as principais dúvidas.";

  const faqs: FaqItem[] = faqData.perguntas && faqData.perguntas.length > 0
    ? faqData.perguntas.map((p) => ({ q: p.pergunta ?? "", a: p.resposta ?? "" }))
    : DEFAULT_FAQS;

  return (
    <section className="sec seg-sec" id="perguntas-frequentes">
      <div className="wrap">
        <div className="faq-wrap">
          <div className="faq-left">
            <div className="sh-tag">Tire suas dúvidas</div>
            <h2 className="faq-left-ttl">{titulo}</h2>
            <p className="faq-left-desc">{descricao}</p>
            <a href={WA_ORCAMENTO} target="_blank" rel="noopener noreferrer" className="btn-green">Quero conhecer</a>
          </div>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className={`faq-item${openIdx === i ? " open" : ""}`}>
                <div className="faq-q" onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
                  <span className="faq-num">{String(i + 1).padStart(2, "0")}</span>
                  {faq.q}
                  <div className="faq-arrow">
                    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M2 4l4 4 4-4"/>
                    </svg>
                  </div>
                </div>
                {openIdx === i && (
                  <div className="faq-a" dangerouslySetInnerHTML={{ __html: faq.a }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
