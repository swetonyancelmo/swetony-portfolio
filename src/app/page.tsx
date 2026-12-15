/*
 * Uma página só, em tema escuro de terminal: hero com digitação, e as seções
 * Sobre, Stack, Projetos, Experiência, Certificações e Contato, cada uma aberta pelo rótulo
 * "// nome". A animação toda está em components/Motion.tsx (GSAP + ScrollTrigger).
 */
import { About } from "@/components/About";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Motion } from "@/components/Motion";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Stack } from "@/components/Stack";

export default function Home() {
  return (
    <>
      <Motion />
      <Nav />
      <main id="conteudo">
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
