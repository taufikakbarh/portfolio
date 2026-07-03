"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import RevealWords, { type Segment } from "./RevealWords";
import SectionMark from "./SectionMark";

/** Counts 0 → n when in view, easing out so the last digits land slow. */
function CountUp({ value, suffix, start }: { value: number; suffix: string; start: boolean }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!start || reduce) return;
    const duration = 1400;
    let raf: number;
    let t0: number;
    const tick = (t: number) => {
      if (!t0) t0 = t;
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, reduce, value]);

  return (
    <>
      {n}
      {suffix}
    </>
  );
}

const aboutSegments: Segment[] = [
  { text: "I'm Taufik. Ten years in, I've learned the hard part was never" },
  { text: "typing the code —", dim: true },
  { text: "it's knowing what to build," },
  { text: "what to refuse, and —", dim: true },
  { text: "when it's actually done." },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="py-28 md:py-40 relative bg-paper">
      <SectionMark />

      <div className="max-w-8xl mx-auto px-6 md:px-12">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-14"
        >
          <span className="meta">01 / About</span>
          <span className="h-px flex-1 max-w-[48px] bg-ink/10" />
        </motion.div>

        {/* Editorial headline — words fill in on scroll */}
        <div className="max-w-5xl">
          <RevealWords
            segments={aboutSegments}
            className="text-[clamp(23px,3.6vw,46px)] font-semibold leading-[1.3] tracking-tight"
          />
        </div>

        {/* Bio + stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-14 flex flex-col md:flex-row md:items-end md:justify-between gap-10"
        >
          <div className="max-w-md">
            <p className="text-ink/55 text-[15px] leading-relaxed">
              A decade of web apps, CMS platforms, and frontend architecture —
              leading teams, setting standards, shipping products people rely
              on daily. These days AI handles the typing speed. I handle
              everything that makes it worth shipping. Open to freelance and
              full-time remote.
            </p>
            <a
              href="#ai"
              className="inline-flex items-center gap-2 mt-6 text-sm text-ink/55 hover:text-accent transition-colors group"
            >
              <span>How I actually work</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* Stats — count up when they enter view */}
          <div className="flex gap-12 md:gap-16">
            {[
              { value: 10, suffix: "+", label: "Years exp." },
              { value: 50, suffix: "+", label: "Projects" },
              { value: 3, suffix: "", label: "Teams led" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.35 + i * 0.08 }}
                className="flex flex-col gap-1.5"
              >
                <span className="font-extrabold italic text-4xl md:text-5xl text-accent leading-none tracking-tight tabular-nums">
                  <CountUp value={s.value} suffix={s.suffix} start={isInView} />
                </span>
                <span className="meta">{s.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
