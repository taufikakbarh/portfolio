"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Cat = "frontend" | "backend" | "design";

interface Skill {
  name: string;
  cats: Cat[];
  bg: string;
  icon: ReactNode;
}

/* ---------- Brand marks (simplified, recognizable) ---------- */
const I = {
  react: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
      <circle cx="12" cy="12" r="2" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </g>
    </svg>
  ),
  next: (
    <svg
      viewBox="0 0 24 24"
      className="w-7 h-7"
      fill="none"
      stroke="#fff"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 16.5V7.5L16 17" />
      <path d="M15.5 7.5v5.5" />
    </svg>
  ),
  ts: <span className="font-bold text-white text-sm">TS</span>,
  vue: (
    <svg viewBox="0 0 24 24" className="w-7 h-7">
      <path d="M2 4h4l6 10L18 4h4L12 21Z" fill="#fff" />
      <path d="M6 4h3l3 5 3-5h3L12 14Z" fill="#0b3b2e" opacity=".5" />
    </svg>
  ),
  angular: (
    <svg viewBox="0 0 24 24" className="w-6 h-6">
      <path d="M12 2.5 3.8 5.4l1.25 10.85L12 20l6.95-3.75L20.2 5.4 12 2.5Z" fill="#fff" />
      <path
        d="M12 5.6 7 16.4h1.9l1-2.5h4.2l1 2.5H17L12 5.6Zm0 2.9 1.45 3.5h-2.9L12 8.5Z"
        fill="#DD0031"
      />
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 48 28" className="w-8 h-5">
      <path
        d="M24 4c-5.3 0-8.7 2.7-10 8 2-2.7 4.3-3.7 7-3 1.5.4 2.6 1.5 3.8 2.7C26.7 13.7 29 16 34 16c5.3 0 8.7-2.7 10-8-2 2.7-4.3 3.7-7 3-1.5-.4-2.6-1.5-3.8-2.7C31.3 6.3 29 4 24 4Zm-10 12c-5.3 0-8.7 2.7-10 8 2-2.7 4.3-3.7 7-3 1.5.4 2.6 1.5 3.8 2.7C16.7 25.7 19 28 24 28c5.3 0 8.7-2.7 10-8-2 2.7-4.3 3.7-7 3-1.5-.4-2.6-1.5-3.8-2.7C21.3 18.3 19 16 14 16Z"
        fill="#fff"
      />
    </svg>
  ),
  sass: <span className="font-bold italic text-white text-lg">S</span>,
  node: (
    <svg viewBox="0 0 24 24" className="w-7 h-7">
      <path d="M12 2 21 7v10l-9 5-9-5V7Z" fill="none" stroke="#fff" strokeWidth="1.2" />
      <text x="12" y="15.5" textAnchor="middle" fontSize="6.5" fill="#fff" fontFamily="monospace" fontWeight="700">JS</text>
    </svg>
  ),
  rest: <span className="font-mono font-semibold text-white text-[11px]">{"{ }"}</span>,
  supabase: (
    <svg viewBox="0 0 24 24" className="w-6 h-6">
      <path d="M13 2 5 13h6l-1 9 9-12h-6Z" fill="#fff" />
    </svg>
  ),
  firebase: (
    <svg viewBox="0 0 24 24" className="w-6 h-6">
      <path d="M5 18 8 4l3 5 2-3 6 12Z" fill="#fff" />
    </svg>
  ),
  aws: <span className="font-bold text-white text-sm lowercase">aws</span>,
  git: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" stroke="#fff" strokeWidth="1.6" fill="#fff">
      <circle cx="6" cy="18" r="2" />
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="9" r="2" />
      <path d="M6 8v8M6 8c0 4 3 5 10 5" fill="none" />
    </svg>
  ),
  figma: (
    <svg viewBox="0 0 24 24" className="w-6 h-6">
      <path d="M9 2h3v6H9a3 3 0 1 1 0-6Z" fill="#F24E1E" />
      <path d="M12 2h3a3 3 0 0 1 0 6h-3Z" fill="#FF7262" />
      <path d="M9 8h3v6H9a3 3 0 1 1 0-6Z" fill="#A259FF" />
      <circle cx="15" cy="11" r="3" fill="#1ABCFE" />
      <path d="M9 14h3v3a3 3 0 1 1-3-3Z" fill="#0ACF83" />
    </svg>
  ),
  framer: (
    <svg viewBox="0 0 24 24" className="w-6 h-6">
      <path d="M5 3h14v7h-7Zm0 7h7l7 7H12v7l-7-7Z" fill="#fff" />
    </svg>
  ),
  uiux: <span className="font-semibold text-white text-[10px] tracking-wide">UI/UX</span>,
};

