"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import LazyVideo from "@/components/ui/LazyVideo";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  mediaSrc: string;
  mediaType: "video" | "image";
}

const SERVICES: ServiceItem[] = [
  {
    id: "estrategias",
    title: "Estrategias Digitales",
    description:
      "Alineamos objetivos de negocio con acciones tácticas para posicionar tu proyecto en el segmento premium.",
    mediaSrc: "/work-media/work-1.jpg",
    mediaType: "image",
  },
  {
    id: "contenido",
    title: "Creación de Contenido",
    description:
      "Producimos narrativas visuales y editoriales impecables que capturan la atención y generan conversión.",
    mediaSrc: "/work-media/work-3.mp4",
    mediaType: "video",
  },
  {
    id: "marketing",
    title: "Marketing Digital",
    description:
      "Conectamos tu marca con su audiencia ideal a través de campañas de posicionamiento orgánico.",
    mediaSrc: "/work-media/work-2.jpg",
    mediaType: "image",
  },
  {
    id: "ads",
    title: "Campañas de Ads",
    description:
      "Maximizamos tu retorno de inversión con pauta digital ultra-segmentada y optimización continua.",
    mediaSrc: "/work-media/work-7.mp4",
    mediaType: "video",
  },
  {
    id: "sitios",
    title: "Páginas Web",
    description:
      "Diseñamos y desarrollamos plataformas web ultra rápidas, responsivas y de estética impecable.",
    mediaSrc: "/work-media/services.png",
    mediaType: "image",
  },
];

export default function QueHacemos() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="servicios-home" data-theme-section="light" className="relative py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-xl">
            <h2 className="font-bricolage font-extrabold text-3xl lg:text-5xl text-[var(--text-primary)] tracking-tight">
              ¿Qué hace{" "}
              <span className="font-awesome-serif italic font-normal text-[var(--accent)]">
                Casa Nómada?
              </span>
            </h2>
          </div>
          <Link
            href="/servicios"
            prefetch={false}
            className="text-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/30 underline-offset-4 hover:decoration-[var(--accent)] transition-[text-decoration-color] duration-300"
          >
            Ver todos los servicios
          </Link>
        </div>

        <div ref={stackRef} className="relative flex flex-col gap-6 md:gap-10">
          {SERVICES.map((service, index) => (
            <StackCard
              key={service.id}
              service={service}
              index={index}
              total={SERVICES.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StackCard({
  service,
  index,
  total,
  progress,
}: {
  service: ServiceItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = usePrefersReducedMotion();
  // Cada card se reduce un 4% por cada card que queda encima al final.
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <div
      data-stack-card
      className="sticky motion-reduce:static"
      style={{ top: `calc(7rem + ${index * 1.5}rem)` }}
    >
      <m.article
        style={reduce ? undefined : { scale }}
        className="group relative grid h-[72svh] min-h-[440px] max-h-[640px] origin-top grid-rows-[1fr_auto] md:grid-rows-1 md:grid-cols-2 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] shadow-xl shadow-black/[0.04]"
      >
        <div className="relative order-1 md:order-2 min-h-[200px] overflow-hidden">
          {service.mediaType === "video" ? (
            <LazyVideo
              src={service.mediaSrc}
              aria-label={`Video descriptivo de ${service.title}`}
              className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <Image
              src={service.mediaSrc}
              alt={service.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}
        </div>

        <div className="order-2 md:order-1 flex flex-col justify-end gap-6 p-6 md:p-10 lg:p-14">
          <div>
            <h3 className="font-bricolage font-extrabold text-3xl md:text-4xl lg:text-5xl tracking-tight text-[var(--text-primary)] mb-4">
              {service.title}
            </h3>
            <p className="text-[var(--text-secondary)] text-base lg:text-lg leading-relaxed max-w-md">
              {service.description}
            </p>
          </div>
          <Link
            href="/servicios"
            prefetch={false}
            className="w-fit text-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/30 underline-offset-4 hover:decoration-[var(--accent)] transition-[text-decoration-color] duration-300"
          >
            Conocer más
            <span className="sr-only"> sobre {service.title}</span>
          </Link>
        </div>
      </m.article>
    </div>
  );
}
