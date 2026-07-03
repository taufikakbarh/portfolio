"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { siteConfig } from "@/lib/site";

const GLYPHS = "!<>-_/[]{}=+*^?#";
const MARK = "Toph";

const columns = [
  {
    title: "Find me",
    links: [
      { label: "Email", href: `mailto:${siteConfig.email}` },
      { label: "GitHub", href: siteConfig.socials.github, external: true },
      { label: "LinkedIn", href: siteConfig.socials.linkedin, external: true },
    ],
  },
  {
    title: "Index",
    links: [
      { label: "About", href: "#about" },
      { label: "Method", href: "#ai" },
      { label: "Work", href: "#work" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export default function Footer() {
  const [mark, setMark] = useState(MARK);
  const scrambling = useRef(false);

  // The hero's decode, at billboard scale
  const scramble = () => {
    if (scrambling.current) return;
    scrambling.current = true;
    let step = 0;
    const steps = 10;
    const iv = setInterval(() => {
      step++;
      setMark(
        step >= steps
          ? MARK
          : MARK.split("")
              .map((ch, i) =>
                i < (step / steps) * MARK.length
                  ? ch
                  : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
              )
              .join("")
      );
      if (step >= steps) {
        clearInterval(iv);
        scrambling.current = false;
      }
    }, 50);
  };

  return (
    <footer className="bg-ink px-2 md:px-3 pb-2 md:pb-3 pt-14 md:pt-20">
      {/* Inverted paper card — the light island on ink */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-[1.5rem] md:rounded-[2rem] bg-paper text-ink overflow-hidden"
      >
        <div className="px-6 md:px-12 pt-10 md:pt-14">
          {/* Top row: meta + link columns */}
          <div className="flex flex-col sm:flex-row justify-between gap-10 pb-14 md:pb-20">
            <div className="max-w-xs">
              <span className="meta block mb-3">© 2026 Taufik Akbar Hidayat</span>
              <p className="font-mono text-[11px] leading-relaxed text-ink/40">
                Designed by a human. Built with one, too — AI just types
                faster.
              </p>
            </div>

            <div className="flex gap-16 md:gap-24">
              {columns.map((col) => (
                <div key={col.title}>
                  <span className="meta block mb-4">{col.title}</span>
                  <ul className="space-y-2">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          {...("external" in l && l.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          className="text-sm text-ink/60 hover:text-accent transition-colors"
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Giant wordmark — bottom-left, cropped at the card's edge.
            Hover glitches it: the hero's decode, at billboard scale. */}
        <div className="px-4 md:px-8 overflow-hidden leading-none select-none">
          <span
            onMouseEnter={scramble}
            className="block w-fit font-extrabold text-ink hover:text-accent tracking-[-0.05em] leading-[0.78] whitespace-nowrap -mb-[0.06em] transition-colors duration-300 cursor-default"
            style={{ fontSize: "clamp(96px, 21vw, 340px)" }}
          >
            {mark}
            <span className="align-super font-mono font-normal text-ink/40 text-[0.12em] tracking-normal ml-2">
              ™
            </span>
          </span>
        </div>
      </motion.div>
    </footer>
  );
}
