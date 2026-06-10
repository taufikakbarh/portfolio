"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="py-28 md:py-40 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/8 to-transparent" />

      <div className="max-w-8xl mx-auto px-6 md:px-12">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-14"
        >
          <span className="font-mono text-[10px] tracking-[0.22em] text-black/40 uppercase">01 / About</span>
          <span className="h-px flex-1 max-w-[48px] bg-black/10" />
        </motion.div>

        {/* Editorial headline — bold + faded inline (Oxaley style) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          <p className="text-[clamp(22px,3.5vw,44px)] font-medium leading-[1.35] tracking-tight">
            <span className="text-[#0a0a0a]">I&apos;m Taufik — I believe frontend engineering is not just about</span>
            <span className="text-black/30"> shipping features but also about crafting — </span>
            <span className="text-[#0a0a0a]">scalable systems,</span>
            <span className="text-black/30"> clean developer experiences, and — </span>
            <span className="text-[#0a0a0a]">code that teams can actually own long-term.</span>
          </p>
        </motion.div>

        {/* Learn more + stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-14 flex flex-col md:flex-row md:items-end md:justify-between gap-10"
        >
          {/* Short bio */}
          <div className="max-w-md">
            <p className="text-black/50 text-sm leading-relaxed">
              10+ years building web apps, CMS platforms, and frontend
              architecture. I&apos;ve led teams, defined code standards, and
              shipped products used by millions. Currently open to freelance
              projects and full-time remote roles.
            </p>
            <a
              href="#services"
              className="inline-flex items-center gap-2 mt-6 text-sm text-black/50 hover:text-black transition-colors group"
            >
              <span>See what I do</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-12 md:gap-16">
            {[
              { value: "10+", label: "Years exp." },
              { value: "50+", label: "Projects" },
              { value: "3", label: "Teams led" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.35 + i * 0.08 }}
                className="flex flex-col gap-1"
              >
                <span className="text-4xl font-bold gradient-text leading-none">{s.value}</span>
                <span className="font-mono text-[11px] text-black/40 uppercase tracking-widest">{s.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
