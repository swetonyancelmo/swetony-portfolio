const timeline = [
  { what: "Começo de Análise e Desenvolvimento de Sistemas na UNIBRA", when: "2025" },
  { what: "Estágio full stack na Marques Consult", when: "nov/2025" },
  { what: "Liderança técnica do sistema da Amigos do Nordeste", when: "2026" },
  { what: "Conclusão do curso, prevista", when: "2027" },
];

/* Seção do momento word-highlight (sorteado): a frase acende palavra por
   palavra conforme passa pelo meio da tela; sem script fica toda em tinta. */
export function About() {
  return (
    <section className="section statement" id="sobre" data-moment="word-highlight" aria-labelledby="sobre-h">
      <div className="wrap">
        <h2 id="sobre-h" className="sr-only">
          Sobre
        </h2>
        <p className="mo-wh__text">
          Não me interesso só por código que funciona. Me interesso por entender{" "}
          <strong>o porquê de cada decisão técnica</strong> e os trade-offs que vêm com ela.
        </p>
        <p className="about__note">
          No estágio, investigo com SQL inconsistências em relatórios de dados clínicos, corrijo bugs e
          escrevo relatórios novos em NestJS e Next.js. Comecei por Java e Spring Boot, antes de partir
          para Node, NestJS e o front com Next.js.
        </p>
        <ul className="rows about__rows">
          {timeline.map((t) => (
            <li key={t.when}>
              <span className="rows__name">{t.what}</span>
              <span className="rows__value">{t.when}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
