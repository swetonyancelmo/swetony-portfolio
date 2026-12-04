import { toolGroups } from "@/data/stack";

/* A faixa escura sorteada (rhythm dark-band): um card por grau de uso, com os
   ícones reais no painel e os nomes por extenso no texto. */
const names = (list: { name: string }[]) =>
  list.length < 2
    ? list.map((t) => t.name).join("")
    : `${list.slice(0, -1).map((t) => t.name).join(", ")} e ${list[list.length - 1].name}`;

export function Tools() {
  return (
    <section className="section ground-inverse" id="ferramentas" style={{ "--hm": 2 } as React.CSSProperties} aria-labelledby="ferramentas-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="ferramentas-h">Ferramentas do estágio e dos projetos</h2>
        </div>
        <div className="grid">
          {toolGroups.map((g) => (
            <div key={g.id} className="card card--open span-4 tools__card">
              <div className="panel panel--top" role="img" aria-label={`Ícones de ${names(g.tools)}`}>
                <div className="tools__icons">
                  {g.tools.map((t) => (
                    <span key={t.name} className="ic-tile ic-tile--48">
                      <img className={`ic ${t.cls ?? ""}`} src={`/assets/icons/${t.file}.svg`} alt="" />
                    </span>
                  ))}
                </div>
              </div>
              <h3>{g.title}</h3>
              <p>
                {g.line}: {names(g.tools)}.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
