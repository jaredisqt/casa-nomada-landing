"use client";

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

export default function Impacto() {
  return (
    <section
      id="impacto"
      data-theme-section="ink"
      className="py-32 lg:py-48 text-[var(--text-primary)] relative overflow-clip"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-bricolage font-extrabold text-4xl lg:text-6xl tracking-tight mb-6 leading-[1.05]">
              Construimos marcas que siguen funcionando{" "}
              <span className="font-awesome-serif italic font-normal text-[var(--text-muted)]">
                mucho después del lanzamiento.
              </span>
            </h2>
            <p className="text-[var(--text-secondary)] text-base lg:text-lg leading-relaxed max-w-lg">
              No hacemos proyectos para llenar portafolios; construimos sistemas
              y estéticas que impulsan el crecimiento y conectan profundamente
              con tu audiencia.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 lg:gap-8">
            {METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col border-l border-[var(--border)] pl-5 lg:pl-6"
              >
                <CountUp
                  value={metric.value}
                  className="font-bricolage font-bold text-3xl lg:text-5xl mb-2 tabular-nums"
                />
                <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.04em] sm:tracking-[0.1em] break-words text-[var(--text-muted)]">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
