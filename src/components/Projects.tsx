import { featured, studies, type StudyProject } from "@/data/projects";

/* O pico da página: o título na escala do nome do hero, a foto larga à
   esquerda (abre por clip-path ao rolar) e o texto à direita, invertendo o hero.
   A foto é do Parque Nacional do Catimbau, na região atendida pela associação
   (Wikimedia Commons, CC BY-SA 4.0; crédito no rodapé). */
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
              src="/assets/img/photo-f92780958.webp"
              srcSet="/assets/img/photo-f92780958-500.webp 500w, /assets/img/photo-f92780958-960.webp 960w, /assets/img/photo-f92780958.webp 1280w"
              sizes="(max-width: 1023px) 100vw, 800px"
              width={1280}
              height={851}
              alt="Caatinga e paredões de arenito no Parque Nacional do Catimbau, no sertão de Pernambuco, ao fim da tarde"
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

function StudyCard({ p }: { p: StudyProject }) {
  return (
    <a className="card card--row card--open span-6" href={p.href} target="_blank" rel="noreferrer">
      <h3>{p.title}</h3>
      <p>{p.body}</p>
      <div className="panel" data-visual>
        {p.diagram ? (
          <div className="dg" data-diagram={p.diagram} />
        ) : (
          <div className="study__icons" role="img" aria-label={`Ícones de ${p.icons?.map((i) => i.name).join(", ")}`}>
            {p.icons?.map((ic) => (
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

/* O 2x2 do kit em duas telas (g2): a primeira com o h2 e dois cards, a segunda
   com os outros dois, começando no topo da segunda tela. */
export function Studies() {
  const [a, b, c, d] = studies;
  return (
    <section className="section g2" id="estudos" aria-labelledby="estudos-h">
      <div className="wrap">
        <div className="group">
          <div className="section-head">
            <h2 id="estudos-h">Projetos de estudo, feitos fora do estágio</h2>
          </div>
          <div className="grid">
            <StudyCard p={a} />
            <StudyCard p={b} />
          </div>
        </div>
        <div className="grid">
          <StudyCard p={c} />
          <StudyCard p={d} />
        </div>
      </div>
    </section>
  );
}
