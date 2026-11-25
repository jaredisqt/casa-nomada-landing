"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import { ArrowDownRight, ArrowRight, Play, Sparkles } from "lucide-react";
import { m, type Variants } from "framer-motion";
import { Magnetic } from "@/components/motion/Magnetic";
import { usePointerParallax } from "@/components/motion/usePointerParallax";
import { useVariableProximity } from "@/components/motion/useVariableProximity";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import { TiltCard } from "@/components/motion/TiltCard";
import { RollingLabel } from "@/components/motion/RollingLabel";
import { ShowreelDialog, openShowreel } from "@/components/motion/ShowreelDialog";

const TITLE = "Creatividad que transforma marcas.";

/** Dos líneas centradas; "marcas." en verde con una ruta trazada debajo (motivo nómada). */
const TITLE_LINES: { word: string; accent?: boolean }[][] = [
  [{ word: "Creatividad" }, { word: "que" }],
  [{ word: "transforma" }, { word: "marcas.", accent: true }],
];

interface GalleryCard {
  src: string;
  tag: string;
}

/* Fotos verticales de trabajo y casos. Cada fila se repite 3 veces para que la
   deriva (−33.3%) y el scroll (±15%) nunca muestren un hueco. */
const ROW_A: GalleryCard[] = [
  { src: "/work-media/work-1.jpg", tag: "Estrategia" },
  { src: "/cases/unilabor.jpg", tag: "Unilabor" },
  { src: "/work-media/work-5.jpg", tag: "Dirección de arte" },
  { src: "/work-media/work-4.jpg", tag: "Producción" },
  { src: "/cases/715.jpg", tag: "7:Quince" },
  { src: "/work-media/work-2.jpg", tag: "Contenido" },
];
const ROW_B: GalleryCard[] = [
  { src: "/work-media/work-6.jpg", tag: "Identidad" },
  { src: "/nosotros.jpg", tag: "Estudio" },
  { src: "/work-media/work-2.jpg", tag: "Contenido" },
  { src: "/cases/715.jpg", tag: "7:Quince" },
  { src: "/work-media/work-1.jpg", tag: "Estrategia" },
  { src: "/cases/unilabor.jpg", tag: "Unilabor" },
];

const COPIES = [0, 1, 2];

/** Giro de cada tarjeta, como fotos sueltas de una bitácora de viaje. */
const CARD_TILT = [-2.5, 1.8, -1.2, 2.6, -2, 1.1];

/* ─── Entrada (Framer Motion) ─── */
const EASE = [0.22, 1, 0.36, 1] as const;

const headingVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.016, delayChildren: 0.15 } },
};

const charVariants: Variants = {
  hidden: { y: "115%", rotate: 4, opacity: 0 },
  visible: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 0.95, ease: EASE } },
};

