"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { ArrowDown } from "lucide-react";
import { usePointerParallax } from "@/components/motion/usePointerParallax";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import { HeroCtas, SUBTITLE, TITLE } from "./shared";

/** Distancia (px) que recorre la cámara hasta que la ventana llena la pantalla. */
const TRAVEL = 5600;
/** Porcentaje del scroll fijado que dura el recorrido; el resto es la llegada. */
const TRAVEL_SHARE = 86;

/** % del scroll en el que la cámara ha avanzado `distance` px. */
const at = (distance: number) =>
  +Math.max(0, (distance / TRAVEL) * TRAVEL_SHARE).toFixed(2);

/**
 * Desplazamiento respecto al centro (x en vw, y en svh) y profundidad z (px).
 * Cuanto más lejos, más afuera: así ninguna foto se proyecta sobre la ventana.
 */
const PHOTOS = [
  { src: "/work-media/work-5.jpg", x: 32, y: -21, z: 300, depth: 1.6 },
  { src: "/work-media/work-2.jpg", x: -32, y: 0, z: 1050, depth: 1.2 },
  { src: "/cases/715.jpg", x: 34, y: 6, z: 1500, depth: 1 },
  { src: "/work-media/work-6.jpg", x: -35, y: -32, z: 2050, depth: 0.8 },
  { src: "/work-media/work-4.jpg", x: 39, y: -32, z: 2600, depth: 0.7 },
  { src: "/work-media/work-1.jpg", x: -43, y: 28, z: 3150, depth: 0.6 },
  { src: "/cases/unilabor.jpg", x: 48, y: 26, z: 3750, depth: 0.5 },
  { src: "/nosotros.jpg", x: -53, y: -20, z: 4350, depth: 0.4 },
];

/** Servicios que se atraviesan en el camino (decorativos), por encima (-1) o por debajo (1) de la ventana. */
const WORDS = [
  { text: "Branding", side: -1, z: 1900 },
  { text: "Contenido", side: 1, z: 2900 },
  { text: "Ads", side: -1, z: 3900 },
  { text: "Web", side: 1, z: 4800 },
];

const PANES = ["/work-media/work-3.mp4", "/cases/laut.mp4"];

/**
 * F · Viaje. Un espacio 3D real (perspective + translateZ): al fondo hay una
 * ventana encendida y el scroll mueve la cámara hacia ella. El titular, las
 * fotos y los servicios pasan a los lados hasta que la ventana llena la pantalla.
 * Sin scroll-driven animations o con reduced motion se ve el primer cuadro, fijo.
 */
export function JourneyHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  usePointerParallax(ref);

  return (
    <section
      ref={ref}
      id="hero"
      className="lab-trip relative"
      style={{ "--travel": `${TRAVEL}px`, "--arrive": TRAVEL_SHARE } as CSSProperties}
    >
      <div className="lab-trip-stage relative h-[calc(100svh-5.5rem)] min-h-[34rem] overflow-hidden">
        <div className="lab-trip-world absolute inset-0">
          {/* Destino: una ventana de dos hojas, del tamaño exacto del escenario */}
          <div aria-hidden="true" className="lab-trip-window absolute inset-0 grid grid-cols-2 gap-1 bg-[#1A1A1A]">
            {reduce ? (
              <Image src="/nosotros.jpg" alt="" fill sizes="30vw" className="object-cover" />
            ) : (
              PANES.map((src) => (
                <video
                  key={src}
                  src={src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full min-h-0 w-full object-cover"
                />
              ))
            )}
          </div>

          {/* Sin video, la última foto pasa a ser la ventana: no se repite */}
          {(reduce ? PHOTOS.slice(0, -1) : PHOTOS).map((p) => (
            <div
              key={p.src}
              aria-hidden="true"
              className="lab-trip-photo absolute left-1/2 top-1/2"
              style={
                {
                  "--x": `${p.x}vw`,
                  "--side": Math.sign(p.x),
                  "--y": `${p.y}svh`,
                  "--z": `${-p.z}px`,
                  "--fog": +Math.max(0.3, 1 - p.z / 5000).toFixed(2),
                  "--out": at(p.z + 850),
                } as CSSProperties
              }
            >
              <div className="hero-tilt" style={{ "--depth": p.depth } as CSSProperties}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--bg-secondary)]">
                  <Image
                    src={p.src}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 80vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          ))}

          {WORDS.map((w) => (
            <p
              key={w.text}
              aria-hidden="true"
              className="lab-trip-word absolute inset-0 place-items-center font-bricolage text-[18vw] font-extrabold tracking-[-0.06em] md:text-[10vw]"
              style={
                {
                  "--side": w.side,
                  "--z": `${-w.z}px`,
                  "--in": at(w.z - 2200),
                  "--out": at(w.z - 350),
                } as CSSProperties
              }
            >
              {w.text}
            </p>
          ))}

          <h1
            aria-label={TITLE}
            className="lab-trip-title pointer-events-none absolute inset-0 px-4 pt-6 font-bricolage text-[clamp(2.75rem,8.4vw,9.5rem)] font-extrabold leading-[0.88] tracking-[-0.05em] sm:px-6 lg:px-10"
            style={{ "--out": at(600) } as CSSProperties}
          >
            <span aria-hidden="true" className="block">
              Creatividad <span className="max-md:block">que</span>
            </span>
            <span
              aria-hidden="true"
              className="block md:absolute md:bottom-8 md:right-6 md:text-right lg:right-10"
            >
              transforma <span className="block text-[var(--accent)]">marcas.</span>
            </span>
          </h1>
        </div>

        <div className="lab-trip-meta absolute bottom-0 left-0 z-10 max-w-md px-4 pb-8 sm:px-6 lg:px-10">
          <p className="mb-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">{SUBTITLE}</p>
          <HeroCtas />
        </div>

        <p
          aria-hidden="true"
          className="lab-trip-hint absolute left-1/2 top-[calc(50%+6.5rem)] z-10 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-primary)]"
        >
          Baja para entrar <ArrowDown className="h-3.5 w-3.5" />
        </p>

        <p
          aria-hidden="true"
          className="lab-trip-arrival absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/75 to-transparent p-6 pt-32 font-bricolage text-5xl font-extrabold tracking-[-0.04em] text-white sm:p-10 sm:pt-40 lg:text-8xl"
        >
          Estás en casa.
        </p>
      </div>
    </section>
  );
}
