import { stats } from "@/data/site";
import { SectionHead } from "./SectionHead";

/* Quebra a frase em palavras (.w) para o Motion acender uma por uma ao rolar. */
function Words({ text }: { text: string }) {
  return text.split(" ").map((w, i) => (
    <span key={i}>
      <span className="w">{w}</span>{" "}
    </span>
  ));
}

export function About() {
  return (
    <section className="section" id="sobre" aria-labelledby="sobre-h">
      <div className="wrap">
        <SectionHead id="sobre-h" label="sobre" title="Quem sou" />
        <div className="about">
          <div className="about__text" data-reveal>
            <p className="statement" data-words>
              <Words text="Não me interesso só por código que funciona. Me interesso por entender" />
              <strong>
                <Words text="o porquê de cada decisão técnica" />
              </strong>
              <Words text="e os trade-offs que vêm com ela." />
            </p>
            <p>
              No estágio na <strong>Marques Consult</strong>, investigo com SQL inconsistências em relatórios de
              dados clínicos, corrijo bugs e escrevo relatórios novos em NestJS e Next.js.
            </p>
            <p>
              Comecei por <strong>Java e Spring Boot</strong>, antes de partir para Node, NestJS e o front com
              Next.js. Na faculdade, liderei dois projetos para clientes reais, um deles uma ONG que atende mais de
              2.500 famílias.
            </p>
          </div>
          <div className="about__side">
            <ul className="stats" data-reveal-group>
              {stats.map((s) => (
                <li key={s.label} className="card stat card--hover">
                  <p className="stat__value">{s.value}</p>
                  <p className="stat__label">{s.label}</p>
                </li>
              ))}
            </ul>
            <div className="card about__where" data-reveal>
              <span className="mono">{"// onde estou"}</span>
              <strong>Limoeiro, PE · presencial, híbrido ou remoto</strong>
            </div>
            <div className="card about__where" data-reveal>
              <span className="mono">{"// formação"}</span>
              <strong>Análise e Desenvolvimento de Sistemas · UNIBRA, até 2027</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
