"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FadeIn } from "@/components/animation/FadeIn";
import { SplitText } from "@/components/animation/SplitText";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const blobY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.35]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24"
    >
      {/* Decorative parallax background — purely visual, hidden from a11y tree */}
      <motion.div
        aria-hidden="true"
        style={{ y: blobY }}
        className="pointer-events-none absolute -top-40 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-accent/20 blur-[120px]"
      />

      <motion.div
        style={{ opacity: shouldReduceMotion ? 1 : contentOpacity }}
        className="relative mx-auto w-full max-w-3xl"
      >
        <FadeIn>
          <p className="font-mono text-sm text-accent">Hi, I&apos;m</p>
        </FadeIn>

        <SplitText
          as="h1"
          text={site.name}
          className="mt-2 text-5xl font-bold tracking-tight text-foreground sm:text-7xl"
        />

        <FadeIn delay={0.3}>
          <p className="mt-6 max-w-xl text-lg text-muted">{site.pitch}</p>
        </FadeIn>

        <FadeIn delay={0.45}>
          <p className="mt-3 font-mono text-sm text-accent">
            <span aria-hidden="true">▹ </span>
            Currently building: {site.currentlyBuilding}
          </p>
        </FadeIn>

        <FadeIn delay={0.6}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="#projects">View work</Button>
            <Button href="#contact" variant="secondary">
              Get in touch
            </Button>
          </div>
        </FadeIn>
      </motion.div>
    </section>
  );
}
