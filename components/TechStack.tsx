"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  { name: "React", level: "Expert" },
  { name: "Next.js", level: "Expert" },
  { name: "TypeScript", level: "Expert" },
  { name: "Angular", level: "Advanced" },
  { name: "Vue", level: "Advanced" },
  { name: "Tailwind CSS", level: "Expert" },
  { name: "SASS", level: "Expert" },
  { name: "React Query", level: "Advanced" },
  { name: "REST APIs", level: "Expert" },
  { name: "Git", level: "Expert" },
  { name: "AWS", level: "Intermediate" },
  { name: "Firebase", level: "Advanced" },
  { name: "Supabase", level: "Advanced" },
  { name: "Performance Optimization", level: "Expert" },
];

const levelColor: Record<string, string> = {
  Expert: "border-purple-300 bg-purple-50 hover:bg-purple-100",
  Advanced: "border-indigo-200 bg-indigo-50 hover:bg-indigo-100",
  Intermediate: "border-sky-200 bg-sky-50 hover:bg-sky-100",
};

const levelText: Record<string, string> = {
  Expert: "text-purple-600",
  Advanced: "text-indigo-500",
  Intermediate: "text-sky-600",
};

export default function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="stack" ref={ref} className="py-24 md:py-36 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/8 to-transparent" />

      <div className="max-w-8xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="font-mono text-[10px] tracking-[0.22em] text-black/40 uppercase block mb-4"
            >
              03 / Tech Stack
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold text-[#0a0a0a]"
            >
              Tools of the <span className="gradient-text">Trade.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.25 }}
            className="text-black/45 text-sm max-w-xs md:text-right font-mono"
          >
            Technologies I reach for when building production-grade systems.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="flex flex-wrap gap-3">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                delay: 0.1 + i * 0.045,
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ scale: 1.05, transition: { duration: 0.15 } }}
              className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm font-medium cursor-default transition-colors duration-200 ${levelColor[skill.level]}`}
            >
              <span className="text-black/80">{skill.name}</span>
              <span className={`font-mono text-[10px] tracking-wider uppercase ${levelText[skill.level]}`}>
                {skill.level}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-10 text-black/30 text-xs font-mono"
        >
          + more tooling depending on project needs
        </motion.p>
      </div>
    </section>
  );
}
