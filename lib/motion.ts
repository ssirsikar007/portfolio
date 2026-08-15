import type { Transition, Variants } from "framer-motion";

// Shared easing/duration tokens so every section feels like one system.
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export const baseTransition: Transition = {
  duration: 0.6,
  ease: EASE_OUT,
};

export type RevealDirection = "up" | "down" | "left" | "right";

/**
 * Builds a directional fade + translate variant pair for scroll reveals.
 * Kept as a function (not a static object) so each section can vary
 * direction/distance and avoid feeling repetitive.
 */
export function revealVariants(
  direction: RevealDirection = "up",
  distance = 32,
  reduced = false
): Variants {
  const isVertical = direction === "up" || direction === "down";
  const sign = direction === "up" || direction === "left" ? 1 : -1;
  const offset = reduced ? 0 : sign * distance;
  const transition = reduced ? { duration: 0.3 } : baseTransition;

  return isVertical
    ? {
        hidden: { opacity: 0, y: offset },
        visible: { opacity: 1, y: 0, transition },
      }
    : {
        hidden: { opacity: 0, x: offset },
        visible: { opacity: 1, x: 0, transition },
      };
}

export function staggerContainer(stagger = 0.08, delayChildren = 0): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren },
    },
  };
}

export const wordReveal: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: { y: "0%", opacity: 1, transition: { duration: 0.6, ease: EASE_OUT } },
};
