"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export default function Loader({ onReveal }: { onReveal: () => void }) {
  const [count, setCount] = useState(0);
  const [exit, setExit] = useState(false);
  const [gone, setGone] = useState(false);
  const revealed = useRef(false);

  useEffect(() => {
    let raf = 0;
    let start = 0;
    const duration = 2000;

    const tick = (t: number) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / duration);
      setCount(Math.round(easeOutCubic(p) * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          if (!revealed.current) {
            revealed.current = true;
            onReveal(); // start the hero as the curtain lifts
            setExit(true);
          }
        }, 400);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onReveal]);

  if (gone) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#0a0a0a] flex flex-col justify-between p-6 md:p-12 overflow-hidden"
      initial={{ y: 0 }}
      animate={exit ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => exit && setGone(true)}
    >
      {/* faint purple glow */}
      <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-purple-700/20 blur-[120px] pointer-events-none" />

      {/* Top row */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: exit ? 0 : 1, y: 0 }}
        transition={{ duration: 0.5, delay: exit ? 0 : 0.1 }}
        className="relative flex items-center justify-between"
      >
        <span className="text-2xl font-bold tracking-tight text-white leading-none">
          T<span className="italic text-purple-400">A</span>H
        </span>
        <span className="font-mono text-[10px] tracking-[0.25em] text-white/40 uppercase">
          Portfolio © 2026
        </span>
      </motion.div>

      {/* Center status word */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: exit ? 0 : 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative self-center"
      >
        <span className="font-mono text-[11px] tracking-[0.3em] text-white/30 uppercase">
          {count < 40 ? "Loading" : count < 80 ? "Almost there" : "Welcome"}
        </span>
      </motion.div>

      {/* Bottom block */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: exit ? 0 : 1, y: 0 }}
        transition={{ duration: 0.5, delay: exit ? 0 : 0.25 }}
        className="relative"
      >
        {/* progress line */}
        <div className="h-px w-full bg-white/12 mb-6 overflow-hidden">
          <div
            className="h-full bg-white origin-left"
            style={{ transform: `scaleX(${count / 100})` }}
          />
        </div>

        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="text-white text-lg md:text-2xl font-semibold tracking-tight leading-none">
              Taufik Akbar Hidayat
            </div>
            <div className="font-mono text-[11px] text-white/40 mt-2">
              Senior Frontend Engineer
            </div>
          </div>
          <div className="flex items-end leading-none">
            <span
              className="text-white font-bold tracking-tighter tabular-nums"
              style={{ fontSize: "clamp(56px, 13vw, 168px)" }}
            >
              {count}
            </span>
            <span className="text-white/50 font-mono text-base md:text-lg mb-3 md:mb-6 ml-1">
              %
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
