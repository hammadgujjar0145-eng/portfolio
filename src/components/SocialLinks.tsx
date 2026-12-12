import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import { links } from "../data/content";

const items = [
  { label: "GitHub", href: links.github, Icon: Github, external: true },
  { label: "LinkedIn", href: links.linkedin, Icon: Linkedin, external: true },
  { label: "Email", href: `mailto:${links.email}`, Icon: Mail, external: false },
  { label: "Instagram", href: links.instagram, Icon: Instagram, external: true },
];

export function SocialLinks({ withInstagram = false }: { withInstagram?: boolean }) {
  return (
    <ul className="flex items-center gap-3">
      {items
        .filter((i) => withInstagram || i.label !== "Instagram")
        .map(({ label, href, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-slate-300 transition hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          </li>
        ))}
    </ul>
  );
}
