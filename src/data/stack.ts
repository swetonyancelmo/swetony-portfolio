export type Tool = { name: string; file: string; cls?: string };

export type ToolGroup = { id: string; title: string; line: string; tools: Tool[] };

/* Agrupado pelo quanto eu uso, não por categoria: é a pergunta que quem
   contrata faz. Os arquivos são os ícones reais em public/assets/icons. */
export const toolGroups: ToolGroup[] = [
  {
    id: "producao",
    title: "No estágio, em sistemas no ar",
    line: "Uso todo dia na Marques Consult",
    tools: [
      { name: "NestJS", file: "nestjs" },
      { name: "GraphQL", file: "graphql" },
      { name: "Node.js", file: "nodejs" },
      { name: "TypeScript", file: "typescript" },
      { name: "Next.js", file: "nextjs", cls: "ic-ink" },
      { name: "React", file: "react" },
      { name: "PostgreSQL", file: "postgres" },
      { name: "TypeORM", file: "typeorm" },
      { name: "Python", file: "python" },
      { name: "Kafka", file: "kafka", cls: "ic-tall ic-ink" },
      { name: "ClickHouse", file: "clickhouse" },
      { name: "Java 21", file: "java", cls: "ic-tall" },
      { name: "Spring Boot", file: "spring" },
      { name: "Docker", file: "docker", cls: "ic-land" },
      { name: "GitHub", file: "github", cls: "ic-ink" },
    ],
  },
  {
    id: "projetos",
    title: "Em projetos próprios e da faculdade",
    line: "Usei em código meu, fora do estágio",
    tools: [
      { name: "React Native", file: "expo", cls: "ic-ink" },
      { name: "Angular", file: "angular" },
      { name: "Tailwind CSS", file: "tailwindcss", cls: "ic-land" },
      { name: "Redis", file: "redis" },
      { name: "Flyway", file: "flyway", cls: "ic-tall" },
      { name: "Swagger", file: "swagger" },
      { name: "JUnit 5", file: "junit5", cls: "ic-tall" },
      { name: "Jest", file: "jest" },
      { name: "GitHub Actions", file: "github-actions" },
      { name: "Linux", file: "linux", cls: "ic-tall" },
    ],
  },
  {
    id: "estudo",
    title: "Estudando agora",
    line: "Ainda sem código meu",
    tools: [
      { name: "Kubernetes", file: "kubernetes" },
      { name: "AWS", file: "aws", cls: "ic-land" },
    ],
  },
];
