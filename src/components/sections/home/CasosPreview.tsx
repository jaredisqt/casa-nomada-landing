"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { m, useMotionValue, useScroll, useTransform } from "framer-motion";
import { ViewTransition, useCallback, useEffect, useRef, useState } from "react";
import LazyVideo from "@/components/ui/LazyVideo";
import { useIsDesktop } from "@/components/motion/useIsDesktop";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

/* ─── Case study data ─── */
interface CaseStudy {
  id: string;
  title: string;
  category: string;
  mediaSrc: string;
  mediaType: "video" | "image";
  logoSrc: string;
  logoAlt: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "laut",
    title: "Laut",
    category: "Branding & Identidad Visual",
    mediaSrc: "/cases/laut.mp4",
    mediaType: "video",
    logoSrc: "/cases/logos/laut-logo.png",
    logoAlt: "Logo de Laut",
  },
  {
    id: "madan",
    title: "Madan",
    category: "Estrategia & Contenido Premium",
    mediaSrc: "/cases/madan.mp4",
    mediaType: "video",
    logoSrc: "/cases/logos/madan-logo.jpg.png",
    logoAlt: "Logo de Madan",
  },
  {
    id: "unilabor",
    title: "Unilabor",
    category: "Branding & Desarrollo Web",
    mediaSrc: "/cases/unilabor.jpg",
    mediaType: "image",
    logoSrc: "/cases/logos/unilabor-logo.png",
    logoAlt: "Logo de Unilabor",
  },
  {
    id: "7quince",
    title: "7:Quince",
    category: "Contenido & Campañas de Ads",
    mediaSrc: "/cases/715.jpg",
    mediaType: "image",
    logoSrc: "/cases/logos/715-logo.png",
    logoAlt: "Logo de 7:Quince",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function CasosPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [paddingLeft, setPaddingLeft] = useState(16); // 1rem por defecto (mobile)
  const [distance, setDistance] = useState(0);
  const distanceMV = useMotionValue(0);

  const reduce = usePrefersReducedMotion();
  const isDesktop = useIsDesktop();
  const pinned = isDesktop && !reduce;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  // Desplazamiento horizontal = progreso vertical × distancia sobrante del track
  const x = useTransform(() => -scrollYProgress.get() * distanceMV.get());

  const measure = useCallback(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;
    // Alinear el track con el borde izquierdo del texto del contenedor
    const rect = container.getBoundingClientRect();
    const pad = rect.left + (parseFloat(getComputedStyle(container).paddingLeft) || 0);
    setPaddingLeft(pad);
    const d = Math.max(0, track.scrollWidth - window.innerWidth);
    distanceMV.set(d);
    setDistance(d);
  }, [distanceMV]);

  useEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, pinned]);

  return (
    <section
      ref={sectionRef}
      id="casos"
      data-theme-section="forest"
      className="relative"
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div
        className={
          pinned
            ? "sticky top-0 flex h-svh flex-col justify-center overflow-clip pt-[5.5rem] pb-[clamp(1rem,7vh,4rem)] short:pt-[5rem]"
            : "py-24 lg:py-32 overflow-clip"
        }
      >
        <div ref={containerRef} className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-muted)] mb-4 lg:short:mb-2">
                <span className="w-6 h-px bg-[var(--accent)]" />
                Portafolio
              </span>
              <h2 className="font-bricolage font-extrabold text-3xl lg:text-6xl lg:short:text-4xl text-[var(--text-primary)] tracking-tight">
                Casos de Éxito
              </h2>
              <p className="text-[var(--text-secondary)] mt-3 max-w-md text-base lg:text-lg lg:short:mt-1.5 lg:short:text-base">
                Marcas que confiaron en nuestra visión para escalar al siguiente nivel.
              </p>
            </div>
            <Link
              href="/clientes"
              prefetch={false}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:gap-3 transition-[gap] duration-300 group"
            >
              Ver todos los proyectos
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </m.div>
        </div>

        <div
          className={pinned ? "mt-8 short:mt-5" : "mt-12 horizontal-scroll"}
          style={pinned ? undefined : { scrollPaddingLeft: `${paddingLeft}px` }}
        >
          <m.div
            ref={trackRef}
            data-cases-track
            className="flex w-max gap-5 lg:gap-6 pb-4"
            style={{ x: pinned ? x : 0, paddingLeft, paddingRight: paddingLeft }}
          >
            {CASE_STUDIES.map((study) => (
              <div
                key={study.id}
                className="scroll-snap-card flex-shrink-0 w-[80vw] sm:w-[65vw] md:w-[50vw] lg:w-[38vw] xl:w-[35vw]"
              >
                <Link
                  href={`/clientes#${study.id}`}
                  prefetch={false}
                  data-cursor="Ver caso"
                  className="group block"
                >
                  <ViewTransition name={`case-media-${study.id}`} default="none">
                    <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-[44vh] lg:min-h-[260px] lg:max-h-[420px] rounded-2xl lg:rounded-3xl overflow-hidden mb-5 lg:mb-7 lg:short:mb-4 bg-[var(--bg-secondary)] border border-[var(--border)]">
                      {study.mediaType === "video" ? (
                        <LazyVideo
                          src={study.mediaSrc}
                          aria-label={`Video del caso de ${study.title}`}
                          className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <Image
                          src={study.mediaSrc}
                          alt={`Caso de estudio: ${study.title}`}
                          fill
                          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 38vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}

                      {/* Client logo badge — top right */}
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm border border-white/50">
                        <Image
                          src={study.logoSrc}
                          alt={study.logoAlt}
                          width={72}
                          height={24}
                          className="h-5 w-auto object-contain brightness-0"
                        />
                      </div>
                    </div>
                  </ViewTransition>

                  <div className="flex items-start justify-between gap-4 px-1">
                    <div>
                      <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)] mb-2">
                        {study.category}
                      </p>
                      <h3 className="font-bricolage font-extrabold text-2xl lg:text-3xl tracking-tight text-[var(--text-primary)]">
                        {study.title}
                      </h3>
                    </div>
                    <span className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-primary)] transition-colors duration-300 group-hover:border-[var(--text-primary)] group-hover:bg-[var(--text-primary)] group-hover:text-[var(--bg-primary)]">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </div>
            ))}

            {/* Cierre del recorrido horizontal */}
            <div className="scroll-snap-card flex-shrink-0 w-[70vw] sm:w-[45vw] lg:w-[26vw] xl:w-[24vw]">
              <Link
                href="/contacto"
                data-cursor="Hablemos"
                className="flex aspect-[3/4] lg:aspect-auto lg:h-[44vh] lg:min-h-[260px] lg:max-h-[420px] flex-col justify-between rounded-2xl lg:rounded-3xl border border-dashed border-[var(--border)] p-8 text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors"
              >
                <span className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)]">
                  Siguiente caso
                </span>
                <span className="font-bricolage font-extrabold text-3xl lg:text-4xl leading-tight tracking-tight">
                  ¿Tu marca es la siguiente?
                </span>
                <ArrowRight className="w-6 h-6" aria-hidden="true" />
              </Link>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
