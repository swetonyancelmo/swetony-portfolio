const gh = (repo: string) => `https://github.com/swetonyancelmo/${repo}`;

/** O projeto em destaque: sistema real, com equipe e usuários. */
export const featured = {
  repo: gh("amigos-do-nordeste-api"),
  facts: [
    "Senha em argon2id e token de acesso de 15 minutos guardado só em memória.",
    "10 decisões registradas em ADRs e CI no GitHub Actions nos três repositórios.",
    "Nenhum dado de família fica guardado no celular da agente de campo.",
  ],
};

export type StudyProject = {
  slug: string;
  title: string;
  body: string;
  href: string;
  icons?: { file: string; name: string; cls?: string }[];
  diagram?: string;
};

/* O diagrama do e-commerce é a arquitetura real do repositório: o gateway na
   frente, o Eureka para descoberta e um serviço (com banco próprio) por domínio. */
const ecommerceDiagram = JSON.stringify({
  layout: "hub",
  alt: "O API Gateway encaminha para os serviços de catálogo, estoque e pedidos, registrados no Eureka.",
  center: { label: "API Gateway", icon: "ui:network" },
  spokes: [
    { label: "Catálogo", icon: "ui:package" },
    { label: "Estoque", icon: "ui:warehouse" },
    { label: "Pedidos", icon: "ui:shopping-cart" },
    { label: "Eureka", icon: "ui:compass" },
  ],
  ground: "none",
  motion: { pulse: "none" },
});

export const studies: StudyProject[] = [
  {
    slug: "ecommerce-microservices",
    title: "Separa catálogo, estoque e pedidos",
    body: "Spring Cloud com OpenFeign entre pedido e estoque. Se o estoque cai, o Resilience4j abre o circuito e o pedido falha de forma controlada.",
    href: gh("ecommerce-microservices"),
    diagram: ecommerceDiagram,
  },
  {
    slug: "estudeAI",
    title: "Monta um roadmap de estudos para cada pessoa",
    body: "Um diagnóstico rápido escolhe uma trilha curada no banco, recortada por regras testáveis. O Gemini só escreve a justificativa e o reajuste, e a geração nunca falha por erro de IA.",
    href: gh("estudeAI"),
    icons: [
      { file: "nestjs", name: "NestJS" },
      { file: "nextjs", name: "Next.js", cls: "ic-ink" },
      { file: "postgres", name: "PostgreSQL" },
      { file: "typeorm", name: "TypeORM" },
    ],
  },
  {
    slug: "encurt-url",
    title: "Encurta links sem guardar o IP de quem clica",
    body: "Spring Boot com Java 25: cliques por dia, expiração por data e um token de gerenciamento que pode ser trocado na hora. 136 testes passando.",
    href: gh("encurt-url"),
    icons: [
      { file: "java", name: "Java" },
      { file: "spring", name: "Spring Boot" },
      { file: "postgres", name: "PostgreSQL" },
      { file: "swagger", name: "Swagger" },
    ],
  },
  {
    slug: "medsys-api",
    title: "Impede agendamento duplo de consultas",
    body: "API de clínica feita em trio: JWT com três perfis, limite de tentativas no login com Bucket4j e índice único parcial no Postgres.",
    href: gh("medsys-api"),
    icons: [
      { file: "spring", name: "Spring Boot" },
      { file: "postgres", name: "PostgreSQL" },
      { file: "redis", name: "Redis" },
      { file: "swagger", name: "Swagger" },
    ],
  },
];
