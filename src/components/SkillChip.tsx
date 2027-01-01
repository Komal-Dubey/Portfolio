import { Code } from "lucide-react";
import type { Skill } from "../data/skills";
import { BrandIcon } from "./BrandIcon";

export function SkillChip({ skill }: { skill: Skill }) {
  return (
    <li className="chip h-10 px-4 transition-colors hover:border-blue">
      <span style={{ color: skill.color }}>
        {skill.path ? (
          <BrandIcon path={skill.path} className="size-4" />
        ) : (
          <Code className="size-4 text-blue-text" />
        )}
      </span>
      {skill.name}
    </li>
  );
}
