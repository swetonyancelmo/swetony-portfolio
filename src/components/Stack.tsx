import { toolGroups } from "@/data/stack";
import { SectionHead } from "./SectionHead";

/* Um bloco por área, em duas colunas. Os ícones são os SVG reais em public/assets/icons. */
export function Stack() {
  return (
    <section className="section" id="stack" aria-labelledby="stack-h">
      <div className="wrap">
        <SectionHead id="stack-h" label="stack" title="Tecnologias" />
        <div className="stack">
          {toolGroups.map((g) => (
            <div key={g.id} className="stack__group">
              <h3 className="stack__title" data-reveal>
                {g.title}
              </h3>
              <ul className="stack__items" data-reveal-group>
                {g.tools.map((t) => (
                  <li key={t.name} className="card tool">
                    <img className={t.cls?.includes("ic-ink") ? "ic-ink" : undefined} src={`/assets/icons/${t.file}.svg`} alt="" />
                    <span>{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
