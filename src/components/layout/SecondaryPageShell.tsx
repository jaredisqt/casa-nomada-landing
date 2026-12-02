import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { CursorFollower } from "@/components/motion/CursorFollower";

/**
 * Shell editorial compartido para las vistas secundarias (/servicios, /clientes,
 * /contacto y 404). Replica la experiencia táctil de Inicio (SmoothScroll,
 * barra de progreso superior, CursorFollower y Footer en modo telón) sin montar
 * ScrollThemeController para no alterar html[data-scroll-theme] fuera de `/`.
 */
export function SecondaryPageShell({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-clip">
      <SmoothScroll />
      <ScrollProgress />
      <CursorFollower />

      <div className="theme-surface relative z-10 bg-[var(--bg-primary)] lg:shadow-[0_40px_80px_-40px_rgb(0_0_0/0.25)]">
        {children}
      </div>

      <div
        data-footer-curtain
        className="relative z-0 lg:sticky lg:bottom-0 motion-reduce:lg:static"
      >
        <Footer />
      </div>
    </div>
  );
}
