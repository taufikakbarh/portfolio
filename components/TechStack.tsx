"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

type Cat = "frontend" | "backend" | "design" | "ai";

/**
 * The periodic table of tools — a dense brutalist grid where every tool
 * is a numbered cell. Hover the legend to isolate a craft; hover a cell
 * and it inverts to ink (AI cells invert to electric blue — they're the
 * new elements in the table).
 */
const tools: { name: string; abbr: string; cat: Cat }[] = [
  // Frontend
  { name: "React", abbr: "Re", cat: "frontend" },
  { name: "Next.js", abbr: "Nx", cat: "frontend" },
  { name: "TypeScript", abbr: "Ts", cat: "frontend" },
  { name: "Vue", abbr: "Vu", cat: "frontend" },
  { name: "Angular", abbr: "Ng", cat: "frontend" },
  { name: "Tailwind", abbr: "Tw", cat: "frontend" },
  { name: "SASS", abbr: "Sa", cat: "frontend" },
  // Backend
  { name: "Node.js", abbr: "Nd", cat: "backend" },
  { name: "Supabase", abbr: "Sb", cat: "backend" },
  { name: "Firebase", abbr: "Fb", cat: "backend" },
  { name: "AWS", abbr: "Aw", cat: "backend" },
  { name: "REST APIs", abbr: "Ap", cat: "backend" },
  { name: "Git", abbr: "Gt", cat: "backend" },
  // Design
  { name: "Figma", abbr: "Fg", cat: "design" },
  { name: "Framer", abbr: "Fr", cat: "design" },
  { name: "UI/UX", abbr: "Ux", cat: "design" },
  { name: "Design Systems", abbr: "Ds", cat: "design" },
  // AI
  { name: "Claude Code", abbr: "Cc", cat: "ai" },
  { name: "Cursor", abbr: "Cu", cat: "ai" },
  { name: "Copilot", abbr: "Cp", cat: "ai" },
  { name: "ChatGPT", abbr: "Gp", cat: "ai" },
];

const legend: { key: Cat; label: string; count: number }[] = [
  { key: "frontend", label: "Frontend", count: tools.filter((t) => t.cat === "frontend").length },
  { key: "backend", label: "Backend", count: tools.filter((t) => t.cat === "backend").length },
  { key: "design", label: "Design", count: tools.filter((t) => t.cat === "design").length },
  { key: "ai", label: "AI", count: tools.filter((t) => t.cat === "ai").length },
];

export default function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [focus, setFocus] = useState<Cat | null>(null);

  return (
    <section id="stack" ref={ref} className="py-24 md:py-32 relative bg-paper">
      <div className="absolute top-0 left-0 right-0 h-px bg-ink/10" />

      <div className="max-w-8xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <SectionHeader
            label="05 / Stack"
            title="The tools"
            accent="I think in."
            isInView={isInView}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-ink/50 text-sm max-w-xs md:text-right leading-relaxed"
          >
            Twenty-one elements, four crafts. The blue ones weren&apos;t on this
            table two years ago.
          </motion.p>
        </div>

        {/* Legend — hover to isolate a craft */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap gap-x-7 gap-y-2 mb-6"
          onMouseLeave={() => setFocus(null)}
        >
          {legend.map((l) => (
            <button
              key={l.key}
              onMouseEnter={() => setFocus(l.key)}
              onFocus={() => setFocus(l.key)}
              onBlur={() => setFocus(null)}
              onClick={() => setFocus(focus === l.key ? null : l.key)}
              className={`meta flex items-center gap-2 transition-colors duration-200 ${
                focus === l.key
                  ? l.key === "ai"
                    ? "!text-accent"
                    : "!text-ink"
                  : ""
              }`}
            >
              <span
                className={`w-2 h-2 ${l.key === "ai" ? "bg-accent" : "bg-ink"} ${
                  focus && focus !== l.key ? "opacity-20" : ""
                } transition-opacity duration-200`}
              />
              {l.label}
              <sup className="font-mono text-[9px] -ml-1">{l.count}</sup>
            </button>
          ))}
        </motion.div>

        {/* The table — hairline grid, collapsed borders */}
        <div className="border-t border-l border-ink/15 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {tools.map((t, i) => {
            const dimmed = focus !== null && t.cat !== focus;
            const isAi = t.cat === "ai";
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: dimmed ? 0.18 : 1 } : {}}
                transition={{
                  opacity: { duration: 0.3 },
                  default: { delay: 0.25 + i * 0.03, duration: 0.5 },
                }}
                className={`group relative aspect-square border-r border-b border-ink/15 p-3 md:p-4 flex flex-col justify-between cursor-default transition-colors duration-200 ${
                  isAi
                    ? "hover:bg-accent hover:border-accent"
                    : "hover:bg-ink hover:border-ink"
                }`}
              >
                {/* Index + category dot */}
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[10px] text-ink/35 group-hover:text-white/50 transition-colors duration-200">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${isAi ? "bg-accent" : "bg-ink/25"} group-hover:bg-white/60 transition-colors duration-200`}
                  />
                </div>

                {/* Element symbol */}
                <span
                  className={`font-extrabold tracking-[-0.03em] leading-none text-[clamp(28px,4.5vw,52px)] ${
                    isAi ? "italic text-accent" : "text-ink"
                  } group-hover:text-paper transition-colors duration-200`}
                >
                  {t.abbr}
                </span>

                {/* Full name */}
                <span className="text-[11px] md:text-xs font-medium text-ink/60 group-hover:text-white/90 transition-colors duration-200 leading-tight">
                  {t.name}
                </span>
              </motion.div>
            );
          })}

          {/* Closing cell — the honest one */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: focus ? 0.18 : 1 } : {}}
            transition={{ opacity: { duration: 0.3 }, default: { delay: 0.25 + tools.length * 0.03 } }}
            className="relative aspect-square border-r border-b border-ink/15 p-3 md:p-4 flex flex-col justify-between bg-ink/[0.03]"
          >
            <span className="font-mono text-[10px] text-ink/35">
              {String(tools.length + 1).padStart(2, "0")}
            </span>
            <span className="font-extrabold italic tracking-[-0.03em] leading-none text-[clamp(28px,4.5vw,52px)] text-ink/20">
              ?
            </span>
            <span className="text-[11px] md:text-xs font-medium italic text-ink/45 leading-tight">
              Whatever the job needs next
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
