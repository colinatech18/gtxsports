"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { SIMULADOR_URL, WA_ORCAMENTO } from "@/data/contato";

const SOLID_NAV_PAGES = [
  "/moedas-personalizadas",
  "/trofeus-e-medalhas",
  "/trofeus",
  "/trofeu",
  "/politica-de-privacidade",
];

const NAV_CATS = [
  { label: "Ciclismo", href: "/segmentos/ciclismo", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 100-2 1 1 0 000 2z" fill="currentColor"/><path d="M12 17.5V14l-3-3 4-3 2 3h3"/></svg> },
  { label: "Corporativo", href: "/segmentos/corporativo", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg> },
  { label: "Camisetas", href: "/segmentos/camisetas", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg> },
  { label: "Fitness", href: "/segmentos/fitness-e-running", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
  { label: "Futebol", href: "/segmentos/futebol", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="12 8 8.5 11 10 15 14 15 15.5 11"/></svg> },
  { label: "Pesca", href: "/segmentos/pesca-esportiva", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 3a3 3 0 00-3 3c0 1.66 3 5 3 5s3-3.34 3-5a3 3 0 00-3-3z"/><path d="M18 8v13"/><path d="M6 21c3-3 5-7.5 5-12"/><path d="M6 21c-3-3-5-7.5-5-12"/><circle cx="6" cy="6" r="3"/></svg> },
  { label: "Troféus", href: "/trofeu", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg> },
  { label: "Medalhas", href: "/trofeus-e-medalhas", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg> },
  { label: "Moedas", href: "/moedas-personalizadas", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M9 12h6"/><path d="M12 9v6"/></svg> },
  { label: "Bandeiras", href: "/bandeiras-bandeiroes-e-faixas", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg> },
];

export function Header() {
  const pathname = usePathname();
  const isSolidNav = SOLID_NAV_PAGES.some((p) => pathname === p || pathname === p + "/");
  const [scrolled, setScrolled] = useState(isSolidNav);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(isSolidNav || window.scrollY > 10);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isSolidNav]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  function close() { setMenuOpen(false); }

  return (
    <nav ref={navRef} className={scrolled ? "scrolled scrolled-fixed" : ""}>
      {/* Top row */}
      <div className="nav-top">
        <Link href="/" className="nav-logo" onClick={close}>
          <Image
            src="/logo-white.svg"
            alt="GTX Sports"
            width={160}
            height={48}
            priority
            style={{ filter: scrolled ? "invert(1)" : "none" }}
          />
        </Link>

        <div className="nav-top-links">
          <Link href="/">Home</Link>
          <Link href="/empresa">Empresa</Link>
          <a href={SIMULADOR_URL} target="_blank" rel="noopener noreferrer" className="nav-sim">Simulador</a>
          <a href={WA_ORCAMENTO} target="_blank" rel="noopener noreferrer" className="nav-cta">Orçamento aqui</a>
        </div>

        <button className="nav-ham" aria-label="Menu" onClick={() => setMenuOpen(true)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
      </div>

      {/* Category bar */}
      <div className="nav-cats">
        <div className="nav-cats-in">
          {NAV_CATS.map((cat) => (
            <Link key={cat.href} href={cat.href}>
              {cat.icon}
              {cat.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`nav-mob${menuOpen ? " open" : ""}`}>
        <button className="nav-close" aria-label="Fechar" onClick={close}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
        <div className="nav-mob-top">
          <Link href="/" onClick={close}>Home</Link>
          <Link href="/empresa" onClick={close}>Empresa</Link>
          <span className="nav-mob-label">Produtos</span>
          <div className="nav-mob-products">
            {NAV_CATS.map((cat) => (
              <Link key={cat.href} href={cat.href} onClick={close}>{cat.label}</Link>
            ))}
          </div>
        </div>
        <div className="nav-mob-bottom">
          <a href={SIMULADOR_URL} target="_blank" rel="noopener noreferrer" className="nav-sim" onClick={close}>Simulador</a>
          <a href={WA_ORCAMENTO} target="_blank" rel="noopener noreferrer" className="nav-cta" onClick={close}>Orçamento aqui</a>
        </div>
      </div>
    </nav>
  );
}
