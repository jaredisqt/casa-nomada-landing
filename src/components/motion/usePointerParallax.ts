"use client";

import { useEffect, type RefObject } from "react";

const QUERY =
  "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)";

/** Elementos que consumen las variables del puntero. */
const TARGETS = ".hero-tilt, .hero-cursor-glow";

/**
 * Escribe, una vez por frame, --px / --py (rango -1..1) y --mx / --my (px
 * relativos al contenedor) y marca data-pointer="in" en el contenedor mientras
 * el cursor está dentro.
 *
 * Las variables se escriben solo en los elementos que las usan (TARGETS), no en
 * el contenedor: son heredables, y cambiarlas en la raíz recalcularía el estilo
 * de todo el subárbol (galería incluida) en cada movimiento. El rect del
 * contenedor se cachea y se mide de nuevo al entrar, hacer scroll o resize.
 */
export function usePointerParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia(QUERY).matches) return;

    const targets = Array.from(el.querySelectorAll<HTMLElement>(TARGETS));
    let rect: DOMRect | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;

    const write = (vars: Record<string, string>) => {
      for (const t of targets) {
        for (const [name, value] of Object.entries(vars)) t.style.setProperty(name, value);
      }
    };

    const update = () => {
      frame = 0;
      rect ??= el.getBoundingClientRect();
      const px = ((x - rect.left) / rect.width) * 2 - 1;
      const py = ((y - rect.top) / rect.height) * 2 - 1;
      write({
        "--px": px.toFixed(3),
        "--py": py.toFixed(3),
        "--mx": `${Math.round(x - rect.left)}px`,
        "--my": `${Math.round(y - rect.top)}px`,
      });
    };

    const invalidate = () => {
      rect = null;
    };
    const handleEnter = () => {
      rect = null;
      el.dataset.pointer = "in";
    };
    const handleMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const handleLeave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      write({ "--px": "0", "--py": "0" });
      delete el.dataset.pointer;
    };

    el.addEventListener("pointerenter", handleEnter);
    el.addEventListener("pointermove", handleMove);
    el.addEventListener("pointerleave", handleLeave);
    window.addEventListener("scroll", invalidate, { passive: true });
    window.addEventListener("resize", invalidate);

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerenter", handleEnter);
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("scroll", invalidate);
      window.removeEventListener("resize", invalidate);
    };
  }, [ref]);
}
