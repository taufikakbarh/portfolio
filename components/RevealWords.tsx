"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";

export type Segment = { text: string; dim?: boolean };

function Word({
  children,
  progress,
  range,
  dim,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  dim?: boolean;
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.28em] ${dim ? "text-black/30" : "text-[#0a0a0a]"}`}
    >
      {children}
    </motion.span>
  );
}

/**
 * Scroll-linked word reveal: each word fades from faint to full as the
 * paragraph scrolls through the viewport, preserving the two-tone emphasis
 * via the `dim` flag on each segment.
 */
export default function RevealWords({
  segments,
  className,
}: {
  segments: Segment[];
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  });

  const words: Segment[] = segments.flatMap((seg) =>
    seg.text.split(" ").map((w) => ({ text: w, dim: seg.dim }))
  );

  if (reduce) {
    return (
      <p className={className}>
        {segments.map((seg, i) => (
          <span key={i} className={seg.dim ? "text-black/30" : "text-[#0a0a0a]"}>
            {seg.text}{" "}
          </span>
        ))}
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          dim={w.dim}
        >
          {w.text}
        </Word>
      ))}
    </p>
  );
}
