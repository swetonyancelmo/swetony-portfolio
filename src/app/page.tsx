/*
 * type: service (um dev contratado; site-kind other: fotos, tipo e cor chapada, sem efeitos)
 * deal: hero split, nav nav-split (sem painel: não há fotos para os cards do menu),
 *       close close-type, footer footer-columns, rhythm dark-band, buttons tonal, mark dots,
 *       paleta cool-grey-cobalt (o cinza frio e o azul cobalto de editor e terminal),
 *       tipo newsreader (Newsreader + Hanken Grotesk; o hanken falhou no teste de linhas do h1), raio soft
 * moments: word-highlight em #sobre (a frase acende ao rolar)
 * motion: GSAP + ScrollTrigger + SplitText em components/ScrollMotion.tsx
 * telas a 1440x900: hero 1, sobre 1, projetos 1, estudos 1, ferramentas 1, rodapé 1
 */
import { About } from "@/components/About";
import { Closing } from "@/components/Closing";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Featured, Studies } from "@/components/Projects";
import { ScrollMotion } from "@/components/ScrollMotion";
import { Tools } from "@/components/Tools";
import { mailto } from "@/data/site";

export default function Home() {
  return (
    <>
      <ScrollMotion />
      <Nav />
      <main id="top">
        <Hero />
        <About />
        <Featured />
        <Studies />
        <Tools />
      </main>
      <Closing />
      {/* barra do celular: o botão do nav vai para o menu, e a ação principal fica no pé da tela */}
      <nav className="actionbar" aria-label="Ação rápida">
        <a className="btn btn--primary" href={mailto}>
          Enviar um e-mail
        </a>
      </nav>
    </>
  );
}
