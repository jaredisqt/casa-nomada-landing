"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

/**
 * Pequeña píldora de video que se intercala en una frase, como un detalle.
 * Decorativa: muda, en bucle, pausada fuera de vista y quieta con movimiento reducido.
 */
export function VideoPill({ src, start = 0 }: { src: string; start?: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reduce) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else if (!video.paused) video.pause();
      },
      { rootMargin: "150px 0px" },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <span aria-hidden="true" className="video-pill">
      <video ref={ref} src={`${src}#t=${start}`} muted loop playsInline preload="none" tabIndex={-1} />
    </span>
  );
}
