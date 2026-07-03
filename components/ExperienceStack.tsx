"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeader from "./SectionHeader";
import SectionMark from "./SectionMark";

/**
 * Experience as a stacking deck — chronological cards that pile up as
 * you scroll (CSS sticky, no pinning math). The story reads oldest →
 * newest, ending with the current role: the dark card that lands on top.
 */
const experiences = [
  {
    period: "Jun 2015 — Aug 2016",
    role: "Frontend Developer",
    company: "We Are Definite",
    note: "First production code — modern web interfaces at agency pace.",
  },
  {
    period: "Sep 2016 — Sep 2018",
    role: "Mid Frontend Developer",
    company: "MNC Innovation Center",
    note: "Complex UI features, performance work, component library groundwork.",
  },
  {
    period: "Sep 2018 — Nov 2019",
    role: "Senior Frontend Developer",
    company: "MNC Innovation Center",
    note: "Large-scale web apps, hand in hand with product and design.",
  },
  {
    period: "Nov 2019 — Sep 2023",
    role: "Frontend Supervisor",
    company: "MNC Innovation Center",
    note: "Led the frontend team — architecture calls, code standards, and mentoring.",
  },
  {
    period: "Sep 2023 — Jul 2024",
    role: "Technical Expert",
    company: "PT Infokom Elektrindo",
    note: "Deep technical guidance on frontend architecture and standards across product squads.",
  },
  {
    period: "Jul 2024 — Present",
    role: "Freelance Frontend Engineer",
    company: "Remote",
    note: "Greenfield builds to legacy rescues — shipped solo at team speed, AI in the loop end to end.",
    current: true,
  },
];

export default function ExperienceStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="py-24 md:py-36 relative bg-paper">
      <SectionMark />

      <div className="max-w-8xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <SectionHeader
            label="06 / Experience"
            title="Ten years,"
            accent="stacked."
            isInView={isInView}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-ink/50 text-sm max-w-xs md:text-right leading-relaxed"
          >
            Scroll through a decade — each role lands on the last. The story
            ends where it is now: on top.
          </motion.p>
        </div>

        {/* The deck — each card is sticky; the next one slides over it.
            Offsets stagger slightly so buried cards peek out at the top. */}
        <div>
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="sticky"
              style={{ top: `${88 + i * 14}px` }}
            >
              <article
                className={`relative overflow-hidden rounded-2xl mb-6 md:mb-8 p-7 md:p-10 min-h-[300px] md:min-h-[340px] flex flex-col justify-between border ${
                  exp.current
                    ? "bg-ink text-paper border-ink"
                    : "bg-[#EFECE4] text-ink border-ink/10"
                }`}
              >
                {/* Oversized index */}
                <span
                  className={`absolute -top-3 right-5 font-extrabold leading-none select-none tracking-[-0.04em] ${
                    exp.current ? "text-paper/[0.05]" : "text-ink/[0.045]"
                  }`}
                  style={{ fontSize: "140px" }}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Top row: period + badge */}
                <div className="relative flex items-center justify-between">
                  <span className={`font-mono text-xs ${exp.current ? "text-paper/50" : "text-ink/45"}`}>
                    {exp.period}
                  </span>
                  {exp.current ? (
                    <span className="font-mono text-[10px] text-accent-soft border border-accent-soft/40 px-2 py-0.5 rounded-full flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-soft animate-pulse" />
                      Current
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] text-ink/30">
                      {String(i + 1).padStart(2, "0")} / {String(experiences.length).padStart(2, "0")}
                    </span>
                  )}
                </div>

                {/* Middle: role + company */}
                <div className="relative mt-8">
                  <h3
                    className={`text-3xl md:text-5xl font-extrabold tracking-[-0.03em] leading-[1.02] ${
                      exp.current ? "text-paper" : "text-ink"
                    }`}
                  >
                    {exp.role}
                  </h3>
                  <p className={`font-mono text-xs mt-3 ${exp.current ? "text-accent-soft" : "text-accent/80"}`}>
                    {exp.company}
                  </p>
                </div>

                {/* Bottom: note */}
                <p
                  className={`relative mt-8 text-sm leading-relaxed max-w-lg ${
                    exp.current ? "text-paper/60" : "text-ink/55"
                  }`}
                >
                  {exp.note}
                </p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
