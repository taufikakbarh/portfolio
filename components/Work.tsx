"use client";

import { motion, useInView, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { projects, type Project } from "@/lib/projects";
import ClipReveal from "./ClipReveal";

export default function Work() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="work" ref={ref} className="py-24 md:py-36 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/8 to-transparent" />

      <div className="max-w-8xl mx-auto px-6 md:px-12">
        {/* Header row */}
        <div className="flex items-end justify-between mb-10 md:mb-14">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              className="font-mono text-[10px] tracking-[0.22em] text-black/40 uppercase block mb-3"
            >
              Best Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold text-[#0a0a0a]"
            >
              Selected <span className="gradient-text">Projects.</span>
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            href="#contact"
            className="hidden md:flex items-center gap-2 text-sm text-black/40 hover:text-black/80 transition-colors font-mono"
          >
            See More <span>→</span>
          </motion.a>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Row 1: large (7) + small (5) */}
          <BentoCard project={projects[0]} index={0} isInView={isInView} colClass="md:col-span-7" />
          <BentoCard project={projects[1]} index={1} isInView={isInView} colClass="md:col-span-5" />

          {/* Row 2: small (5) + large (7) */}
          <BentoCard project={projects[2]} index={2} isInView={isInView} colClass="md:col-span-5" />
          <BentoCard project={projects[3]} index={3} isInView={isInView} colClass="md:col-span-7" />
        </div>
      </div>
    </section>
  );
}

function BentoCard({
  project,
  index,
  isInView,
  colClass,
}: {
  project: Project;
  index: number;
  isInView: boolean;
  colClass: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // Scroll-driven parallax: the image drifts as the card travels the viewport.
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? ["0%", "0%"] : ["-10%", "10%"]
  );

  return (
    <Link
      href={`/work/${project.slug}`}
      aria-label={`${project.title} — view case study`}
      className={`${colClass} block`}
    >
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.15 + index * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="group relative min-h-[420px] md:min-h-[80vh] rounded-2xl overflow-hidden"
      style={{ background: project.gradient }}
    >
      {/* Project mockup — clip-path mask reveals the image; an oversized inner
          layer carries the parallax. No will-change: iOS Safari won't repaint a
          clip-path over a composited child, leaving it stuck hidden. */}
      <ClipReveal
        className="absolute inset-0 overflow-hidden"
        delay={0.15 + index * 0.08}
        duration={1.1}
      >
        <motion.div style={{ y: imageY }} className="absolute inset-x-0 -top-[15%] h-[130%]">
          <Image
            src={project.image}
            alt={`${project.title} — ${project.category}`}
            fill
            sizes="(max-width: 768px) 100vw, 58vw"
            className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
            style={{ objectPosition: project.objectPos ?? "center" }}
          />
        </motion.div>
      </ClipReveal>

      {/* Scrim for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
        {/* Tags */}
        <div className="flex gap-1.5 flex-wrap mb-4">
          {project.tags.map((t) => (
            <span
              key={t}
              className="font-mono text-[10px] text-white/80 bg-white/10 backdrop-blur-sm border border-white/15 px-2.5 py-1 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Title row */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-white/55 text-xs mb-2 leading-relaxed max-w-sm">
              {project.description}
            </p>
            <h3 className="text-xl md:text-2xl font-semibold text-white leading-tight">
              {project.title}
            </h3>
            <p className="text-sm text-white/50 mt-0.5 font-mono">{project.category}</p>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <span className="font-mono text-[11px] text-white/45">{project.year}</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/55 border border-white/15 rounded-full px-3 py-1 transition-all duration-200 group-hover:bg-white group-hover:text-black group-hover:border-white">
              View Project
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </span>
          </div>
        </div>
      </div>
    </motion.div>
    </Link>
  );
}
