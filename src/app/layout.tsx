import type { Metadata, Viewport } from "next";
import { KitScripts } from "@/components/KitScripts";
import { site } from "@/data/site";

const title = "Swetony Ancelmo: dev full stack com foco em backend";
const description =
  "Estagiário full stack na Marques Consult, com NestJS, Next.js e PostgreSQL em produção, e projetos próprios em Java e Spring Boot.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(site.url),
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  openGraph: {
    title,
    description: "Estágio em sistemas de saúde em produção e projetos em Java, Spring Boot e NestJS.",
    type: "website",
    locale: "pt_BR",
    images: ["/share.jpg"],
  },
  twitter: { card: "summary_large_image" },
  other: { "site-kind": "other", "page-type": "service" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#eef0f3",
};

/* Ordem do kit: system.css, cards, motion, layout, ícones, diagramas; por
   último page.css, com o :root da paleta e da fonte sorteadas. Fica em
   public/ (e não importado aqui) porque o Next põe o CSS importado antes
   destes links, e o system.css passaria por cima da paleta. */
const styles = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
  "/assets/diagrams/diagram.css",
  "/assets/page.css",
];

// A entrada do hero e a guarda dos momentos, antes da primeira pintura.
const guards =
  "document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);" +
  "document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);" +
  // o hero fica escondido só até o GSAP montar a entrada; em 3 s aparece de qualquer jeito
  "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion');setTimeout(function(){document.documentElement.classList.add('motion-ready')},3000)}";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      data-type="service"
      data-radius="soft"
      data-buttons="tonal"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400..700&family=Hanken+Grotesk:wght@400..600&display=swap"
        />
        {styles.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <script dangerouslySetInnerHTML={{ __html: guards }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
