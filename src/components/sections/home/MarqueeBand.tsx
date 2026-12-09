"use client";

import Image from "next/image";
import { VelocityMarquee } from "@/components/motion/VelocityMarquee";
import { COLLABORATORS } from "@/components/sections/home/CollaboratorsSlider";
import { BrandMark } from "@/components/ui/BrandMark";

const SERVICE_WORDS = [
  "Estrategia digital",
  "Contenido",
  "Marketing",
  "Campañas de Ads",
  "Páginas web",
  "Dirección de arte",
];

export default function MarqueeBand() {
  return (
    <section
      data-theme-section="light"
      aria-labelledby="marcas-title"
      className="relative w-full overflow-clip py-16 lg:py-24 border-y border-[var(--border)]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mb-10 flex items-center justify-between gap-4">
        <h2
          id="marcas-title"
          className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)] font-medium"
        >
          Marcas que confían en nosotros
        </h2>
        <BrandMark variant="isotipo-compact" decorative className="h-4 w-auto opacity-65" />
      </div>

      {/* Logos: lentos, hacia la izquierda */}
      <VelocityMarquee
        baseVelocity={-1.2}
        className="[mask-image:linear-gradient(to_right,transparent_0,black_128px,black_calc(100%-128px),transparent_100%)]"
      >
        <ul className="flex items-center">
          {COLLABORATORS.map((c) => (
            <li key={c.id} className="relative mx-8 w-28 h-14 md:w-36 md:h-16 flex-shrink-0">
              <Image
                src={c.src}
                alt={c.name}
                fill
                sizes="(max-width: 768px) 112px, 144px"
                className="object-contain brightness-0 opacity-30 hover:opacity-60 transition-opacity duration-500"
              />
            </li>
          ))}
        </ul>
      </VelocityMarquee>

      {/* Servicios: tipografía monumental, dirección contraria (decorativo) */}
      <div aria-hidden="true" className="mt-12 lg:mt-16">
        <VelocityMarquee baseVelocity={1.6}>
          {SERVICE_WORDS.map((word, i) => (
            <span
              key={word}
              className={`inline-flex items-center font-bricolage font-extrabold tracking-tighter leading-none text-[14vw] md:text-[9vw] px-[0.35em] whitespace-nowrap ${
                i % 2 === 0 ? "text-[var(--text-primary)]" : "marquee-outline"
              }`}
            >
              {word}
              <BrandMark
                variant="isotipo-star"
                decorative
                className="inline-block w-[0.42em] h-[0.42em] ml-[0.45em] opacity-85"
              />
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}
