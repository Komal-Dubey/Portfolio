import { Braces, Database, type LucideIcon, Palette, Wrench } from "lucide-react";
import { SKILL_GROUPS } from "../data/skills";
import { SkillChip } from "./SkillChip";

const ICONS: LucideIcon[] = [Braces, Palette, Database, Wrench];

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6">
      <h2 className="section-title text-center">The tools I work with</h2>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {SKILL_GROUPS.map(({ name, skills }, index) => {
          const Icon = ICONS[index];
          return (
            <div key={name} className="glass rise rounded-[1.75rem] p-5 sm:p-8">
              <div className="flex items-center gap-4">
                <span className="flex size-12 items-center justify-center rounded-full border border-line bg-chip text-blue-text">
                  <Icon className="size-5" />
                </span>
                <h3 className="text-xl font-bold">{name}</h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <SkillChip key={skill.name} skill={skill} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