const skills: Skill[] = [
  // Frontend
  { name: "React", cats: ["frontend"], bg: "#1B2A33", icon: I.react },
  { name: "Next.js", cats: ["frontend"], bg: "#0a0a0a", icon: I.next },
  { name: "TypeScript", cats: ["frontend", "backend"], bg: "#3178C6", icon: I.ts },
  { name: "Vue", cats: ["frontend"], bg: "#42B883", icon: I.vue },
  { name: "Angular", cats: ["frontend"], bg: "#DD0031", icon: I.angular },
  { name: "Tailwind", cats: ["frontend"], bg: "#0EA5E9", icon: I.tailwind },
  { name: "SASS", cats: ["frontend"], bg: "#CD6799", icon: I.sass },
  // Backend
  { name: "Node.js", cats: ["backend"], bg: "#339933", icon: I.node },
  { name: "REST APIs", cats: ["backend"], bg: "#475569", icon: I.rest },
  { name: "Supabase", cats: ["backend"], bg: "#3ECF8E", icon: I.supabase },
  { name: "Firebase", cats: ["backend"], bg: "#FFA000", icon: I.firebase },
  { name: "AWS", cats: ["backend"], bg: "#232F3E", icon: I.aws },
  { name: "Git", cats: ["backend", "frontend"], bg: "#F05033", icon: I.git },
  // Design
  { name: "Figma", cats: ["design"], bg: "#1E1E1E", icon: I.figma },
  { name: "Framer", cats: ["design"], bg: "#0055FF", icon: I.framer },
  { name: "UI/UX", cats: ["design"], bg: "#7C3AED", icon: I.uiux },
];

const filters: { key: Cat | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "design", label: "Design" },
];

const TILE = 64; // px

