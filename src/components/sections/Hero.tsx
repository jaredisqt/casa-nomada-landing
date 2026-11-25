"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useRef, type CSSProperties } from "react";
import { ArrowDownRight, ArrowRight, Play, Sparkles } from "lucide-react";
import { m, type Variants } from "framer-motion";
import { Magnetic } from "@/components/motion/Magnetic";
import { usePointerParallax } from "@/components/motion/usePointerParallax";
import { useVariableProximity } from "@/components/motion/useVariableProximity";
import { TiltCard } from "@/components/motion/TiltCard";
import { RollingLabel } from "@/components/motion/RollingLabel";
import { LocalTime } from "@/components/motion/LocalTime";
import { ShowreelDialog, openShowreel } from "@/components/motion/ShowreelDialog";

const TITLE = "Creatividad que transforma marcas.";

const TITLE_LINES = [
  { text: "Creatividad", align: "lg:text-left lg:pl-[2%]", italic: false, accent: false },
  { text: "que transforma", align: "lg:text-center", italic: false, accent: false },
  { text: "marcas.", align: "lg:text-right lg:pr-[6%]", italic: true, accent: true },
] as const;

interface FanCard {
  id: string;
  src: string;
  index: string;
  tag: string;
  zClass: string;
  /** Abanico cerrado (scroll = 0) */
  from: { x: number; y: number; rotate: number; scale: number };
  /** Telón abierto (al terminar el pin) */
  to: { x: number; y: number; rotate: number };
  /** Multiplicador de la inclinación con el mouse */
  depth: number;
}

const FAN_CARDS: FanCard[] = [
  {
    id: "estrategia",
    src: "/work-media/work-1.jpg",
    index: "01",
    tag: "Estrategia",
    zClass: "z-10",
    from: { x: -178, y: 48, rotate: -10, scale: 0.9 },
    to: { x: -320, y: 18, rotate: -22 },
    depth: 1.35,
  },
  {
    id: "contenido",
    src: "/work-media/work-2.jpg",
    index: "02",
    tag: "Contenido",
    zClass: "z-20",
    from: { x: -96, y: 34, rotate: -4.5, scale: 0.95 },
    to: { x: -220, y: 8, rotate: -14 },
    depth: 0.9,
  },
  {
    id: "arte",
    src: "/work-media/work-5.jpg",
    index: "03",
    tag: "Dirección de Arte",
    zClass: "z-20",
    from: { x: 96, y: 34, rotate: 4.5, scale: 0.95 },
    to: { x: 220, y: 8, rotate: 14 },
    depth: 0.9,
  },
  {
    id: "identidad",
    src: "/work-media/work-6.jpg",
    index: "04",
    tag: "Identidad",
    zClass: "z-10",
    from: { x: 178, y: 48, rotate: 10, scale: 0.9 },
    to: { x: 320, y: 18, rotate: 22 },
    depth: 1.35,
  },
];

/* Ola: las cards centrales empiezan primero (stagger "from center") */
const WAVE_DELAYS = [0.3, 0, 0, 0.3];

const fanVars = (card: FanCard, i: number) =>
  ({
    "--fx0": `${card.from.x}%`,
    "--fy0": `${card.from.y}%`,
    "--fr0": `${card.from.rotate}deg`,
    "--fs0": card.from.scale,
    "--fx1": `${card.to.x}%`,
    "--fy1": `${card.to.y}%`,
    "--fr1": `${card.to.rotate}deg`,
    "--wave-delay": `${WAVE_DELAYS[i]}s`,
    "--wave-rot": i % 2 === 0 ? "1.5deg" : "-1.5deg",
    "--kb-delay": `${i * 0.8}s`,
  }) as CSSProperties;

/* ─── Entrada (Framer Motion) ─── */
const EASE = [0.22, 1, 0.36, 1] as const;

const headingVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.013, delayChildren: 0.1 } },
};

const charVariants: Variants = {
  hidden: { y: "115%", rotate: 3, opacity: 0 },
  visible: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 0.9, ease: EASE } },
};