const metaVariants: Variants = {
  hidden: { y: 16, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, delay: 0.6 + i * 0.08, ease: EASE },
  }),
};

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduce = usePrefersReducedMotion();
  usePointerParallax(stageRef);
  useVariableProximity(stageRef);

  return (
    <section
      id="hero"
      data-theme-section="light"
      className="hero-pin relative w-full overflow-x-clip"
    >
      <div
        ref={stageRef}
        className="hero-pin-stage relative w-full flex flex-col pt-8 sm:pt-10 lg:pt-10 pb-14 md:pb-0 overflow-hidden"
      >
        {/* Resplandor que sigue al cursor */}
        <div className="hero-cursor-glow" aria-hidden="true" />

        {/* Glows de acento */}
        <div
          className="absolute top-[4%] left-1/2 -translate-x-1/2 w-[760px] h-[420px] rounded-full bg-[var(--accent)]/[0.06] blur-[140px] pointer-events-none"
          aria-hidden="true"
        />

        {/* Plano 0: palabra monumental en contorno, se hunde más lento que todo */}
        <div
          aria-hidden="true"
          className="hero-bg-word pointer-events-none absolute inset-x-0 top-[52%] text-center select-none z-0"
        >
          <span
            style={{ "--depth": -1.4 } as CSSProperties}
            className="hero-tilt hero-outline inline-block font-bricolage font-extrabold leading-none tracking-tighter text-[24vw]"
          >
            nómada
          </span>
        </div>

        {/* ─── Plano 1: copy centrado (retrocede al hacer scroll) ─── */}
        <div className="hero-copy container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-20 text-center">
          <m.h1
            aria-label={TITLE}
            variants={headingVariants}
            initial="hidden"
            animate="visible"
            className="font-bricolage font-extrabold text-[clamp(2.75rem,7vw,7.25rem)] tracking-[-0.045em] leading-[0.92] text-[var(--text-primary)] select-none"
          >
            {TITLE_LINES.map((line, l) => (
              <span key={l} aria-hidden="true" className="block overflow-hidden pb-[0.16em]">
                {line.map(({ word, accent }, w) => {
                  const base = 800;
                  return (
                    <Fragment key={word}>
                      <span
                        className={`inline-block whitespace-nowrap ${
                          accent ? "relative text-[var(--accent)]" : ""
                        }`}
                        style={{ "--base-w": base } as CSSProperties}
                      >
                        {accent ? <RouteMark /> : null}
                        {Array.from(word).map((char, c) => (
                          <m.span
                            key={c}
                            variants={charVariants}
                            data-hero-char
                            data-base-w={base}
                            className="inline-block"
                          >
                            {char}
                          </m.span>
                        ))}
                      </span>
                      {/* el espacio va fuera del inline-block: dentro se colapsa */}
                      {w < line.length - 1 ? " " : null}
                    </Fragment>
                  );
                })}
              </span>
            ))}
          </m.h1>

          <TravelStamp reduce={reduce} />

          <m.p
            custom={0}
            variants={metaVariants}
            initial="hidden"
            animate="visible"
            className="mt-5 lg:mt-6 text-base sm:text-lg lg:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto"
          >
            Una célula creativa basada en{" "}
            <span className="text-[var(--text-primary)] font-medium">Villahermosa y Monterrey</span>,
            estructurando marcas de hospitalidad y comercio premium.
          </m.p>

          <m.div
            custom={1}
            variants={metaVariants}
            initial="hidden"
            animate="visible"
            className="mt-6 lg:mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <Magnetic className="inline-flex">
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center gap-2.5 bg-[var(--accent)] text-white px-7 py-3.5 rounded-full text-sm font-medium hover:brightness-110 hover:shadow-lg hover:shadow-[var(--accent)]/25 active:scale-[0.97] transition-[filter,box-shadow,scale] duration-200 group"
              >
                <RollingLabel>Iniciar proyecto</RollingLabel>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" aria-hidden="true" />
              </Link>
            </Magnetic>

            <Magnetic className="inline-flex" strength={0.2}>
              <Link
                href="/clientes"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium text-[var(--text-primary)] border border-[var(--border)] bg-white/75 backdrop-blur-sm hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.97] transition-[color,border-color,scale] duration-200"
              >
                <RollingLabel>Ver portafolio</RollingLabel>
                <ArrowDownRight className="w-4 h-4 group-hover:rotate-[-45deg] transition-transform duration-300" aria-hidden="true" />
              </Link>
            </Magnetic>
          </m.div>
        </div>

        {/* ─── Plano 2: galería inclinada de trabajos (decorativa) ─── */}
        <m.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.85, ease: EASE }}
          className="hero-gallery-wrap hero-gallery relative z-10 mt-14 -mx-[22vw]"
          aria-hidden="true"
        >
          <div data-hero-gallery className="hero-gallery-move flex flex-col gap-4 lg:gap-5">
            {(["a", "b"] as const).map((row) => (
              <div key={row} data-row={row} data-hero-row={row} className="hero-row w-max">
                <div
                  className="hero-drift flex w-max gap-4 lg:gap-5"
                  {...(row === "b" ? { "data-reverse": "" } : {})}
                >
                  {COPIES.flatMap((copy) =>
                    (row === "a" ? ROW_A : ROW_B).map((card, i) => (
                      <div
                        key={`${copy}-${i}`}
                        className="flex-shrink-0"
                        style={{ rotate: `${CARD_TILT[i % CARD_TILT.length]}deg`, marginTop: i % 2 ? "1.75rem" : 0 }}
                      >
                        <TiltCard
                          max={8}
                          className="relative w-[clamp(9.5rem,17vw,16.5rem)] p-2 lg:p-2.5 pb-9 lg:pb-11 rounded-xl bg-[var(--bg-card,#fff)] border border-[var(--border)] shadow-xl shadow-black/10"
                        >
                          <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-[var(--bg-secondary)]">
                            <Image
                              src={card.src}
                              alt=""
                              fill
                              sizes="(max-width: 768px) 40vw, 17vw"
                              loading={copy === 0 ? "eager" : "lazy"}
                              className="object-cover"
                            />
                          </div>
                          <span className="absolute bottom-2.5 lg:bottom-3.5 inset-x-3 lg:inset-x-4 flex items-baseline justify-between gap-2 font-mono text-[10px] lg:text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                            <span className="truncate text-[var(--text-primary)]">{card.tag}</span>
                            <span>N°{String(i + 1).padStart(2, "0")}</span>
                          </span>
                        </TiltCard>
                      </div>
                    )),
                  )}
                </div>
              </div>
            ))}
          </div>
        </m.div>

        {/* ─── Plano 3: showreel que toma la pantalla ─── */}
        <div className="hero-reel-wrap relative z-30 mt-12 px-4 sm:px-6 lg:px-8">
          <div
            data-hero-reel
            className="hero-reel relative w-full max-w-6xl mx-auto aspect-[16/10] sm:aspect-video rounded-3xl lg:rounded-[2.25rem] overflow-hidden bg-[#1A1A1A] shadow-2xl shadow-black/30"
          >
            <HeroReelVideo reduce={reduce} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/10 pointer-events-none" />

            {/* Toda la superficie abre el showreel completo con sonido */}
            <button
              type="button"
              onClick={() => openShowreel(dialogRef.current)}
              aria-label="Ver showreel completo"
              aria-haspopup="dialog"
              data-cursor="Ver reel"
              className="group/reel absolute inset-0 z-10 grid place-items-center cursor-pointer focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-white"
            >
              <span className="grid place-items-center w-16 h-16 lg:w-24 lg:h-24 rounded-full bg-white/90 text-[#1A1A1A] shadow-xl backdrop-blur-sm transition-[scale,background-color] duration-200 group-hover/reel:scale-110 group-hover/reel:bg-white group-active/reel:scale-95">
                <Play className="w-6 h-6 lg:w-8 lg:h-8 translate-x-0.5 fill-current" aria-hidden="true" />
              </span>
            </button>

            {/* Caption que aparece con el showreel a pantalla completa */}
            <div className="hero-reel-caption pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white z-20">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-white/75 mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                  Showreel · Casa Nómada
                </span>
                <p className="font-bricolage font-bold text-2xl sm:text-3xl lg:text-5xl tracking-tight max-w-3xl">
                  Ecosistemas visuales para marcas que{" "}
                  <span className="italic font-light">lideran.</span>
                </p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {["Branding", "Contenido", "Ads", "Web"].map((pill) => (
                  <span
                    key={pill}
                    className="text-[11px] uppercase tracking-[0.18em] px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ShowreelDialog ref={dialogRef} src="/work-media/work-8.mp4" poster="/work-media/work-8.png" />
    </section>
  );
}

/** Ruta punteada que se traza bajo "marcas." y termina en un punto de destino. */
function RouteMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 40"
      preserveAspectRatio="none"
      className="hero-route absolute left-[2%] -bottom-[0.14em] w-[96%] h-[0.32em] overflow-visible pointer-events-none"
    >
      <path
        pathLength={1}
        d="M4 26 C 60 6, 110 38, 165 20 S 250 4, 286 18"
        fill="none"
        stroke="currentColor"
        strokeWidth={5}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <circle className="hero-route-dot" cx="286" cy="18" r="6" fill="currentColor" />
    </svg>
  );
}

