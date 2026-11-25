"use client";

import { useEffect } from "react";

export type ScrollTheme = "light" | "ink" | "forest";

/**
 * Observa las secciones con [data-theme-section] y aplica a <html> el tema de la
 * que cruza la línea central del viewport. rootMargin -50%/-50% reduce el root a
 * una línea, así siempre hay exactamente una sección "activa".
 */
export function ScrollThemeController() {
  useEffect(() => {
    const root = document.documentElement;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-theme-section]"),
    );
    if (sections.length === 0) return;

    root.dataset.scrollTheme = "light";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const theme = (entry.target as HTMLElement).dataset.themeSection as
            | ScrollTheme
            | undefined;
          if (theme) root.dataset.scrollTheme = theme;
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      delete root.dataset.scrollTheme;
    };
  }, []);

  return null;
}
