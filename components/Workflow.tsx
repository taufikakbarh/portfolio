"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

// Characters per second for the AI column's typing effect
const CPS = 60;

/**
 * Types itself in at machine speed. Every character is rendered in its
 * final position from the start and only fades in — so the text never
 * reflows and the caret never jumps. The caret is an inset box-shadow
 * on the next (still hidden) character: no extra element, no layout.
 */
function TypeText({ text, start, className }: { text: string; start: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const done = reduce || n >= text.length;

  useEffect(() => {
    if (!start || reduce) return;
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setN(i);
      if (i >= text.length) clearInterval(iv);
    }, 1000 / CPS);
    return () => clearInterval(iv);
  }, [start, reduce, text]);

  if (reduce) return <p className={className}>{text}</p>;

  return (
    <p className={className} aria-label={text}>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{
            // color (not opacity) hides pending chars — opacity would
            // hide the caret box-shadow along with the glyph
            color: i < n ? undefined : "transparent",
            boxShadow: start && !done && i === n ? "inset 2px 0 0 #3B5BFF" : undefined,
          }}
        >
          {ch}
        </span>
      ))}
    </p>
  );
}

const stages = [
  {
    num: "01",
    stage: "Brainstorm",
    ai: "AI drafts twenty directions before my coffee's done.",
    me: "I kill nineteen. The one left becomes the product.",
  },
  {
    num: "02",
    stage: "Design",
    ai: "AI throws layouts at the wall, fast and shameless.",
    me: "I decide what feels right — hierarchy, rhythm, restraint.",
  },
  {
    num: "03",
    stage: "Backend",
    ai: "AI scaffolds schemas and endpoints in minutes.",
    me: "I make sure the data model won't haunt anyone in a year.",
  },
  {
    num: "04",
    stage: "Frontend",
    ai: "AI writes components at first-draft speed.",
    me: "I sweat the details it never will.",
  },
  {
    num: "05",
    stage: "Deliver",
    ai: "AI tidies the tests, the docs, the last mile.",
    me: "I make the only call that matters: it's ready.",
  },
];

/**
 * One pipeline stage. The animation argues the thesis: the AI line
 * types in at machine speed; the Me line fades in slow and deliberate,
 * only after the machine is done.
 */
function StageRow({ stage: s }: { stage: (typeof stages)[number] }) {
  const rowRef = useRef(null);
  const rowInView = useInView(rowRef, { once: true, margin: "-12%" });
  const aiDuration = s.ai.length / CPS; // seconds the typing takes

  return (
    <motion.div
      ref={rowRef}
      initial={{ opacity: 0, y: 24 }}
      animate={rowInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease }}
      className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline py-8 md:py-10 border-b border-paper/12 hover:bg-paper/[0.03] transition-colors duration-300 md:px-4 -mx-4 px-4 rounded-lg"
    >
      {/* Number + stage */}
      <div className="md:col-span-4 flex items-baseline gap-4">
        <span className="font-mono text-xs text-paper/35">{s.num}</span>
        <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-paper group-hover:italic group-hover:text-accent-soft transition-colors duration-300">
          {s.stage}
        </h3>
      </div>

      {/* AI line — machine speed */}
      <div className="md:col-span-4 flex gap-3">
        <span className="meta !text-paper/30 shrink-0 pt-0.5">AI</span>
        <TypeText text={s.ai} start={rowInView} className="text-sm leading-relaxed text-paper/50" />
      </div>

      {/* Me line — arrives on its own time */}
      <div className="md:col-span-4 flex gap-3">
        <span className="meta !text-accent-soft shrink-0 pt-0.5">Me</span>
        <motion.p
          initial={{ opacity: 0 }}
          animate={rowInView ? { opacity: 1 } : {}}
          transition={{ delay: aiDuration + 0.35, duration: 1.1, ease }}
          className="text-sm leading-relaxed text-paper/85"
        >
          {s.me}
        </motion.p>
      </div>
    </motion.div>
  );
}

export default function Workflow() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="ai" ref={ref} className="relative bg-ink text-paper py-24 md:py-36 mt-10 rounded-t-[2rem] md:rounded-t-[3rem] rounded-b-[2rem] md:rounded-b-[3rem]">
      <div className="max-w-8xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-24">
          <SectionHeader
            label="02 / Method"
            title={
              <>
                AI is in every step.
                <br />
              </>
            }
            accent="So am I."
            isInView={isInView}
            dark
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.25 }}
            className="text-paper/45 text-sm leading-relaxed max-w-xs md:text-right"
          >
            One person, full pipeline — idea to production. AI brings the
            speed. I bring the ten years that tell it no.
          </motion.p>
        </div>

        {/* Stages */}
        <div className="border-t border-paper/12">
          {stages.map((s) => (
            <StageRow key={s.num} stage={s} />
          ))}
        </div>

        {/* Closing line */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-14 italic font-medium text-xl md:text-2xl text-paper/60 max-w-xl"
        >
          Ten years of engineering didn&apos;t get cheaper.
          <span className="text-paper"> It became the part AI can&apos;t do.</span>
        </motion.p>
      </div>
    </section>
  );
}
