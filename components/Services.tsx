"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeader from "./SectionHeader";

const services = [
  {
    num: "01",
    title: "Frontend Engineering",
    description:
      "React components to full Next.js apps — fast, accessible, and still pleasant to work on two years later.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    num: "02",
    title: "Backend & Platform",
    description:
      "APIs, data models, integrations — Supabase, Firebase, AWS. The unglamorous half that decides if the glamorous half survives.",
    tags: ["Node.js", "Supabase", "REST APIs", "AWS"],
  },
  {
    num: "03",
    title: "Product Design",
    description:
      "Figma to code without the telephone game — interfaces and design systems shaped with an engineer's eye.",
    tags: ["Figma", "UI/UX", "Design Systems", "Prototyping"],
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="py-24 md:py-36 relative bg-paper">
      <div className="absolute top-0 left-0 right-0 h-px bg-ink/10" />

      <div className="max-w-8xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
          <SectionHeader
            label="04 / Services"
            title="What I"
            accent="do."
            isInView={isInView}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-ink/50 text-sm max-w-xs md:text-right leading-relaxed"
          >
            Three crafts, one person — each sharpened on real production work,
            each faster now than it&apos;s ever been.
          </motion.p>
        </div>

        {/* Rows */}
        <div className="border-t border-ink/10">
          {services.map((service, i) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.65 }}
              className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-0 py-8 md:py-10 border-b border-ink/10 hover:bg-ink/[0.02] transition-colors duration-200 cursor-default"
            >
              <span className="font-mono text-xs text-ink/30 md:w-16 shrink-0 md:pl-2">
                {service.num}
              </span>

              <h3 className="text-2xl md:text-[32px] font-bold tracking-tight text-ink/85 group-hover:text-ink group-hover:italic transition-all duration-200 md:flex-1">
                {service.title}
              </h3>

              <p className="text-sm text-ink/50 md:w-64 lg:w-80 leading-relaxed shrink-0">
                {service.description}
              </p>

              <div className="hidden lg:flex items-center gap-2 ml-8 shrink-0">
                {service.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] text-ink/45 group-hover:text-accent border border-ink/15 group-hover:border-accent/40 px-2.5 py-1 rounded-full transition-all duration-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <span className="hidden md:block ml-6 mr-2 shrink-0 text-ink/25 group-hover:text-accent group-hover:translate-x-1.5 transition-all duration-200 text-lg">
                →
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
