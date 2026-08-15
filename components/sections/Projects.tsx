"use client";

import { Reveal } from "@/components/animation/Reveal";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/sections/ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal direction="up">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Projects</h2>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal
              key={project.slug}
              direction={i % 2 === 0 ? "left" : "right"}
              delay={(i % 2) * 0.1}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
