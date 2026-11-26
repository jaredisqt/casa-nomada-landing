"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { usePointerParallax } from "@/components/motion/usePointerParallax";
import { HeroCtas, SUBTITLE, TITLE } from "./shared";

/** Posición (%), ancho (vw), profundidad (cursor) y velocidad (scroll) de cada foto. */
const LAYERS = [
  { src: "/work-media/work-1.jpg", x: 58, y: 4, w: 15, depth: 1.4, speed: 1.3, r: -4 },
  { src: "/cases/715.jpg", x: 78, y: 12, w: 19, depth: 0.7, speed: 0.6, r: 3 },
  { src: "/work-media/work-5.jpg", x: 66, y: 46, w: 13, depth: 1.8, speed: 1.7, r: 5 },
  { src: "/cases/unilabor.jpg", x: 84, y: 58, w: 14, depth: 0.9, speed: 0.9, r: -3 },
  { src: "/work-media/work-4.jpg", x: 54, y: 70, w: 11, depth: 2.2, speed: 2.1, r: -6 },
  { src: "/work-media/work-6.jpg", x: 36, y: 74, w: 10, depth: 1.1, speed: 1.1, r: 4 },
  { src: "/nosotros.jpg", x: 45, y: 1, w: 9, depth: 0.5, speed: 0.5, r: 2 },
];

/**
 * E · Profundidad. Un collage de trabajo en capas: cada foto tiene su propia
 * profundidad, así que con el scroll suben a ritmos distintos y con el cursor
 * se desplazan más o menos (parallax). El texto es la capa más lenta.
 */
export function DepthHero() {
  const ref = useRef<HTMLElement>(null);
  usePointerParallax(ref);

  return (
    <section
      ref={ref}
      id="hero"
      className="lab-depth relative min-h-[calc(100svh-5.5rem)] overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0">
        {LAYERS.map((l, i) => (
          <div
            key={l.src}
            className="lab-depth-layer absolute"
            style={
              {
                left: `${l.x}%`,
                top: `${l.y}%`,
                width: `${l.w}vw`,
                zIndex: Math.round(l.depth * 10),
                "--speed": l.speed,
                "--i": i,
              } as CSSProperties
            }
          >
            <div className="hero-tilt" style={{ "--depth": l.depth } as CSSProperties}>
              <div
                className="lab-depth-card relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--bg-secondary)] shadow-2xl shadow-black/15"
                style={{ rotate: `${l.r}deg` }}
              >
                <Image src={l.src} alt="" fill sizes="20vw" className="object-cover" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="lab-depth-copy relative z-30 mx-auto flex min-h-[calc(100svh-5.5rem)] max-w-[96rem] flex-col justify-center px-4 pb-12 pt-6 sm:px-6 lg:px-10">
        <h1
          aria-label={TITLE}
          className="lab-rise font-bricolage text-[clamp(3rem,8vw,9rem)] font-extrabold leading-[0.88] tracking-[-0.05em]"
        >
          <span aria-hidden="true" className="block">Creatividad</span>
          <span aria-hidden="true" className="block">que transforma</span>
          <span aria-hidden="true" className="block text-[var(--accent)]">marcas.</span>
        </h1>
        <div className="lab-rise mt-8 max-w-md [animation-delay:200ms]">
          <p className="mb-6 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">{SUBTITLE}</p>
          <HeroCtas />
        </div>
      </div>
    </section>
  );
}
