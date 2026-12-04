import { featured, studies, type Hub, type StudyProject } from "@/data/projects";

/* O pico da página: o título na escala do nome do hero, o print do painel web
   à esquerda (abre por clip-path ao rolar) e o texto à direita, invertendo o hero. */
export function Featured() {
  return (
    <section className="section featured" id="projetos" aria-labelledby="projetos-h">
      <div className="wrap">
        <h2 id="projetos-h" className="featured__title">
          Cadastro de famílias no Sertão do Moxotó
        </h2>
        <div className="grid featured__grid">
          <div className="frame frame--photo featured__photo span-7">
            <img
              className="frame__img"
              src="/assets/img/painel-amigos-do-nordeste.webp"
              srcSet="/assets/img/painel-amigos-do-nordeste-500.webp 500w, /assets/img/painel-amigos-do-nordeste-960.webp 960w, /assets/img/painel-amigos-do-nordeste.webp 1280w"
              sizes="(max-width: 1023px) 100vw, 800px"
              width={1280}
              height={666}
              alt="Tela inicial do painel web da Amigos do Nordeste: totais de famílias, pessoas, crianças até 12 anos e famílias sem banheiro, filtros por município e comunidade, a prioridade sugerida de apoio e o mapa das comunidades."
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="span-5 featured__text">
            <p className="t-lead">
              A Amigos do Nordeste atende mais de 2.500 famílias na região. Como líder técnico do trabalho
              interdisciplinar da UNIBRA (nota 10), arquitetei a API, o painel web e o app de campo, que
              funciona sem internet.
            </p>
            <ul className="rows">
              {featured.facts.map((f) => (
                <li key={f}>
                  <p>{f}</p>
                </li>
              ))}
            </ul>
            <a className="link" href={featured.repo} target="_blank" rel="noreferrer">
              Ler o código da API
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* As quatro pontas ficam nos cantos e o centro no meio; as linhas usam as
   mesmas porcentagens, então acompanham o painel em qualquer largura. */
const CORNERS = [
  [22, 22],
  [78, 22],
  [22, 78],
  [78, 78],
];

function HubDiagram({ hub }: { hub: Hub }) {
  const node = (n: Hub["center"], cls: string, style?: React.CSSProperties) => (
    <span key={n.label} className={`hub__node ${cls}`} style={style}>
      <img className="ic ic-16" src={`/assets/icons/ui-${n.icon}.svg`} alt="" />
      <span className="hub__label">{n.label}</span>
    </span>
  );
  return (
    <div className="hub" role="img" aria-label={hub.alt}>
      <svg className="hub__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {CORNERS.map(([x, y]) => (
          <line key={`${x}-${y}`} x1="50" y1="50" x2={x} y2={y} />
        ))}
      </svg>
      {hub.spokes.map((s, i) => node(s, "hub__spoke", { left: `${CORNERS[i][0]}%`, top: `${CORNERS[i][1]}%` }))}
      {node(hub.center, "hub__center")}
    </div>
  );
}

function StudyCard({ p }: { p: StudyProject }) {
  return (
    <a className="card card--row card--open span-6" href={p.href} target="_blank" rel="noreferrer">
      <span className="study__repo">{p.slug}</span>
      <h3>{p.title}</h3>
      <p>{p.body}</p>
      <span className="study__go">
        Ver no GitHub<span className="sr-only"> (abre em nova aba)</span>
      </span>
      <div className="panel" data-visual>
        {"hub" in p ? (
          <HubDiagram hub={p.hub} />
        ) : (
          <div className="study__icons" role="img" aria-label={`Ícones de ${p.icons.map((i) => i.name).join(", ")}`}>
            {p.icons.map((ic) => (
              <span key={ic.file} className="study__cell">
                <span className="ic-tile ic-tile--72">
                  <img className={`ic ${ic.cls ?? ""}`} src={`/assets/icons/${ic.file}.svg`} alt="" />
                </span>
              </span>
            ))}
          </div>
        )}
      </div>
    </a>
  );
}

/* Duas telas (g2): a primeira com o h2 e os dois primeiros cards, a segunda
   com o resto, começando no topo da segunda tela. */
export function Studies() {
  return (
    <section className="section g2" id="estudos" aria-labelledby="estudos-h">
      <div className="wrap">
        <div className="group">
          <div className="section-head">
            <h2 id="estudos-h">Projetos de estudo, feitos fora do estágio</h2>
          </div>
          <div className="grid">
            {studies.slice(0, 2).map((p) => (
              <StudyCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
        <div className="grid">
          {studies.slice(2).map((p) => (
            <StudyCard key={p.slug} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
