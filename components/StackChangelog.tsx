"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeader from "./SectionHeader";
import SectionMark from "./SectionMark";

/**
 * The changelog — the stack as semver releases of one engineer, strung
 * on a git-style commit rail. Each release shows its notes and a diff
 * of tools (+adopted / −dropped). v10 is the AI release: dark card,
 * pulsing HEAD marker, and the only BREAKING change that matters.
 */
const releases: {
  version: string;
  year: string;
  title: string;
  notes: { tag: "feat" | "refactor" | "fix" | "BREAKING"; text: string }[];
  adds: string[];
  removes?: string[];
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
    adds: ["HTML/CSS", "jQuery", "SASS", "Gulp", "Grunt", "Bower"],
  },
  {
    version: "v3.0",
    year: "2016",
    title: "The framework era",
    notes: [
      { tag: "BREAKING", text: "dropped jQuery. no regrets" },
      { tag: "feat", text: "component thinking installed" },
    ],
    adds: ["Angular", "Vue", "Git"],
    removes: ["jQuery"],
  },
  {
    version: "v5.0",
    year: "2018",
    title: "React rewrite",
    notes: [
      { tag: "refactor", text: "everything is a component now" },
      { tag: "feat", text: "typescript adopted — any deprecated" },
    ],
    adds: ["React", "TypeScript", "Node.js"],
  },
  {
    version: "v5.1",
    year: "2019",
    title: "The design minor",
    notes: [
      { tag: "feat", text: "started designing it, not just building it" },
      { tag: "feat", text: "reviewing designs as a lead — so I learned the craft" },
    ],
    adds: ["Figma", "Sketch", "Photoshop"],
  },
  {
    version: "v7.0",
    year: "2019",
    title: "The leadership patch",
    notes: [
      { tag: "feat", text: "led a team — shipping through others" },
      { tag: "feat", text: "code standards, reviews, mentoring" },
    ],
    adds: ["Architecture", "Design Systems"],
  },
  {
    version: "v9.0",
    year: "2023",
    title: "Full-stack expansion",
    notes: [
      { tag: "feat", text: "the backend stopped being someone else's job" },
      { tag: "feat", text: "copilot arrives — first AI in the editor" },
      { tag: "refactor", text: "one person, both ends of the stack" },
    ],
    adds: ["Next.js", "Supabase", "Firebase", "AWS", "Tailwind", "Copilot"],
  },
  {
    version: "v10.0",
    year: "2026",
    title: "AI-augmented",
    notes: [
      { tag: "feat", text: "from autocomplete to agents — ai in the loop, idea to production" },
      { tag: "BREAKING", text: "judgment now required. not auto-installed" },
    ],
    adds: ["Claude Code", "Codex", "ChatGPT"],
    removes: ["Typing speed as a metric"],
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
    <section id="stack" ref={ref} className="py-24 md:py-32 relative bg-paper">
      <SectionMark />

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

        {/* Commit rail + releases */}
        <div className="relative pl-7 md:pl-10">
          {/* The rail — draws downward on scroll */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-[5px] md:left-[7px] top-2 bottom-8 w-px bg-ink/15 origin-top"
          />

          {releases.map((r, i) => {
            const dark = r.current;
            return (
              <motion.article
                key={r.version}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.12 + i * 0.09, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 ${
                  dark
                    ? "bg-ink text-paper rounded-2xl px-6 md:px-8 my-5"
                    : "border-b border-ink/10 group hover:bg-ink/[0.02] transition-colors duration-200"
                }`}
              >
                {/* Commit dot on the rail */}
                {/* Offsets align each dot's center with the rail line:
                    container pl-7 (28px) / md:pl-10 (40px), rail center at
                    5.5px / 7.5px → left = pl − (railCenter − dotRadius). */}
                <span
                  className={`absolute top-10 md:top-12 ${
                    dark ? "-left-[28.5px] md:-left-[38.5px]" : "-left-[27px] md:-left-[37px]"
                  }`}
                  aria-hidden="true"
                >
                  {dark ? (
                    <span className="relative flex w-3 h-3">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 animate-ping" />
                      <span className="relative inline-flex rounded-full w-3 h-3 bg-accent" />
                    </span>
                  ) : (
                    <span className="block w-[9px] h-[9px] rounded-full bg-paper border-[1.5px] border-ink/40 group-hover:border-accent group-hover:bg-accent/10 transition-colors duration-200" />
                  )}
                </span>

                {/* Version */}
                <div className="md:col-span-3 flex md:block items-baseline gap-4">
                  <span
                    className={`font-extrabold tracking-[-0.04em] leading-none text-[clamp(36px,5vw,64px)] transition-all duration-200 ${
                      dark
                        ? "italic text-accent-soft"
                        : "text-ink group-hover:italic group-hover:text-accent"
                    }`}
                  >
                    {r.version}
                  </span>
                  <div className={`meta mt-0 md:mt-3 flex items-center gap-2 ${dark ? "!text-paper/45" : ""}`}>
                    {r.year}
                    {r.current && (
                      <span className="flex items-center gap-1.5 text-accent-soft normal-case tracking-normal font-mono text-[10px]">
                        HEAD → main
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

                {/* Tool diff — +adopted / −dropped */}
                <div className="md:col-span-4 flex flex-wrap content-start items-start gap-2 md:justify-end">
                  {r.adds.map((t) => (
                    <span
                      key={t}
                      className={`font-mono text-[10.5px] px-2.5 py-1 rounded-full border ${
                        dark
                          ? "text-paper/75 border-paper/25"
                          : "text-ink/55 border-ink/15 group-hover:border-ink/30 transition-colors duration-200"
                      }`}
                    >
                      <span className={dark ? "text-accent-soft" : "text-accent"}>+</span> {t}
                    </span>
                  ))}
                  {r.removes?.map((t) => (
                    <span
                      key={t}
                      className={`font-mono text-[10.5px] px-2.5 py-1 rounded-full border border-dashed line-through decoration-1 ${
                        dark ? "text-paper/30 border-paper/15" : "text-ink/30 border-ink/10"
                      }`}
                    >
                      − {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}

          {/* Footer line — the rail's loose end */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="meta mt-8 flex items-center gap-3"
          >
            <span className="shrink-0 w-[9px] h-[9px] rounded-full border-[1.5px] border-dashed border-ink/30 -ml-[27px] md:-ml-[37px] mr-3 md:mr-5" aria-hidden="true" />
            v11 in development — roadmap: whatever the job needs next
          </motion.p>
        </div>
      </div>
    </section>
  );
}
