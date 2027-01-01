import { CircleCheck } from "lucide-react";
import type { Work } from "../data/content";

export function WorkDetails({ work }: { work: Work }) {
  return (
    <div className="mt-6 border-t border-line pt-6">
      <h4 className="text-lg font-bold">{work.name}</h4>
      <p className="mt-1 text-pretty">{work.text}</p>
      <ul className="mt-4 space-y-2.5">
        {work.points.map((point) => (
          <li key={point} className="flex gap-3 text-soft">
            <CircleCheck className="mt-1 size-4 shrink-0 text-blue-text" />
            {point}
          </li>
        ))}
      </ul>
      <ul className="mt-5 flex flex-wrap gap-2">
        {work.stack.split(", ").map((tool) => (
          <li key={tool} className="chip">
            {tool}
          </li>
        ))}
      </ul>
    </div>
  );
}
