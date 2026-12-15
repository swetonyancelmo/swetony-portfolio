import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const title = "Swetony Ancelmo: dev full stack com foco em backend";
const description =
  "Estagiário full stack na Marques Consult, com NestJS, GraphQL, Next.js, Java e Spring Boot em produção, numa plataforma de indicadores de saúde usada por cerca de 80 municípios.";

// Servidas pelo próprio site (next/font): sem ida ao Google e sem travar a primeira pintura.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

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
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0c0d10",
};

/* Antes da primeira pintura: com JS e sem "reduzir movimento", os blocos que
   entram ao rolar nascem escondidos (js-motion). Se o GSAP não chegar em 3 s,
   motion-ready mostra tudo de qualquer jeito. */
const guard =
  "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('js-motion');setTimeout(function(){d.classList.add('motion-ready')},3000)}";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: guard }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
