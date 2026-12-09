"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { m, useScroll, useTransform } from "framer-motion";
import { SERVICES_DISCIPLINES, type ServiceDiscipline } from "@/data/services";
import { Magnetic } from "@/components/motion/Magnetic";
import { TiltCard } from "@/components/motion/TiltCard";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import LazyVideo from "@/components/ui/LazyVideo";
import ServiciosHero from "@/components/sections/servicios/ServiciosHero";
import { Pausa } from "@/components/ui/Pausa";


export default function Servicios() {
  return (
    <div className="svc-scope w-full">
      <ServiciosHero />

      {/* El resto de la página sube sobre el hero como una hoja */}
      <div className="svc-after">

      <Pausa>
        Cinco disciplinas, una sola conversación sobre tu marca.
      </Pausa>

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

      <Pausa>
        Ningún servicio vive aislado: lo que se decide en estrategia se nota en cada pieza.
      </Pausa>

      {/* ─── 3. METODOLOGÍA INTEGRAL (SUPERFICIE INK) ─── */}
      <section className="surface-ink py-24 lg:py-32 relative overflow-clip">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-7">
              <h2 className="font-bricolage font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02]">
                Una sola célula creativa{" "}
                <span className="font-awesome-serif italic font-normal text-[var(--text-muted)]">
                  en lugar de varias agencias que no se hablan.
                </span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-base lg:text-lg text-[var(--text-secondary)] leading-relaxed">
              Cuando estrategia, identidad, contenido, pauta y web viven bajo la misma dirección
              creativa, tu marca avanza más rápido y mantiene coherencia absoluta en cada punto de
              contacto.
            </p>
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
              </Link>
            </Magnetic>

            <Link
              href="/clientes"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm sm:text-base font-semibold text-[var(--text-primary)] border border-[var(--border)] bg-white hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <span>Ver casos aplicados</span>
            </Link>
          </div>
        </div>
      </section>
      </div>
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
          <div
            className={`lg:col-span-5 lg:sticky lg:top-28 motion-reduce:lg:static flex flex-col gap-6 ${
              reversed ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <div>
              <p
                style={{ color: service.palette.accent }}
                className="text-sm font-semibold mb-3"
              >
                {service.shortLabel}
              </p>
              <h2 className="font-bricolage font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#1E1E1E] mb-4">
                {service.title}
              </h2>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                {service.description}
              </p>
              <p className="mt-5 text-sm text-[var(--text-muted)]">
                {service.deliverables.slice(0, 3).join(" · ")}
              </p>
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
                </Link>
              </Magnetic>
            </div>
          </div>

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
                className="reveal-clip relative w-full aspect-[4/3] min-h-[260px] sm:min-h-[360px] rounded-3xl overflow-hidden border border-black/10 bg-[#CECECE] shadow-xl shadow-black/[0.06]"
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
              </TiltCard>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
