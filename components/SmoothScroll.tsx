"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { useLoading } from "./LoadingProvider";

export default function SmoothScroll() {
  const { loading } = useLoading();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    lenis.stop(); // start paused until the loader reveals

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Route in-page anchor links through Lenis for a smooth glide
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: 0 });
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause smooth scroll while the loader is on screen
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

  return null;
}
