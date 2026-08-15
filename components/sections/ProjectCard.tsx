"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { MouseEvent } from "react";
import type { Project } from "@/content/projects";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export function ProjectCard({ project }: { project: Project }) {
  const shouldReduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 20 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 10);
    rotateX.set(py * -10);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <Card className="group overflow-hidden p-0">
      <Link href={`/projects/${project.slug}`} data-cursor-hover className="block">
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX: shouldReduceMotion ? 0 : springRotateX,
            rotateY: shouldReduceMotion ? 0 : springRotateY,
            transformPerspective: 800,
          }}
          className="relative aspect-[16/10] overflow-hidden"
        >
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-110"
          />
          <div className="pointer-events-none absolute inset-0 flex flex-wrap content-end gap-2 bg-gradient-to-t from-background/90 via-background/40 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </motion.div>
      </Link>

      <div className="p-5">
        <Link href={`/projects/${project.slug}`} data-cursor-hover>
          <h3 className="text-lg font-semibold transition-colors group-hover:text-accent">
            {project.title}
          </h3>
        </Link>
        <p className="mt-2 text-sm text-muted">{project.summary}</p>

        <div className="mt-4 flex gap-4 font-mono text-sm">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="text-accent hover:underline"
            >
              Live ↗
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="text-muted hover:underline"
            >
              Repo ↗
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}
