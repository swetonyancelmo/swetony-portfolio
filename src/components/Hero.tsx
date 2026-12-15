import { cv, roles, site } from "@/data/site";
import { ArrowDown, ArrowRight, Download } from "./Icons";
import { SocialLinks } from "./SocialLinks";
import { Typewriter } from "./Typewriter";

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="inicio-h">
      <div className="hero__glow" aria-hidden="true" />
      <div className="wrap hero__inner">
        <p className="status" data-hero>
          <span className="status__dot" aria-hidden="true" />
          <span className="status__text">Estagiário full stack · aberto a vaga júnior</span>
        </p>
        <h1 id="inicio-h" className="hero__name" data-hero>
          <span>Swetony</span>
          <span className="dim">Ancelmo</span>
        </h1>
        <Typewriter phrases={roles} />
        <p className="hero__lede" data-hero>
          Trabalho do banco de dados à interface numa <strong>plataforma de indicadores de saúde</strong> usada
          por secretarias de cerca de 80 municípios. Gosto de entender o porquê de cada decisão técnica.
        </p>
        <div className="hero__actions" data-hero>
          <a className="btn btn--primary" href="#projetos">
            Ver projetos
            <ArrowRight />
          </a>
          <a className="btn btn--ghost" href={cv} download>
            <Download />
            Baixar currículo
          </a>
        </div>
        <div data-hero>
          <SocialLinks />
        </div>
      </div>
      <a className="scroll-cue" href="#sobre" aria-label={`Rolar para Sobre ${site.name}`}>
        <span aria-hidden="true">rolar</span>
        <ArrowDown />
      </a>
    </section>
  );
}
