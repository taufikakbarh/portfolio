"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeader from "./SectionHeader";

/**
 * Services as source — an ink editor panel rendering `services.ts`.
 * Three exported functions, typed signatures, and comments that do the
 * selling. Hover a line and its aside brightens.
 */
type Line =
  | { kind: "comment"; text: string }
  | { kind: "blank" }
  | { kind: "sig"; name: string; arg: string; argType: string; ret: string }
  | { kind: "body"; code: string; note: string }
  | { kind: "tools"; text: string }
  | { kind: "close" };

const lines: Line[] = [
  { kind: "comment", text: "// services.ts" },
  { kind: "comment", text: "// what you can hire me for" },
  { kind: "blank" },
  { kind: "sig", name: "frontendEngineering", arg: "idea", argType: "Idea", ret: "Interface" },
  { kind: "tools", text: "React, Next.js, TypeScript, Tailwind" },
  { kind: "body", code: "return build(fast, accessible, maintainable);", note: "// still pleasant in year two" },
  { kind: "close" },
  { kind: "blank" },
  { kind: "sig", name: "backendPlatform", arg: "product", argType: "Product", ret: "Platform" },
  { kind: "tools", text: "Node.js, Supabase, REST APIs, AWS" },
  { kind: "body", code: "return wire(apis, dataModels, integrations);", note: "// the half that keeps it standing" },
  { kind: "close" },
  { kind: "blank" },
  { kind: "sig", name: "productDesign", arg: "figma", argType: "Figma", ret: "Code" },
  { kind: "tools", text: "UI/UX, Design Systems, Prototyping" },
  { kind: "body", code: "return translate(figma, { telephoneGame: false });", note: "// engineer's eye included" },
  { kind: "close" },
];

function CodeLine({ line, num }: { line: Line; num: number }) {
  return (
    <div className="group flex items-baseline px-4 md:px-6 py-[3px] hover:bg-paper/[0.04] transition-colors duration-150 font-mono text-[12.5px] md:text-[13.5px] leading-relaxed whitespace-nowrap">
      <span className="w-8 md:w-10 shrink-0 text-right pr-4 select-none text-[11px] text-paper/20 group-hover:text-paper/40 transition-colors">
        {String(num).padStart(2, "0")}
      </span>

      {line.kind === "blank" && <span>&nbsp;</span>}

      {line.kind === "comment" && (
        <span className="text-paper/30 italic">{line.text}</span>
      )}

      {line.kind === "sig" && (
        <span>
          <span className="text-accent-soft">export function</span>{" "}
          <span className="text-paper font-medium">{line.name}</span>
          <span className="text-paper/40">(</span>
          <span className="text-paper/85">{line.arg}</span>
          <span className="text-paper/40">: </span>
          <span className="italic text-accent-soft">{line.argType}</span>
          <span className="text-paper/40">): </span>
          <span className="italic text-accent-soft">{line.ret}</span>
          <span className="text-paper/40"> {"{"}</span>
        </span>
      )}

      {line.kind === "tools" && (
        <span className="pl-6 text-paper/30 italic group-hover:text-paper/60 transition-colors duration-200">
          {"// "}
          {line.text}
        </span>
      )}

      {line.kind === "body" && (
        <span className="flex items-baseline min-w-0">
          <span className="pl-6" />
          <span className="text-paper/85">{line.code}</span>
          <span className="pl-4 text-paper/25 group-hover:text-paper/70 italic transition-colors duration-200">
            {line.note}
          </span>
        </span>
      )}

      {line.kind === "close" && <span className="text-paper/40">{"}"}</span>}
    </div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="py-24 md:py-36 relative bg-paper">
      <div className="absolute top-0 left-0 right-0 h-px bg-ink/10" />

      <div className="max-w-8xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <SectionHeader
            label="04 / Services"
            title="What I"
            accent="do."
            isInView={isInView}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-ink/50 text-sm max-w-xs md:text-right leading-relaxed"
          >
            Three exports, fully typed. Hover a line — the comments are the
            fine print, minus the fine.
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
            <span className="font-mono text-[11px] text-paper/45">services.ts</span>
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
                transition={{ delay: 0.25 + i * 0.04, duration: 0.35 }}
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
            <span>3 exports · 0 outsourcing</span>
            <span className="text-accent-soft">response: &lt; 1 business day</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
