import { WA_ORCAMENTO } from "@/data/contato";

interface Props { data: Record<string, unknown> }

const DEFAULT_STEPS = [
  { label: "Passo 1", desc: "Solicite o orçamento pelo WhatsApp com as informações básicas do pedido." },
  { label: "Passo 2", desc: "Nossa equipe cria a arte com a identidade visual da sua empresa." },
  { label: "Passo 3", desc: "Você aprova cada detalhe antes de iniciar a produção. Zero surpresas." },
  { label: "Passo 4", desc: "Produção com impressão digital, corte a laser e envio para todo o Brasil." },
];

const ICONS = [
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  <svg key="4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
];

export function HomeHIW({ data }: Props) {
  const cf = (data as { comoFunciona?: { titulo?: string; etapas?: Array<{ label: string; desc: string }> } }).comoFunciona ?? {};
  const titulo = cf.titulo ?? "Personalizamos seu uniforme e camiseta<br>do design à entrega";
  const steps = cf.etapas && cf.etapas.length > 0 ? cf.etapas : DEFAULT_STEPS;

  return (
    <section className="sec" id="como-funciona">
      <div className="wrap">
        <div className="hiw-card">
          <div className="hiw-top">
            <h2 dangerouslySetInnerHTML={{ __html: titulo }} />
          </div>
          <div className="hiw-steps">
            {steps.map((step, i) => (
              <div className="hiw-step" key={i}>
                <div className="hiw-step-icon">{ICONS[i] ?? ICONS[0]}</div>
                <div className="hiw-step-label">{step.label}</div>
                <p className="hiw-step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="hiw-cta">
            <a href={WA_ORCAMENTO} target="_blank" rel="noopener noreferrer" className="btn-green">
              Orçamento rápido no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
