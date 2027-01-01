import { ArrowUpRight, Mail, Send } from "lucide-react";
import { siGithub } from "simple-icons";
import { LINKS } from "../data/content";
import { BrandIcon, LINKEDIN } from "./BrandIcon";
import { CopyEmail } from "./CopyEmail";

const PROFILES = [
  { name: "GitHub", user: "komal-Dubey", link: LINKS.github, icon: siGithub.path },
  { name: "LinkedIn", user: "komaldubey31", link: LINKS.linkedin, icon: LINKEDIN },
];

export function Contact() {
  return (
    <footer id="contact" className="mx-auto max-w-5xl px-4 pt-28 sm:px-6">
      <h2 className="section-title text-center">Have a role or a project in mind?</h2>

      <div className="glass rise mt-10 rounded-[2rem] px-5 py-10 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full border border-line bg-chip">
          <Mail className="size-7" />
        </span>
        <p className="mt-5 font-mono text-[clamp(1.125rem,4.500vw,2.250rem)] font-bold tracking-tight break-words">
          {LINKS.email}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <CopyEmail className="button-blue" />
          <a href={`mailto:${LINKS.email}`} className="button button-glass">
            <Send className="size-4.5 text-blue-text" />
            Write an email
          </a>
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {PROFILES.map(({ name, user, link, icon }) => (
          <a
            key={name}
            href={link}
            className="glass flex items-center gap-4 rounded-[1.75rem] p-5 transition-colors hover:border-blue"
          >
            <span className="flex size-11 items-center justify-center rounded-full border border-line bg-chip">
              <BrandIcon path={icon} />
            </span>
            <span className="mr-auto">
              <span className="block text-sm text-soft">{name}</span>
              <span className="block font-bold">{user}</span>
            </span>
            <ArrowUpRight className="size-5 text-soft" />
          </a>
        ))}
      </div>
    </footer>
  );
}
