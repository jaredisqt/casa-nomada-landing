"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import Link from "next/link";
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
import { Magnetic } from "@/components/motion/Magnetic";
import { TiltCard } from "@/components/motion/TiltCard";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import LazyVideo from "@/components/ui/LazyVideo";
import { Pausa } from "@/components/ui/Pausa";
import { Highlight, ImagePill } from "@/components/ui/PausaDetails";
import ClientesHero from "@/components/sections/clientes/ClientesHero";
import CasesPanels from "@/components/sections/clientes/CasesPanels";

export default function Clientes() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const archiveHeadingRef = useRef<HTMLHeadingElement>(null);
  const reduce = usePrefersReducedMotion();

  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>("todos");
  const [selectedCase, setSelectedCase] = useState<FlagshipCase | null>(null);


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
      index: "",
      name: project.title,
      sector: project.client,
      location: "Villahermosa y Monterrey",
      year: project.year,
      categoryLabel: project.categoryLabel,
      categories: [project.category],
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
      <ClientesHero />

      <Pausa>
        Detrás de cada caso hay un equipo <ImagePill src="/nosotros.jpg" /> que nos confió su marca.
      </Pausa>

      {/* ─── 2. HISTORIAS DE ÉXITO CON GALERÍA MULTI-IMAGEN POR CASO ─── */}
      <section id="casos-destacados" aria-labelledby="casos-destacados-heading" className="py-20 lg:py-28 scroll-mt-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 lg:mb-14">
            <div>
              <h2
                id="casos-destacados-heading"
                className="font-bricolage font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[var(--text-primary)]"
              >
                Impacto documentado
              </h2>
            </div>
            <a
              href="#archivo"
              className="text-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/30 underline-offset-4 hover:decoration-[var(--accent)] transition-[text-decoration-color]"
            >
              Ir al archivo visual completo
            </a>
          </div>

          <CasesPanels cases={FLAGSHIP_CASES} onOpen={handleOpenCase} />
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
                    data-cursor="Ver caso"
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


                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-xs text-[var(--text-muted)] mb-1">
                          {project.client}, {project.year}
                        </p>
                        <h3 className="font-bricolage font-bold text-lg text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Pausa>
        El archivo sigue creciendo, <Highlight>un proyecto a la vez</Highlight>.
      </Pausa>

      {/* ─── 4. CUADRÍCULA EDITORIAL DE MARCAS ALIADAS (SIN MARQUEE) ─── */}
      <section aria-labelledby="clientes-logos-heading" className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="mb-10 lg:mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="clientes-logos-heading"
                className="font-bricolage font-extrabold text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]"
              >
                Marcas que han colaborado con Casa Nómada
              </h2>
            </div>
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
          <h2 className="font-bricolage font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02] mb-6">
            ¿Tu marca es la{" "}
            <span className="font-awesome-serif italic font-normal">siguiente?</span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl mx-auto mb-10 leading-relaxed">
            Hablemos sobre cómo estructurar tu identidad, contenido o ecosistema digital para
            dominar tu categoría.
          </p>
          <Magnetic className="inline-flex">
            <Link
              href="/contacto"
              data-cursor="Hablemos"
              className="inline-flex items-center justify-center gap-2.5 bg-white text-[#1E1E1E] px-8 py-4 rounded-full text-sm sm:text-base font-semibold hover:bg-white/90 active:scale-[0.97] transition-all duration-200 group"
            >
              <span>Iniciar mi proyecto</span>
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
