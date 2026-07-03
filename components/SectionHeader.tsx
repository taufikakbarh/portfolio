"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * The one header pattern every section shares:
 * mono meta label → serif headline with an italic accent word.
 * `dark` flips it for ink-background sections.
 */
export default function SectionHeader({
  label,
  title,
  accent,
  isInView,
  dark = false,
  className = "",
}: {
  label: string;
  title: ReactNode;
  accent: ReactNode;
  isInView: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <motion.span
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        className={`meta block mb-4 ${dark ? "!text-paper/40" : ""}`}
      >
        {label}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.1, duration: 0.6 }}
        className={`font-extrabold text-[clamp(30px,4.6vw,56px)] leading-[1.02] tracking-[-0.035em] ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {title}{" "}
        <span className={`italic ${dark ? "text-accent-soft" : "text-accent"}`}>{accent}</span>
      </motion.h2>
    </div>
  );
}
