import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animation/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: `${project.title} — Suraj Sirsikar`, description: project.summary };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="px-6 pb-28 pt-32">
      <div className="mx-auto max-w-3xl">
        <Reveal direction="up">
          <Link href="/#projects" data-cursor-hover className="font-mono text-sm text-accent hover:underline">
            ← Back to projects
          </Link>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
          <p className="mt-4 text-lg text-muted">{project.summary}</p>
        </Reveal>

        <Reveal direction="up" delay={0.1}>
          <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl border border-border">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <Reveal direction="left">
            <h2 className="font-mono text-sm uppercase tracking-wide text-accent">Problem</h2>
            <p className="mt-2 text-foreground/90">{project.problem}</p>
          </Reveal>
          <Reveal direction="right">
            <h2 className="font-mono text-sm uppercase tracking-wide text-accent">Solution</h2>
            <p className="mt-2 text-foreground/90">{project.solution}</p>
          </Reveal>
        </div>

        <Reveal direction="up" delay={0.1}>
          <div className="mt-10">
            <h2 className="font-mono text-sm uppercase tracking-wide text-accent">Stack</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.15}>
          <div className="mt-10 flex flex-wrap gap-4">
            {project.liveUrl && (
              <Button href={project.liveUrl} external>
                View live
              </Button>
            )}
            {project.repoUrl && (
              <Button href={project.repoUrl} variant="secondary" external>
                View repo
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </article>
  );
}
