import type { ReactNode } from "react";

interface PausaProps {
  children: ReactNode;
  /** Tema de la sección que la contiene (cambio de color al hacer scroll en inicio). */
  theme?: "light" | "ink" | "forest";
  className?: string;
}

/**
 * Pausa editorial: una sola frase con mucho aire, sin animación ni adornos.
 * Va después de un bloque intenso (métricas, galerías, casos) para que la
 * vista descanse antes del siguiente. Úsala con moderación: una o dos por vista.
 */
export function Pausa({ children, theme, className = "" }: PausaProps) {
  return (
    <div
      data-pausa=""
      data-theme-section={theme}
      className={`px-6 py-[clamp(6rem,4rem+8vw,12rem)] ${className}`}
    >
      <p className="mx-auto max-w-[32ch] text-center font-awesome-serif text-[clamp(1.375rem,1.1rem+1.1vw,2.25rem)] leading-[1.3] text-balance text-[var(--text-secondary)]">
        {children}
      </p>
    </div>
  );
}
