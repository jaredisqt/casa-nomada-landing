"use client";

import {
  Fragment,
  ViewTransition,
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { m, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import {
  ARCHIVE_PROJECTS,
  FLAGSHIP_CASES,
  PORTFOLIO_FILTERS,
  type ArchiveProject,
  type FlagshipCase,
  type PortfolioCategory,
} from "@/data/cases";
import { COLLABORATORS } from "@/components/sections/home/CollaboratorsSlider";
import {
  CaseDetailDialog,
  openCaseDialog,
} from "@/components/sections/clientes/CaseDetailDialog";
import { CountUp } from "@/components/motion/CountUp";
import { Magnetic } from "@/components/motion/Magnetic";
import { ScrollWordReveal } from "@/components/motion/ScrollWordReveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { usePointerParallax } from "@/components/motion/usePointerParallax";
import { useVariableProximity } from "@/components/motion/useVariableProximity";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import LazyVideo from "@/components/ui/LazyVideo";

const HERO_LINES: { word: string; accent?: boolean }[][] = [
  [{ word: "Proyectos" }, { word: "que" }],
  [{ word: "dejan" }, { word: "huella.", accent: true }],
];

const GLOBAL_STATS = [
  { value: "10+", label: "Marcas aliadas" },
  { value: "+5.3M", label: "Alcance orgánico y pauta" },
  { value: "+21K", label: "Interacciones reales" },
];

const HERO_MOSAIC = [
  {
    src: "/work-media/work-2.jpg",
    title: "Laut · Barra & Ritual",
    tag: "01 · Branding & Video",
    targetId: "laut",
  },
  {
    src: "/work-media/work-1.jpg",
    title: "Madan · +5M Alcance",
    tag: "02 · Gastronomía",
    targetId: "madan",
  },
  {
    src: "/cases/unilabor.jpg",
    title: "Unilabor · Ecosistema",
    tag: "03 · Salud & Web",
    targetId: "unilabor",
  },
  {
    src: "/cases/715.jpg",
    title: "7:Quince · Sundaze IRL",
    tag: "04 · Comunidad",
    targetId: "7quince",
  },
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
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Clientes() {
  const heroRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const archiveHeadingRef = useRef<HTMLHeadingElement>(null);
  const reduce = usePrefersReducedMotion();

  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>("todos");
  const [selectedCase, setSelectedCase] = useState<FlagshipCase | null>(null);

  usePointerParallax(heroRef);
  useVariableProximity(heroRef);

  // Soporte de anclas directas desde Inicio (/clientes#laut, #madan, #unilabor, #7quince o #715)
  useEffect(() => {
    const rawHash = window.location.hash.replace(/^#/, "");
    if (!rawHash) return;
    const normalized = rawHash === "715" ? "7quince" : rawHash;
    const target = document.getElementById(normalized);
    if (!target) return;
    const timer = setTimeout(() => {
      target.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    }, 120);
    return () => clearTimeout(timer);
  }, [reduce]);

  const scrollToCase = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  const filteredArchive =
    activeFilter === "todos"
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.category === activeFilter);

  const handleFilterChange = (
    next: PortfolioCategory,
    buttonEl: HTMLButtonElement,
  ) => {
    if (next === activeFilter) return;

    buttonEl.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (docWithVT.startViewTransition && !reduce) {
      docWithVT.startViewTransition(() => {
        flushSync(() => {
          setActiveFilter(next);
        });
      });
    } else {
      setActiveFilter(next);
    }
  };

  const handleOpenCase = useCallback((item: FlagshipCase) => {
    flushSync(() => {
      setSelectedCase(item);
    });
    openCaseDialog(dialogRef.current);
  }, []);

  const handleArchiveClick = (project: ArchiveProject) => {
    const matched = project.linkedCaseId
      ? FLAGSHIP_CASES.find((c) => c.id === project.linkedCaseId)
      : undefined;

    if (matched) {
      handleOpenCase(matched);
      return;
    }

    const syntheticCase: FlagshipCase = {
      id: project.id,
      index: "✦",
      name: project.title,
      sector: project.client,
      location: "Villahermosa · Monterrey",
      year: project.year,
      categoryLabel: project.categoryLabel,
      categories: [project.category],
      logo: "/logo.png",
      mediaType: project.mediaType,
      mediaSrc: project.mediaSrc,
      gallery: [
        {
          src: "/work-media/work-1.jpg",
          type: "image",
          caption: "Dirección de arte Casa Nómada",
        },
        {
          src: "/work-media/work-6.jpg",
          type: "image",
          caption: "Sistema visual & ejecución",
        },
      ],
      summary: project.summary,
      challenge:
        "Elevar la percepción estética y comercial del proyecto mediante una ejecución visual cohesiva y memorable.",
      solution: project.summary,
      deliverables: project.deliverables,
      phases: [],
    };
    handleOpenCase(syntheticCase);
  };

  const handleDialogClosed = useCallback(() => {}, []);

  return (
    <div className="w-full">
      {/* ─── 1. HERO EDITORIAL CON MOSAICO FOTOGRÁFICO ─── */}
      <section
        ref={heroRef}
        id="clientes-hero"
        className="relative w-full pt-6 sm:pt-10 lg:pt-12 pb-16 lg:pb-24 overflow-x-clip border-b border-[var(--border)]"
      >
        <div className="hero-cursor-glow" aria-hidden="true" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          {/* Barra superior editorial */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-10 lg:mb-14 border-b border-[var(--border)] text-[11px] font-mono uppercase tracking-[0.22em] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-2.5 text-[var(--text-primary)] font-medium">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              Portafolio &amp; Casos Reales
            </span>
            <span className="hidden sm:inline">Villahermosa · Monterrey</span>
            <span>(01) — Archivo Seleccionado</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <m.h1
                aria-label="Proyectos que dejan huella."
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

              <p className="mt-5 text-base sm:text-lg lg:text-xl text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                Marcas de hospitalidad, gastronomía, salud y comercio que confiaron en nuestra
                dirección creativa para transformar atención en resultados tangibles.
              </p>
            </div>

            {/* Resumen de métricas de impacto */}
            <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-4 sm:gap-5 border-t lg:border-t-0 lg:border-l border-[var(--border)] pt-6 lg:pt-0 lg:pl-8">
              {GLOBAL_STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <CountUp
                    value={stat.value}
                    className="font-bricolage font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[var(--accent)] tabular-nums"
                  />
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mosaico fotográfico inicial de los 4 casos insignia */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-12 lg:mt-16">
            {HERO_MOSAIC.map((item, idx) => (
              <m.div
                key={item.targetId}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12 + idx * 0.07, ease: EASE }}
              >
                <TiltCard
                  max={6}
                  className="group relative aspect-[4/5] min-h-[210px] sm:min-h-[260px] rounded-2xl sm:rounded-3xl overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)] shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => scrollToCase(item.targetId)}
                    data-cursor="Ir al caso"
                    className="relative w-full h-full block text-left cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      priority={idx < 2}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-[10px] font-mono uppercase tracking-[0.15em] text-white border border-white/15">
                      {item.tag}
                    </span>
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                      <p className="font-bricolage font-bold text-sm sm:text-base text-white leading-snug">
                        {item.title}
                      </p>
                      <span className="w-7 h-7 rounded-full bg-white/90 text-[#1A1A1A] flex items-center justify-center shrink-0 group-hover:bg-[var(--accent)] group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </TiltCard>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 2. HISTORIAS DE ÉXITO CON GALERÍA MULTI-IMAGEN POR CASO ─── */}
      <section aria-labelledby="casos-destacados-heading" className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16 lg:mb-24">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-muted)] mb-3">
                <span className="w-6 h-px bg-[var(--accent)]" />
                (02) · Casos de Estudio
              </span>
              <h2
                id="casos-destacados-heading"
                className="font-bricolage font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[var(--text-primary)]"
              >
                Impacto documentado
              </h2>
            </div>
            <a
              href="#archivo"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:gap-3 transition-all"
            >
              <span>Ir al archivo visual completo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-col gap-24 lg:gap-36">
            {FLAGSHIP_CASES.map((biz, idx) => (
              <FlagshipCaseRow
                key={biz.id}
                biz={biz}
                reversed={idx % 2 === 1}
                onOpenDetail={() => handleOpenCase(biz)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. ARCHIVO VISUAL FILTRABLE (12 PIEZAS FOTOGRÁFICAS Y DE VIDEO) ─── */}
      <section
        id="archivo"
        aria-labelledby="archivo-heading"
        className="py-24 lg:py-32 bg-[var(--bg-secondary)]/45 border-y border-[var(--border)] overflow-x-clip"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-muted)] mb-3">
                <span className="w-6 h-px bg-[var(--accent)]" />
                (03) · Explorador Visual
              </span>
              <h2
                id="archivo-heading"
                ref={archiveHeadingRef}
                tabIndex={-1}
                className="font-bricolage font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[var(--text-primary)] outline-none"
              >
                Archivo creativo
              </h2>
            </div>

            {/* Barra de filtros en una sola fila con indicador de forma + color */}
            <search aria-label="Filtrar archivo de proyectos por categoría">
              <div
                role="group"
                aria-label="Categorías de portafolio"
                className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar pb-1 border-b border-[var(--border)]"
              >
                {PORTFOLIO_FILTERS.map((filter) => {
                  const selected = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={(e) => handleFilterChange(filter.id, e.currentTarget)}
                      className="filter-tab px-4 py-3 text-xs sm:text-sm font-semibold tracking-wide text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </search>
          </div>

          <p role="status" aria-live="polite" className="sr-only">
            Mostrando {filteredArchive.length} proyectos
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">
            {filteredArchive.map((project) => (
              <div
                key={project.id}
                style={{ viewTransitionName: `archive-${project.id}` }}
                className="portfolio-vt-card"
              >
                <TiltCard
                  max={6}
                  className="h-full rounded-2xl lg:rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] overflow-hidden shadow-sm hover:shadow-xl hover:border-[var(--accent)]/35 transition-all duration-300"
                >
                  <button
                    type="button"
                    onClick={() => handleArchiveClick(project)}
                    data-cursor="Ver proyecto"
                    className="w-full h-full flex flex-col text-left group cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <div className="relative w-full aspect-[4/5] min-h-[280px] bg-[var(--bg-secondary)] overflow-hidden">
                      {project.mediaType === "video" ? (
                        <LazyVideo
                          src={project.mediaSrc}
                          aria-label={`Vista previa de ${project.title}`}
                          className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <Image
                          src={project.mediaSrc}
                          alt={project.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                      <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-[10px] font-mono uppercase tracking-[0.16em] text-white border border-white/15">
                        {project.categoryLabel}
                      </span>

                      <span className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 text-[#1A1A1A] flex items-center justify-center shadow-md group-hover:bg-[var(--accent)] group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-muted)] mb-1">
                          {project.client} · {project.year}
                        </p>
                        <h3 className="font-bricolage font-bold text-lg text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1.5 line-clamp-2 leading-relaxed">
                          {project.summary}
                        </p>
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. CUADRÍCULA EDITORIAL DE MARCAS ALIADAS (SIN MARQUEE) ─── */}
      <section aria-labelledby="clientes-logos-heading" className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="mb-10 lg:mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-muted)] mb-2">
                <span className="w-6 h-px bg-[var(--accent)]" />
                (04) · Confianza Construida
              </span>
              <h2
                id="clientes-logos-heading"
                className="font-bricolage font-extrabold text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]"
              >
                Marcas que han colaborado con Casa Nómada
              </h2>
            </div>
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Hospitalidad · Salud · Retail
            </span>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {COLLABORATORS.map((c) => (
              <li
                key={c.id}
                className="h-24 sm:h-28 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] px-6 flex items-center justify-center hover:border-[var(--accent)]/40 hover:shadow-sm transition-all"
              >
                <div className="relative w-28 h-12 sm:w-32 sm:h-14">
                  <Image
                    src={c.src}
                    alt={c.name}
                    fill
                    sizes="(max-width: 768px) 112px, 128px"
                    className="object-contain brightness-0 opacity-55 hover:opacity-90 transition-opacity duration-300"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── 5. CIERRE CTA ─── */}
      <section className="surface-forest py-24 lg:py-32 relative overflow-clip">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center relative z-10">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[var(--text-muted)] mb-4">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Siguiente historia de éxito
          </span>
          <h2 className="font-bricolage font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02] mb-6">
            ¿Tu marca es la <span className="italic font-light">siguiente?</span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl mx-auto mb-10 leading-relaxed">
            Hablemos sobre cómo estructurar tu identidad, contenido o ecosistema digital para
            dominar tu categoría.
          </p>
          <Magnetic className="inline-flex">
            <Link
              href="/contacto"
              data-cursor="Hablemos"
              className="inline-flex items-center justify-center gap-2.5 bg-white text-[#1A1A1A] px-8 py-4 rounded-full text-sm sm:text-base font-semibold hover:bg-white/90 active:scale-[0.97] transition-all duration-200 group"
            >
              <span>Iniciar mi proyecto</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </Magnetic>
        </div>
      </section>

      {/* Modal nativo <dialog closedby="any"> */}
      <CaseDetailDialog
        dialogRef={dialogRef}
        activeCase={selectedCase}
        onClosed={handleDialogClosed}
      />
    </div>
  );
}

function FlagshipCaseRow({
  biz,
  reversed,
  onOpenDetail,
}: {
  biz: FlagshipCase;
  reversed: boolean;
  onOpenDetail: () => void;
}) {
  const rowRef = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const yMedia = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <article
      ref={rowRef}
      id={biz.id}
      className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
    >
      {/* Alias para compatibilidad si existiera enlace antiguo #715 */}
      {biz.legacyId && (
        <span id={biz.legacyId} className="absolute -top-24" aria-hidden="true" />
      )}

      {/* Bento multimedia de 3 piezas (pieza principal + 2 fotografías/videos secundarios) */}
      <div className={`lg:col-span-7 flex flex-col gap-4 ${reversed ? "lg:order-2" : "lg:order-1"}`}>
        <ViewTransition name={`case-media-${biz.id}`} default="none">
          <div
            onClick={onOpenDetail}
            data-cursor="Ver ficha"
            className="reveal-clip group relative w-full aspect-[16/10] min-h-[250px] sm:min-h-[340px] rounded-3xl overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)] shadow-xl shadow-black/[0.06] cursor-pointer"
          >
            <m.div
              style={reduce ? { scale: 1.02 } : { y: yMedia, scale: 1.12 }}
              className="absolute inset-0 w-full h-full"
            >
              {biz.mediaType === "video" ? (
                <LazyVideo
                  src={biz.mediaSrc}
                  aria-label={`Video del caso ${biz.name}`}
                  className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <Image
                  src={biz.mediaSrc}
                  alt={`Caso de éxito ${biz.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
            </m.div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />

            <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md text-xs font-mono text-white border border-white/15">
              /{biz.index}
            </div>

            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl px-3.5 py-2 shadow-sm border border-white/60">
              <Image
                src={biz.logo}
                alt={`Logo de ${biz.name}`}
                width={80}
                height={26}
                className="h-5 w-auto object-contain brightness-0"
              />
            </div>
          </div>
        </ViewTransition>

        {/* Par fotográfico secundario para enriquecer visualmente cada caso */}
        {biz.gallery.length >= 2 && (
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
            {biz.gallery.slice(0, 2).map((shot) => (
              <button
                key={shot.src + shot.caption}
                type="button"
                onClick={onOpenDetail}
                data-cursor="Ampliar"
                className="group relative aspect-[4/3] min-h-[140px] sm:min-h-[185px] rounded-2xl sm:rounded-3xl overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {shot.type === "video" ? (
                  <LazyVideo
                    src={shot.src}
                    aria-label={shot.caption}
                    className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <Image
                    src={shot.src}
                    alt={`${biz.name} — ${shot.caption}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 29vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3.5 right-3.5 text-[11px] sm:text-xs font-medium text-white/95 leading-snug line-clamp-2">
                  {shot.caption}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Narrativa, fases y métricas */}
      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        className={`lg:col-span-5 lg:sticky lg:top-28 motion-reduce:lg:static flex flex-col gap-6 ${
          reversed ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[var(--text-muted)] mb-2">
            <span>{biz.categoryLabel}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              {biz.location}
            </span>
          </div>

          <h3 className="font-bricolage font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[var(--text-primary)] mb-3">
            {biz.name}
          </h3>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {biz.summary}
          </p>
        </div>

        {biz.phases.map((phase) => (
          <div key={phase.badge} className="flex flex-col gap-5">
            <span className="w-fit px-3.5 py-1 rounded-full text-xs font-semibold bg-[var(--accent-light)] text-[var(--accent)] border border-[var(--accent)]/15">
              {phase.badge}
            </span>

            <ScrollWordReveal
              text={phase.headline}
              className="font-bricolage font-semibold text-xl sm:text-2xl leading-snug text-[var(--text-primary)]"
            />

            {phase.body && (
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {phase.body}
              </p>
            )}

            {phase.metrics && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-5 border-t border-[var(--border)]">
                {phase.metrics.map((metric) => (
                  <div key={metric.label} className="flex flex-col">
                    <CountUp
                      value={metric.value}
                      className="font-bricolage font-extrabold text-2xl sm:text-3xl text-[var(--accent)] tabular-nums"
                    />
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] mt-1">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Píldoras de entregables visibles directamente */}
        <div className="flex flex-wrap gap-2">
          {biz.deliverables.map((item) => (
            <span
              key={item}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-secondary)]"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <button
            type="button"
            onClick={onOpenDetail}
            data-cursor="Ficha"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer shadow-xs"
          >
            <span>Ver reto, solución y entregables</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </m.div>
    </article>
  );
}
