"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import SectionHeader from "./SectionHeader";
import SectionMark from "./SectionMark";

/**
 * Services — master–detail. Plain-language index rows on the left (for
 * the skimmers), the `services.ts` editor panel on the right (for the
 * nerds). Hovering an index row highlights its function in the code;
 * everything else dims. Two audiences, one section.
 */
const services = [
  {
    num: "01",
    title: "Frontend Engineering",
    desc: "React to full Next.js apps — fast, accessible, and still pleasant to work on in year two.",
  },
  {
    num: "02",
    title: "Backend & Platform",
    desc: "APIs, data models, integrations — the unglamorous half that keeps everything standing.",
  },
  {
    num: "03",
    title: "Product Design",
    desc: "Figma to code without the telephone game — shaped with an engineer's eye.",
  },
];

type Line =
  | { kind: "comment"; text: string; svc?: number }
  | { kind: "blank"; svc?: number }
  | { kind: "sig"; name: string; arg: string; argType: string; ret: string; svc: number }
  | { kind: "body"; code: string; note: string; svc: number }
  | { kind: "tools"; text: string; svc: number }
  | { kind: "close"; svc: number };

const lines: Line[] = [
  { kind: "comment", text: "// services.ts" },
  { kind: "comment", text: "// what you can hire me for" },
  { kind: "blank" },
  { kind: "sig", name: "frontendEngineering", arg: "idea", argType: "Idea", ret: "Interface", svc: 0 },
  { kind: "tools", text: "React, Next.js, TypeScript, Tailwind", svc: 0 },
  { kind: "body", code: "return build(fast, accessible, maintainable);", note: "// still pleasant in year two", svc: 0 },
  { kind: "close", svc: 0 },
  { kind: "blank" },
  { kind: "sig", name: "backendPlatform", arg: "product", argType: "Product", ret: "Platform", svc: 1 },
  { kind: "tools", text: "Node.js, Supabase, REST APIs, AWS", svc: 1 },
  { kind: "body", code: "return wire(apis, dataModels, integrations);", note: "// the half that keeps it standing", svc: 1 },
  { kind: "close", svc: 1 },
  { kind: "blank" },
  { kind: "sig", name: "productDesign", arg: "figma", argType: "Figma", ret: "Code", svc: 2 },
  { kind: "tools", text: "UI/UX, Design Systems, Prototyping", svc: 2 },
  { kind: "body", code: "return translate(figma, { telephoneGame: false });", note: "// engineer's eye included", svc: 2 },
  { kind: "close", svc: 2 },
];

function CodeLine({ line, num, dim }: { line: Line; num: number; dim: boolean }) {
  return (
    <div
      className={`group flex items-baseline px-4 md:px-6 py-[3px] hover:bg-paper/[0.04] font-mono text-[12.5px] md:text-[13.5px] leading-relaxed whitespace-nowrap transition-opacity duration-300 ${
        dim ? "opacity-25" : "opacity-100"
      }`}
    >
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
  const [focus, setFocus] = useState<number | null>(null);

  return (
    <section id="services" ref={ref} className="py-24 md:py-36 relative bg-paper">
      <SectionMark />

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
            In plain language on the left, as source on the right. Hover a
            service to find it in the code.
          </motion.p>
        </div>

        {/* Master–detail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* Index rows — for the skimmers */}
          <div
            className="lg:col-span-5 border-t border-ink/10"
            onMouseLeave={() => setFocus(null)}
          >
            {services.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.12 + i * 0.09, duration: 0.6 }}
                onMouseEnter={() => setFocus(i)}
                onFocus={() => setFocus(i)}
                tabIndex={0}
                className={`group flex items-baseline gap-4 py-7 md:py-8 border-b border-ink/10 cursor-default transition-colors duration-200 ${
                  focus === i ? "bg-ink/[0.02]" : ""
                }`}
              >
                <span className="font-mono text-xs text-ink/30 shrink-0 w-8">{s.num}</span>
                <div>
                  <h3
                    className={`text-2xl md:text-[28px] font-bold tracking-tight transition-all duration-200 ${
                      focus === i ? "italic text-accent" : "text-ink/85"
                    }`}
                  >
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/50 leading-relaxed max-w-sm">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Editor panel — for the nerds */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-2xl bg-ink text-paper overflow-hidden shadow-[0_32px_80px_-32px_rgba(10,10,10,0.4)]"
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

            {/* Code — staggered reveal, focus-linked dimming */}
            <div className="py-4 overflow-x-auto">
              {lines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.25 + i * 0.04, duration: 0.35 }}
                >
                  <CodeLine
                    line={line}
                    num={i + 1}
                    dim={focus !== null && line.svc !== undefined && line.svc !== focus}
                  />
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
      </div>
    </section>
  );
}
