import { cv, mailto, site } from "@/data/site";
import { CopyEmail } from "./CopyEmail";
import { Download, FileText, Github, Instagram, Linkedin, Mail } from "./Icons";
import { SectionHead } from "./SectionHead";

const handle = (url: string) => url.replace(/\/$/, "").split("/").pop();

export function Contact() {
  const tiles = [
    { href: site.github, title: "GitHub", sub: `@${handle(site.github)}`, Icon: Github },
    { href: site.linkedin, title: "LinkedIn", sub: `in/${handle(site.linkedin)}`, Icon: Linkedin },
    ...(site.instagram
      ? [{ href: site.instagram, title: "Instagram", sub: `@${handle(site.instagram)}`, Icon: Instagram }]
      : [{ href: cv, title: "Currículo", sub: "PDF, 1 página", Icon: FileText, download: true }]),
  ];

  return (
    <section className="section" id="contato" aria-labelledby="contato-h">
      <div className="wrap contact">
        <div>
          <SectionHead id="contato-h" label="contato" title="Vamos conversar" />
          <p className="contact__lede" data-reveal>
            Procuro uma vaga júnior em backend. Também converso sobre projetos e decisões de arquitetura.
          </p>
          <div className="contact__cta" data-reveal>
            <a className="btn btn--primary" href={mailto}>
              <Mail />
              Enviar um e-mail
            </a>
            <a className="btn btn--ghost" href={cv} download>
              <Download />
              Currículo (PDF)
            </a>
          </div>
        </div>
        <ul className="tiles" data-reveal-group>
          {tiles.map(({ href, title, sub, Icon, ...rest }) => (
            <li key={title}>
              <a
                className="card tile"
                href={href}
                {...("download" in rest ? { download: true } : { target: "_blank", rel: "noreferrer" })}
              >
                <span className="tile__icon">
                  <Icon />
                </span>
                <span className="tile__text">
                  <strong>{title}</strong>
                  <span>{sub}</span>
                </span>
              </a>
            </li>
          ))}
          <li>
            <div className="card tile tile--email">
              <span className="tile__icon">
                <Mail />
              </span>
              <span className="tile__text">
                <span className="tile__row">
                  <strong>E-mail</strong>
                  <CopyEmail email={site.email} />
                </span>
                <a href={mailto}>{site.email}</a>
              </span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
