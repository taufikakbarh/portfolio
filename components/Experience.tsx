"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    role: "Freelance Frontend Engineer",
    company: "Remote",
    period: "Jul 2024 — Present",
    current: true,
    description:
      "Working with clients globally on high-impact frontend projects — from greenfield builds to legacy system modernization.",
  },
  {
    role: "Technical Expert",
    company: "PT Infokom Elektrindo",
    period: "Sep 2023 — Jul 2024",
    current: false,
    description:
      "Provided deep technical expertise on frontend architecture and engineering standards across product squads.",
  },
  {
    role: "Frontend Supervisor",
    company: "MNC Innovation Center",
    period: "Nov 2019 — Sep 2023",
    current: false,
    description:
      "Led a team of frontend engineers, drove architecture decisions, established code quality standards, and mentored developers.",
  },
  {
    role: "Senior Frontend Developer",
    company: "MNC Innovation Center",
    period: "Sep 2018 — Nov 2019",
    current: false,
    description:
      "Built and maintained large-scale web applications, collaborated closely with product and design teams.",
  },
  {
    role: "Mid Senior Frontend Developer",
    company: "MNC Innovation Center",
    period: "Sep 2016 — Sep 2018",
    current: false,
    description:
      "Developed complex UI features, improved frontend performance, and contributed to component library efforts.",
  },
  {
    role: "Frontend Developer",
    company: "We Are Definite",
    period: "Jun 2015 — Aug 2016",
    current: false,
    description:
      "Started my professional journey building modern web interfaces for digital agency clients.",
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="py-24 md:py-36 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/8 to-transparent" />

      {/* Background glow left */}
      <div className="absolute left-0 top-1/3 w-[400px] h-[400px] rounded-full bg-purple-200/30 blur-[100px] pointer-events-none" />

      <div className="max-w-8xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="font-mono text-[10px] tracking-[0.22em] text-black/40 uppercase block mb-4"
          >
            04 / Experience
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-[#0a0a0a]"
          >
            10+ Years in the <span className="gradient-text">Field.</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ delay: 0.3, duration: 1, ease: "easeInOut" }}
            className="absolute left-0 md:left-[220px] top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/70 via-purple-300/40 to-transparent"
            style={{ transformOrigin: "top" }}
          />

          <div className="space-y-0">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col md:flex-row md:items-start gap-4 md:gap-0 pb-12 pl-6 md:pl-0"
              >
                {/* Date column (desktop) */}
                <div className="hidden md:block w-[220px] pt-1 pr-10 shrink-0">
                  <span className="font-mono text-xs text-black/40 whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                {/* Dot */}
                <div
                  className={`absolute left-[-4px] md:left-[216px] top-1.5 w-2.5 h-2.5 rounded-full border-2 z-10 ${
                    exp.current
                      ? "border-purple-600 bg-purple-600 shadow-[0_0_10px_rgba(147,51,234,0.5)]"
                      : "border-black/25 bg-white"
                  }`}
                />

                {/* Content */}
                <div className="md:pl-10 flex-1 group">
                  {/* Date (mobile) */}
                  <span className="md:hidden font-mono text-xs text-black/40 block mb-1">
                    {exp.period}
                  </span>

                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1.5">
                    <h3 className="text-base font-semibold text-[#0a0a0a]">{exp.role}</h3>
                    {exp.current && (
                      <span className="font-mono text-[10px] text-purple-700 bg-purple-50 border border-purple-300 px-2 py-0.5 rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-purple-600/80 font-mono mb-3">{exp.company}</div>
                  <p className="text-sm text-black/50 leading-relaxed max-w-xl">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
