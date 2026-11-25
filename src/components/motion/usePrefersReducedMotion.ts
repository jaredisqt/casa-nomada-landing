"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Igual que useReducedMotion() de framer-motion, pero seguro para hidratación:
 * el servidor y el primer render del cliente devuelven false (misma markup) y
 * React vuelve a renderizar con el valor real justo después. También reacciona
 * si el usuario cambia la preferencia del sistema sin recargar.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(QUERY);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
