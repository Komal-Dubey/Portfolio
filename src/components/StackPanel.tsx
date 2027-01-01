import { Terminal } from "lucide-react";
import { useState } from "react";
import { SKILL_GROUPS } from "../data/skills";
import { SkillChip } from "./SkillChip";

const TABS = ["All", ...SKILL_GROUPS.map((group) => group.name)];

export function StackPanel() {
  const [tab, setTab] = useState("All");
  const groups = SKILL_GROUPS.filter((group) => tab === "All" || group.name === tab);

  return (
    <div className="glass mx-auto mt-12 max-w-3xl rounded-[2rem] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <h2 className="flex items-center gap-2 font-mono text-sm font-semibold">
          <Terminal className="size-4 text-blue-text" />
          My stack
        </h2>
        <div className="flex flex-wrap gap-1 rounded-3xl border border-line p-1">
          {TABS.map((name) => (
            <button
              key={name}
              onClick={() => setTab(name)}
              aria-pressed={name === tab}
              className="h-9 rounded-full px-3.5 text-sm font-semibold text-soft transition-colors hover:text-ink aria-pressed:bg-blue aria-pressed:text-white"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <ul className="flex flex-wrap content-start justify-center gap-2.5 pt-5 sm:min-h-47">
        {groups.flatMap((group) =>
          group.skills.map((skill) => <SkillChip key={skill.name} skill={skill} />)
        )}
      </ul>
    </div>
  );
}
