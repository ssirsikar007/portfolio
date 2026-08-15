"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { usePointerFine } from "@/lib/hooks";

/** Custom arrow cursor that tracks the pointer tightly and swaps to the
 * accent color (with a slight scale-up) over anything tagged
 * `data-cursor-hover`. Transform/opacity only — no layout properties.
 * Disabled entirely on touch devices and under prefers-reduced-motion. */
export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const isFinePointer = usePointerFine();
  const enabled = isFinePointer && !shouldReduceMotion;
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 1000, damping: 50, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 1000, damping: 50, mass: 0.3 });

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("custom-cursor-enabled");
      return;
    }

    document.body.classList.add("custom-cursor-enabled");

    function handleMove(e: PointerEvent) {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    }
    function handleOver(e: PointerEvent) {
      if ((e.target as HTMLElement).closest("[data-cursor-hover]")) setHovering(true);
    }
    function handleOut(e: PointerEvent) {
      if ((e.target as HTMLElement).closest("[data-cursor-hover]")) setHovering(false);
    }
    function handleLeaveWindow() {
      setVisible(false);
    }

    window.addEventListener("pointermove", handleMove);
    document.addEventListener("pointerover", handleOver);
    document.addEventListener("pointerout", handleOut);
    document.documentElement.addEventListener("mouseleave", handleLeaveWindow);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerover", handleOver);
      document.removeEventListener("pointerout", handleOut);
      document.documentElement.removeEventListener("mouseleave", handleLeaveWindow);
      document.body.classList.remove("custom-cursor-enabled");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      className="pointer-events-none fixed left-0 top-0 z-[100]"
      style={{ x: springX, y: springY, translateX: "-3px", translateY: "-3px" }}
      animate={{ opacity: visible ? 1 : 0, scale: hovering ? 1.2 : 1 }}
      transition={{ opacity: { duration: 0.2 }, scale: { type: "spring", stiffness: 400, damping: 22 } }}
    >
      <path
        d="M3 3L10.5 21L12.5 13.5L20 11L3 3Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className={
          "transition-colors duration-200 " +
          (hovering ? "fill-accent stroke-background" : "fill-foreground stroke-background")
        }
      />
    </motion.svg>
  );
}
