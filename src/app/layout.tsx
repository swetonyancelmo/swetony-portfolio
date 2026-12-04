import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import { KitScripts } from "@/components/KitScripts";
import { site } from "@/data/site";

const title = "Swetony Ancelmo: dev full stack com foco em backend";
const description =
  "Estagiário full stack na Marques Consult, com NestJS, GraphQL, Next.js, Java e Spring Boot em produção, numa plataforma de indicadores de saúde usada por cerca de 80 municípios.";

// Servidas pelo próprio site (next/font): sem ida ao Google e sem travar a primeira pintura.
const newsreader = Newsreader({ subsets: ["latin"], axes: ["opsz"], variable: "--font-newsreader" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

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

/* Ordem do kit: system.css, cards, motion, layout, ícones; por
   último page.css, com o :root da paleta e da fonte sorteadas. Fica em
   public/ (e não importado aqui) porque o Next põe o CSS importado antes
   destes links, e o system.css passaria por cima da paleta. */
const styles = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
  "/assets/page.css",
];

// A guarda dos momentos e a do quadro de código, antes da primeira pintura.
const guards =
  "document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);" +
  // só o quadro de código espera o GSAP (o nome e o texto já nascem visíveis); em 3 s aparece de qualquer jeito
  "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion');setTimeout(function(){document.documentElement.classList.add('motion-ready')},3000)}";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${newsreader.variable} ${hanken.variable}`}
      data-type="service"
      data-radius="soft"
      data-buttons="tonal"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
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
