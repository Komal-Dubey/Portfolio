import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Project } from "../data/content";

export function ProjectCard({ project }: { project: Project }) {
  const [active, setActive] = useState<number | null>(null);
  const { name, kind, text, link, stack, spots, image, size } = project;
  const spot = active === null ? null : spots[active];

  return (
    <article className="glass rise flex flex-col overflow-clip rounded-[2rem]">
      <div className="relative overflow-hidden border-b border-line">
        <img
          src={image}
          alt={`${name} on a laptop screen`}
          width={size[0]}
          height={size[1]}
          className="block h-auto w-full"
        />
        {spot && (
          <span
            aria-hidden
            className="absolute rounded-md shadow-[0_0_0_200vmax_rgb(0_0_0/0.55)] outline-2 outline-[#3d9bff]"
            style={{
              left: `${spot.box[0]}%`,
              top: `${spot.box[1]}%`,
              width: `${spot.box[2]}%`,
              height: `${spot.box[3]}%`,
            }}
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <h3 className="text-2xl font-extrabold sm:text-3xl">{name}</h3>
        <p className="mt-1 font-medium text-soft">{kind}</p>
        <p className="mt-4 text-pretty">{text}</p>

        <ul className="-mx-3 mt-3 mb-5" onMouseLeave={() => setActive(null)}>
          {spots.map((item, index) => (
            <li key={item.title}>
              <button
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                aria-pressed={index === active}
                className="w-full rounded-2xl px-3 py-2.5 text-left transition-colors aria-pressed:bg-chip"
              >
                <span className="block font-semibold">{item.title}</span>
                <span className="block text-soft">{item.text}</span>
              </button>
            </li>
          ))}
        </ul>

        <ul className="mt-auto flex flex-wrap gap-2">
          {stack.split(", ").map((tool) => (
            <li key={tool} className="chip">
              {tool}
            </li>
          ))}
        </ul>
        <a href={link} className="button button-blue mt-6">
          Open {name}
          <ArrowUpRight className="size-4.5" />
        </a>
      </div>
    </article>
  );
}
