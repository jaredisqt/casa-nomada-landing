"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

const SPRING = { stiffness: 500, damping: 40, mass: 0.5 };
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

function useFinePointer() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(FINE_POINTER);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(FINE_POINTER).matches,
    () => false,
  );
}

/**
 * Burbuja con etiqueta que sigue al puntero SOLO sobre elementos con
 * [data-cursor]. No oculta el cursor del sistema. Solo puntero fino.
 */
export function CursorFollower() {
  const reduce = usePrefersReducedMotion();
  const enabled = useFinePointer();
  const [label, setLabel] = useState<string | null>(null);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, SPRING);
  const sy = useSpring(y, SPRING);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset.cursor ?? null);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <m.div
      data-cursor-follower
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[1002] flex h-24 w-24 items-center justify-center rounded-full px-1.5 text-center leading-tight bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-semibold uppercase tracking-[0.15em]"
      style={{ x: reduce ? x : sx, y: reduce ? y : sy, translateX: "-50%", translateY: "-50%" }}
      initial={false}
      animate={{ scale: label ? 1 : 0, opacity: label ? 1 : 0 }}
      transition={{ duration: reduce ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      {label}
    </m.div>
  );
}
