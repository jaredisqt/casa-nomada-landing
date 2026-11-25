"use client";

import { m } from "framer-motion";
import { CountUp } from "@/components/motion/CountUp";

interface Metric {
  value: string;
  label: string;
}

const METRICS: Metric[] = [
  { value: "10+", label: "Marcas Transformadas" },
  { value: "+5.3M", label: "Alcance Digital" },
  { value: "+21K", label: "Interacciones" },
];

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Impacto() {
  return (
    <section
      id="impacto"
      data-theme-section="ink"
      className="py-32 lg:py-48 text-[var(--text-primary)] relative overflow-clip"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          <m.div variants={fadeUpVariants}>
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-muted)] mb-6">
              <span className="w-6 h-px bg-[var(--text-muted)]" />
              Nuestro impacto
            </span>
            <h2 className="font-bricolage font-extrabold text-4xl lg:text-6xl tracking-tight mb-6 leading-[1.05]">
              Diseño que trasciende.{" "}
              <span className="slide-in-x inline-block text-[var(--text-muted)]">
                Resultados que perduran.
              </span>
            </h2>
            <p className="text-[var(--text-secondary)] text-base lg:text-lg leading-relaxed max-w-lg">
              No hacemos proyectos para llenar portafolios; construimos sistemas
              y estéticas que impulsan el crecimiento y conectan profundamente
              con tu audiencia.
            </p>
          </m.div>

          <div className="grid grid-cols-3 gap-6 lg:gap-8">
            {METRICS.map((metric) => (
              <m.div
                key={metric.label}
                variants={fadeUpVariants}
                className="flex flex-col border-l border-[var(--border)] pl-5 lg:pl-6"
              >
                <CountUp
                  value={metric.value}
                  className="font-bricolage font-bold text-3xl lg:text-6xl mb-2 tabular-nums"
                />
                <span className="text-xs font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {metric.label}
                </span>
              </m.div>
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
}
