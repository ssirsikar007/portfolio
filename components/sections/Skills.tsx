"use client";

import { Reveal } from "@/components/animation/Reveal";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { skills } from "@/content/skills";

export function Skills() {
  return (
    <section id="skills" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal direction="left">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Skills &amp; Stack</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal
              key={group.category}
              direction={i % 2 === 0 ? "up" : "down"}
              delay={(i % 3) * 0.08}
            >
              <Card className="h-full">
                <h3 className="font-mono text-sm uppercase tracking-wide text-accent">
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Badge>{item}</Badge>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
