import { WA_MEDALHAS } from "@/data/contato";

interface HeroData {
  tag?: string;
  titulo?: string;
  descricao?: string;
  imagemDesktop?: { url?: string };
  imagemMobile?: { url?: string };
}

const DEFAULTS: HeroData = {
  tag: "Nova linha GTX 2026",
  titulo: "Troféus e Medalhas <span>Personalizados</span>",
  descricao:
    "Premiações que ficam na memória. Design exclusivo, impressão digital UV e corte a laser para eventos esportivos, corporativos e culturais.",
  imagemDesktop: { url: "/img/assets/freepik__chat-queria-pegar-as-medalhas-e-trazer-para-uma-pe__50621.webp" },
};

export function TrofeusHero({ data }: { data?: HeroData }) {
  const d = { ...DEFAULTS, ...data };
  const waLink = `${WA_MEDALHAS}?text=${encodeURIComponent("Olá, vim pelo site e gostaria de um orçamento de troféus e medalhas personalizados")}`;
  const imgSrc = d.imagemDesktop?.url ?? "";

  return (
    <section className="trof-hero">
      {imgSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="trof-hero__img" src={imgSrc} alt="" aria-hidden="true" />
      )}
      <div className="trof-hero__overlay" />
      <div className="trof-hero__in wrap">
        <div className="hero-tag"><div className="hero-dot" />{d.tag}</div>
        <h1
          className="hero-title"
          dangerouslySetInnerHTML={{ __html: d.titulo ?? "" }}
        />
        <p className="hero-desc" style={{ maxWidth: 560, marginBottom: 32 }}>{d.descricao}</p>
        <div className="hero-actions">
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-green">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.374 0 0 5.373 0 12c0 2.127.555 4.135 1.527 5.876L.057 23.998l6.304-1.654A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.656-.514-5.18-1.41l-.37-.22-3.744.98.997-3.648-.24-.376A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            Orçamento pelo WhatsApp
          </a>
          <a href="https://gtxtrofeusemedalhas.com.br/" target="_blank" rel="noopener noreferrer" className="btn-outline-w">
            Ver catálogo
          </a>
        </div>
      </div>
    </section>
  );
}
