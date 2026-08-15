"use client";

import { motion, useReducedMotion } from "framer-motion";
import { staggerContainer, wordReveal } from "@/lib/motion";

interface SplitTextProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "p" | "span";
}

/** Word-by-word stagger reveal, e.g. for the hero headline on load.
 * Renders a real heading with `aria-label` for screen readers, and hides
 * the animated word spans from assistive tech so they aren't read twice. */
export function SplitText({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
  as: Tag = "span",
}: SplitTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        aria-hidden="true"
        className="inline-block"
        initial="hidden"
        animate="visible"
        variants={staggerContainer(stagger, delay)}
      >
        {words.map((word, i) => (
          <span key={i} className="mr-[0.25em] inline-block overflow-hidden last:mr-0">
            <motion.span className={wordClassName ?? "inline-block"} variants={wordReveal}>
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
