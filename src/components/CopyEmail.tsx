"use client";

import { useState } from "react";

/** Copia o e-mail para quem não tem programa de e-mail; o aviso sai num role="status". */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("ok");
    } catch {
      // sem permissão de área de transferência (http, navegador antigo): o endereço continua escrito ao lado
      setState("fail");
    }
    window.setTimeout(() => setState("idle"), 2500);
  }

  return (
    <button className="tile__copy" type="button" onClick={copy} aria-label="Copiar e-mail">
      <span aria-hidden="true">{state === "ok" ? "copiado" : state === "fail" ? "erro" : "copiar"}</span>
      <span role="status" className="sr-only">
        {state === "ok" ? "E-mail copiado." : state === "fail" ? "Não deu para copiar. O endereço está escrito ao lado." : ""}
      </span>
    </button>
  );
}
