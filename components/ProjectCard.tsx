import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={project.href}
      className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
        <Image
          src={project.image}
          alt={`${project.title} thumbnail`}
          fill
          unoptimized
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-medium text-neutral-900">{project.title}</h3>
        <span className="text-sm text-neutral-500">{project.tags.join(" / ")}</span>
      </div>
      <p className="mt-1 text-sm text-neutral-600">{project.description}</p>
    </Link>
  );
}
