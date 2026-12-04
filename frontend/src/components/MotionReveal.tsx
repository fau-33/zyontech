"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const;

interface MotionRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function MotionReveal({
  children,
  delay = 0,
  className,
}: MotionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay,
        ease: FRAMER_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