const metaVariants: Variants = {
  hidden: { y: 16, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, delay: 0.55 + i * 0.07, ease: EASE },
  }),
};

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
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
        className="hero-pin-stage relative w-full flex flex-col justify-start pt-4 sm:pt-6 pb-12 md:pb-0 overflow-hidden"
      >
        {/* Resplandor que sigue al cursor */}
        <div className="hero-cursor-glow" aria-hidden="true" />
        {/* Glows de acento */}
        <div
          className="absolute top-[6%] right-[-8%] w-[520px] h-[520px] rounded-full bg-[var(--accent)]/[0.05] blur-[130px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-[36%] left-[-10%] w-[420px] h-[420px] rounded-full bg-[var(--accent)]/[0.04] blur-[110px] pointer-events-none"
          aria-hidden="true"
        />

        {/* Cintas orbitales que se dibujan */}
        <m.svg
          viewBox="0 0 1200 620"
          fill="none"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 0.7, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: EASE }}
          className="pointer-events-none absolute inset-x-0 top-4 w-full h-[430px] z-0"
        >
          <path
            d="M -60 420 C 260 80, 790 520, 1260 100"
            stroke="var(--accent)"
            strokeOpacity="0.16"
            strokeWidth="1.25"
            pathLength={1}
            className="svg-draw-path"
          />
          <path
            d="M 80 40 C 420 360, 860 -40, 1240 360"
            stroke="var(--text-primary)"
            strokeOpacity="0.07"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <ellipse
            cx="930"
            cy="195"
            rx="170"
            ry="64"
            transform="rotate(-16 930 195)"
            stroke="var(--accent)"
            strokeOpacity="0.2"
            strokeWidth="1.15"
            pathLength={1}
            className="svg-draw-path"
          />
        </m.svg>

        {/* Sello giratorio del estudio */}
        <m.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: EASE }}
          className="hidden lg:flex absolute top-14 right-[5%] xl:right-[7%] w-28 h-28 items-center justify-center pointer-events-none z-10"
        >
          <div className="absolute inset-0 rounded-full border border-dashed border-[var(--accent)]/25 animate-slow-spin-reverse" />
          <div className="absolute inset-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/55 backdrop-blur-xs" />
          <svg viewBox="0 0 160 160" className="w-full h-full animate-slow-spin">
            <defs>
              <path
                id="casa-nomada-seal-path"
                d="M 80,80 m -56,0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0"
              />
            </defs>
            <text
              fill="var(--text-primary)"
              fillOpacity="0.65"
              fontSize="9.5"
              fontWeight="600"
              letterSpacing="3.1px"
            >
              <textPath href="#casa-nomada-seal-path" startOffset="0%">
                CASA NÓMADA · DIRECCIÓN DE ARTE ·
              </textPath>
            </text>
          </svg>
          <svg viewBox="0 0 32 32" fill="none" className="absolute w-4 h-4 text-[var(--accent)]">
            <path
              d="M16 2V30M2 16H30M6.1 6.1L25.9 25.9M25.9 6.1L6.1 25.9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="16" cy="16" r="3" fill="var(--bg-primary)" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </m.div>

        {/* ─── Copy editorial (se eleva y desvanece al crecer el showreel) ─── */}
        <div className="hero-copy container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-20 pt-4 lg:pt-8">
          {/* Ubicación + hora local en vivo */}
          <m.p
            custom={-2}
            variants={metaVariants}
            initial="hidden"
            animate="visible"
            className="max-w-6xl mx-auto mb-5 lg:mb-6 lg:pl-[2%] flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.25em] text-[var(--text-muted)]"
          >
            <span className="relative flex w-2 h-2" aria-hidden="true">
              <span className="absolute inset-0 rounded-full bg-[var(--accent)] opacity-60 motion-safe:animate-ping" />
              <span className="relative w-2 h-2 rounded-full bg-[var(--accent)]" />
            </span>
            Villahermosa · Monterrey
            <span className="w-6 h-px bg-[var(--border)]" aria-hidden="true" />
            <LocalTime /> hrs
          </m.p>

          <m.h1
            aria-label={TITLE}
            variants={headingVariants}
            initial="hidden"
            animate="visible"
            className="font-bricolage font-extrabold text-[clamp(2.35rem,5.4vw,5.15rem)] tracking-[-0.04em] text-[var(--text-primary)] leading-[0.92] select-none max-w-6xl mx-auto"
          >
            {TITLE_LINES.map((line) => (
              <span
                key={line.text}
                aria-hidden="true"
                className={`block overflow-hidden py-[0.03em] ${line.align}`}
              >
                <span
                  className={`inline-block ${line.italic ? "italic font-light" : ""} ${
                    line.accent ? "text-[var(--accent)]" : ""
                  }`}
                  style={{ "--base-w": line.italic ? 300 : 800 } as CSSProperties}
                >
                  {line.text.split(" ").map((word, w, words) => (
                    <Fragment key={w}>
                      <span className="inline-block whitespace-nowrap">
                        {Array.from(word).map((char, c) => (
                          <m.span
                            key={c}
                            variants={charVariants}
                            data-hero-char
                            data-base-w={line.italic ? 300 : 800}
                            className="inline-block"
                          >
                            {char}
                          </m.span>
                        ))}
                      </span>
                      {/* el espacio va fuera del inline-block: dentro se colapsa */}
                      {w < words.length - 1 ? " " : null}
                    </Fragment>
                  ))}
                </span>
              </span>
            ))}
          </m.h1>

          <div className="mt-6 lg:mt-8 max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <m.p
              custom={0}
              variants={metaVariants}
              initial="hidden"
              animate="visible"
              className="text-sm sm:text-base lg:text-lg text-[var(--text-secondary)] leading-relaxed max-w-xl"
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
              className="flex flex-wrap items-center gap-3 flex-shrink-0"
            >
              <Magnetic className="inline-flex">
                <Link
                  href="/contacto"
                  className="inline-flex items-center justify-center gap-2.5 bg-[var(--accent)] text-white px-6 py-3 rounded-full text-sm font-medium hover:brightness-110 hover:shadow-lg hover:shadow-[var(--accent)]/20 active:scale-[0.97] transition-[filter,box-shadow,scale] duration-200 group"
                >
                  <RollingLabel>Iniciar proyecto</RollingLabel>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" aria-hidden="true" />
                </Link>
              </Magnetic>

              <Magnetic className="inline-flex" strength={0.2}>
                <Link
                  href="/clientes"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-[var(--text-primary)] border border-[var(--border)] bg-white/75 backdrop-blur-sm hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.97] transition-[color,border-color,scale] duration-200"
                >
                  <RollingLabel>Ver portafolio</RollingLabel>
                  <ArrowDownRight className="w-4 h-4 group-hover:rotate-[-45deg] transition-transform duration-300" aria-hidden="true" />
                </Link>
              </Magnetic>
            </m.div>
          </div>
        </div>

        {/* ─── Abanico de 4 cards + showreel central ─── */}
        <m.div
          initial={{ y: 56, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
          className="hero-deck relative mt-10 z-30 pointer-events-none flex items-center justify-center"
        >
          <div className="absolute inset-x-0 bottom-0 h-[340px] pointer-events-none" aria-hidden="true">
            {FAN_CARDS.map((card, i) => (
              <div
                key={card.id}
                data-hero-fan
                style={fanVars(card, i)}
                className={`hero-fan absolute bottom-0 left-0 right-0 mx-auto w-48 lg:w-56 xl:w-64 aspect-[4/5] pointer-events-auto ${card.zClass}`}
              >
                <div className="hero-wave w-full h-full">
                  <TiltCard
                    style={{ "--depth": card.depth } as CSSProperties}
                    className="hero-tilt relative w-full h-full rounded-3xl overflow-hidden border-2 border-white/90 bg-[var(--bg-secondary)] shadow-2xl shadow-black/15"
                  >
                    <Image
                      src={card.src}
                      alt=""
                      fill
                      sizes="260px"
                      loading="eager"
                      className="hero-ken-burns object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-[10px] font-mono text-white/90 border border-white/15">
                      /{card.index}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <span className="font-bricolage font-bold text-sm lg:text-base tracking-tight">
                        {card.tag}
                      </span>
                    </div>
                  </TiltCard>
                </div>
              </div>
            ))}
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl w-full flex items-center justify-center">
            <div
              data-hero-reel
              className="hero-reel relative z-30 w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-auto md:h-[min(74vh,600px)] rounded-3xl lg:rounded-[2.25rem] overflow-hidden border-2 border-white/95 bg-[var(--bg-secondary)] shadow-2xl shadow-black/25 pointer-events-auto"
            >
              <video
                src="/work-media/work-8.mp4"
                poster="/work-media/work-8.png"
                aria-label="Showreel de proyectos de Casa Nómada"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/10 pointer-events-none" />

              {/* Toda la superficie abre el showreel completo con sonido */}
              <button
                type="button"
                onClick={() => openShowreel(dialogRef.current)}
                aria-label="Ver showreel completo"
                aria-haspopup="dialog"
                data-cursor="Ver reel"
                className="group/reel absolute inset-0 z-10 grid place-items-center cursor-pointer focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-white"
              >
                <span className="grid place-items-center w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-white/90 text-[#1A1A1A] shadow-xl backdrop-blur-sm transition-[scale,background-color] duration-200 group-hover/reel:scale-110 group-hover/reel:bg-white group-active/reel:scale-95">
                  <Play className="w-6 h-6 lg:w-7 lg:h-7 translate-x-0.5 fill-current" aria-hidden="true" />
                </span>
              </button>

              {/* Badge visible con el abanico cerrado */}
              <div className="hero-reel-badge pointer-events-none absolute top-6 inset-x-0 mx-auto w-max items-center gap-2.5 px-5 py-2 rounded-full bg-black/65 backdrop-blur-md border border-white/25 text-white z-20 shadow-lg">
                <span className="w-2.5 h-2.5 rounded-full bg-[#6EE7B7] animate-pulse motion-reduce:animate-none" />
                <span className="font-bricolage font-bold text-xs uppercase tracking-[0.22em]">
                  Showreel · Casa Nómada
                </span>
              </div>

              {/* Caption que aparece con el showreel expandido */}
              <div className="hero-reel-caption pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white z-20">
                <div>
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-white/75 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                    Showreel · Dirección de Arte · Estrategia · Web
                  </span>
                  <p className="font-bricolage font-bold text-xl sm:text-2xl lg:text-3xl tracking-tight">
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
        </m.div>

        {/* Grid 2x2 (mobile, reduced motion o sin scroll-driven animations) */}
        <div className="hero-grid container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
          {FAN_CARDS.map((card) => (
            <div
              key={card.id}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]"
            >
              <Image src={card.src} alt={card.tag} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <span className="absolute bottom-2.5 left-3 font-bricolage font-bold text-xs text-white">
                {card.tag}
              </span>
            </div>
          ))}
        </div>
      </div>

      <ShowreelDialog
        ref={dialogRef}
        src="/work-media/work-8.mp4"
        poster="/work-media/work-8.png"
      />
    </section>
  );
}
