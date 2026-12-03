import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Créditos da fotografia e dos ícones",
  description: "Autoria e licença da fotografia e dos ícones usados no portfólio de Swetony Ancelmo.",
};

export default function Creditos() {
  return (
    <main id="top">
      <section className="section" aria-labelledby="creditos-h">
        <div className="wrap stack-4">
          <h1 id="creditos-h">Créditos</h1>
          <p>
            Fotografia do Parque Nacional do Catimbau por Eulalia Giles,{" "}
            <a className="link" href="https://commons.wikimedia.org/wiki/File:Parque_Nacional_do_Catimbau_-_Eul%C3%A1lia_Giles_(35).jpg">
              Wikimedia Commons
            </a>
            , licença{" "}
            <a className="link" href="https://creativecommons.org/licenses/by-sa/4.0">
              CC BY-SA 4.0
            </a>
            .
          </p>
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
