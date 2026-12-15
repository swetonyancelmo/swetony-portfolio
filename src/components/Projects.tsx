import { featured, studies } from "@/data/projects";
import { CodeExcerpt } from "./CodeExcerpt";
import { ArrowRight, ArrowUpRight, Chevron, Folder } from "./Icons";
import { SectionHead } from "./SectionHead";

function Chips({ tags }: { tags: string[] }) {
  return (
    <ul className="chips" aria-label="Tecnologias">
      {tags.map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Projects() {
  return (
    <section className="section" id="projetos" aria-labelledby="projetos-h">
      <div className="wrap">
        <SectionHead id="projetos-h" label="projetos" title="O que construí" />

        <p className="sublabel" data-reveal>
          Em destaque · cliente real
        </p>
        <article className="card featured" data-reveal>
          <div className="featured__media">
            <img
              src="/assets/img/painel-amigos-do-nordeste.webp"
              srcSet="/assets/img/painel-amigos-do-nordeste-500.webp 500w, /assets/img/painel-amigos-do-nordeste-960.webp 960w, /assets/img/painel-amigos-do-nordeste.webp 1280w"
              sizes="(max-width: 959px) 100vw, 620px"
              width={1280}
              height={666}
              alt="Tela inicial do painel web da Amigos do Nordeste: totais de famílias, pessoas, crianças até 12 anos e famílias sem banheiro, filtros por município e comunidade, a prioridade sugerida de apoio e o mapa das comunidades."
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="featured__body">
            <p className="featured__name">{featured.name}</p>
            <h3>{featured.title}</h3>
            <p>{featured.body}</p>
            <Chips tags={featured.tags} />
            <details className="details">
              <summary>
                <Chevron />
                Ver detalhes técnicos
              </summary>
              <div className="details__body">
                <ul className="facts">
                  {featured.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <CodeExcerpt />
              </div>
            </details>
            <div className="featured__links">
              <a className="link" href={featured.repo} target="_blank" rel="noreferrer">
                Ler o código da API
                <ArrowRight />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </div>
          </div>
        </article>

        <div className="studies-wrap">
          <p className="sublabel" data-reveal>
            Projetos de estudo · fora do estágio
          </p>
          <ul className="studies" data-reveal-group>
            {studies.map((p) => (
              <li key={p.slug}>
                <a className="card study" href={p.href} target="_blank" rel="noreferrer">
                  <div className="study__top">
                    <span className="study__repo">
                      <Folder />
                      {p.slug}
                    </span>
                    <ArrowUpRight className="study__arrow" />
                  </div>
                  <h3>
                    {p.title}
                    <span className="sr-only"> (GitHub, abre em nova aba)</span>
                  </h3>
                  <p>{p.body}</p>
                  <Chips tags={p.tags} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
