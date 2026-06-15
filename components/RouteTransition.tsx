"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect } from "react";

// Module-scoped so it survives React StrictMode's double-invoke in dev:
// the curtain must NOT play on the very first page load (the home Loader
// owns that intro) — only on subsequent client-side navigations.
let hasLoaded = false;

export default function RouteTransition() {
  const pathname = usePathname();
  const isFirst = !hasLoaded;

  useEffect(() => {
    hasLoaded = true;
  }, []);

  return (
    <motion.div
      key={pathname}
      // First load: jump straight to revealed (no animation). Navigations:
      // mount covering, then wipe upward to reveal the new page.
      initial={isFirst ? false : { scaleY: 1 }}
      animate={{ scaleY: 0 }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      style={{ originY: 0 }}
      className="pointer-events-none fixed inset-0 z-[120] bg-[#0a0a0a]"
      aria-hidden="true"
    />
  );
}
