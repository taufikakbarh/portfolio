"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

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
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/8 to-transparent" />

      {/* Pinned viewport */}
      <div ref={pinRef} className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        {/* Soft background glow */}
        <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-purple-200/30 blur-[120px] pointer-events-none" />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="px-6 md:px-12 mb-10 md:mb-14 relative"
        >
          <span className="font-mono text-[10px] tracking-[0.22em] text-black/40 uppercase block mb-4">
            04 / Experience
          </span>
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0a0a0a]">
              10+ Years in the <span className="gradient-text">Field.</span>
            </h2>
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="font-mono text-[11px] text-black/40 flex items-center gap-2 pb-1"
            >
              Scroll to explore
              <motion.span
                className="text-purple-500"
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
                  ? "bg-[#0a0a0a] text-white"
                  : "bg-white border border-black/10 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.25)]"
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
                  <span className="font-mono text-[10px] text-amber-300 border border-amber-300/30 px-2 py-0.5 rounded-full flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
                    Current
                  </span>
                )}
              </div>

              {/* Middle: role + company */}
              <div className="relative">
                <h3
                  className={`text-2xl md:text-[28px] font-semibold leading-tight tracking-tight ${
                    exp.current ? "text-white" : "text-[#0a0a0a]"
                  }`}
                >
                  {exp.role}
                </h3>
                <p
                  className={`text-sm font-mono mt-2 ${
                    exp.current ? "text-purple-300" : "text-purple-600/80"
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
          <div className="h-px w-full max-w-[240px] bg-black/10 relative overflow-hidden rounded-full">
            <motion.div
              style={{ width: progress }}
              className="absolute inset-y-0 left-0 bg-purple-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
