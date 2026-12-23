import Image from "next/image";
import Link from "next/link";
import { EMAIL, TELEFONE, WA_FLOAT } from "@/data/contato";

const linksInstitucional = [
  { label: "Início", href: "/" },
  { label: "Nossa História", href: "/empresa" },
];

const linksProdutos = [
  { label: "Ciclismo", href: "/segmentos/ciclismo" },
  { label: "Corporativo", href: "/segmentos/corporativo" },
  { label: "Camisetas", href: "/segmentos/camisetas" },
  { label: "Atléticas e Escolas", href: "/segmentos/atletica" },
  { label: "Fitness & Running", href: "/segmentos/fitness-e-running" },
  { label: "Futebol", href: "/segmentos/futebol" },
  { label: "Pesca Esportiva", href: "/segmentos/pesca-esportiva" },
  { label: "Medalhas e Troféus", href: "/trofeus-e-medalhas" },
  { label: "Moedas Personalizadas", href: "/moedas-personalizadas" },
  { label: "Bandeiras e Faixas", href: "/bandeiras-bandeiroes-e-faixas" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <footer>
        <div className="wrap">
          <div className="footer-grid">
            {/* Brand */}
            <div>
              <Image
                className="footer-logo"
                src="/logo-white.svg"
                alt="GTX Sports"
                width={140}
                height={36}
              />
              <p className="footer-txt">
                Fabricante de uniformes esportivos personalizados há mais de 15 anos.
              </p>
              <div className="f-social">
                <a href="https://facebook.com/gtxsports" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg viewBox="0 0 16 16" fill="currentColor" width="13">
                    <path d="M9 5.5V4a.5.5 0 01.5-.5H11V1.5H9.5C7.567 1.5 6 3.067 6 5v.5H4.5V8H6v6.5h3V8h2l.5-2.5H9z"/>
                  </svg>
                </a>
                <a href="https://instagram.com/gtxsports" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <svg viewBox="0 0 16 16" fill="currentColor" width="13">
                    <path d="M8 5.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM3.5 8a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zm9.75-4.75a1 1 0 100 2 1 1 0 000-2zM1.5 5.5A4 4 0 015.5 1.5h5a4 4 0 014 4v5a4 4 0 01-4 4h-5a4 4 0 01-4-4v-5zm4-2a2 2 0 00-2 2v5a2 2 0 002 2h5a2 2 0 002-2v-5a2 2 0 00-2-2h-5z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Institucional */}
            <div className="fc">
              <h4>Institucional</h4>
              <ul>
                {linksInstitucional.map((l) => (
                  <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Monte seu uniforme */}
            <div className="fc">
              <h4>Monte Seu Uniforme</h4>
              <ul>
                {linksProdutos.map((l) => (
                  <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Contato */}
            <div className="f-contact">
              <h4>Contato</h4>
              <div className="f-row">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 4l6 5 6-5"/><rect x="1" y="3" width="14" height="10" rx="2"/></svg>
                <p><a href={EMAIL.href}>{EMAIL.display}</a></p>
              </div>
              <div className="f-row">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 2a1 1 0 011-1h2l1 4-1.5 1.5a11 11 0 004 4L11 9l4 1v2a1 1 0 01-1 1C6 13 2 9 2 3"/></svg>
                <p><a href={TELEFONE.href}>{TELEFONE.display}</a></p>
              </div>
              <div className="f-row">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 1C5.239 1 3 3.239 3 6c0 4.418 5 9 5 9s5-4.582 5-9c0-2.761-2.239-5-5-5zm0 7a2 2 0 110-4 2 2 0 010 4z"/></svg>
                <p><strong>Mato Grosso · Brasil</strong></p>
              </div>
              <div className="f-hrs">
                <h5>Atendimento</h5>
                <p><strong>Seg–Sex</strong> 8h às 18h</p>
                <p><strong>Sábado</strong> 8h às 12h</p>
              </div>
            </div>
          </div>

          <div className="f-bottom">
            <span>© {year} <strong>GTX Sports</strong>. Todos os direitos reservados.</span>
            <span>Desenvolvido por <a href="https://colinatech.com.br" target="_blank" rel="noopener noreferrer">Colina Tech</a></span>
            <span><Link href="/politica-de-privacidade">Política de Privacidade</Link></span>
          </div>
        </div>
      </footer>

      {/* WhatsApp float */}
      <a href={WA_FLOAT} target="_blank" rel="noopener noreferrer" className="wa" aria-label="WhatsApp GTX Sports">
        <svg viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.374 0 0 5.373 0 12c0 2.127.555 4.135 1.527 5.876L.057 23.998l6.304-1.654A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.656-.514-5.18-1.41l-.37-.22-3.744.98.997-3.648-.24-.376A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>
      </a>
    </>
  );
}
