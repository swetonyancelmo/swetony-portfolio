import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Créditos dos ícones",
  description: "Autoria e licença dos ícones usados no portfólio de Swetony Ancelmo.",
};

export default function Creditos() {
  return (
    <main id="top">
      <section className="section" aria-labelledby="creditos-h">
        <div className="wrap stack-4">
          <h1 id="creditos-h">Créditos</h1>
          <p>
            Ícones das ferramentas: SVG Logos (Gil Barbara, CC0), Simple Icons (CC0) e Lucide (ISC). Nomes e
            logos de produtos são marcas de seus donos.
          </p>
          <p>
            <Link className="link" href="/">
              Voltar ao portfólio
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
