"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  tags: string[];
  gradient: string;
  description: string;
  image: string;
  objectPos?: string;
}

const projects: Project[] = [
  {
    id: "01",
    title: "Rumkraf",
    category: "Architecture Studio · Web",
    year: "2026",
    tags: ["Figma", "Next.js", "CMS"],
    gradient: "linear-gradient(145deg, #16140f 0%, #232017 45%, #0c0b07 100%)",
    description:
      "Brand site for an architecture studio — design and build, CMS-driven content.",
    image: "/rumkraf-home.jpg",
    objectPos: "center",
  },
  {
    id: "02",
    title: "Level Up",
    category: "Habit App · Mobile",
    year: "2026",
    tags: ["React", "Supabase", "Mobile"],
    gradient: "linear-gradient(145deg, #1c1604 0%, #2a2107 45%, #0c0a02 100%)",
    description: "Mobile-first habit builder — every legend started at Level 1.",
    image: "/level-up-diagonal.png",
    objectPos: "center",
  },
  {
    id: "03",
    title: "Alprido",
    category: "Sales Tracker · PWA",
    year: "2025",
    tags: ["React", "PWA", "UI/UX"],
    gradient: "linear-gradient(145deg, #04121f 0%, #06283d 50%, #02101a 100%)",
    description:
      "Attendance & activity tracker for field sales teams. Installable PWA.",
    image: "/alprido.jpg",
    objectPos: "center",
  },
  {
    id: "04",
    title: "Lot Quest",
    category: "Gamification Platform",
    year: "2026",
    tags: ["Next.js", "Supabase", "Cloudflare R2"],
    gradient: "linear-gradient(145deg, #190733 0%, #2e0a5e 45%, #100322 100%)",
    description:
      "Turns property agents' performance into quests & XP — gamified from the ground up.",
    image: "/lot-quest.jpg",
    objectPos: "center",
  },
];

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
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.15 + index * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className={`${colClass} group relative min-h-[420px] md:min-h-[80vh] rounded-2xl overflow-hidden cursor-default`}
      style={{ background: project.gradient }}
    >
      {/* Project mockup */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.image}
        alt={`${project.title} — ${project.category}`}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
        style={{ objectPosition: project.objectPos ?? "center" }}
      />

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
          <div className="flex flex-col items-end gap-1 shrink-0">
            <span className="font-mono text-[11px] text-white/45">{project.year}</span>
            <span className="text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all duration-200 text-base">
              →
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
