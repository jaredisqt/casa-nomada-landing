"use client";

import { useEffect } from "react";

export type ScrollTheme = "light" | "ink" | "forest";

/**
 * Aplica a <html> el tema de la sección [data-theme-section] que ocupa el
 * centro del viewport. Se recalcula una vez por frame en scroll/resize con
 * elementFromPoint, sin estado: antes usaba un IntersectionObserver con root
 * de altura cero, y si el scroll ocurría durante la hidratación la notificación
 * de cruce se perdía y el tema se quedaba atascado.
 * Los elementos con pointer-events: none (cursor, grano, capas decorativas)
 * no cuentan para elementFromPoint; si el centro queda sobre algo sin sección
 * (p. ej. un diálogo abierto), se conserva el tema actual.
 */
export function ScrollThemeController() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const hit = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
      const section = hit?.closest<HTMLElement>("[data-theme-section]");
      const theme = section?.dataset.themeSection as ScrollTheme | undefined;
      if (theme && root.dataset.scrollTheme !== theme) root.dataset.scrollTheme = theme;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    root.dataset.scrollTheme = "light";
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      delete root.dataset.scrollTheme;
    };
  }, []);

  return null;
}
