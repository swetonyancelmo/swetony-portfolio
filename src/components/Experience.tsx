import { experience } from "@/data/experience";
import { SectionHead } from "./SectionHead";

export function Experience() {
  return (
    <section className="section" id="experiencia" aria-labelledby="experiencia-h">
      <div className="wrap">
        <SectionHead id="experiencia-h" label="experiência" title="Trajetória" />
        <div className="timeline">
          <span className="timeline__line" data-timeline aria-hidden="true" />
          <ol className="timeline__list">
          {experience.map((r) => (
            <li key={r.title} className={`role${r.current ? " role--current" : ""}`} data-reveal>
              <span className="role__dot" aria-hidden="true" />
              <div className="role__head">
                <div>
                  <h3>{r.title}</h3>
                  <p className="role__org">{r.org}</p>
                </div>
                <p className="role__when">
                  {r.when}
                  {r.current && <span className="role__now">agora</span>}
                </p>
              </div>
              <ul className="role__points">
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {r.tags.length > 0 && (
                <ul className="chips" aria-label="Tecnologias">
                  {r.tags.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
