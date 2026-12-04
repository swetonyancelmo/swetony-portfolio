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
    <>
      <button className="btn btn--secondary" type="button" onClick={copy}>
        Copiar e-mail
      </button>
      <span role="status" className={state === "idle" ? "sr-only" : "closing__copied"}>
        {state === "ok" ? "Copiado." : state === "fail" ? "Não deu para copiar. Selecione o endereço ao lado." : ""}
      </span>
    </>
  );
}
