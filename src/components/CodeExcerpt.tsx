/*
 * Código real, não ilustração: SegurancaConfig.java da API da Amigos do Nordeste
 * (github.com/swetonyancelmo/amigos-do-nordeste-api), linhas 62-65 e 92-104, com a
 * numeração do arquivo (o recuo do segundo bloco foi reduzido de 16 para 4 espaços).
 */
const excerpt: [number, string][] = [
  [62, "@Bean"],
  [63, "public PasswordEncoder passwordEncoder() {"],
  [64, "    return new Argon2PasswordEncoder(16, 32, 1, 65536, 3);"],
  [65, "}"],
  [92, "    // Troca do codigo de convite pelo token do aparelho. Aberta porque e"],
  [93, "    // ela que da o acesso; o limite de tentativas por IP esta no service."],
  [94, '    .requestMatchers(HttpMethod.POST, "/api/agentes/ativar").permitAll()'],
  [95, "    // A unica porta do aparelho da agente. So AGENTE: o administrador"],
  [96, "    // nao envia pre-cadastro, ele aprova."],
  [97, '    .requestMatchers(HttpMethod.POST, "/api/pre-cadastros").hasRole("AGENTE")'],
  [103, '    .requestMatchers(HttpMethod.GET, "/api/comunidades/opcoes").hasRole("AGENTE")'],
  [104, '    .anyRequest().hasRole("ADMIN"))'],
];

const KEYWORDS = /\b(public|return|new)\b/;

/** Realce mínimo de sintaxe: comentário, string, palavra-chave, anotação. */
function Line({ text }: { text: string }) {
  if (text.trimStart().startsWith("//")) return <span className="c">{text}</span>;
  return text.split(/("[^"]*"|@\w+)/g).map((p, i) => {
    if (p.startsWith('"')) return <span key={i} className="s">{p}</span>;
    if (p.startsWith("@")) return <span key={i} className="a">{p}</span>;
    return p.split(KEYWORDS).map((w, j) =>
      KEYWORDS.test(w) ? (
        <span key={`${i}-${j}`} className="k">{w}</span>
      ) : (
        w
      ),
    );
  });
}

export function CodeExcerpt() {
  return (
    <figure className="code">
      <figcaption className="code__bar">
        <i />
        <i />
        <i />
        <span>SegurancaConfig.java</span>
      </figcaption>
      <pre>
        <code>
          {excerpt.map(([n, text], idx) => {
            const prev = excerpt[idx - 1]?.[0];
            return (
              <span key={n}>
                {prev !== undefined && n - prev > 1 && <span className="gap">  ⋮</span>}
                <span className="ln">
                  <b>{n}</b>
                  <Line text={text} />
                </span>
              </span>
            );
          })}
        </code>
      </pre>
    </figure>
  );
}
