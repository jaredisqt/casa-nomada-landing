"use client";

import { useEffect } from "react";

export type ScrollTheme = "light" | "ink" | "forest";

interface SectionBand {
  top: number;
  bottom: number;
  theme: ScrollTheme;
}

/**
 * Aplica a <html> el tema de la sección [data-theme-section] que ocupa el
 * centro del viewport. Cachea las coordenadas verticales de cada sección y solo
 * re-mide al cambiar el tamaño del documento o viewport, evitando llamadas a
 * `elementFromPoint` (forced hit-test/layout) en cada frame de scroll.
 */
export function ScrollThemeController() {
  useEffect(() => {
    const root = document.documentElement;
    let bands: SectionBand[] = [];
    let lastScrollHeight = 0;
    let frame = 0;

    const measure = () => {
      const scrollY = window.scrollY;
      const sections = document.querySelectorAll<HTMLElement>("[data-theme-section]");
      const next: SectionBand[] = [];
      for (const el of sections) {
        const theme = el.dataset.themeSection as ScrollTheme | undefined;
        if (!theme) continue;
        // Ignorar el footer cortina (position: sticky; z-index: 0) detrás del contenido
        if (el.hasAttribute("data-footer-curtain")) continue;
        const r = el.getBoundingClientRect();
        if (r.height <= 0) continue;
        next.push({ top: r.top + scrollY, bottom: r.bottom + scrollY, theme });
      }
      bands = next;
      lastScrollHeight = root.scrollHeight;
    };

    const update = () => {
      frame = 0;
      if (bands.length === 0 || root.scrollHeight !== lastScrollHeight) {
        measure();
      }
      const mid = window.scrollY + window.innerHeight / 2;
      let matched: ScrollTheme | undefined;
      for (let i = 0; i < bands.length; i++) {
        if (mid >= bands[i].top && mid <= bands[i].bottom) {
          matched = bands[i].theme;
          break;
        }
      }
      if (!matched && bands.length > 0) {
        matched = mid < bands[0].top ? bands[0].theme : bands[bands.length - 1].theme;
      }
      if (matched && root.dataset.scrollTheme !== matched) {
        root.dataset.scrollTheme = matched;
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onResize = () => {
      lastScrollHeight = 0;
      schedule();
    };

    root.dataset.scrollTheme = "light";
    measure();
    schedule();

    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      delete root.dataset.scrollTheme;
    };
  }, []);

  return null;
}
