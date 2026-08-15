"use client";

import { Reveal } from "@/components/animation/Reveal";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" className="px-6 py-28">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal direction="up">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Let&apos;s build something</h2>
          <p className="mt-4 text-muted">
            Have a role, a project, or just want to talk distributed systems? I&apos;m always happy to
            chat.
          </p>
        </Reveal>

        <Reveal direction="up" delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href={`mailto:${site.email}`}>Email me</Button>
            <Button href={site.resumeUrl} variant="secondary" external>
              Download résumé
            </Button>
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 font-mono text-sm text-muted">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="hover:text-accent"
            >
              LinkedIn
            </a>
            <a href={`mailto:${site.email}`} data-cursor-hover className="hover:text-accent">
              {site.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
