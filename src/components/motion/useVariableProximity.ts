"use client";

import { useEffect, type RefObject } from "react";

const QUERY =
  "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)";

interface Options {
  /** Radio de influencia del cursor en px. */
  radius?: number;
  /** Selector de las letras dentro del contenedor. */
  selector?: string;
}

/**
 * Tipografía variable reactiva: las letras cercanas al cursor se mueven hacia el
 * peso opuesto (800 → 300 y 300 → 800) y se estrechan en el eje `wdth`.
 * Cada letra declara su peso base en `--base-w` (CSS) o `data-base-w`.
 * Lee todos los rects primero y escribe después (sin layout thrashing), una vez
 * por frame. Solo con puntero fino y sin reduced motion.
 */
export function useVariableProximity(
  ref: RefObject<HTMLElement | null>,
  { radius = 200, selector = "[data-hero-char]" }: Options = {},
) {
  useEffect(() => {
    const root = ref.current;
    if (!root || !window.matchMedia(QUERY).matches) return;

    const chars = Array.from(root.querySelectorAll<HTMLElement>(selector));
    if (chars.length === 0) return;
    const bases = chars.map((el) => Number(el.dataset.baseW ?? 800));

    let frame = 0;
    let px = -1e5;
    let py = -1e5;

    const apply = () => {
      frame = 0;
      const rects = chars.map((el) => el.getBoundingClientRect());
      chars.forEach((el, i) => {
        const r = rects[i];
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / radius);
        const k = t * t * (3 - 2 * t); // smoothstep
        const base = bases[i];
        const target = base >= 600 ? 300 : 800;
        const w = base + (target - base) * k;
        const wdth = 100 - 18 * k;
        el.style.fontVariationSettings = `"wght" ${Math.round(w)}, "wdth" ${wdth.toFixed(1)}`;
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      px = event.clientX;
      py = event.clientY;
      schedule();
    };
    const handleLeave = () => {
      px = -1e5;
      py = -1e5;
      schedule();
    };

    root.addEventListener("pointermove", handleMove);
    root.addEventListener("pointerleave", handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", handleMove);
      root.removeEventListener("pointerleave", handleLeave);
      chars.forEach((el) => el.style.removeProperty("font-variation-settings"));
    };
  }, [ref, radius, selector]);
}
