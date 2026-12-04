import { cv } from "@/data/site";

export const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#ferramentas", label: "Ferramentas" },
];

export function Logo() {
  return (
    <a className="nav__logo" href="#top">
      <span className="mark" data-mark="dots" aria-hidden="true" />
      Swetony Ancelmo
    </a>
  );
}

export function Nav() {
  return (
    <header className="nav nav--split">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Pular para o conteúdo
        </a>
        <Logo />
        <nav className="nav__links" aria-label="Seções">
          {navLinks.map((l) => (
            <div className="nav__item" key={l.href}>
              <a className="nav__link" href={l.href}>
                {l.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--secondary" href={cv} download>
            Baixar currículo
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
