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
import "./hero.css";

const TITLE = "Creatividad que transforma marcas.";

/** Dos líneas alineadas a la izquierda; "marcas." en el verde de la marca. */
const TITLE_LINES: { word: string; accent?: boolean }[][] = [
  [{ word: "Creatividad" }, { word: "que" }],
  [{ word: "transforma" }, { word: "marcas.", accent: true }],
];

/** Clips que se ven a través de las letras de "nómada" (uno por cada dos letras). */
const WORD_CLIPS = [
  { video: "/work-media/work-3.mp4", still: "/work-media/work-1.jpg" },
  { video: "/cases/laut.mp4", still: "/work-media/work-5.jpg" },
  { video: "/work-media/work-7.mp4", still: "/work-media/work-6.jpg" },
];

interface GalleryCard {
  src: string;
  tag: string;
  /** Formato horizontal (4:3); por defecto vertical (4:5). */
  wide?: boolean;
}

/* Cada fila se repite 3 veces para que la deriva (−33.3%) y el desplazamiento
   con el scroll nunca muestren un hueco. Formatos mezclados a propósito. */
const ROW_A: GalleryCard[] = [
  { src: "/work-media/work-1.jpg", tag: "Estrategia" },
  { src: "/cases/unilabor.jpg", tag: "Unilabor", wide: true },
  { src: "/work-media/work-5.jpg", tag: "Dirección de arte" },
  { src: "/work-media/work-4.jpg", tag: "Producción", wide: true },
  { src: "/cases/715.jpg", tag: "7:Quince" },
  { src: "/work-media/work-2.jpg", tag: "Contenido", wide: true },
];
const ROW_B: GalleryCard[] = [
  { src: "/work-media/work-6.jpg", tag: "Identidad", wide: true },
  { src: "/nosotros.jpg", tag: "Estudio" },
  { src: "/work-media/work-2.jpg", tag: "Contenido" },
  { src: "/cases/715.jpg", tag: "7:Quince", wide: true },
  { src: "/work-media/work-1.jpg", tag: "Estrategia" },
  { src: "/cases/unilabor.jpg", tag: "Unilabor", wide: true },
];

