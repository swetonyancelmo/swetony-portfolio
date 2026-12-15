"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/data/site";

/* Barra fixa: ganha fundo depois de rolar, marca a seção que está na tela e,
   no celular, abre a lista de seções. */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // a seção ativa é a que cruza a faixa logo abaixo do meio da tela
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    const hero = document.querySelector("#inicio");
    const heroIo = new IntersectionObserver(([e]) => e.isIntersecting && setActive(""), { threshold: 0.5 });
    if (hero) heroIo.observe(hero);

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      heroIo.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const cls = ["nav", scrolled && "is-scrolled", open && "is-open"].filter(Boolean).join(" ");

  return (
    <header className={cls}>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="wrap nav__bar">
        <a className="logo" href="#inicio" onClick={() => setOpen(false)}>
          <span className="accent">&gt;</span>swetony<span className="accent">.</span>dev
        </a>
        <nav className="nav__links" aria-label="Seções">
          {navLinks.map((l) => (
            <a key={l.href} className="nav__link" href={l.href} aria-current={active === l.href ? "true" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <button
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu-celular"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="burger" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>
      <div className="nav__menu" id="menu-celular" inert={!open}>
        <div>
          <ul>
            {navLinks.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={active === l.href ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="mono">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
