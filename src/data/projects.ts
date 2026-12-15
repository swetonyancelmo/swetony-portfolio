const gh = (repo: string) => `https://github.com/swetonyancelmo/${repo}`;

/** O projeto em destaque: sistema real, com equipe e usuários. */
export const featured = {
  name: "Amigos do Nordeste",
  title: "Cadastro de famílias no Sertão do Moxotó",
  body: "A Amigos do Nordeste atende mais de 2.500 famílias na região. Como líder técnico do trabalho interdisciplinar da UNIBRA (nota 10), arquitetei a API, o painel web e o app de campo, que funciona sem internet.",
  repo: gh("amigos-do-nordeste-api"),
  tags: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "Next.js", "React Native", "GitHub Actions"],
  facts: [
    "Senha em argon2id e token de acesso de 15 minutos guardado só em memória.",
    "10 decisões registradas em ADRs e CI no GitHub Actions nos três repositórios.",
    "Nenhum dado de família fica guardado no celular da agente de campo.",
    "351 testes nos 3 repositórios, com JUnit e Mockito na API.",
  ],
};

export type StudyProject = {
  /** O nome do repositório no GitHub, mostrado no card. */
  slug: string;
  title: string;
  body: string;
  href: string;
  tags: string[];
};

export const studies: StudyProject[] = [
  {
    slug: "ecommerce-microservices",
    title: "Separa catálogo, estoque e pedidos",
    body: "Spring Cloud com OpenFeign entre pedido e estoque. Se o estoque cai, o Resilience4j abre o circuito e o pedido falha de forma controlada.",
    href: gh("ecommerce-microservices"),
    tags: ["Spring Cloud", "API Gateway", "Eureka", "OpenFeign", "Resilience4j"],
  },
  {
    slug: "estudeAI",
    title: "Monta um roadmap de estudos para cada pessoa",
    body: "Um diagnóstico rápido escolhe uma trilha curada no banco, recortada por regras testáveis. O Gemini só escreve a justificativa e o reajuste, e a geração nunca falha por erro de IA.",
    href: gh("estudeAI"),
    tags: ["NestJS", "Next.js", "PostgreSQL", "TypeORM"],
  },
  {
    slug: "encurt-url",
    title: "Encurta links sem guardar o IP de quem clica",
    body: "Spring Boot com Java: cliques por dia, expiração por data e um token de gerenciamento que pode ser trocado na hora. 136 testes passando.",
    href: gh("encurt-url"),
    tags: ["Java", "Spring Boot", "PostgreSQL", "Swagger"],
  },
  {
    slug: "medsys-api",
    title: "Impede agendamento duplo de consultas",
    body: "API de clínica feita em trio: JWT com três perfis, limite de tentativas no login com Bucket4j e índice único parcial no Postgres.",
    href: gh("medsys-api"),
    tags: ["Spring Boot", "PostgreSQL", "Redis", "Swagger"],
  },
];
