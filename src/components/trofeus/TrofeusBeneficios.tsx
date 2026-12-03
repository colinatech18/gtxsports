interface BeneficioItem {
  icone?: string;
  texto: string;
}

const DEFAULT_BENEFICIOS: BeneficioItem[] = [
  { texto: "Impressão UV de alta resolução" },
  { texto: "Corte a laser com precisão milimétrica" },
  { texto: "Design exclusivo para seu evento" },
  { texto: "Entrega em todo o Brasil" },
];

const ICONS = [
  <svg key="0" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>,
  <svg key="1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>,
  <svg key="2" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M8 12l2 2 4-4" /></svg>,
  <svg key="3" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>,
];

export function TrofeusBeneficios({ items }: { items?: BeneficioItem[] }) {
  const list = items?.length ? items : DEFAULT_BENEFICIOS;

  return (
    <div className="trof-rail">
      {list.map((item, i) => (
        <div key={i} className="trof-rail-item">
          <span style={{ color: "var(--blue)", flexShrink: 0 }}>{ICONS[i % ICONS.length]}</span>
          <span>{item.texto}</span>
        </div>
      ))}
    </div>
  );
}
