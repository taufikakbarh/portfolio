"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ProjectHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      {/* Soft fading underline */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent transition-opacity duration-500 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="max-w-8xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-black/90 hover:text-black transition-colors leading-none"
        >
          T<span className="italic text-purple-600">A</span>H
        </Link>

        <nav className="flex items-center gap-5 sm:gap-8">
          <Link
            href="/#work"
            className="text-sm text-black/50 hover:text-black transition-colors tracking-wide"
          >
            All Work
          </Link>
          <a
            href="#contact"
            className="text-sm border border-purple-600/50 text-purple-700 hover:bg-purple-600/10 px-4 py-1.5 rounded-full transition-all duration-200"
          >
            Contact
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
