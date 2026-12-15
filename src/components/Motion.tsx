"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * Toda a animação da página, em GSAP + ScrollTrigger:
 * - hero: os blocos [data-hero] sobem em sequência ao carregar;
 * - [data-reveal]: o bloco sobe 20px e aparece ao entrar na tela;
 * - [data-reveal-group]: os filhos fazem o mesmo, um depois do outro;
 * - [data-bar]: o traço azul do título cresce da esquerda;
 * - [data-words]: a frase do Sobre acende palavra por palavra, presa à rolagem;
 * - [data-timeline]: a linha da trajetória se preenche conforme se rola.
 *
 * Com "reduzir movimento" nada roda e o CSS já mostra tudo.
 */
const EASE = "power3.out";

export function Motion() {
  useGSAP(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        "[data-hero]",
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE, stagger: 0.09, delay: 0.1 },
      );

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.7, ease: EASE, scrollTrigger: { trigger: el, start: "top 88%", once: true } },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        gsap.fromTo(
          group.children,
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: EASE,
            stagger: 0.06,
            scrollTrigger: { trigger: group, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-bar]").forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: "expo.out", delay: 0.25, scrollTrigger: { trigger: bar, start: "top 90%", once: true } },
        );
      });

      root.classList.add("words-ready");
      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((p) => {
        const words = p.querySelectorAll<HTMLElement>(".w");
        ScrollTrigger.create({
          trigger: p,
          start: "top 80%",
          end: "bottom 45%",
          scrub: true,
          onUpdate: (st) => {
            const lit = Math.round(st.progress * words.length);
            words.forEach((w, i) => w.classList.toggle("is-lit", i < lit));
          },
        });
      });

      const line = document.querySelector("[data-timeline]");
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: line.parentElement, start: "top 70%", end: "bottom 60%", scrub: 0.5 },
          },
        );
      }

      // os tweens já guardaram o estado inicial inline: o CSS pode parar de esconder
      root.classList.add("motion-ready");
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    });

    root.classList.add("motion-ready");
    return () => {
      mm.revert();
      root.classList.remove("words-ready");
    };
  });

  return null;
}
