import type { ReactNode } from "react";
import Image from "next/image";

/*
 * Detalles pequeños para las frases de <Pausa>: uno distinto por frase.
 * Todos son decorativos (aria-hidden en lo añadido) y su movimiento vive en
 * globals.css, dentro de prefers-reduced-motion: no-preference.
 */

/** Trazo de pluma que se dibuja bajo las palabras al hacer scroll. */
export function PenUnderline({ children }: { children: ReactNode }) {
  return (
    <span className="pen-mark">
      {children}
      <svg aria-hidden="true" className="pen-underline" viewBox="0 0 200 20" preserveAspectRatio="none">
        <path pathLength={1} d="M3 12 C 40 5, 80 16, 120 9 S 180 7, 197 11 M 30 16 C 70 12, 130 17, 175 13" />
      </svg>
    </span>
  );
}

/** Óvalo de pluma que rodea una palabra al hacer scroll. */
export function PenCircle({ children }: { children: ReactNode }) {
  return (
    <span className="pen-mark pen-mark--circle">
      {children}
      <svg aria-hidden="true" className="pen-circle" viewBox="0 0 200 80" preserveAspectRatio="none">
        <path pathLength={1} d="M150 12 C 95 4, 16 12, 10 40 C 6 64, 90 74, 160 67 C 196 62, 195 22, 152 14 C 132 10, 114 10, 100 12" />
      </svg>
    </span>
  );
}

/** Estrella de la marca girando despacio, del tamaño de una letra. */
export function SpinStar() {
  return (
    <span aria-hidden="true" className="spin-star">
      <Image src="/cn-isotipos/CN_V2Isotipo 6.png" alt="" fill sizes="2rem" className="object-contain" />
    </span>
  );
}

/** Píldora con una foto intercalada en la frase. */
export function ImagePill({ src }: { src: string }) {
  return (
    <span aria-hidden="true" className="video-pill relative">
      <Image src={src} alt="" fill sizes="6rem" className="object-cover" />
    </span>
  );
}

/** Marcatextos que barre las palabras al hacer scroll. */
export function Highlight({ children }: { children: ReactNode }) {
  return <span className="pausa-highlight">{children}</span>;
}

/** Burbuja de chat con los tres puntos de "escribiendo…". */
export function TypingDots() {
  return (
    <span aria-hidden="true" className="typing-dots">
      <i />
      <i />
      <i />
    </span>
  );
}
