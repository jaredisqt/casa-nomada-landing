"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

/** Tres videos verticales de clientes, uno junto a otro y a sangre. */
const REELS = [
  { src: "/cases/laut.mp4", start: 0.5 },
  { src: "/cases/madan.mp4", start: 14 },
  { src: "/work-media/work-3.mp4", start: 5 },
];

export default function ClientesHero() {
  const stripRef = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  // Con movimiento reducido o fuera de vista los videos se pausan.
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const videos = Array.from(strip.querySelectorAll("video"));
    if (reduce) {
      videos.forEach((video) => video.pause());
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        videos.forEach((video) => {
          if (entry.isIntersecting) video.play().catch(() => {});
          else if (!video.paused) video.pause();
        });
      },
      { rootMargin: "120px 0px" },
    );

    observer.observe(strip);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <section id="clientes-hero" className="cli-hero relative w-full overflow-clip">
      <div ref={stripRef} aria-hidden="true" className="cli-hero-strip">
        {REELS.map((reel) => (
          <div key={reel.src} className="cli-hero-reel">
            <video
              src={`${reel.src}#t=${reel.start}`}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              tabIndex={-1}
            />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="cli-hero-shade" />

      <div className="cli-hero-inner relative mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-10">
        <h1 className="cli-hero-title font-awesome-serif text-balance">
          Proyectos que dejan huella.
        </h1>
        <a href="#casos-destacados" className="cli-hero-cta">
          Ver los casos
        </a>
      </div>
    </section>
  );
}
