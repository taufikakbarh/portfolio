"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeader from "./SectionHeader";

/**
 * The stack as source code — an ink editor panel rendering
 * `taufik.stack.ts`. Every tool is a line; every line gets a human
 * aside as its comment. The AI block is highlighted in electric blue.
 */
type Line =
  | { kind: "comment"; text: string }
  | { kind: "blank" }
  | { kind: "open"; name: string; ai?: boolean }
  | { kind: "close" }
  | { kind: "entry"; key: string; value: string; note: string; ai?: boolean };

const lines: Line[] = [
  { kind: "comment", text: "// taufik.stack.ts" },
  { kind: "comment", text: "// ten years of dependencies, zero regrets (mostly)" },
  { kind: "blank" },
  { kind: "open", name: "frontend" },
  { kind: "entry", key: "react", value: "daily driver", note: "// where it all started" },
  { kind: "entry", key: "nextjs", value: "default choice", note: "// this site included" },
  { kind: "entry", key: "typescript", value: "non-negotiable", note: "// any is a code smell" },
  { kind: "entry", key: "vue", value: "fluent", note: "// when the team says so" },
  { kind: "entry", key: "angular", value: "survived", note: "// and have the scars" },
  { kind: "entry", key: "tailwind", value: "believer", note: "// utility-first, ego last" },
  { kind: "close" },
  { kind: "blank" },
  { kind: "open", name: "backend" },
  { kind: "entry", key: "nodejs", value: "the other half", note: "// same language, no excuses" },
  { kind: "entry", key: "supabase", value: "current favorite", note: "// postgres with manners" },
  { kind: "entry", key: "firebase", value: "battle-tested", note: "// shipped, scaled, survived" },
  { kind: "entry", key: "aws", value: "when it counts", note: "// respect the bill" },
  { kind: "entry", key: "rest", value: "lingua franca", note: "// boring on purpose" },
  { kind: "close" },
  { kind: "blank" },
  { kind: "open", name: "design" },
  { kind: "entry", key: "figma", value: "second home", note: "// where taste gets drafted" },
  { kind: "entry", key: "framer", value: "for the feel", note: "// motion is a feature" },
  { kind: "entry", key: "designSystems", value: "the long game", note: "// consistency compounds" },
  { kind: "close" },
  { kind: "blank" },
  { kind: "open", name: "ai", ai: true },
  { kind: "entry", key: "claudeCode", value: "pair programmer", note: "// types faster than me", ai: true },
  { kind: "entry", key: "cursor", value: "in rotation", note: "// speed where it's safe", ai: true },
  { kind: "entry", key: "copilot", value: "background hum", note: "// autocomplete, upgraded", ai: true },
  { kind: "entry", key: "judgment", value: "still mine", note: "// not for sale", ai: true },
  { kind: "close" },
];

function CodeLine({ line, num }: { line: Line; num: number }) {
  const n = (
    <span className="w-8 md:w-10 shrink-0 text-right pr-4 select-none font-mono text-[11px] text-paper/20 group-hover:text-paper/40 transition-colors">
      {String(num).padStart(2, "0")}
    </span>
  );

  return (
    <div className="group flex items-baseline px-4 md:px-6 py-[3px] hover:bg-paper/[0.04] transition-colors duration-150 font-mono text-[12.5px] md:text-[13.5px] leading-relaxed whitespace-nowrap">
      {n}
      {line.kind === "blank" && <span>&nbsp;</span>}

      {line.kind === "comment" && (
        <span className="text-paper/30 italic">{line.text}</span>
      )}

      {line.kind === "open" && (
        <span>
          <span className="text-accent-soft">export const</span>{" "}
          <span className={line.ai ? "italic text-accent-soft font-medium" : "text-paper"}>
            {line.name}
          </span>
          <span className="text-paper/40"> = {"{"}</span>
        </span>
      )}

      {line.kind === "close" && <span className="text-paper/40">{"};"}</span>}

      {line.kind === "entry" && (
        <span className="flex items-baseline min-w-0">
          <span className="pl-6" />
          <span className={line.ai ? "italic text-accent-soft" : "text-paper/85"}>
            {line.key}
          </span>
          <span className="text-paper/40">:&nbsp;</span>
          <span className="text-paper/60">&quot;{line.value}&quot;</span>
          <span className="text-paper/40">,</span>
          <span className="pl-4 text-paper/25 group-hover:text-paper/70 italic transition-colors duration-200">
            {line.note}
          </span>
        </span>
      )}
    </div>
  );
}

export default function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="stack" ref={ref} className="py-24 md:py-32 relative bg-paper">
      <div className="absolute top-0 left-0 right-0 h-px bg-ink/10" />

      <div className="max-w-8xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <SectionHeader
            label="05 / Stack"
            title="Written in the language"
            accent="I think in."
            isInView={isInView}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-ink/50 text-sm max-w-xs md:text-right leading-relaxed"
          >
            The whole stack, one file. Hover a line — the comments are where
            the honesty lives.
          </motion.p>
        </div>

        {/* Editor panel */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl bg-ink text-paper overflow-hidden shadow-[0_32px_80px_-32px_rgba(10,10,10,0.4)]"
        >
          {/* Chrome bar */}
          <div className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-paper/10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-paper/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-paper/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-accent" />
            </div>
            <span className="font-mono text-[11px] text-paper/45">taufik.stack.ts</span>
            <span className="font-mono text-[10px] text-paper/25 hidden sm:block">
              UTF-8 · TypeScript
            </span>
          </div>

          {/* Code — staggered line reveal */}
          <div className="py-4 overflow-x-auto">
            {lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.25 + i * 0.035, duration: 0.35 }}
              >
                <CodeLine line={line} num={i + 1} />
              </motion.div>
            ))}

            {/* Blinking cursor on the last line */}
            <div className="flex items-baseline px-4 md:px-6 py-[3px] font-mono text-[12.5px] md:text-[13.5px]">
              <span className="w-8 md:w-10 shrink-0 text-right pr-4 select-none text-[11px] text-paper/20">
                {String(lines.length + 1).padStart(2, "0")}
              </span>
              <motion.span
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{ repeat: Infinity, duration: 1.1, times: [0, 0.5, 0.5, 1] }}
                className="inline-block w-[7px] h-[15px] bg-accent-soft translate-y-[2px]"
              />
            </div>
          </div>

          {/* Status bar */}
          <div className="flex items-center justify-between px-4 md:px-6 py-2.5 border-t border-paper/10 font-mono text-[10px] tracking-[0.08em] text-paper/40">
            <span>19 deps · 0 vulnerabilities</span>
            <span className="text-accent-soft">judgment: human</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
