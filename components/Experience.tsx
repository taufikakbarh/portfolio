"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

const experiences = [
  {
    role: "Freelance Frontend Engineer",
    company: "Remote",
    period: "Jul 2024 — Present",
    current: true,
    description:
      "Working with clients globally — greenfield builds to legacy rescues, shipped solo at team speed with AI in the loop end to end.",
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
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxX, setMaxX] = useState(0);
  const [sectionHeight, setSectionHeight] = useState("100vh");

  // Measure how far the track must travel horizontally
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const distance = Math.max(0, track.scrollWidth - window.innerWidth + 48);
      setMaxX(distance);
      // Vertical scroll length ≈ horizontal distance + one viewport (pin duration)
      setSectionHeight(`${distance + window.innerHeight}px`);
    };
    measure();
    window.addEventListener("resize", measure);
    // Re-measure once images/fonts settle
    const t = setTimeout(measure, 400);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, []);

  const pinRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(pinRef, { once: true, margin: "-15%" });

  const { scrollYProgress } = useScroll({ target: sectionRef });
  const x = useTransform(scrollYProgress, [0, 1], [0, -maxX]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{ height: sectionHeight }}
      className="relative"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-ink/10" />

      {/* Pinned viewport */}
      <div ref={pinRef} className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center bg-paper">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="px-6 md:px-12 mb-10 md:mb-14 relative"
        >
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <SectionHeader
              label="06 / Experience"
              title="Ten years in"
              accent="the field."
              isInView={isInView}
            />
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="font-mono text-[11px] text-ink/40 flex items-center gap-2 pb-1"
            >
              Scroll to explore
              <motion.span
                className="text-accent"
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </motion.span>
          </div>
        </motion.div>

        {/* Horizontal track */}
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex gap-5 md:gap-6 px-6 md:px-12 will-change-transform"
        >
          {experiences.map((exp, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 48 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.15 + i * 0.09,
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative shrink-0 w-[80vw] sm:w-[360px] lg:w-[400px] h-[400px] md:h-[440px] rounded-2xl p-7 md:p-9 flex flex-col justify-between overflow-hidden ${
                exp.current
                  ? "bg-ink text-paper"
                  : "bg-white/60 border border-ink/10 shadow-[0_12px_40px_-24px_rgba(10,10,10,0.25)]"
              }`}
            >
              {/* Oversized index */}
              <span
                className={`absolute -top-2 right-4 font-bold leading-none select-none ${
                  exp.current ? "text-white/[0.06]" : "text-black/[0.04]"
                }`}
                style={{ fontSize: "120px" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Top: period + current badge */}
              <div className="relative flex items-center justify-between">
                <span
                  className={`font-mono text-xs ${exp.current ? "text-white/50" : "text-black/40"}`}
                >
                  {exp.period}
                </span>
                {exp.current && (
                  <span className="font-mono text-[10px] text-accent-soft border border-accent-soft/40 px-2 py-0.5 rounded-full flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-soft animate-pulse" />
                    Current
                  </span>
                )}
              </div>

              {/* Middle: role + company */}
              <div className="relative">
                <h3
                  className={`text-2xl md:text-[28px] font-bold leading-tight tracking-tight ${
                    exp.current ? "text-paper" : "text-ink"
                  }`}
                >
                  {exp.role}
                </h3>
                <p
                  className={`text-sm font-mono mt-2 ${
                    exp.current ? "text-accent-soft" : "text-accent/80"
                  }`}
                >
                  {exp.company}
                </p>
              </div>

              {/* Bottom: description */}
              <p
                className={`relative text-sm leading-relaxed ${
                  exp.current ? "text-white/55" : "text-black/50"
                }`}
              >
                {exp.description}
              </p>
            </motion.article>
          ))}
        </motion.div>

        {/* Scroll progress bar */}
        <div className="px-6 md:px-12 mt-10 md:mt-14 relative">
          <div className="h-px w-full max-w-[240px] bg-ink/10 relative overflow-hidden rounded-full">
            <motion.div
              style={{ width: progress }}
              className="absolute inset-y-0 left-0 bg-accent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
