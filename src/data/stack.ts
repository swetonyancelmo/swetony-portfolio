export type Tool = { name: string; file: string; cls?: string };

export type ToolGroup = { id: string; title: string; tools: Tool[] };

/* Agrupado por área. Os arquivos são os ícones reais em public/assets/icons;
   "ic-ink" marca um ícone preto, que o CSS inverte para aparecer no fundo escuro. */
export const toolGroups: ToolGroup[] = [
  {
    id: "backend",
    title: "Backend",
    tools: [
      { name: "Java", file: "java" },
      { name: "Spring Boot", file: "spring" },
      { name: "NestJS", file: "nestjs" },
      { name: "Node.js", file: "nodejs" },
      { name: "GraphQL", file: "graphql" },
      { name: "TypeORM", file: "typeorm" },
      { name: "Python", file: "python" },
      { name: "Swagger", file: "swagger" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    tools: [
      { name: "TypeScript", file: "typescript" },
      { name: "React", file: "react" },
      { name: "Next.js", file: "nextjs", cls: "ic-ink" },
      { name: "Angular", file: "angular" },
      { name: "Tailwind CSS", file: "tailwindcss" },
    ],
  },
  {
    id: "banco",
    title: "Banco de dados",
    tools: [
      { name: "PostgreSQL", file: "postgres" },
      { name: "ClickHouse", file: "clickhouse" },
      { name: "Redis", file: "redis" },
      { name: "Flyway", file: "flyway" },
    ],
  },
  {
    id: "devops",
    title: "DevOps e infra",
    tools: [
      { name: "Docker", file: "docker" },
      { name: "GitHub Actions", file: "github-actions" },
      { name: "Kafka", file: "kafka", cls: "ic-ink" },
      { name: "Linux", file: "linux" },
    ],
  },
  {
    id: "ia",
    title: "IA",
    tools: [
      { name: "Claude Code", file: "claude", cls: "ic-ink" },
      { name: "Gemini API", file: "gemini", cls: "ic-ink" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    tools: [{ name: "React Native", file: "expo", cls: "ic-ink" }],
  },
  {
    id: "outros",
    title: "Outros",
    tools: [
      { name: "Git e GitHub", file: "github", cls: "ic-ink" },
      { name: "JUnit 5", file: "junit5" },
      { name: "Jest", file: "jest" },
    ],
  },
];
