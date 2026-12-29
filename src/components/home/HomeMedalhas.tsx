import { WA_MEDALHAS } from "@/data/contato";

interface Props { data: Record<string, unknown> }

type MedData = {
  preTitulo?: string;
  titulo?: string;
  subtitulo?: string;
  texto?: string;
  lista?: Array<string | { item?: string }>;
  imagem?: string | { url?: string };
};

function listText(v: string | { item?: string }): string {
  return typeof v === "object" && v !== null ? (v.item ?? "") : v;
}

const DEFAULT_LIST = [
  "Design exclusivo em cada peça",
  "Impressão digital UV de alta resolução",
  "Corte a laser de precisão milimétrica",
  "Personalização total: formato, cores, texturas e fita",
];

export function HomeMedalhas({ data }: Props) {
  const m = ((data as { medalhas?: MedData }).medalhas) ?? {} as MedData;

  const imgSrc = m.imagem && typeof m.imagem === "object" ? (m.imagem as { url?: string }).url : m.imagem;
  const imagem = imgSrc ?? "/img/assets/freepik__chat-queria-pegar-as-medalhas-e-trazer-para-uma-pe__50621.webp";
  const pre = m.preTitulo ?? "Nova linha 2026";
  const titulo = m.titulo ?? "Medalhas e troféus personalizados para premiações memoráveis";
  const sub = m.subtitulo ?? "Transforme conquistas em lembranças eternas!";
  const texto = m.texto ?? "Produzidos com tecnologia de ponta para garantir acabamento impecável e durabilidade superior em cada peça.";
  const lista = m.lista && m.lista.length > 0 ? m.lista : DEFAULT_LIST;

  return (
    <>
      <div className="sep" />
      <section className="sec seg-sec" id="trofeus-medalhas">
        <div className="wrap">
          <div className="medals-grid">
            <div>
              <div className="medals-pre">{pre}</div>
              <h2 className="medals-ttl">{titulo}</h2>
              <p className="medals-sub">{sub}</p>
              <p className="medals-body">{texto}</p>
              <ul className="medals-list">
                {lista.map((item, i) => <li key={i}>{listText(item)}</li>)}
              </ul>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", marginTop: 8 }}>
                <a href="https://gtxtrofeusemedalhas.com.br/" className="btn-blue" target="_blank" rel="noopener noreferrer">Saiba mais</a>
                <a href={WA_MEDALHAS} className="btn-green" target="_blank" rel="noopener noreferrer">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 0 0 .612.616l4.556-1.473A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.37 0-4.567-.82-6.3-2.188l-.44-.352-3.2 1.035 1.054-3.144-.378-.457A9.953 9.953 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
                  Orçamento pelo WhatsApp
                </a>
              </div>
            </div>
            <div className="medals-img-wrap">
              <img src={imagem} alt="Medalhas e troféus personalizados GTX Sports" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
      <div className="sep" />
    </>
  );
}
