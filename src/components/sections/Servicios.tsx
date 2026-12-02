"use client";

import { Fragment, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { m, useScroll, useTransform, type Variants } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Code,
  Lightbulb,
  PenTool,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { SERVICES_DISCIPLINES, type ServiceDiscipline } from "@/data/services";
import { CountUp } from "@/components/motion/CountUp";
import { Magnetic } from "@/components/motion/Magnetic";
import { ScrollWordReveal } from "@/components/motion/ScrollWordReveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { usePointerParallax } from "@/components/motion/usePointerParallax";
import { useVariableProximity } from "@/components/motion/useVariableProximity";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import LazyVideo from "@/components/ui/LazyVideo";

const ICONS: Record<ServiceDiscipline["iconName"], LucideIcon> = {
  lightbulb: Lightbulb,
  pentool: PenTool,
  camera: Camera,
  trending: TrendingUp,
  code: Code,
};

const HERO_LINES: { word: string; accent?: boolean }[][] = [
  [{ word: "Sistemas" }, { word: "que" }],
  [{ word: "elevan" }, { word: "marcas.", accent: true }],
];

const EASE = [0.22, 1, 0.36, 1] as const;

const headingVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.016, delayChildren: 0.08 } },
};

const charVariants: Variants = {
  hidden: { y: "115%", rotate: 3, opacity: 0 },
  visible: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 0.85, ease: EASE } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

const processGridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const processCardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Servicios() {
  const [activeIndex, setActiveIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();

  usePointerParallax(heroRef);
  useVariableProximity(heroRef);

  const handleJumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div className="w-full">
      {/* ─── 1. HERO + ABANICO VISUAL ANIMADO DE LAS 5 DISCIPLINAS ─── */}
      <section
        ref={heroRef}
        id="servicios-hero"
        className="relative w-full pt-6 sm:pt-10 lg:pt-12 pb-20 lg:pb-28 border-b border-[var(--border)] overflow-x-clip"
      >
        <div className="hero-cursor-glow" aria-hidden="true" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          {/* Barra editorial superior alineada al lenguaje de Inicio */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-10 lg:mb-14 border-b border-[var(--border)] text-[11px] font-mono uppercase tracking-[0.22em] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-2.5 text-[var(--text-primary)] font-medium">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              Nuestras disciplinas
            </span>
            <span className="hidden sm:inline">Villahermosa · Monterrey</span>
            <span>(01) — 5 áreas integradas</span>
          </div>

          {/* Encabezado balanceado en dos columnas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 lg:mb-16">
            <div className="lg:col-span-7">
              <m.h1
                aria-label="Sistemas que elevan marcas."
                variants={headingVariants}
                initial="hidden"
                animate="visible"
                className="font-bricolage font-extrabold text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] tracking-tight leading-[0.94] text-[var(--text-primary)] select-none"
              >
                {HERO_LINES.map((line, l) => (
                  <span key={l} aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
                    {line.map(({ word, accent }, w) => {
                      const base = accent ? 300 : 800;
                      return (
                        <Fragment key={word}>
                          <span
                            className={`inline-block whitespace-nowrap ${
                              accent ? "italic font-light text-[var(--accent)]" : ""
                            }`}
                            style={{ "--base-w": base } as CSSProperties}
                          >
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
                          {w < line.length - 1 ? " " : null}
                        </Fragment>
                      );
                    })}
                  </span>
                ))}
              </m.h1>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                No vendemos entregables aislados; diseñamos ecosistemas vivos de estrategia,
                identidad, contenido audiovisual, pauta y tecnología para marcas que buscan liderar
                su categoría.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {SERVICES_DISCIPLINES.map((srv, idx) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      handleJumpTo(srv.id);
                    }}
                    style={
                      activeIndex === idx
                        ? { backgroundColor: srv.palette.cardBg, color: "#FAF8F5", borderColor: srv.palette.cardBg }
                        : { backgroundColor: srv.palette.softBg, color: srv.palette.badgeText, borderColor: "transparent" }
                    }
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-300 hover:scale-[1.03] cursor-pointer"
                  >
                    {srv.number} · {srv.shortLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Galería acordeón colorida y animada para los 5 servicios */}
          <div
            aria-label="Vista rápida interactiva de los 5 servicios"
            className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-4 lg:h-[460px]"
          >
            {SERVICES_DISCIPLINES.map((service, idx) => {
              const Icon = ICONS[service.iconName];
              const isActive = activeIndex === idx;

              return (
                <m.div
                  key={service.id}
                  initial={reduce ? false : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.07, ease: EASE }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  style={{ backgroundColor: service.palette.cardBg }}
                  className={`group relative min-h-[280px] sm:min-h-[310px] lg:min-h-0 rounded-3xl overflow-hidden border border-black/10 shadow-lg transition-[flex] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? "lg:flex-[2.5]" : "lg:flex-1"
                  } ${idx === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`}
                >
                  <button
                    type="button"
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => {
                      setActiveIndex(idx);
                      handleJumpTo(service.id);
                    }}
                    data-cursor="Explorar"
                    className="relative w-full h-full p-6 sm:p-7 flex flex-col justify-between text-left text-white cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                  >
                    {/* Fotografía de fondo con zoom suave */}
                    <Image
                      src={service.heroMedia}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 35vw"
                      priority={idx < 2}
                      className={`object-cover transition-all duration-700 ${
                        isActive
                          ? "scale-105 opacity-60"
                          : "scale-100 opacity-35 group-hover:scale-105 group-hover:opacity-55"
                      }`}
                    />

                    {/* Tinte cromático editorial propio de cada servicio */}
                    <div
                      aria-hidden="true"
                      style={{
                        background: `linear-gradient(180deg, ${service.palette.cardBg}99 0%, ${service.palette.cardBg}CC 52%, ${service.palette.cardBg}F5 100%)`,
                      }}
                      className="absolute inset-0 transition-opacity duration-500"
                    />

                    {/* Fila superior: Número + Icono */}
                    <div className="relative z-10 w-full flex items-center justify-between gap-3">
                      <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-mono tracking-[0.18em] text-white border border-white/20">
                        /{service.number}
                      </span>
                      <span className="w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                        <Icon className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                    </div>

                    {/* Contenido inferior adaptable */}
                    <div className="relative z-10 w-full mt-auto pt-10">
                      <span
                        style={{
                          backgroundColor: service.palette.badgeBg,
                          color: service.palette.badgeText,
                        }}
                        className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.14em] mb-3"
                      >
                        {service.shortLabel}
                      </span>

                      <h2 className="font-bricolage font-extrabold text-2xl sm:text-3xl tracking-tight leading-tight text-white">
                        {service.title}
                      </h2>

                      <p
                        className={`text-sm text-white/85 leading-relaxed mt-2 transition-all duration-300 ${
                          isActive ? "lg:opacity-100 lg:max-h-24" : "lg:opacity-0 lg:max-h-0 lg:overflow-hidden"
                        }`}
                      >
                        {service.tagline}
                      </p>

                      <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-white/90">
                          {service.outcomes[0].value} · {service.outcomes[0].label}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-white text-[#1A1A1A] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                          <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                </m.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Anclas de compatibilidad si un enlace apunta a IDs alternativos */}
      <div id="estrategias" className="sr-only" aria-hidden="true" />
      <div id="marketing" className="sr-only" aria-hidden="true" />
      <div id="sitios" className="sr-only" aria-hidden="true" />

      {/* ─── 2. CAPÍTULOS VISUALES Y ANIMADOS DE LOS 5 SERVICIOS ─── */}
      <div>
        {SERVICES_DISCIPLINES.map((service, idx) => (
          <ServiceChapter key={service.id} service={service} reversed={idx % 2 === 1} />
        ))}
      </div>

      {/* ─── 3. METODOLOGÍA INTEGRAL (SUPERFICIE INK) ─── */}
      <section className="surface-ink py-24 lg:py-32 relative overflow-clip">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-14 lg:mb-20">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-muted)] mb-4">
                <span className="w-6 h-px bg-[var(--text-muted)]" />
                Cómo operamos
              </span>
              <h2 className="font-bricolage font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02]">
                Una sola célula creativa.{" "}
                <span className="slide-in-x inline-block text-[var(--text-muted)] italic font-light">
                  Cero fricción entre agencias.
                </span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-base lg:text-lg text-[var(--text-secondary)] leading-relaxed">
              Cuando estrategia, identidad, contenido, pauta y web viven bajo la misma dirección
              creativa, tu marca avanza más rápido y mantiene coherencia absoluta en cada punto de
              contacto.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                num: "01",
                title: "Inmersión de Negocio",
                accent: "#475C4D",
                body: "Nos integramos con fundadores y equipos clave para entender márgenes, ticket promedio, estacionalidad y objetivos comerciales reales.",
              },
              {
                num: "02",
                title: "Dirección de Arte Unificada",
                accent: "#8E462E",
                body: "El mismo criterio estético rige tu logotipo, tu sesión gastronómica, tus anuncios en Meta y la interfaz de tu sitio web.",
              },
              {
                num: "03",
                title: "Iteración con Datos",
                accent: "#334E61",
                body: "Medimos alcance, interacción y conversión continuamente para refinar mensajes y escalar lo que genera retorno.",
              },
            ].map((pillar) => (
              <div
                key={pillar.num}
                className="rounded-3xl border border-[var(--border)] bg-[var(--bg-secondary)] p-8 lg:p-10 flex flex-col justify-between gap-8 hover:border-white/30 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                    /{pillar.num}
                  </span>
                  <span
                    style={{ backgroundColor: pillar.accent }}
                    className="w-3 h-3 rounded-full"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-bricolage font-bold text-2xl text-[var(--text-primary)] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {pillar.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. CIERRE EDITORIAL ─── */}
      <section className="py-24 lg:py-32 border-t border-[var(--border)] relative overflow-clip">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center relative z-10">
          <p
            aria-hidden="true"
            className="scale-in-view pointer-events-none select-none font-bricolage font-extrabold leading-[0.9] tracking-tighter text-5xl sm:text-7xl lg:text-8xl text-[var(--text-primary)] mb-6"
          >
            Construyamos<span className="text-[var(--accent)]">.</span>
          </p>
          <p className="text-base sm:text-lg lg:text-xl text-[var(--text-secondary)] max-w-xl mx-auto mb-10 leading-relaxed">
            Cuéntanos en qué etapa está tu marca y diseñemos el alcance ideal — por proyecto
            específico o como célula creativa mensual.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Magnetic className="inline-flex">
              <Link
                href="/contacto"
                data-cursor="Iniciar"
                className="inline-flex items-center justify-center gap-2.5 bg-[var(--accent)] text-white px-8 py-4 rounded-full text-sm sm:text-base font-semibold hover:brightness-110 hover:shadow-lg hover:shadow-[var(--accent)]/25 active:scale-[0.97] transition-all duration-200 group"
              >
                <span>Armar propuesta a medida</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </Magnetic>

            <Link
              href="/clientes"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm sm:text-base font-semibold text-[var(--text-primary)] border border-[var(--border)] bg-white hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <span>Ver casos aplicados</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceChapter({
  service,
  reversed,
}: {
  service: ServiceDiscipline;
  reversed: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const yMedia = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const Icon = ICONS[service.iconName];

  return (
    <article
      ref={sectionRef}
      id={service.id}
      style={
        {
          backgroundColor: reversed ? service.palette.softBg : "var(--bg-primary)",
        } as CSSProperties
      }
      className="py-20 sm:py-24 lg:py-32 border-b border-[var(--border)] relative overflow-x-clip"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Columna narrativa sticky */}
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className={`lg:col-span-5 lg:sticky lg:top-28 motion-reduce:lg:static flex flex-col gap-6 ${
              reversed ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  style={{
                    backgroundColor: service.palette.cardBg,
                    color: "#FAF8F5",
                  }}
                  className="px-3.5 py-1.5 rounded-full font-mono text-xs font-bold tracking-[0.18em]"
                >
                  /{service.number}
                </span>
                <span
                  style={{
                    backgroundColor: service.palette.badgeBg,
                    color: service.palette.badgeText,
                  }}
                  className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.14em]"
                >
                  {service.shortLabel}
                </span>
              </div>

              <div
                style={{
                  backgroundColor: service.palette.badgeBg,
                  color: service.palette.cardBg,
                }}
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              >
                <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              </div>
            </div>

            <div>
              <p
                style={{ color: service.palette.accent }}
                className="text-xs font-mono font-semibold uppercase tracking-[0.2em] mb-2"
              >
                {service.tagline}
              </p>
              <h2 className="font-bricolage font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#1A1A1A] mb-4">
                {service.title}
              </h2>
              <p className="text-base sm:text-lg text-[#4A4A4A] leading-relaxed">
                {service.description}
              </p>
            </div>

            <div
              style={{ borderColor: service.palette.cardBg }}
              className="border-l-4 pl-5 py-1"
            >
              <ScrollWordReveal
                text={service.highlightQuote}
                className="font-bricolage font-semibold text-lg sm:text-xl leading-snug text-[#1A1A1A]"
              />
            </div>

            <div className="pt-2">
              <Magnetic className="inline-flex">
                <Link
                  href={`/contacto?servicio=${service.id}`}
                  data-cursor="Cotizar"
                  style={{ backgroundColor: service.palette.cardBg }}
                  className="inline-flex items-center gap-2.5 text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:brightness-110 active:scale-[0.97] transition-all duration-200 shadow-md group"
                >
                  <span>{`Cotizar ${service.shortLabel}`}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </Magnetic>
            </div>
          </m.div>

          {/* Columna visual: Collage animado + Proceso colorido + Entregables */}
          <div
            className={`lg:col-span-7 flex flex-col gap-8 lg:gap-10 ${
              reversed ? "lg:order-1" : "lg:order-2"
            }`}
          >
            {/* Bento multimedia: Pieza principal en parallax + fila secundaria de foto + métricas de color */}
            <div className="flex flex-col gap-4">
              <TiltCard
                max={5}
                className="reveal-clip relative w-full aspect-[4/3] min-h-[260px] sm:min-h-[360px] rounded-3xl overflow-hidden border border-black/10 bg-[#E8E4DE] shadow-xl shadow-black/[0.06]"
              >
                <m.div
                  style={reduce ? { scale: 1.02 } : { y: yMedia, scale: 1.12 }}
                  className="absolute inset-0 w-full h-full"
                >
                  {service.detailMediaType === "video" ? (
                    <LazyVideo
                      src={service.detailMedia}
                      poster={service.detailPoster}
                      aria-label={`Video demostrativo de ${service.title}`}
                      className="absolute inset-0 w-full h-full"
                    />
                  ) : (
                    <Image
                      src={service.detailMedia}
                      alt={`Muestra visual de ${service.title}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  )}
                </m.div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3 text-xs text-white font-medium uppercase tracking-[0.18em]">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Casa Nómada · {service.shortLabel}
                  </span>
                  <span className="font-mono px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md">
                    /{service.number}
                  </span>
                </div>
              </TiltCard>

              {/* Segunda fila del collage: Fotografía secundaria + Tarjeta de impacto cromática */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-7 group relative aspect-[16/10] min-h-[190px] rounded-2xl sm:rounded-3xl overflow-hidden border border-black/10 bg-[#E8E4DE]">
                  <Image
                    src={service.secondaryMedia}
                    alt={service.secondaryCaption}
                    fill
                    sizes="(max-width: 640px) 100vw, 35vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <p className="absolute bottom-3.5 left-4 right-4 text-xs text-white/95 leading-snug font-medium">
                    {service.secondaryCaption}
                  </p>
                </div>

                <div
                  style={{ backgroundColor: service.palette.cardBg }}
                  className="sm:col-span-5 rounded-2xl sm:rounded-3xl p-6 text-white flex flex-col justify-between gap-5 shadow-md"
                >
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/75">
                    Impacto clave
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-1 gap-4">
                    {service.outcomes.map((outcome) => (
                      <div key={outcome.label} className="flex flex-col">
                        <CountUp
                          value={outcome.value}
                          className="font-bricolage font-extrabold text-2xl sm:text-3xl text-white tabular-nums"
                        />
                        <span className="text-xs text-white/80 mt-0.5">{outcome.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Cómo lo ejecutamos (3 tarjetas animadas con acento cromático) */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#5C5C5C] pb-3 mb-5 border-b border-black/10">
                Cómo lo ejecutamos
              </h3>
              <m.div
                variants={processGridVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-4"
              >
                {service.process.map((p) => (
                  <m.div
                    key={p.step}
                    variants={processCardVariants}
                    style={{
                      backgroundColor: reversed ? "#FFFFFF" : service.palette.softBg,
                    }}
                    className="rounded-2xl border border-black/10 p-5 flex flex-col gap-2.5 hover:-translate-y-1 transition-transform duration-300 shadow-xs"
                  >
                    <span
                      style={{
                        backgroundColor: service.palette.badgeBg,
                        color: service.palette.badgeText,
                      }}
                      className="w-fit px-2.5 py-0.5 rounded-full font-mono text-xs font-bold"
                    >
                      Paso {p.step}
                    </span>
                    <p className="font-bricolage font-bold text-lg text-[#1A1A1A]">{p.title}</p>
                    <p className="text-sm text-[#4A4A4A] leading-relaxed">{p.desc}</p>
                  </m.div>
                ))}
              </m.div>
            </div>

            {/* Entregables clave + Acordeón semántico <details> */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#5C5C5C] pb-3 mb-4 border-b border-black/10">
                Entregables &amp; Alcance
              </h3>
              <div className="flex flex-wrap gap-2.5 mb-4">
                {service.deliverables.map((item) => (
                  <span
                    key={item}
                    style={{
                      backgroundColor: reversed ? "#FFFFFF" : service.palette.softBg,
                      borderColor: `${service.palette.cardBg}30`,
                    }}
                    className="px-4 py-2 rounded-full text-xs font-semibold border text-[#1A1A1A]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="editorial-accordion" aria-label={`Detalles técnicos de ${service.title}`}>
                <details>
                  <summary className="text-sm font-semibold text-[#1A1A1A] hover:opacity-80 transition-opacity">
                    {service.detailsSummary}
                  </summary>
                  <div className="pb-5 pl-7 text-sm text-[#4A4A4A] leading-relaxed">
                    <p>{service.detailsNotes}</p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
