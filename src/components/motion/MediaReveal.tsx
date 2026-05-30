"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

type MediaRevealProps = {
  children: ReactNode;
  className?: string;
  scaleFrom?: number;
  duration?: number;
};

/**
 * Wraps a media element (typically a next/image with fill) and performs a slow
 * scale-down + fade-in as the wrapper enters the viewport. The outer div clips
 * the overshoot from scaleFrom so neighbouring layout is not affected.
 */
export function MediaReveal({
  children,
  className = "",
  scaleFrom = 1.08,
  duration = 1.5,
}: MediaRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0.4, scale: scaleFrom }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration, ease: EASE }}
      className={`overflow-hidden ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}
