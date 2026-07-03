"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeader from "./SectionHeader";

/**
 * The changelog — the stack as semver releases of one engineer.
 * Each major version is an era; the tools are what shipped in it.
 * v10 is the AI release, with the only BREAKING CHANGE that matters.
 */
const releases: {
  version: string;
  year: string;
  title: string;
  notes: { tag: "feat" | "refactor" | "fix" | "BREAKING"; text: string }[];
  tools: string[];
  current?: boolean;
}[] = [
  {
    version: "v1.0",
    year: "2015",
    title: "Initial release",
    notes: [
      { tag: "feat", text: "first production code, agency pace" },
      { tag: "fix", text: "learned the hard way that IE11 exists" },
    ],
    tools: ["HTML/CSS", "jQuery", "SASS"],
  },
  {
    version: "v3.0",
    year: "2016",
    title: "The framework era",
    notes: [
      { tag: "BREAKING", text: "dropped jQuery. no regrets" },
      { tag: "feat", text: "component thinking installed" },
    ],
    tools: ["Angular", "Vue", "Git"],
  },
  {
    version: "v5.0",
    year: "2018",
    title: "React rewrite",
    notes: [
      { tag: "refactor", text: "everything is a component now" },
      { tag: "feat", text: "typescript adopted — any deprecated" },
    ],
    tools: ["React", "TypeScript", "Node.js"],
  },
  {
    version: "v7.0",
    year: "2019",
    title: "The leadership patch",
    notes: [
      { tag: "feat", text: "led a team — shipping through others" },
      { tag: "feat", text: "code standards, reviews, mentoring" },
    ],
    tools: ["Architecture", "Design Systems", "Figma"],
  },
  {
    version: "v9.0",
    year: "2023",
    title: "Full-stack expansion",
    notes: [
      { tag: "feat", text: "the backend stopped being someone else's job" },
      { tag: "refactor", text: "one person, both ends of the stack" },
    ],
    tools: ["Next.js", "Supabase", "Firebase", "AWS", "Tailwind"],
  },
  {
    version: "v10.0",
    year: "2026",
    title: "AI-augmented",
    notes: [
      { tag: "feat", text: "ai in the loop — idea to production, solo, at team speed" },
      { tag: "BREAKING", text: "judgment now required. not auto-installed" },
    ],
    tools: ["Claude Code", "Cursor", "Copilot"],
    current: true,
  },
];

const tagStyle: Record<string, string> = {
  feat: "text-ink/50 border-ink/20",
  refactor: "text-ink/50 border-ink/20",
  fix: "text-ink/50 border-ink/20",
  BREAKING: "text-accent border-accent/40",
};
const tagStyleDark: Record<string, string> = {
  feat: "text-paper/50 border-paper/25",
  refactor: "text-paper/50 border-paper/25",
  fix: "text-paper/50 border-paper/25",
  BREAKING: "text-accent-soft border-accent-soft/50",
};

export default function StackChangelog() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="stack-changelog" ref={ref} className="py-24 md:py-32 relative bg-paper">
      <div className="absolute top-0 left-0 right-0 h-px bg-ink/10" />

      <div className="max-w-8xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <SectionHeader
            label="05 / Stack"
            title="One engineer,"
            accent="ten majors."
            isInView={isInView}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-ink/50 text-sm max-w-xs md:text-right leading-relaxed"
          >
            The stack, released as versions of me. Semantic, mostly backwards
            compatible, actively maintained.
          </motion.p>
        </div>

        {/* Releases */}
        <div className="border-t border-ink/10">
          {releases.map((r, i) => {
            const dark = r.current;
            return (
              <motion.article
                key={r.version}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.12 + i * 0.09, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-ink/10 ${
                  dark ? "bg-ink text-paper rounded-2xl px-6 md:px-8 my-4 border-transparent" : "px-0"
                }`}
              >
                {/* Version */}
                <div className="md:col-span-3 flex md:block items-baseline gap-4">
                  <span
                    className={`font-extrabold tracking-[-0.04em] leading-none text-[clamp(36px,5vw,64px)] ${
                      dark ? "italic text-accent-soft" : "text-ink"
                    }`}
                  >
                    {r.version}
                  </span>
                  <div className={`meta mt-0 md:mt-3 flex items-center gap-2 ${dark ? "!text-paper/45" : ""}`}>
                    {r.year}
                    {r.current && (
                      <span className="flex items-center gap-1.5 text-accent-soft normal-case tracking-normal">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-soft animate-pulse" />
                        current
                      </span>
                    )}
                  </div>
                </div>

                {/* Title + notes */}
                <div className="md:col-span-5">
                  <h3 className={`text-xl md:text-2xl font-bold tracking-tight mb-3 ${dark ? "text-paper" : "text-ink/85"}`}>
                    {r.title}
                  </h3>
                  <ul className="space-y-1.5">
                    {r.notes.map((n, j) => (
                      <li key={j} className="flex items-baseline gap-2.5 font-mono text-[12px] md:text-[12.5px]">
                        <span
                          className={`shrink-0 border px-1.5 py-px text-[10px] ${
                            dark ? tagStyleDark[n.tag] : tagStyle[n.tag]
                          }`}
                        >
                          {n.tag}
                        </span>
                        <span className={dark ? "text-paper/65" : "text-ink/55"}>{n.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools shipped */}
                <div className="md:col-span-4 flex flex-wrap content-start items-start gap-2 md:justify-end">
                  {r.tools.map((t) => (
                    <span
                      key={t}
                      className={`font-mono text-[10.5px] px-2.5 py-1 rounded-full border ${
                        dark
                          ? "text-paper/70 border-paper/25"
                          : "text-ink/50 border-ink/15"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Footer line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="meta mt-8"
        >
          v11 in development — roadmap: whatever the job needs next
        </motion.p>
      </div>
    </section>
  );
}
