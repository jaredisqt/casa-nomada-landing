"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

/**
 * Pequeña píldora de video que se intercala en una frase, como un detalle.
 * Decorativa: muda, en bucle y quieta con movimiento reducido.
 */
export function VideoPill({ src, start = 0 }: { src: string; start?: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reduce) video.pause();
    else video.play().catch(() => {});
  }, [reduce]);

  return (
    <span aria-hidden="true" className="video-pill">
      <video ref={ref} src={`${src}#t=${start}`} autoPlay muted loop playsInline preload="metadata" tabIndex={-1} />
    </span>
  );
}
