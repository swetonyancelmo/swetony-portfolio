/* Tirado do currículo em PDF: quando um mudar, mude o outro. */
export type Certification = { title: string; issuer: string; when: string; body: string };

export const certifications: Certification[] = [
  {
    title: "Desenvolvimento Back-end",
    issuer: "ONE · Oracle Next Education (Oracle + Alura)",
    when: "jan. 2026",
    body: "Formação em back-end com Java e Spring Boot do programa da Oracle com a Alura.",
  },
];
