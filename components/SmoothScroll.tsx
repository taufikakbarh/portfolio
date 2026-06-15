"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { frame, cancelFrame } from "framer-motion";
import { useLoading } from "./LoadingProvider";

export default function SmoothScroll() {
  const { loading } = useLoading();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Honour reduced-motion preferences — keep native scrolling for those users.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Touch devices stay on native scroll — better perf and correct sticky behaviour.
      syncTouch: false,
      // We drive the loop ourselves via Framer Motion's frameloop (below).
      autoRaf: false,
    });
    lenisRef.current = lenis;
    lenis.stop(); // start paused — the loader is still on screen

    // Drive Lenis from Framer Motion's frameloop so every useScroll-based
    // animation (pinned Experience, image parallax) stays perfectly in sync.
    const update = (data: { timestamp: number }) => lenis.raf(data.timestamp);
    frame.update(update, true);

    // Route in-page anchor links through Lenis for a smooth glide.
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest?.(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -72, duration: 1.2 });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelFrame(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis while the loader curtain is up, resume on reveal.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (loading) {
      lenis.stop();
    } else {
      lenis.scrollTo(0, { immediate: true });
      lenis.start();
    }
  }, [loading]);

  // Reset to the top on route change (e.g. Project → Next Project) — Lenis owns
  // the scroll position, so Next's native scroll-to-top gets overridden otherwise.
  // Skip when a hash target is present so anchor navigations land on their section.
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) return;
    const lenis = lenisRef.current;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
