"use client";

import { motion, useReducedMotion } from "motion/react";

/** Fades and lifts its children into view once, as they scroll into the viewport. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  /** Rendered element; use "li" when revealing items inside a list. */
  as?: "div" | "li";
  /** Seconds; use small steps (0.05–0.1) to stagger siblings. */
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const Component = as === "li" ? motion.li : motion.div;

  return (
    <Component
      className={className}
      // Same starting state on the server and in the browser (the server can't
      // know the visitor's motion setting; differing here causes a hydration
      // mismatch). Reduced-motion visitors get an instant appear, no movement.
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