/**
 * Sello circular que gira junto al titular: texto en círculo y un clip en el
 * centro. Decorativo; con reduced motion no gira y muestra una foto fija.
 */
function TravelStamp({ reduce }: { reduce: boolean }) {
  return (
    <m.div
      aria-hidden="true"
      initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
      className="hidden sm:block absolute right-[3%] lg:right-[6%] top-[-0.5rem] lg:top-0 w-24 h-24 lg:w-32 lg:h-32 pointer-events-none"
    >
      <svg viewBox="0 0 120 120" className="hero-stamp-ring absolute inset-0 w-full h-full text-[var(--text-primary)]">
        <defs>
          <path id="hero-stamp-circle" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" strokeOpacity="0.18" />
        <text className="font-mono" fontSize="9.5" letterSpacing="3.2" fill="currentColor">
          <textPath href="#hero-stamp-circle">CASA NÓMADA · CÉLULA CREATIVA · MX ·</textPath>
        </text>
      </svg>
      <span className="absolute inset-[27%] rounded-full overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]">
        {reduce ? (
          <Image src="/nosotros.jpg" alt="" fill sizes="64px" className="object-cover" />
        ) : (
          <video
            src="/cases/laut.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
      </span>
    </m.div>
  );
}

/**
 * Video del showreel en el hero. Pesa ~18 MB, así que no se descarga al cargar:
 * empieza cuando está en pantalla y el visitante ya bajó un tercio de pantalla
 * (en desktop el reel aún es invisible arriba del todo). Se pausa fuera de vista.
 * Con reduced motion solo muestra el póster; el botón abre el video completo.
 */
function HeroReelVideo({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    let visible = false;

    const sync = () => {
      if (visible && window.scrollY > window.innerHeight * 0.3) {
        video.play().catch(() => {});
      } else if (!video.paused) {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    window.addEventListener("scroll", sync, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
    };
  }, [reduce]);

  return (
    <video
      ref={ref}
      src="/work-media/work-8.mp4"
      poster="/work-media/work-8.png"
      aria-label="Showreel de proyectos de Casa Nómada"
      loop
      muted
      playsInline
      preload="none"
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}
