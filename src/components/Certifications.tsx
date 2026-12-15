import { certifications } from "@/data/certifications";
import { Award } from "./Icons";
import { SectionHead } from "./SectionHead";

export function Certifications() {
  return (
    <section className="section" id="certificacoes" aria-labelledby="certificacoes-h">
      <div className="wrap">
        <SectionHead id="certificacoes-h" label="certificações" title="Certificações" />
        <ul className="certs" data-reveal-group>
          {certifications.map((c) => (
            <li key={c.title} className="card card--hover cert">
              <span className="cert__icon" aria-hidden="true">
                <Award />
              </span>
              <div className="cert__body">
                <div className="cert__top">
                  <h3>{c.title}</h3>
                  <p className="cert__when">{c.when}</p>
                </div>
                <p className="cert__issuer">{c.issuer}</p>
                <p>{c.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
