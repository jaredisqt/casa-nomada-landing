"use client";

import { useEffect, type RefObject } from "react";

const QUERY =
  "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)";

/**
 * Escribe en el elemento, una vez por frame: --px / --py (rango -1..1),
 * --mx / --my (px relativos al elemento) y data-pointer="in" mientras el
 * cursor está dentro.
 */
export function usePointerParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia(QUERY).matches) return;

    let frame = 0;

    const handleMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const px = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const py = ((event.clientY - rect.top) / rect.height) * 2 - 1;
        el.style.setProperty("--px", px.toFixed(3));
        el.style.setProperty("--py", py.toFixed(3));
        el.style.setProperty("--mx", `${Math.round(event.clientX - rect.left)}px`);
        el.style.setProperty("--my", `${Math.round(event.clientY - rect.top)}px`);
        el.dataset.pointer = "in";
      });
    };

    const handleLeave = () => {
      cancelAnimationFrame(frame);
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
      delete el.dataset.pointer;
    };

    el.addEventListener("pointermove", handleMove);
    el.addEventListener("pointerleave", handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, [ref]);
}
