"use client";

import { useRef, useState, useEffect, type ComponentPropsWithoutRef } from "react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

interface LazyVideoProps extends Omit<ComponentPropsWithoutRef<"video">, "src"> {
  src: string;
  poster?: string;
  threshold?: number;
  rootMargin?: string;
}

export default function LazyVideo({
  src,
  poster,
  threshold = 0.05,
  rootMargin = "200px 0px",
  className,
  ...videoProps
}: LazyVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = usePrefersReducedMotion();
  const [hasEntered, setHasEntered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsVisible(visible);
        if (visible) setHasEntered(true);
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isVisible && !reduce) {
      video.play().catch(() => {});
    } else if (!video.paused) {
      video.pause();
    }
  }, [isVisible, hasEntered, reduce]);

  return (
    <div ref={containerRef} className={className}>
      {hasEntered ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
          {...videoProps}
        />
      ) : (
        <div
          className="w-full h-full bg-[var(--bg-secondary)]"
          style={
            poster
              ? {
                  backgroundImage: `url(${poster})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
        />
      )}
    </div>
  );
}
