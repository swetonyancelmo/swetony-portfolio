import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__bar">
        <a className="logo" href="#inicio">
          <span className="accent">&gt;</span>swetony<span className="accent">.</span>dev
        </a>
        <div className="footer__meta">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>Feito com Next.js e GSAP</span>
          <a href="/creditos/">Créditos dos ícones</a>
        </div>
      </div>
    </footer>
  );
}
