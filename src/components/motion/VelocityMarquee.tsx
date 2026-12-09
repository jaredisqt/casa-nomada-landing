"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  m,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

const wrap = (min: number, max: number, value: number) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

interface VelocityMarqueeProps {
  children: ReactNode;
  /** % del track por segundo. Negativo = hacia la izquierda. */
  baseVelocity?: number;
  paused?: boolean;
  className?: string;
}

/**
 * Marquee infinito: avanza solo y acelera / invierte dirección según la
 * velocidad del scroll. Se pausa automáticamente fuera del viewport para no
 * consumir CPU/GPU durante el resto del recorrido.
 */
export function VelocityMarquee({
  children,
  baseVelocity = -2,
  paused = false,
  className,
}: VelocityMarqueeProps) {
  const reduce = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const inViewRef = useRef(true);
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { rootMargin: "150px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduce]);

  useAnimationFrame((_, delta) => {
    if (reduce || paused || !inViewRef.current) return;
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    const factor = velocityFactor.get();
    if (factor < 0) direction.current = -1;
    else if (factor > 0) direction.current = 1;
    moveBy += direction.current * moveBy * factor;
    baseX.set(baseX.get() + moveBy);
  });

  if (reduce) {
    return (
      <div className={className}>
        <div className="flex flex-wrap items-center justify-center gap-y-6">{children}</div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`overflow-clip ${className ?? ""}`}>
      <m.div data-marquee-track className="flex w-max flex-nowrap" style={{ x }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </m.div>
    </div>
  );
}
