import { mailto } from "@/data/site";
import { Arrow } from "./Arrow";

/*
 * O quadro do hero é código real, não ilustração: SegurancaConfig.java da API
 * da Amigos do Nordeste (github.com/swetonyancelmo/amigos-do-nordeste-api),
 * linhas 62-65 e 92-104, com a numeração do arquivo (o recuo do segundo
 * bloco foi reduzido de 16 para 4 espaços para caber no quadro).
 */
// [número da linha, texto, sai abaixo de 1280px para o quadro caber sem cortar
// texto (no celular fica só o primeiro trecho)]
const excerpt: [number, string, boolean?][] = [
  [62, "@Bean"],
  [63, "public PasswordEncoder passwordEncoder() {"],
  [64, "    return new Argon2PasswordEncoder(16, 32, 1, 65536, 3);"],
  [65, "}"],
  [92, "    // Troca do codigo de convite pelo token do aparelho. Aberta porque e", true],
  [93, "    // ela que da o acesso; o limite de tentativas por IP esta no service.", true],
  [94, '    .requestMatchers(HttpMethod.POST, "/api/agentes/ativar").permitAll()'],
  [95, "    // A unica porta do aparelho da agente. So AGENTE: o administrador"],
  [96, "    // nao envia pre-cadastro, ele aprova."],
  [97, '    .requestMatchers(HttpMethod.POST, "/api/pre-cadastros").hasRole("AGENTE")'],
  [98, "    // O aparelho pergunta se o que ELE enviou foi aprovado ou devolvido:", true],
  [99, "    // so id, situacao e motivo, filtrado pela agente do token.", true],
  [100, '    .requestMatchers(HttpMethod.GET, "/api/pre-cadastros/situacao").hasRole("AGENTE")', true],
  [101, "    // Lista de comunidades para a agente escolher offline, sem digitar.", true],
  [102, "    // So id, nome e municipio: nada de lider nem de familia.", true],
  [103, '    .requestMatchers(HttpMethod.GET, "/api/comunidades/opcoes").hasRole("AGENTE")'],
  [104, '    .anyRequest().hasRole("ADMIN"))'],
];

// Os dois trechos do arquivo, separados pelo salto de 65 para 92.
const blocks = [excerpt.filter(([n]) => n < 92), excerpt.filter(([n]) => n >= 92)];

// Sem a flag g: split com grupo de captura já devolve as palavras, e test()
// não guarda estado entre chamadas.
const KEYWORDS = /\b(public|return|new)\b/;

/** Realce mínimo de sintaxe: comentário, string, palavra-chave, anotação. */
function Line({ text }: { text: string }) {
  if (text.trimStart().startsWith("//")) return <span className="c">{text}</span>;
  const parts = text.split(/("[^"]*"|@\w+)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('"')) return <span key={i} className="s">{p}</span>;
        if (p.startsWith("@")) return <span key={i} className="a">{p}</span>;
        const words = p.split(KEYWORDS);
        return words.map((w, j) =>
          KEYWORDS.test(w) ? (
            <span key={`${i}-${j}`} className="k">{w}</span>
          ) : (
            w
          ),
        );
      })}
    </>
  );
}

export function Hero() {
  return (
    <section className="hero hero--split hero--bold" aria-labelledby="hero-h">
      <div className="wrap">
        <h1 id="hero-h" className="hero__name">
          Swetony Ancelmo
        </h1>
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <p className="hero__role">
              Dev full stack com foco em backend. Aberto a oportunidades.
            </p>
            <p className="hero__lead">
              Estagiário na Marques Consult desde nov/2025: mantenho uma plataforma de indicadores de
              saúde pública em produção, com APIs GraphQL em NestJS, ETL em Python e relatórios em Next.js.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={mailto}>
                Enviar um e-mail
                <Arrow />
              </a>
              <a className="btn btn--secondary" href="#projetos">
                Ver os projetos
              </a>
            </div>
          </div>

          <div
            className="hero__media span-7 start-6 code-shot"
            data-visual
            role="img"
            aria-label="Trecho de SegurancaConfig.java da API da Amigos do Nordeste: senha com Argon2 e rotas do aparelho da agente liberadas só para o papel AGENTE; todo o resto exige ADMIN."
          >
            <div className="code-shot__tab" aria-hidden="true">
              <span className="code-shot__lang">J</span>
              SegurancaConfig.java
              {/* os comentários vêm do arquivo como estão, sem acento */}
              <span className="code-shot__src">trecho real do repositório</span>
            </div>
            <pre className="code-shot__pre" aria-hidden="true">
              <code>
                {blocks.map((b, bi) => (
                  <span key={bi} className={bi ? "blk blk--more" : "blk"}>
                    {b.map(([n, text, optional]) => (
                      <span key={n} className={optional ? "ln ln--opt" : "ln"} data-n={n}>
                        <span className="lc">
                          <Line text={text} />
                        </span>
                      </span>
                    ))}
                  </span>
                ))}
              </code>
            </pre>
            <div className="ly-float">
              <div className="ly-float__row">
                <span>ADR-0002</span>
                <span>autenticação</span>
              </div>
              <div className="ly-float__title">Rota nova nasce só para ADMIN</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
