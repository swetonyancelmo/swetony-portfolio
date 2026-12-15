/* Tirado do currículo em PDF (public/curriculo-swetony-ancelmo.pdf): quando um mudar, mude o outro. */
export type Role = {
  title: string;
  org: string;
  when: string;
  current?: boolean;
  points: string[];
  tags: string[];
};

export const experience: Role[] = [
  {
    title: "Desenvolvedor Full Stack (Estágio)",
    org: "Marques Consult · Limoeiro, PE",
    when: "nov. 2025 – atual",
    current: true,
    points: [
      "Encontrei e corrigi uma regressão que derrubava 78% da base de cálculo dos indicadores de diabetes e hipertensão, medindo o impacto por município antes da correção.",
      "Entreguei de ponta a ponta 2 relatórios de produção odontológica: ETL, data warehouse, API GraphQL e telas em Next.js com PDF e XLSX.",
      "Construí um pipeline, coberto por testes E2E em Testcontainers, que coleta estatísticas de cerca de 1.180 tabelas por banco municipal a cada 10 minutos e grava no ClickHouse via Kafka.",
    ],
    tags: ["NestJS", "GraphQL", "Next.js", "TypeScript", "PostgreSQL", "Python", "ClickHouse", "Kafka", "Java", "Spring Boot"],
  },
  {
    title: "Líder técnico · Sistema de Cadastro Social",
    org: "Associação Amigos do Nordeste · UNIBRA",
    when: "2026.2",
    points: [
      "Defini arquitetura e stack, registrei as decisões em ADRs e organizei o grupo com issues, pull requests e CI.",
      "API REST, painel web com relatórios e mapa por comunidade, e app offline para a agente de saúde. Nota 10.",
    ],
    tags: ["Java", "Spring Boot", "PostgreSQL", "Next.js", "React Native"],
  },
  {
    title: "Líder técnico · Sistema de Agendamentos",
    org: "Empresa de climatização · UNIBRA",
    when: "2026.1",
    points: [
      "Liderei 12 pessoas: defini MVP, stack, arquitetura e endpoints.",
      "Publiquei a aplicação completa na Vercel e no Render. Nota 9.",
    ],
    tags: ["Java", "Spring Boot", "Spring Security", "React", "PostgreSQL"],
  },
  {
    title: "Análise e Desenvolvimento de Sistemas",
    org: "UNIBRA",
    when: "fev. 2025 – dez. 2027",
    points: ["Graduação tecnológica, com conclusão prevista para dezembro de 2027."],
    tags: [],
  },
];
