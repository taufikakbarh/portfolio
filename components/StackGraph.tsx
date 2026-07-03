"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

type Cat = "frontend" | "backend" | "design" | "ai";

/**
 * The dependency graph — TAH as the root node, four craft clusters
 * radiating out on hairline edges. Hover a cluster (or a tool) and its
 * subtree lights up; everything else recedes. The AI cluster runs blue.
 */
const clusters: { cat: Cat; label: string; angle: number; tools: string[] }[] = [
  { cat: "frontend", label: "frontend", angle: -138, tools: ["React", "Next.js", "TypeScript", "Vue", "Angular", "Tailwind"] },
  { cat: "backend", label: "backend", angle: -42, tools: ["Node.js", "Supabase", "Firebase", "AWS", "REST"] },
  { cat: "design", label: "design", angle: 138, tools: ["Figma", "Framer", "UI/UX", "Systems"] },
  { cat: "ai", label: "ai", angle: 42, tools: ["Claude Code", "Cursor", "Copilot", "Judgment*"] },
];

const W = 1000;
const H = 640;
const CX = W / 2;
const CY = H / 2;
const R1 = 150; // root → cluster
const R2 = 300; // cluster → tools

const rad = (deg: number) => (deg * Math.PI) / 180;

export default function StackGraph() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [focus, setFocus] = useState<Cat | null>(null);
  const reduceMotion = useReducedMotion();

  const layout = useMemo(
    () =>
      clusters.map((c) => {
        const cx = CX + R1 * Math.cos(rad(c.angle));
        const cy = CY + R1 * Math.sin(rad(c.angle)) * 0.82;
        const spread = Math.min(30 + c.tools.length * 13, 92);
        return {
          ...c,
          x: cx,
          y: cy,
          tools: c.tools.map((t, i) => {
            const a = c.angle - spread / 2 + (spread * i) / Math.max(1, c.tools.length - 1);
            return {
              name: t,
              x: CX + R2 * Math.cos(rad(a)),
              y: CY + R2 * Math.sin(rad(a)) * 0.82,
            };
          }),
        };
      }),
    []
  );

  const dimmed = (cat: Cat) => focus !== null && focus !== cat;

  return (
    <section id="stack" ref={ref} className="py-24 md:py-32 relative bg-paper">
      <div className="absolute top-0 left-0 right-0 h-px bg-ink/10" />

      <div className="max-w-8xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-6 md:mb-8">
          <SectionHeader
            label="05 / Stack"
            title="Everything resolves"
            accent="to one node."
            isInView={isInView}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-ink/50 text-sm max-w-xs md:text-right leading-relaxed"
          >
            Four crafts, one dependency tree. Hover a branch to trace it.
            *The one dependency AI can&apos;t install.
          </motion.p>
        </div>

        {/* Graph */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="overflow-x-auto"
          onMouseLeave={() => setFocus(null)}
        >
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full min-w-[720px] h-auto select-none"
            role="img"
            aria-label="Dependency graph of tools grouped by craft, all connecting to Taufik"
          >
            {/* Edges */}
            {layout.map((c) => {
              const isAi = c.cat === "ai";
              const stroke = isAi ? "#0034FF" : "#0A0A0A";
              const base = dimmed(c.cat) ? 0.06 : isAi ? 0.5 : 0.25;
              return (
                <g key={`e-${c.cat}`}>
                  <motion.line
                    x1={CX}
                    y1={CY}
                    x2={c.x}
                    y2={c.y}
                    stroke={stroke}
                    strokeOpacity={base}
                    strokeWidth={1.2}
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ delay: 0.3, duration: 0.6 }}
                  />
                  {c.tools.map((t, i) => (
                    <motion.path
                      key={t.name}
                      d={`M ${c.x} ${c.y} Q ${(c.x + t.x) / 2 + (c.x - CX) * 0.18} ${(c.y + t.y) / 2 + (c.y - CY) * 0.18} ${t.x} ${t.y}`}
                      fill="none"
                      stroke={stroke}
                      strokeOpacity={base * 0.8}
                      strokeWidth={1}
                      initial={{ pathLength: 0 }}
                      animate={isInView ? { pathLength: 1 } : {}}
                      transition={{ delay: 0.5 + i * 0.05, duration: 0.5 }}
                    />
                  ))}

                  {/* Flow pulses — dependencies resolving inward. Native
                      animateMotion follows the curves; keyPoints 1→0 reverses
                      the path so dots travel tool → cluster → root. */}
                  {!reduceMotion && isInView && (
                    <g opacity={dimmed(c.cat) ? 0 : 1} style={{ transition: "opacity 0.25s" }}>
                      {c.tools.map((t, i) => (
                        <circle key={`p-${t.name}`} r={2.2} fill={stroke} fillOpacity={isAi ? 0.85 : 0.45}>
                          <animateMotion
                            path={`M ${c.x} ${c.y} Q ${(c.x + t.x) / 2 + (c.x - CX) * 0.18} ${(c.y + t.y) / 2 + (c.y - CY) * 0.18} ${t.x} ${t.y}`}
                            keyPoints="1;0"
                            keyTimes="0;1"
                            calcMode="linear"
                            dur={`${2.6 + (i % 3) * 0.7}s`}
                            begin={`${i * 0.9 + (isAi ? 0.3 : 0)}s`}
                            repeatCount="indefinite"
                          />
                        </circle>
                      ))}
                      <circle r={2.6} fill={stroke} fillOpacity={isAi ? 0.9 : 0.55}>
                        <animateMotion
                          path={`M ${c.x} ${c.y} L ${CX} ${CY}`}
                          dur="2.2s"
                          begin={`${0.4 + c.angle / 300}s`}
                          repeatCount="indefinite"
                        />
                      </circle>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Tool nodes */}
            {layout.map((c) => {
              const isAi = c.cat === "ai";
              return c.tools.map((t, i) => (
                <motion.g
                  key={t.name}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={
                    isInView
                      ? { opacity: dimmed(c.cat) ? 0.12 : 1, scale: 1 }
                      : {}
                  }
                  transition={{
                    opacity: { duration: 0.25 },
                    scale: { delay: 0.55 + i * 0.05, duration: 0.4 },
                  }}
                  style={{ cursor: "default" }}
                  onMouseEnter={() => setFocus(c.cat)}
                >
                  {/* Gentle float — each node drifts on its own rhythm */}
                  <motion.g
                    animate={reduceMotion ? {} : { y: [0, i % 2 === 0 ? -4 : 4, 0] }}
                    transition={{ repeat: Infinity, duration: 3.5 + (i % 4) * 0.8, ease: "easeInOut", delay: i * 0.3 }}
                  >
                    <circle
                      cx={t.x}
                      cy={t.y}
                      r={5}
                      fill={isAi ? "#0034FF" : "#F5F3EE"}
                      stroke={isAi ? "#0034FF" : "#0A0A0A"}
                      strokeWidth={1.3}
                    />
                    <text
                      x={t.x + (t.x > CX ? 12 : -12)}
                      y={t.y + 4}
                      textAnchor={t.x > CX ? "start" : "end"}
                      className="font-mono"
                      fontSize={13}
                      fontStyle={isAi ? "italic" : "normal"}
                      fill={isAi ? "#0034FF" : "#0A0A0A"}
                      fillOpacity={isAi ? 0.9 : 0.65}
                    >
                      {t.name}
                    </text>
                  </motion.g>
                </motion.g>
              ));
            })}

            {/* Cluster nodes */}
            {layout.map((c) => {
              const isAi = c.cat === "ai";
              return (
                <motion.g
                  key={`c-${c.cat}`}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={isInView ? { opacity: dimmed(c.cat) ? 0.15 : 1, scale: 1 } : {}}
                  transition={{ opacity: { duration: 0.25 }, scale: { delay: 0.35, duration: 0.4 } }}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => setFocus(c.cat)}
                  onClick={() => setFocus(focus === c.cat ? null : c.cat)}
                >
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={26}
                    fill={isAi ? "#0034FF" : "#0A0A0A"}
                  />
                  <text
                    x={c.x}
                    y={c.y + 3.5}
                    textAnchor="middle"
                    className="font-mono"
                    fontSize={10.5}
                    letterSpacing="0.08em"
                    fill="#F5F3EE"
                  >
                    {c.label}
                  </text>
                </motion.g>
              );
            })}

            {/* Root node */}
            <motion.g
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.15, duration: 0.5 }}
              onMouseEnter={() => setFocus(null)}
            >
              {/* Heartbeat — a ring that expands and fades, like a resolved install */}
              {!reduceMotion && (
                <circle cx={CX} cy={CY} r={46} fill="none" stroke="#0034FF" strokeWidth={1}>
                  <animate attributeName="r" values="48;72" dur="2.4s" repeatCount="indefinite" />
                  <animate attributeName="stroke-opacity" values="0.5;0" dur="2.4s" repeatCount="indefinite" />
                </circle>
              )}
              <circle cx={CX} cy={CY} r={46} fill="#0A0A0A" />
              {/* Dashed orbit — rotates slowly, forever */}
              <motion.g
                animate={reduceMotion ? {} : { rotate: 360 }}
                transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
                style={{ transformOrigin: `${CX}px ${CY}px` }}
              >
                <circle
                  cx={CX}
                  cy={CY}
                  r={52}
                  fill="none"
                  stroke="#0034FF"
                  strokeWidth={1}
                  strokeDasharray="3 5"
                />
              </motion.g>
              <text
                x={CX}
                y={CY - 2}
                textAnchor="middle"
                fontSize={19}
                fontWeight={800}
                fill="#F5F3EE"
              >
                TAH
              </text>
              <text
                x={CX}
                y={CY + 16}
                textAnchor="middle"
                className="font-mono"
                fontSize={8.5}
                letterSpacing="0.14em"
                fill="#F5F3EE"
                fillOpacity={0.5}
              >
                ROOT
              </text>
            </motion.g>
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
