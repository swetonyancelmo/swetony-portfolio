/** O cabeçalho de toda seção: o rótulo "// nome" em mono, o título e o traço azul. */
export function SectionHead({ id, label, title, lede }: { id: string; label: string; title: string; lede?: string }) {
  return (
    <header className="section-head" data-reveal>
      <p className="eyebrow">{`// ${label}`}</p>
      <h2 id={id}>{title}</h2>
      <div className="section-head__bar" data-bar aria-hidden="true" />
      {lede && <p>{lede}</p>}
    </header>
  );
}
