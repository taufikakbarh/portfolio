"use client";

import { motion } from "framer-motion";
import { useLoading } from "./LoadingProvider";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

const thumbnails = [
  { name: "Rumkraf", category: "Architecture Studio", image: "/rumkraf-home.jpg" },
  { name: "Alprido", category: "Sales Tracker · PWA", image: "/alprido.jpg" },
  { name: "Lot Quest", category: "Gamification Platform", image: "/lot-quest.jpg" },
];

export default function Hero() {
  const { loading } = useLoading();
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">

      {/* ── Primary spotlight — purple glow bleeding from top onto white ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 120% 58% at 50% -14%,
              rgba(150, 70, 245, 0.78) 0%,
              rgba(140, 60, 230, 0.5)  16%,
              rgba(160, 110, 240, 0.24) 34%,
              rgba(210, 180, 250, 0.08) 52%,
              transparent 70%
            )
          `,
        }}
        aria-hidden="true"
      />

      {/* Secondary soft halo — drifts slowly */}
      <div
        className="absolute inset-0 pointer-events-none animate-glow-drift"
        style={{
          background: `
            radial-gradient(ellipse 55% 36% at 52% -6%,
              rgba(190, 130, 255, 0.32) 0%,
              transparent 55%
            )
          `,
        }}
        aria-hidden="true"
      />

      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-8xl mx-auto px-6 md:px-12 w-full pt-28 pb-10 flex flex-col min-h-screen">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={loading ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="flex items-center gap-3 mt-auto mb-8"
        >
          <span className="inline-block w-6 h-px bg-purple-600" />
          <span className="font-mono text-[11px] tracking-[0.22em] text-purple-700 uppercase">
            Available for Work
          </span>
        </motion.div>

        {/* Headline */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={loading ? "hidden" : "show"}
          className="mb-10 text-[clamp(46px,9.2vw,128px)] font-extrabold leading-[0.92] tracking-[-0.045em]"
        >
          <motion.h1 variants={item} className="text-[#0a0a0a]">
            Building scalable
          </motion.h1>
          <motion.h1 variants={item} className="gradient-text italic pr-2">
            frontends that
          </motion.h1>
          <motion.h1 variants={item} className="text-[#0a0a0a]">
            actually last.
          </motion.h1>
        </motion.div>

        {/* Subtext + CTAs side-by-side on desktop */}
        <motion.div
          variants={item}
          initial="hidden"
          animate={loading ? "hidden" : "show"}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16"
        >
          <p className="text-sm text-black/45 font-mono tracking-wide leading-relaxed max-w-md">
            Senior Frontend Engineer — React, Next.js, TypeScript. Backend &amp;
            Design when it counts.
            <br />
            Jakarta, Indonesia — open to remote.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium px-6 py-3 rounded-full transition-all duration-200 group"
            >
              See My Work
              <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-black/15 hover:border-black/35 text-black/55 hover:text-black text-sm font-medium px-6 py-3 rounded-full transition-all duration-200"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* ── Thumbnail strip (Oxaley-style) ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loading ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
          transition={{ delay: loading ? 0 : 0.5, duration: 0.7 }}
          className="mt-auto border-t border-black/8 pt-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-0 sm:justify-between pb-6"
        >
          {/* Left label */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="w-5 h-px bg-black/20" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-black/40 uppercase">
              Selected Work
            </span>
          </div>

          {/* Thumbnails */}
          <div className="flex items-center gap-3">
            {thumbnails.map((t, i) => (
              <motion.a
                key={t.name}
                href="#work"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={loading ? { opacity: 0, scale: 0.85 } : { opacity: 1, scale: 1 }}
                transition={{ delay: loading ? 0 : 0.6 + i * 0.08 }}
                className="group relative block"
              >
                {/* Small thumbnail */}
                <div className="relative w-16 h-10 sm:w-20 sm:h-12 rounded-lg overflow-hidden border border-black/10 shadow-sm cursor-pointer transition-all duration-200 group-hover:scale-105 group-hover:border-purple-400/60 group-hover:shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                </div>

                {/* Hover preview card (pops above) */}
                <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-56 z-30 origin-bottom opacity-0 translate-y-2 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-200 ease-out">
                  <div className="rounded-xl overflow-hidden bg-white border border-black/10 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.22)]">
                    <div className="aspect-[16/10] overflow-hidden bg-[#0a0a0a]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="px-3 py-2.5">
                      <div className="text-sm font-semibold text-[#0a0a0a] leading-none">
                        {t.name}
                      </div>
                      <div className="font-mono text-[10px] text-black/45 mt-1.5">
                        {t.category}
                      </div>
                    </div>
                  </div>
                  {/* pointer */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2.5 h-2.5 rotate-45 bg-white border-r border-b border-black/10" />
                </div>
              </motion.a>
            ))}
          </div>

          {/* Right label */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <span className="font-mono text-[10px] tracking-[0.2em] text-black/40 uppercase">
              Scroll
            </span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="text-black/30 text-sm"
            >
              ↓
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
