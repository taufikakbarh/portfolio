"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink border-t border-paper/5">
      {/* Footer meta row */}
      <div className="max-w-8xl mx-auto px-6 md:px-12 pt-6 pb-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-mono text-[11px] text-paper/20">
          © 2026 Taufik Akbar Hidayat. All rights reserved.
        </span>
        <span className="font-mono text-[11px] text-paper/15">
          Designed by a human. Built with one, too — AI just types faster.
        </span>
      </div>

      {/* Giant wordmark — full name, bled off both edges as an accent */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="pb-0 overflow-hidden leading-none select-none flex justify-center"
      >
        <span
          className="shrink-0 font-bold text-paper/[0.06] hover:text-paper/[0.09] transition-colors duration-500 leading-[0.8] tracking-tight whitespace-nowrap"
          style={{ fontSize: "clamp(64px, 13.5vw, 240px)" }}
        >
          TAUFIK AKBAR HIDAYAT
        </span>
      </motion.div>
    </footer>
  );
}