export default function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const stageRef = useRef<HTMLDivElement>(null);
  const stageInView = useInView(stageRef, { once: false });
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState<Cat | "all">("all");

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setSize({ w: el.clientWidth, h: el.clientHeight });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const visible = skills.filter((s) => active === "all" || s.cats.includes(active));
  const visIndex = new Map(visible.map((s, i) => [s.name, i]));
  const N = visible.length;

  // Elliptical orbit — uses full stage height so tiles spread out on narrow screens
  const rx = Math.max(0, size.w / 2 - TILE / 2 - 8);
  const ry = Math.max(0, size.h / 2 - TILE / 2 - 8);

  const posFor = (name: string) => {
    const i = visIndex.get(name);
    if (i === undefined) return { x: 0, y: 0, shown: false };
    const ang = ((-90 + (i * 360) / N) * Math.PI) / 180;
    return { x: rx * Math.cos(ang), y: ry * Math.sin(ang), shown: true };
  };

  const cx = size.w / 2;
  const cy = size.h / 2;

  return (
    <section id="stack" ref={ref} className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/8 to-transparent" />

      <div className="max-w-8xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="font-mono text-[10px] tracking-[0.22em] text-black/40 uppercase block mb-4"
          >
            03 / Skills
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-[#0a0a0a]"
          >
            One stack, <span className="gradient-text">three crafts.</span>
          </motion.h2>
        </div>

        {/* Filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex justify-center gap-2 mb-2 flex-wrap"
        >
          {filters.map((f) => {
            const on = active === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setActive(f.key)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                  on
                    ? "bg-[#0a0a0a] text-white border-transparent"
                    : "bg-white text-black/50 border-black/10 hover:border-black/30 hover:text-black/80"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </motion.div>

        {/* Orbit stage */}
        <motion.div
          ref={stageRef}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="relative mx-auto w-full max-w-[820px] h-[520px] sm:h-[600px] md:h-[680px]"
        >
          {/* faint grid guides */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-black/[0.04]" />
            <div className="absolute top-1/2 left-0 right-0 h-px bg-black/[0.04]" />
          </div>

          {/* connector lines */}
          {size.w > 0 && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none" width={size.w} height={size.h}>
              {skills.map((s) => {
                const p = posFor(s.name);
                return (
                  <motion.line
                    key={s.name}
                    x1={cx}
                    y1={cy}
                    initial={{ x2: cx, y2: cy, opacity: 0 }}
                    animate={{
                      x2: isInView ? cx + p.x : cx,
                      y2: isInView ? cy + p.y : cy,
                      opacity: isInView && p.shown ? 1 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                    stroke="url(#lineGrad)"
                    strokeWidth={1}
                  />
                );
              })}
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(124,58,237,0.25)" />
                  <stop offset="100%" stopColor="rgba(0,0,0,0.05)" />
                </linearGradient>
              </defs>
            </svg>
          )}

          {/* center logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
            <motion.div
              animate={stageInView ? { y: [0, -6, 0] } : { y: 0 }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="relative w-24 h-24 md:w-28 md:h-28 rounded-[1.6rem] flex items-center justify-center bg-purple-600 shadow-[0_18px_45px_-14px_rgba(124,58,237,0.5)]"
            >
              <span className="font-bold text-white text-2xl md:text-3xl tracking-tight">
                T<span className="italic">A</span>H
              </span>
            </motion.div>
            <div className="mt-4 text-center">
              <div className="text-base font-semibold text-[#0a0a0a]">Taufik</div>
              <div className="font-mono text-[10px] tracking-[0.2em] text-black/40 uppercase mt-0.5">
                {N} {active === "all" ? "Skills" : `${active} skills`}
              </div>
            </div>
          </div>

          {/* skill tiles */}
          {skills.map((s, i) => {
            const p = posFor(s.name);
            return (
              <motion.div
                key={s.name}
                className="absolute left-1/2 top-1/2 z-10"
                style={{ marginLeft: -TILE / 2, marginTop: -TILE / 2 }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.2 }}
                animate={{
                  x: isInView ? p.x : 0,
                  y: isInView ? p.y : 0,
                  opacity: isInView && p.shown ? 1 : 0,
                  scale: isInView && p.shown ? 1 : 0.2,
                }}
                transition={{
                  type: "spring",
                  stiffness: 130,
                  damping: 16,
                  delay: isInView && p.shown ? 0.25 + (visIndex.get(s.name) ?? 0) * 0.035 : 0,
                }}
              >
                {/* gentle float */}
                <motion.div
                  animate={stageInView ? { y: [0, i % 2 === 0 ? -7 : 7, 0] } : { y: 0 }}
                  transition={{
                    repeat: Infinity,
                    duration: 4 + (i % 4),
                    ease: "easeInOut",
                    delay: i * 0.2,
                  }}
                  className="group relative"
                  style={{ width: TILE, height: TILE }}
                >
                  <div
                    className="w-full h-full rounded-2xl flex items-center justify-center shadow-[0_10px_25px_-10px_rgba(0,0,0,0.4)] ring-1 ring-black/5 transition-transform duration-200 group-hover:scale-110 cursor-default"
                    style={{ background: s.bg }}
                  >
                    {s.icon}
                  </div>
                  {/* label on hover */}
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] text-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                    {s.name}
                  </span>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
