import { ArrowDown } from "lucide-react";
import { siGithub } from "simple-icons";
import { LINKS } from "../data/content";
import { BrandIcon, LINKEDIN } from "./BrandIcon";
import { CopyEmail } from "./CopyEmail";
import { Facts } from "./Facts";
import { StackPanel } from "./StackPanel";

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pt-14 text-center sm:px-6">
      <h1>
        <span className="block bg-linear-to-r from-[#0a84ff] via-[#3b82f6] to-[#00c8f5] bg-clip-text pb-[0.12em] text-[clamp(3.25rem,11vw,7rem)] leading-[1.02] font-black tracking-[-0.04em] text-transparent">
          Komal Dubey
        </span>
        <span className="mt-2 block text-2xl font-bold sm:text-4xl">
          I build web apps people find easy
        </span>
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-pretty text-soft">
        Software developer working with React, Next.js and TypeScript.
      </p>

      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <a href="#projects" className="button button-blue">
          See my projects
          <ArrowDown className="size-4.5" />
        </a>
        <CopyEmail className="button-glass" />
        <div className="flex gap-3">
          <a href={LINKS.github} aria-label="GitHub" className="button button-glass w-13 px-0">
            <BrandIcon path={siGithub.path} />
          </a>
          <a href={LINKS.linkedin} aria-label="LinkedIn" className="button button-glass w-13 px-0">
            <BrandIcon path={LINKEDIN} />
          </a>
        </div>
      </div>

      <StackPanel />
      <Facts />
    </section>
  );
}
