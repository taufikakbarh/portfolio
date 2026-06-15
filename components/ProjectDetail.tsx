"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Project } from "@/lib/projects";
import SmoothScroll from "./SmoothScroll";
import ClipReveal from "./ClipReveal";

const ease = [0.22, 1, 0.36, 1] as const;

export default function ProjectDetail({
  project,
  next,
}: {
  project: Project;
  next: Project;
}) {
  const coverRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: coverRef,
    offset: ["start start", "end start"],
  });
  const coverY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["0%", "18%"]
  );

  const meta: { label: string; value: string }[] = [
    { label: "Role", value: project.role },
    { label: "Timeline", value: project.timeline },
    { label: "Stack", value: project.tags.join(", ") },
    { label: "Services", value: project.services.join(", ") },
  ];

  return (
    <main className="bg-white min-h-screen">
      <SmoothScroll />

      {/* ── Top bar ── */}
      <header className="relative z-40">
        <div className="max-w-8xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-black/90 hover:text-black transition-colors leading-none"
          >
            T<span className="italic text-purple-600">A</span>H
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/#work"
              className="text-sm text-black/50 hover:text-black transition-colors tracking-wide"
            >
              All Work
            </Link>
            <Link
              href="/#contact"
              className="text-sm border border-purple-600/50 text-purple-700 hover:bg-purple-600/10 px-4 py-1.5 rounded-full transition-all duration-200"
            >
              Contact
            </Link>
          </nav>
        </div>
      </header>

      {/* ── Title block ── */}
      <section className="max-w-8xl mx-auto px-6 md:px-12 pt-16 md:pt-24 pb-10 md:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-black/40 hover:text-black uppercase transition-colors mb-10 group"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span>
            Back to Work
          </Link>
        </motion.div>

        <div className="flex items-baseline gap-4 mb-5">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="font-mono text-sm text-purple-600/70"
          >
            {project.id}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-mono text-[11px] tracking-[0.2em] text-black/40 uppercase"
          >
            {project.category}
          </motion.span>
        </div>

        {/* Masked title reveal */}
        <h1 className="text-[clamp(44px,11vw,160px)] font-extrabold leading-[0.9] tracking-[-0.045em] text-[#0a0a0a]">
          <span className="block overflow-hidden py-[0.16em] -my-[0.16em]">
            <motion.span
              initial={{ y: "115%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, delay: 0.35, ease }}
              className="block"
            >
              {project.title}
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-8 max-w-xl text-black/55 text-base md:text-lg leading-relaxed"
        >
          {project.description}
        </motion.p>
      </section>

      {/* ── Cover image — clip reveal + parallax ── */}
      <div className="max-w-8xl mx-auto px-6 md:px-12">
        <div
          ref={coverRef}
          className="relative aspect-[16/10] md:aspect-[16/8] rounded-2xl md:rounded-3xl overflow-hidden"
          style={{ background: project.gradient }}
        >
          <ClipReveal className="absolute inset-0 overflow-hidden" delay={0.5} duration={1.1}>
            <motion.div
              style={{ y: coverY }}
              className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform"
            >
              <Image
                src={project.image}
                alt={`${project.title} — ${project.category}`}
                fill
                priority
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: project.objectPos ?? "center" }}
              />
            </motion.div>
          </ClipReveal>
        </div>
      </div>

      {/* ── Overview + meta ── */}
      <section className="max-w-8xl mx-auto px-6 md:px-12 py-20 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-7">
          <span className="font-mono text-[10px] tracking-[0.22em] text-black/40 uppercase block mb-6">
            Overview
          </span>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease }}
            className="text-[clamp(20px,2.4vw,30px)] font-medium leading-[1.45] tracking-tight text-[#0a0a0a]"
          >
            {project.overview}
          </motion.p>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-10 bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium px-6 py-3 rounded-full transition-all duration-200 group"
            >
              Visit Live Site
              <span className="transition-transform duration-200 group-hover:translate-x-1">↗</span>
            </a>
          )}
        </div>

        <div className="md:col-span-5 md:pl-10 md:border-l border-black/10">
          <dl className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-8">
            {meta.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <dt className="font-mono text-[10px] tracking-[0.2em] text-black/40 uppercase mb-2">
                  {m.label}
                </dt>
                <dd className="text-[#0a0a0a] text-[15px] leading-relaxed">{m.value}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Gallery ── */}
      {project.gallery.length > 0 && (
        <section className="max-w-8xl mx-auto px-6 md:px-12 pb-20 md:pb-32 flex flex-col gap-3 md:gap-5">
          {project.gallery.map((src, i) => (
            <div
              key={src}
              className="relative aspect-[16/10] rounded-2xl md:rounded-3xl overflow-hidden"
              style={{ background: project.gradient }}
            >
              <ClipReveal className="absolute inset-0 overflow-hidden" duration={1.1}>
                <Image
                  src={src}
                  alt={`${project.title} — view ${i + 2}`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </ClipReveal>
            </div>
          ))}
        </section>
      )}

      {/* ── Next project ── */}
      <Link href={`/work/${next.slug}`} className="block group">
        <section
          className="relative overflow-hidden border-t border-white/5"
          style={{ background: next.gradient }}
        >
          {/* faint cover image */}
          <Image
            src={next.image}
            alt=""
            fill
            sizes="100vw"
            aria-hidden="true"
            className="object-cover opacity-20 transition-all duration-700 group-hover:opacity-30 group-hover:scale-[1.03]"
          />
          <div className="relative max-w-8xl mx-auto px-6 md:px-12 py-24 md:py-36 text-center">
            <span className="font-mono text-[10px] tracking-[0.25em] text-white/50 uppercase block mb-6">
              Next Project
            </span>
            <h2 className="text-[clamp(40px,9vw,128px)] font-extrabold leading-[0.95] tracking-[-0.04em] text-white">
              {next.title}
            </h2>
            <span className="inline-flex items-center gap-2 mt-8 font-mono text-xs tracking-[0.18em] uppercase text-white/70 group-hover:text-white transition-colors">
              View Project
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </span>
          </div>
        </section>
      </Link>
    </main>
  );
}
