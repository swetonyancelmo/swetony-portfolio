import { cv, mailto, site } from "@/data/site";
import { Arrow } from "./Arrow";
import { CopyEmail } from "./CopyEmail";
import { Logo, navLinks } from "./Nav";

/* footer.closing: close-type (h2, uma linha, o botão grande) e footer-columns. */
export function Closing() {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Procuro uma vaga júnior em backend</h2>
            <p>Também converso sobre projetos e decisões de arquitetura pelo LinkedIn.</p>
          </div>
          <div className="btn-row">
            <a className="btn btn--primary" href={mailto}>
              Enviar um e-mail
              <Arrow />
            </a>
            <a className="btn btn--secondary" href={cv} download>
              Baixar currículo (PDF)
            </a>
          </div>
          <div className="closing__email">
            <a href={mailto}>{site.email}</a>
            <CopyEmail email={site.email} />
          </div>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-6 stack-4">
              <Logo />
              <p className="footer__lede">Dev full stack com foco em backend.</p>
            </div>
            <div className="span-3 footer__col">
              <h3>Página</h3>
              <ul>
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="span-3 footer__col">
              <h3>Perfis</h3>
              <ul>
                <li>
                  <a href={site.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={site.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; {new Date().getFullYear()} Swetony Ancelmo</span>
            <span>Nomes e logos de produtos são marcas de seus donos.</span>
            <a className="credits" href="/creditos/">
              Créditos dos ícones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
