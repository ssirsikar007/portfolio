"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/animation/Reveal";
import { revealVariants, staggerContainer } from "@/lib/motion";
import { experience } from "@/content/experience";

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const bulletVariants = revealVariants("up", 8, !!shouldReduceMotion);

  return (
    <section id="experience" className="px-6 py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal direction="right">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Experience</h2>
        </Reveal>

        <div ref={timelineRef} className="relative mt-12">
          {/* Rail sits at the wrapper's left edge (x=0), left of the ol's
              pl-8 text gutter. The dot lives inside `li` (indented by that
              same pl-8), so it's pulled back by -left-8 and centered on the
              rail via translateX(-50%) — same coordinate, no overlap with text. */}
          <div aria-hidden="true" className="absolute left-0 top-0 h-full w-px bg-border" />
          <motion.div
            aria-hidden="true"
            className="absolute left-0 top-0 w-px origin-top bg-accent"
            style={{ height: "100%", scaleY: shouldReduceMotion ? 1 : lineProgress }}
          />

          <ol className="space-y-12 pl-8">
            {experience.map((item, i) => (
              <li key={`${item.company}-${item.period}`} className="relative">
                <motion.span
                  aria-hidden="true"
                  className="absolute -left-8 top-1.5 h-2.5 w-2.5 rounded-full bg-accent"
                  style={{ translateX: "-50%" }}
                  initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.3 }
                      : { type: "spring", stiffness: 400, damping: 20, delay: i * 0.05 + 0.15 }
                  }
                />
                <Reveal direction="right" delay={i * 0.05}>
                  <p className="font-mono text-xs text-muted">
                    {item.period} · {item.location}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold">{item.role}</h3>
                  <p className="text-accent">{item.company}</p>
                  <p className="mt-2 text-sm text-muted">{item.summary}</p>
                  <motion.ul
                    variants={staggerContainer(0.08)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    className="mt-3 space-y-1.5 text-sm text-foreground/80"
                  >
                    {item.highlights.map((highlight) => (
                      <motion.li key={highlight} variants={bulletVariants} className="flex gap-2">
                        <span aria-hidden="true" className="text-accent">
                          –
                        </span>
                        <span>{highlight}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
