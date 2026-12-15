"use client";

import { useEffect, useState } from "react";

/* Digita cada frase, espera, apaga e passa para a próxima. O texto digitado é só
   visual (aria-hidden); o leitor de tela recebe todas as frases de uma vez.
   Com "reduzir movimento" a primeira frase fica parada. */
export function Typewriter({ phrases }: { phrases: string[] }) {
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let len = phrases[0].length;
    let deleting = true;
    let timer: number;

    const tick = () => {
      let wait: number;
      if (deleting) {
        len--;
        wait = 28;
        if (len === 0) {
          deleting = false;
          i = (i + 1) % phrases.length;
          wait = 400;
        }
      } else {
        len++;
        wait = 55 + Math.random() * 45;
        if (len === phrases[i].length) {
          deleting = true;
          wait = 2200;
        }
      }
      setText(phrases[i].slice(0, len));
      timer = window.setTimeout(tick, wait);
    };

    // a primeira frase já chega escrita; fica um tempo antes de começar a apagar
    timer = window.setTimeout(tick, 3200);
    return () => window.clearTimeout(timer);
  }, [phrases]);

  return (
    <p className="typer" data-hero>
      <span className="typer__prompt" aria-hidden="true">
        &gt;
      </span>
      <span className="sr-only">{phrases.join(". ")}.</span>
      <span aria-hidden="true">{text}</span>
      <span className="cursor" aria-hidden="true">
        |
      </span>
    </p>
  );
}
