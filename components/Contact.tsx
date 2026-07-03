"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Footer from "./Footer";

export default function Contact({ seamless = false }: { seamless?: boolean }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="contact"
      ref={ref}
      // `seamless` (detail pages) drops the rounded top + margin so it flows
      // straight out of the dark "Next Project" block above it.
      className={`pt-24 md:pt-36 relative overflow-hidden bg-ink ${
        seamless ? "" : "mt-10 rounded-t-[2rem] md:rounded-t-[3rem]"
      }`}
    >
      {/* Upward glow behind wordmark */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[55%] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 90% 60% at 50% 110%, rgba(0, 52, 255, 0.22) 0%, transparent 70%)`,
        }}
      />

      <div className="max-w-8xl mx-auto px-6 md:px-12 relative">

        {/* Section label */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="meta !text-paper/35 block mb-10"
        >
          08 / Contact
        </motion.span>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-extrabold text-4xl sm:text-5xl md:text-[clamp(44px,6vw,76px)] text-paper leading-[1.02] tracking-[-0.03em] mb-5 max-w-3xl"
        >
          Got something
          <br />
          <span className="italic text-accent-soft">worth building?</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-paper/45 text-sm md:text-base mb-10"
        >
          Freelance projects or full-time remote — one email, and I reply
          within a business day.
        </motion.p>

        {/* The monument — the email address IS the CTA */}
        <motion.a
          href="mailto:workwithtoph@gmail.com"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="group block w-fit max-w-full mb-12 md:mb-16"
        >
          <span className="block font-extrabold tracking-[-0.04em] leading-[1.1] text-[clamp(22px,5.4vw,84px)] text-paper group-hover:text-accent-soft border-b border-paper/20 group-hover:border-accent-soft pb-3 md:pb-4 transition-colors duration-300 break-all sm:break-normal">
            workwithtoph@gmail.com
            <span className="inline-block ml-2 md:ml-5 text-paper/40 group-hover:text-accent-soft transition-all duration-300 group-hover:translate-x-2 group-hover:-translate-y-1">
              ↗
            </span>
          </span>
        </motion.a>

        {/* Socials row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="flex flex-wrap items-center gap-5 mb-20 md:mb-28"
        >
          <div className="flex items-center gap-5">
            <a href="https://github.com/taufikakbarh" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white/35 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </a>
            <span className="w-px h-4 bg-white/8" />
            <a href="https://www.linkedin.com/in/taufikakbarhidayat/" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white/35 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>

      {/* ── Oversized wordmark footer (Oxaley-style) ── */}
      <Footer />
    </section>
  );
}
