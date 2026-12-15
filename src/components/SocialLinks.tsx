import { mailto, site } from "@/data/site";
import { Github, Instagram, Linkedin, Mail } from "./Icons";

export function SocialLinks() {
  const links = [
    { href: site.github, label: "GitHub", Icon: Github },
    { href: site.linkedin, label: "LinkedIn", Icon: Linkedin },
    ...(site.instagram ? [{ href: site.instagram, label: "Instagram", Icon: Instagram }] : []),
    { href: mailto, label: "E-mail", Icon: Mail },
  ];
  return (
    <ul className="socials" aria-label="Perfis e contato">
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
