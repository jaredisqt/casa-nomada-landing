"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

interface CountUpProps {
  /** Valor final tal como se muestra, p. ej. "10+", "+5.3M", "+21K". */
  value: string;
  className?: string;
}

const PATTERN = /^([^\d]*)([\d.]+)(.*)$/;

/**
 * SSR y no-JS muestran el valor final. Al entrar en viewport cuenta desde 0
 * escribiendo textContent (sin re-render). El valor real vive en un sr-only
 * para que los lectores de pantalla no lean números intermedios.
 */
export function CountUp({ value, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const match = value.match(PATTERN);
    if (!el || !match || !inView || reduce) return;

    const [, prefix, num, suffix] = match;
    const target = parseFloat(num);
    const decimals = num.includes(".") ? num.split(".")[1].length : 0;

    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <>
      <span ref={ref} data-count-up aria-hidden="true" className={className}>
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
