"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import Magnetic from "./Magnetic";

const links = [
  { label: "About", href: "#about" },
  { label: "Method", href: "#ai" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const GLYPHS = "!<>-_/[]{}=+*^?#";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [logo, setLogo] = useState("TAH");
  const scrambling = useRef(false);

  // Scroll progress — the thin blue line along the bar's bottom edge
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section — a middle-of-viewport band decides which link is lit
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Logo micro-scramble on hover — the hero's decode, in miniature
  const scrambleLogo = () => {
    if (scrambling.current) return;
    scrambling.current = true;
    let step = 0;
    const steps = 8;
    const iv = setInterval(() => {
      step++;
      setLogo(
        step >= steps
          ? "TAH"
          : "TAH"
              .split("")
              .map((ch, i) =>
                i < (step / steps) * 3 ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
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
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-paper/85 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        {/* Hairline underline */}
        <div
          className={`absolute bottom-0 left-0 right-0 h-px bg-ink/10 transition-opacity duration-500 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* Scroll progress */}
        <motion.div
          style={{ scaleX: progress }}
          className="absolute bottom-0 left-0 right-0 h-px bg-accent origin-left"
        />

        <div className="max-w-8xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <a
            href="#"
            onMouseEnter={scrambleLogo}
            className="font-mono text-xl font-bold tracking-tight text-ink transition-colors leading-none w-12"
          >
            {logo === "TAH" ? (
              <>
                T<span className="italic text-accent">A</span>H
              </>
            ) : (
              logo
            )}
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => {
              const on = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm transition-colors tracking-wide ${
                    on ? "text-ink" : "text-ink/50 hover:text-ink"
                  }`}
                >
                  <span
                    className={`absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-accent transition-all duration-300 ${
                      on ? "opacity-100 scale-100" : "opacity-0 scale-0"
                    }`}
                  />
                  {link.label}
                </a>
              );
            })}
            <Magnetic className="inline-block">
              <a
                href="#contact"
                className="inline-block text-sm border border-accent/50 text-accent hover:bg-accent hover:text-white px-4 py-1.5 rounded-full transition-all duration-200"
              >
                Hire me
              </a>
            </Magnetic>
          </nav>

          {/* Mobile burger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block h-px w-6 bg-ink/70 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-px w-6 bg-ink/70 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-px w-6 bg-ink/70 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-paper flex flex-col items-center justify-center gap-8"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className={`text-3xl font-bold tracking-tight transition-colors ${
                  active === link.href ? "italic text-accent" : "text-ink/80 hover:text-accent"
                }`}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
