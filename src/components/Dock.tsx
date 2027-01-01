import { Briefcase, Cpu, Layers, Send, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const PAGES = [
  { id: "top", label: "Overview", icon: Sparkles },
  { id: "projects", label: "Projects", icon: Layers },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "skills", label: "Skills", icon: Cpu },
  { id: "contact", label: "Contact", icon: Send },
];

// The floating menu at the bottom. It marks the section in the middle of the screen.
export function Dock() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries.find((entry) => entry.isIntersecting);
        if (seen) setActive(seen.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    PAGES.forEach(({ id }) => observer.observe(document.getElementById(id)!));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="glass fixed bottom-4 left-1/2 z-30 flex w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2 gap-0.5 rounded-full p-1.5 sm:gap-1"
    >
      {PAGES.map(({ id, label, icon: Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === active ? "true" : undefined}
          className="flex flex-col items-center gap-1 rounded-full px-2.5 py-2 text-xs font-semibold text-soft transition-colors hover:text-ink aria-[current]:bg-blue aria-[current]:text-white sm:flex-row sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
        >
          <Icon className="size-4.5" />
          {label}
        </a>
      ))}
    </nav>
  );
}
