import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectGrid() {
  return (
    <section id="work" className="mx-auto max-w-5xl px-6 py-24 sm:px-10">
      <h2 className="sr-only">Projects</h2>
      <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
