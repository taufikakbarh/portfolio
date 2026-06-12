"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    num: "01",
    title: "Frontend Engineering",
    description:
      "From React components to full Next.js apps — fast, accessible, and maintainable interfaces that hold up over time.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    num: "02",
    title: "Backend & Platform",
    description:
      "APIs, data models, and integrations — Supabase, Firebase, and AWS wired into platforms built to scale.",
    tags: ["Node.js", "Supabase", "REST APIs", "AWS"],
  },
  {
    num: "03",
    title: "Product Design",
    description:
      "Figma to code — interfaces, design systems, and prototypes shaped with an engineer's eye for detail.",
    tags: ["Figma", "UI/UX", "Design Systems", "Prototyping"],
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="py-24 md:py-36 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/8 to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-purple-300/25 blur-[140px]" />
      </div>

      <div className="max-w-8xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              className="font-mono text-[10px] tracking-[0.22em] text-black/40 uppercase block mb-3"
            >
              02 / Services
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold text-[#0a0a0a]"
            >
              What I <span className="gradient-text">Do.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-black/45 text-sm font-mono max-w-xs md:text-right"
          >
            A focused set of services — each rooted in real production experience.
          </motion.p>
        </div>

        {/* Horizontal rows — top border line */}
        <div className="border-t border-black/10">
          {services.map((service, i) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.65 }}
              className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-0 py-8 md:py-10 border-b border-black/10 hover:bg-black/[0.015] transition-colors duration-200 cursor-default"
            >
              {/* Number */}
              <span className="font-mono text-xs text-black/30 md:w-16 shrink-0 md:pl-2">
                {service.num}
              </span>

              {/* Title */}
              <h3 className="text-2xl md:text-3xl font-semibold text-black/80 group-hover:text-black transition-colors duration-200 md:flex-1">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-black/50 md:w-64 lg:w-80 leading-relaxed shrink-0">
                {service.description}
              </p>

              {/* Tags */}
              <div className="hidden lg:flex items-center gap-2 ml-8 shrink-0">
                {service.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] text-purple-600/50 group-hover:text-purple-700 border border-purple-400/30 group-hover:border-purple-500/50 px-2.5 py-1 rounded-full transition-all duration-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Arrow */}
              <span className="hidden md:block ml-6 mr-2 shrink-0 text-black/25 group-hover:text-black/60 group-hover:translate-x-1.5 transition-all duration-200 text-lg">
                →
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