const COPIES = [0, 1, 2];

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
    transition: { duration: 0.6, delay: 0.55 + i * 0.08, ease: EASE },
  }),
};

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduce = usePrefersReducedMotion();
  usePointerParallax(stageRef);
  useVariableProximity(stageRef);

  return (
    <section id="hero" data-theme-section="light" className="relative w-full overflow-x-clip">
      {/* ─── 1. Apertura: titular editorial + "nómada" con video en las letras ─── */}
      <div
        ref={stageRef}
        className="relative flex min-h-[calc(100svh-5.5rem)] flex-col pt-6 sm:pt-8"
      >
        <div className="hero-intro container mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-10">
          <m.div
            custom={0}
            variants={metaVariants}
            initial="hidden"
            animate="visible"
            className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]"
          >
            <span>Estudio creativo</span>
            <span className="hidden md:inline">Branding — Contenido — Ads — Web</span>
            <span className="inline-flex items-center gap-1.5">
              Desliza <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </m.div>

          <div className="mt-8 lg:mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
            <m.h1
              aria-label={TITLE}
              variants={headingVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-8 font-bricolage font-extrabold text-[clamp(2.75rem,6.4vw,7rem)] tracking-[-0.045em] leading-[0.92] text-[var(--text-primary)] select-none"
            >
              {TITLE_LINES.map((line, l) => (
                <span key={l} aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
                  {line.map(({ word, accent }, w) => (
                    <Fragment key={word}>
                      <span
                        className={`inline-block whitespace-nowrap ${accent ? "text-[var(--accent)]" : ""}`}
                      >
                        {Array.from(word).map((char, c) => (
                          <m.span
                            key={c}
                            variants={charVariants}
                            data-hero-char
                            data-base-w={800}
                            className="inline-block"
                          >
                            {char}
                          </m.span>
                        ))}
                      </span>
                      {/* el espacio va fuera del inline-block: dentro se colapsa */}
                      {w < line.length - 1 ? " " : null}
                    </Fragment>
                  ))}
                </span>
              ))}
            </m.h1>

            <div className="lg:col-span-4 lg:pb-3">
              <m.p
                custom={1}
                variants={metaVariants}
                initial="hidden"
                animate="visible"
                className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-md"
              >
                Una célula creativa basada en{" "}
                <span className="text-[var(--text-primary)] font-medium">Villahermosa y Monterrey</span>,
                estructurando marcas de hospitalidad y comercio premium.
              </m.p>

              <m.div
                custom={2}
                variants={metaVariants}
                initial="hidden"
                animate="visible"
                className="mt-6 flex flex-wrap items-center gap-3"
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
          </div>
        </div>

        <VideoWord reduce={reduce} />
      </div>

      {/* ─── 2. Marquees de trabajo (decorativos) ─── */}
      <div className="hero-gallery relative pt-16 lg:pt-24" aria-hidden="true">
        <div data-hero-gallery className="flex flex-col gap-6 lg:gap-8">
          {(["a", "b"] as const).map((row) => (
            <div key={row} data-row={row} data-hero-row={row} className="hero-row w-max">
              <div
                className="hero-drift flex w-max items-start gap-4 lg:gap-6"
                {...(row === "b" ? { "data-reverse": "" } : {})}
              >
                {COPIES.flatMap((copy) =>
                  (row === "a" ? ROW_A : ROW_B).map((card, i) => (
                    <figure key={`${copy}-${i}`} className="flex-shrink-0">
                      <TiltCard
                        max={6}
                        className="relative h-[clamp(10rem,19vw,18rem)] rounded-2xl overflow-hidden bg-[var(--bg-secondary)]"
                        style={{ aspectRatio: card.wide ? "4 / 3" : "4 / 5" }}
                      >
                        <Image
                          src={card.src}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 50vw, 26vw"
                          loading={copy === 0 ? "eager" : "lazy"}
                          className="object-cover"
                        />
                      </TiltCard>
                      <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 font-mono text-[10px] lg:text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                        <span className="text-[var(--text-primary)]">{card.tag}</span>
                        <span>({String(i + 1).padStart(2, "0")})</span>
                      </figcaption>
                    </figure>
                  )),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── 3. Showreel: se abre a pantalla completa al llegar ─── */}
      <div className="pt-16 lg:pt-24">
        <div className="container mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-10 mb-5 flex items-end justify-between gap-4">
          <p className="font-bricolage font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.04em] text-[var(--text-primary)]">
            Showreel
          </p>
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            Casa Nómada — Selección de trabajo
          </p>
        </div>

        <div
          data-hero-reel
          className="hero-reel relative mx-4 sm:mx-6 lg:mx-10 aspect-[16/10] sm:aspect-video rounded-3xl overflow-hidden bg-[#1A1A1A]"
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

          <div className="hero-reel-caption pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white z-20">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-white/75 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                Showreel · Casa Nómada
              </span>
              <p className="font-bricolage font-bold text-2xl sm:text-3xl lg:text-5xl tracking-tight max-w-3xl">
                Ecosistemas visuales para marcas que lideran.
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

      <ShowreelDialog ref={dialogRef} src="/work-media/work-8.mp4" poster="/work-media/work-8.png" />
    </section>
  );
}

/**
 * "nómada" monumental con video dentro de las letras. El texto es negro sobre
 * el fondo claro de la apertura y los clips se mezclan encima con `lighten`:
 * donde hay letra (negro) se ve el video; donde hay fondo, el fondo gana. Es una
 * máscara sin SVG, robusta en todos los navegadores. El fondo va en la propia
 * palabra (`isolate`): el clip-path de la entrada crea un grupo aislado y la
 * mezcla no vería el fondo de la página. Sus bordes se desvanecen en CSS para
 * que no se note la caja. Decorativo.
 * Con reduced motion se usan fotos fijas en lugar de video.
 */
function VideoWord({ reduce }: { reduce: boolean }) {
  return (
    <m.div
      aria-hidden="true"
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)", transitionEnd: { clipPath: "none" } }}
      transition={{ duration: 1.3, delay: 0.35, ease: EASE }}
      className="hero-word-wrap mt-auto pt-10 lg:pt-6"
    >
      <div
        data-hero-word
        style={{ "--depth": 0.35 } as CSSProperties}
        className="hero-word hero-tilt relative isolate select-none bg-[var(--bg-primary)]"
      >
        <span className="block text-center font-bricolage font-extrabold text-black text-[25vw] leading-[0.86] tracking-[-0.06em] pt-[0.06em] pb-[0.02em]">
          nómada
        </span>
        <div className="hero-word-media absolute inset-0 grid grid-cols-3 mix-blend-lighten pointer-events-none">
          {WORD_CLIPS.map((clip) => (
            <div key={clip.video} className="relative overflow-hidden">
              {reduce ? (
                <Image src={clip.still} alt="" fill sizes="34vw" className="object-cover" />
              ) : (
                <video
                  src={clip.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="hero-word-video absolute inset-0 w-full h-full object-cover"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </m.div>
  );
}

/**
 * Video del showreel. Pesa ~18 MB, así que no se descarga al cargar: empieza
 * cuando al menos una cuarta parte está en pantalla y se pausa fuera de vista.
 * Con reduced motion solo muestra el póster; el botón abre el video completo.
 */
function HeroReelVideo({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else if (!video.paused) video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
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
