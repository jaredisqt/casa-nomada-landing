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

/** Fracción del camino al objetivo que recorre cada letra por frame (suavizado). */
const EASE = 0.5;
/**
 * Niveles de intensidad. Cada combinación wght/wdth distinta crea una instancia
 * nueva de la fuente variable (y vuelve a dar forma a los glifos); con valores
 * continuos casi nunca se reutilizan. Con 16 niveles hay pocas instancias, todas
 * en caché tras el primer uso, y el salto entre niveles no se percibe.
 */
const STEPS = 16;

/**
 * Tipografía variable reactiva: las letras cercanas al cursor se mueven hacia el
 * peso opuesto (800 → 300 y 300 → 800) y se estrechan en el eje `wdth`.
 * Cada letra declara su peso base en `data-base-w`. Solo con puntero fino y sin
 * reduced motion.
 *
 * Rendimiento: cambiar la variación de fuente reacomoda el texto, así que
 *  - los centros de las letras se miden una sola vez al entrar el cursor (y al
 *    hacer scroll/resize), nunca dentro del bucle: leer rects justo después de
 *    escribir estilos forzaría un layout síncrono por frame;
 *  - el suavizado lo hace este bucle (sin transición CSS que se reinicie en
 *    cada frame) y solo escribe las letras cuyo nivel (STEPS) cambió;
 *  - el bucle se detiene en cuanto todo se asienta.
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
    const n = chars.length;
    const bases = chars.map((el) => Number(el.dataset.baseW ?? 800));
    const cx = new Float64Array(n);
    const cy = new Float64Array(n);
    const k = new Float64Array(n); // intensidad actual 0..1 por letra
    const written = new Int32Array(n).fill(-1); // último nivel escrito (0..STEPS)

    let measured = false;
    let frame = 0;
    let px = -1e5;
    let py = -1e5;

    const measure = () => {
      for (let i = 0; i < n; i++) {
        const r = chars[i].getBoundingClientRect();
        cx[i] = r.left + r.width / 2;
        cy[i] = r.top + r.height / 2;
      }
      measured = true;
    };

    const tick = () => {
      frame = 0;
      if (!measured) measure();
      let moving = false;
      for (let i = 0; i < n; i++) {
        const d = Math.hypot(px - cx[i], py - cy[i]);
        const t = Math.max(0, 1 - d / radius);
        const target = t * t * (3 - 2 * t); // smoothstep
        let cur = k[i] + (target - k[i]) * EASE;
        if (Math.abs(target - cur) < 0.004) cur = target;
        else moving = true;
        k[i] = cur;

        const q = Math.round(cur * STEPS);
        if (q === written[i]) continue;
        written[i] = q;
        const s = q / STEPS;
        const base = bases[i];
        const w = base + ((base >= 600 ? 300 : 800) - base) * s;
        chars[i].style.fontVariationSettings =
          `"wght" ${Math.round(w)}, "wdth" ${(100 - 18 * s).toFixed(2)}`;
      }
      if (moving) frame = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const invalidate = () => {
      measured = false;
    };
    const handleEnter = () => {
      measured = false;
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

    root.addEventListener("pointerenter", handleEnter);
    root.addEventListener("pointermove", handleMove);
    root.addEventListener("pointerleave", handleLeave);
    window.addEventListener("scroll", invalidate, { passive: true });
    window.addEventListener("resize", invalidate);

    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointerenter", handleEnter);
      root.removeEventListener("pointermove", handleMove);
      root.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("scroll", invalidate);
      window.removeEventListener("resize", invalidate);
      chars.forEach((el) => el.style.removeProperty("font-variation-settings"));
    };
  }, [ref, radius, selector]);
}
