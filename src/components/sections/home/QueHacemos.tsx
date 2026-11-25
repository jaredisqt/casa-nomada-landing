"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import {
  Briefcase,
  Camera,
  Sparkles,
  TrendingUp,
  Globe,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import LazyVideo from "@/components/ui/LazyVideo";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  mediaSrc: string;
  mediaType: "video" | "image";
}

const SERVICES: ServiceItem[] = [
  {
    id: "estrategias",
    title: "Estrategias Digitales",
    description:
      "Alineamos objetivos de negocio con acciones tácticas para posicionar tu proyecto en el segmento premium.",
    icon: Briefcase,
    mediaSrc: "/work-media/work-1.jpg",
    mediaType: "image",
  },
  {
    id: "contenido",
    title: "Creación de Contenido",
    description:
      "Producimos narrativas visuales y editoriales impecables que capturan la atención y generan conversión.",
    icon: Camera,
    mediaSrc: "/work-media/work-3.mp4",
    mediaType: "video",
  },
  {
    id: "marketing",
    title: "Marketing Digital",
    description:
      "Conectamos tu marca con su audiencia ideal a través de campañas de posicionamiento orgánico.",
    icon: Sparkles,
    mediaSrc: "/work-media/work-2.jpg",
    mediaType: "image",
  },
  {
    id: "ads",
    title: "Campañas de Ads",
    description:
      "Maximizamos tu retorno de inversión con pauta digital ultra-segmentada y optimización continua.",
    icon: TrendingUp,
    mediaSrc: "/work-media/work-7.mp4",
    mediaType: "video",
  },
  {
    id: "sitios",
    title: "Páginas Web",
    description:
      "Diseñamos y desarrollamos plataformas web ultra rápidas, responsivas y de estética impecable.",
    icon: Globe,
    mediaSrc: "/work-media/services.png",
    mediaType: "image",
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

export default function QueHacemos() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="servicios-home" data-theme-section="light" className="relative py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
        >
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-muted)] mb-4">
              <span className="w-6 h-px bg-[var(--accent)]" />
              Nuestros servicios
            </span>
            <h2 className="font-bricolage font-extrabold text-3xl lg:text-5xl text-[var(--text-primary)] tracking-tight">
              ¿Qué hace Casa Nómada?
            </h2>
          </div>
          <Link
            href="/servicios"
            prefetch={false}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:gap-3 transition-[gap] duration-300"
          >
            Ver todos los servicios
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </m.div>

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
  const Icon = service.icon;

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

        <div className="order-2 md:order-1 flex flex-col justify-between gap-6 p-6 md:p-10 lg:p-14">
          <div className="w-12 h-12 rounded-2xl bg-[var(--accent)]/10 flex items-center justify-center">
            <Icon className="w-6 h-6 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
          </div>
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
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:gap-3 transition-[gap] duration-300"
          >
            Conocer más
            <span className="sr-only"> sobre {service.title}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </m.article>
    </div>
  );
}
