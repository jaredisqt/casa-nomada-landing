"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Inclinación máxima en grados. */
  max?: number;
}

/**
 * Card con inclinación 3D y brillo que siguen al cursor. Solo con mouse y sin
 * reduced motion; el estado activo vive en `data-active` y las variables
 * --rx/--ry/--gx/--gy, así el CSS hace la transición (sin re-render).
 */
export function TiltCard({ children, className, style, max = 12 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduce || event.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    el.dataset.active = "";
    el.style.setProperty("--rx", `${((0.5 - ny) * max).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((nx - 0.5) * max).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(nx * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(ny * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    delete el.dataset.active;
  };

  return (
    <div
      ref={ref}
      data-tilt-card
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`tilt-card ${className ?? ""}`}
      style={style}
    >
      {children}
      <span className="tilt-glare" aria-hidden="true" />
    </div>
  );
}
