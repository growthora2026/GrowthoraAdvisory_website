"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in ms. */
  delay?: number;
  as?: "div" | "li" | "section" | "article" | "span";
};

const motionMap = {
  div: motion.div,
  li: motion.li,
  section: motion.section,
  article: motion.article,
  span: motion.span,
} as const;

export function Reveal({ children, className = "", delay = 0, as = "div" }: Props) {
  const shouldReduceMotion = useReducedMotion();
  const MotionComponent = motionMap[as];

  return (
    <MotionComponent
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 1, y: 16, scale: 0.98 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -6% 0px" }}
      transition={{
        duration: 0.6,
        ease: [0.165, 0.84, 0.44, 1],
        delay: delay / 1000,
      }}
    >
      {children}
    </MotionComponent>
  );
}
