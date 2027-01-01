import { PROJECTS } from "../data/content";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 pt-28 sm:px-6">
      <h2 className="section-title">Projects</h2>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
