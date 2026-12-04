"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * A animação da página, em GSAP + ScrollTrigger, só em dois lugares:
 * ao carregar, o quadro de código do hero abre e as linhas entram como se
 * fossem digitadas; ao rolar, o print do projeto em destaque abre por
 * clip-path. O terceiro movimento, a frase do Sobre acendendo, é o momento
 * word-highlight do kit. O resto da página não anima.
 *
 * Com "reduzir movimento" ligado nada roda. O nome e o texto do hero nunca
 * ficam escondidos; só o quadro de código espera o GSAP, e o script do <head>
 * o devolve sozinho depois de 3 s.
 */
const EASE = "expo.out";

export function ScrollMotion() {
  useGSAP(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // libera o quadro antes de criar os tweens: o GSAP lê os valores finais do estilo
      // computado, e com o quadro ainda escondido ele guardaria "invisível" como destino
      root.classList.add("motion-ready");

      // ------------------------------------------------------------ hero: o quadro de código
      gsap
        .timeline({ defaults: { ease: EASE } })
        .fromTo(
          ".hero__media",
          { clipPath: "inset(0% 0% 100% 0% round 12px)" },
          { clipPath: "inset(0% 0% 0% 0% round 12px)", duration: 1, ease: "power4.inOut" },
        )
        .from(".hero__media .ln", { autoAlpha: 0, x: -14, duration: 0.5, stagger: 0.035 }, 0.5)
        .from(".hero__media .ly-float", { y: 24, autoAlpha: 0, duration: 0.8 }, "-=0.3");

      // ------------------------------------------------------------ destaque: o print abre preso à rolagem
      const photo = document.querySelector<HTMLElement>(".featured__photo");
      if (photo) {
        gsap.fromTo(
          photo,
          { clipPath: "inset(14% 18% 14% 18% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 12px)",
            ease: "none",
            scrollTrigger: { trigger: photo, start: "top 92%", end: "center 55%", scrub: 0.6 },
          },
        );
      }

      // as fontes mudam alturas depois do primeiro cálculo
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    });

    // sem movimento (ou depois do GSAP): o quadro aparece de vez
    root.classList.add("motion-ready");
    return () => mm.revert();
  });

  return null;
}
