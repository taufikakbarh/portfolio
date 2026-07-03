"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Magnetic from "./Magnetic";
import { useLoading } from "./LoadingProvider";

const MotionLink = motion.create(Link);

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const thumbnails = [
  { name: "Rumkraf", category: "Architecture Studio", image: "/rumkraf-home.jpg", slug: "rumkraf" },
  { name: "Alprido", category: "Sales Tracker · PWA", image: "/alprido.jpg", slug: "alprido" },
  { name: "Lot Quest", category: "Gamification Platform", image: "/lot-quest.jpg", slug: "lot-quest" },
];

export default function Hero() {
  const { loading } = useLoading();
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-paper">
      <div className="relative z-10 max-w-8xl mx-auto px-6 md:px-12 w-full pt-28 pb-10 flex flex-col min-h-screen">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={loading ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="flex items-center gap-3 mt-auto mb-8"
        >
          <span className="relative flex w-2 h-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 animate-ping" />
            <span className="relative inline-flex rounded-full w-2 h-2 bg-accent" />
          </span>
          <span className="meta text-ink/60">Available for work — Jakarta / Remote</span>
        </motion.div>

        {/* Headline — serif, masked line reveals */}
        <h1 className="mb-10 font-extrabold text-[clamp(32px,8.6vw,122px)] leading-[0.95] tracking-[-0.045em] text-ink">
          {[
            <span key="1">Code moves fast now.</span>,
            <span key="2" className="italic text-accent">Taste doesn&apos;t.</span>,
            <span key="3">I bring both.</span>,
          ].map((line, i) => (
            <span key={i} className="block overflow-hidden py-[0.1em] -my-[0.1em]">
              <motion.span
                initial={{ y: "115%" }}
                animate={loading ? { y: "115%" } : { y: "0%" }}
                transition={{ delay: loading ? 0 : 0.25 + i * 0.1, duration: 0.9, ease }}
                className="block"
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Subtext + CTAs */}
        <motion.div
          variants={item}
          initial="hidden"
          animate={loading ? "hidden" : "show"}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16"
        >
          <p className="text-[15px] text-ink/60 leading-relaxed max-w-md">
            I&apos;m Taufik — ten years of frontend craft, now with AI running in
            the loop. I brainstorm, design, build both ends of the stack, and
            ship. The judgment stays human.
          </p>

          <div className="flex flex-wrap gap-3">
            <Magnetic className="inline-block">
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-ink text-paper hover:bg-accent text-sm font-medium px-6 py-3 rounded-full transition-colors duration-200 group"
              >
                See the work
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </a>
            </Magnetic>
            <Magnetic className="inline-block">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-ink/20 hover:border-ink text-ink/60 hover:text-ink text-sm font-medium px-6 py-3 rounded-full transition-colors duration-200"
              >
                Say hello
              </a>
            </Magnetic>
          </div>
        </motion.div>

        {/* ── Thumbnail strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loading ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
          transition={{ delay: loading ? 0 : 0.5, duration: 0.7 }}
          className="mt-auto rule-t pt-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-0 sm:justify-between pb-6"
        >
          <div className="flex items-center gap-3 shrink-0">
            <span className="w-5 h-px bg-ink/20" />
            <span className="meta">Selected work</span>
          </div>

          <div className="flex items-center gap-3">
            {thumbnails.map((t, i) => (
              <MotionLink
                key={t.name}
                href={`/work/${t.slug}`}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={loading ? { opacity: 0, scale: 0.85 } : { opacity: 1, scale: 1 }}
                transition={{ delay: loading ? 0 : 0.6 + i * 0.08 }}
                className="group relative block"
              >
                <div className="relative w-16 h-10 sm:w-20 sm:h-12 rounded-lg overflow-hidden border border-ink/10 shadow-sm cursor-pointer transition-all duration-200 group-hover:scale-105 group-hover:border-accent/60 group-hover:shadow-md">
                  <Image src={t.image} alt={t.name} fill sizes="80px" className="object-cover" />
                </div>

                {/* Hover preview card */}
                <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-56 z-30 origin-bottom opacity-0 translate-y-2 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-200 ease-out">
                  <div className="rounded-xl overflow-hidden bg-paper border border-ink/10 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.22)]">
                    <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                      <Image src={t.image} alt={t.name} fill sizes="224px" className="object-cover" />
                    </div>
                    <div className="px-3 py-2.5">
                      <div className="text-sm font-semibold text-ink leading-none">{t.name}</div>
                      <div className="font-mono text-[10px] text-ink/45 mt-1.5">{t.category}</div>
                    </div>
                  </div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2.5 h-2.5 rotate-45 bg-paper border-r border-b border-ink/10" />
                </div>
              </MotionLink>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <span className="meta">Scroll</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="text-ink/30 text-sm"
            >
              ↓
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
