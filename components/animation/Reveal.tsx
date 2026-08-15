"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { revealVariants, type RevealDirection } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  distance?: number;
  delay?: number;
  className?: string;
  once?: boolean;
}

/** Scroll-triggered fade + directional translate. Vary `direction`/`distance`/
 * `delay` per section so reveals don't all feel identical. */
export function Reveal({
  children,
  direction = "up",
  distance = 32,
  delay = 0,
  className,
  once = true,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const variants = revealVariants(direction, distance, !!shouldReduceMotion);

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.25 }}
      variants={variants}
      transition={{ delay: shouldReduceMotion ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
