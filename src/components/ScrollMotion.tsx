"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/*
 * A animação da página, toda em GSAP + ScrollTrigger.
 *
 * Momento principal (ao carregar): o nome sobe letra por letra por trás de uma
 * máscara e o código do hero entra linha por linha, como se fosse digitado.
 * Ao rolar: os títulos sobem por palavra, a foto do destaque abre por
 * clip-path presa à rolagem, cards e ícones entram em sequência e uma barra
 * fina no topo mostra o quanto da página já foi lido.
 *
 * Com "reduzir movimento" ligado nada disso roda e a página fica parada,
 * inteira. O conteúdo é visível por padrão: o script do <head> só esconde o
 * hero enquanto o GSAP não chega, e devolve tudo sozinho depois de 3 s.
 */
const EASE = "expo.out";

export function ScrollMotion() {
  useGSAP(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const splits: SplitText[] = [];
      // libera o hero antes de criar os tweens: o GSAP lê os valores finais do estilo
      // computado, e com o hero ainda escondido ele guardaria "invisível" como destino
      root.classList.add("motion-ready");

      // ------------------------------------------------------------ hero
      const name = document.querySelector<HTMLElement>(".hero__name");
      const hero = gsap.timeline({ defaults: { ease: EASE } });
      if (name) {
        const s = SplitText.create(name, { type: "words,chars", mask: "chars" });
        splits.push(s);
        hero.from(s.chars, { yPercent: 110, duration: 1.1, stagger: 0.028 });
      }
      hero
        .from(".hero__text > *", { y: 28, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 0.35)
        .fromTo(
          ".hero__media",
          { clipPath: "inset(0% 0% 100% 0% round 12px)" },
          { clipPath: "inset(0% 0% 0% 0% round 12px)", duration: 1, ease: "power4.inOut" },
          0.3,
        )
        .from(".hero__media .ln", { autoAlpha: 0, x: -14, duration: 0.5, stagger: 0.035 }, 0.8)
        .from(".hero__media .ly-float", { y: 24, autoAlpha: 0, scale: 0.94, duration: 0.8 }, "-=0.3");

      // o hero se afasta devagar enquanto a página sobe
      gsap.to(".hero__media", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.fromTo(".hero__name", { yPercent: 0, opacity: 1 }, {
        yPercent: 30,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      // ------------------------------------------------------------ títulos de seção
      gsap.utils
        .toArray<HTMLElement>("main section:not(.hero) h2, .closing h2")
        .forEach((h) => {
          const s = SplitText.create(h, { type: "lines,words", mask: "lines" });
          splits.push(s);
          gsap.from(s.words, {
            yPercent: 105,
            duration: 1,
            ease: EASE,
            stagger: 0.04,
            scrollTrigger: { trigger: h, start: "top 85%" },
          });
        });

      // ------------------------------------------------------------ sobre
      gsap.from("#sobre .about__note, #sobre .about__rows li", {
        y: 32,
        autoAlpha: 0,
        duration: 0.9,
        ease: EASE,
        stagger: 0.08,
        scrollTrigger: { trigger: "#sobre .about__note", start: "top 85%" },
      });

      // ------------------------------------------------------------ destaque: a foto abre presa à rolagem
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
        gsap.fromTo(
          photo.querySelector("img"),
          { scale: 1.3, yPercent: -6 },
          {
            scale: 1,
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: photo, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      }
      gsap.from(".featured__text > *, .featured__text .rows li", {
        y: 36,
        autoAlpha: 0,
        duration: 0.9,
        ease: EASE,
        stagger: 0.09,
        scrollTrigger: { trigger: ".featured__text", start: "top 85%" },
      });

      // ------------------------------------------------------------ cards em lista (estudos e ferramentas)
      ScrollTrigger.batch("#estudos .card, #ferramentas .card", {
        start: "top 88%",
        once: true,
        onEnter: (cards) =>
          gsap.from(cards, { y: 70, autoAlpha: 0, duration: 1, ease: EASE, stagger: 0.12, overwrite: true }),
      });
      gsap.utils.toArray<HTMLElement>(".study__icons, .tools__icons").forEach((group) => {
        gsap.from(group.querySelectorAll(".ic-tile"), {
          scale: 0.5,
          autoAlpha: 0,
          duration: 0.7,
          ease: "back.out(1.6)",
          stagger: { each: 0.04, from: "center" },
          scrollTrigger: { trigger: group, start: "top 85%" },
        });
      });

      // a faixa escura entra subindo de leve sobre a seção anterior
      gsap.from("#ferramentas > .wrap", {
        y: 80,
        ease: "none",
        scrollTrigger: { trigger: "#ferramentas", start: "top bottom", end: "top 30%", scrub: true },
      });

      // ------------------------------------------------------------ fechamento
      gsap.from(".closing__cta .section-head p, .closing__cta .btn, .closing__links .grid > *", {
        y: 30,
        autoAlpha: 0,
        duration: 0.9,
        ease: EASE,
        stagger: 0.08,
        scrollTrigger: { trigger: ".closing", start: "top 75%" },
      });

      // ------------------------------------------------------------ barra de leitura
      gsap.fromTo(
        ".read-progress",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
      );

      // fontes e o diagrama mudam alturas depois do primeiro cálculo
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      const late = window.setTimeout(() => ScrollTrigger.refresh(), 1200);

      return () => {
        window.clearTimeout(late);
        splits.forEach((s) => s.revert());
      };
    });

    // sem movimento (ou depois do GSAP): o hero aparece de vez
    root.classList.add("motion-ready");
    return () => mm.revert();
  });

  return <div className="read-progress" aria-hidden="true" />;
}
