"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";
import "lenis/dist/lenis.css";

/**
 * Smooth scroll solo para la home, solo con puntero fino y sin reduced motion.
 * Lenis mueve el scroll nativo de window, así que useScroll de framer-motion
 * y las CSS scroll timelines siguen funcionando sin sincronización extra.
 */
export function SmoothScroll() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      anchors: true,
    });

    return () => lenis.destroy();
  }, [reduce]);

  return null;
}
