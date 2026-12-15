# Portfólio — Swetony

Next.js (App Router, exportação estática) + TypeScript + GSAP/ScrollTrigger. CSS próprio em `src/app/globals.css`, fontes Geist e Geist Mono via `next/font`.

## Rodar

```bash
npm install
npm run dev
```

## Onde editar o conteúdo

- `src/data/site.ts` — e-mail, GitHub, LinkedIn, Instagram, frases do hero, números do Sobre e links do menu.
- `src/data/projects.ts` — projeto em destaque e projetos de estudo.
- `src/data/experience.ts` e `src/data/certifications.ts` — trajetória e certificações (siga o currículo em PDF).
- `src/data/stack.ts` — tecnologias por área (ícones em `public/assets/icons`).
- `src/components/Motion.tsx` — todas as animações.

## Deploy

Pronto para Vercel: importe o repositório e faça deploy sem configuração extra.
