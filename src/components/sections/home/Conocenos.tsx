"use client";

import Image from "next/image";
import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ScrollWordReveal } from "@/components/motion/ScrollWordReveal";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import { BrandMark } from "@/components/ui/BrandMark";

export default function Conocenos() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yImage = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const reduce = usePrefersReducedMotion();

  return (
    <section
      ref={containerRef}
      data-theme-section="light"
      className="relative w-full overflow-clip py-28 lg:py-40 border-t border-[var(--border)]"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Text Column */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <div className="mb-8">
              <h2 className="font-bricolage font-extrabold text-3xl md:text-4xl lg:text-5xl text-[var(--text-primary)] tracking-tight">
                Creatividad con{" "}
                <span className="font-awesome-serif italic font-normal text-[var(--accent)]">
                  propósito
                </span>
              </h2>
            </div>

            <div className="flex flex-col gap-8">
              <ScrollWordReveal
                text="En Casa Nómada, creemos que el éxito de una marca no se mide solo en métricas o likes, sino en su capacidad para generar conversaciones genuinas y conexiones memorables con su audiencia."
                className="font-bricolage font-semibold text-2xl md:text-3xl lg:text-[2.1rem] leading-[1.2] tracking-tight text-[var(--text-primary)]"
              />
              <div>
                <p className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed max-w-lg">
                  Combinamos análisis estratégico con dirección de arte premium
                  para crear ecosistemas digitales vivos, donde cada elemento
                  cuenta una historia cohesiva.
                </p>
              </div>
            </div>

            {/* Firma con el logotipo oficial */}
            <div className="mt-10 border-t border-[var(--border)] pt-8">
              <BrandMark
                variant="logotipo"
                decorative
                className="h-10 lg:h-12 w-auto opacity-85"
              />
            </div>
          </div>

          {/* Visual Column: clip-path reveal (CSS) + parallax interno (Framer) */}
          <div className="reveal-clip relative order-1 lg:order-2 w-full h-[450px] md:h-[550px] lg:h-[650px]">
            <div className="relative w-full h-full rounded-2xl lg:rounded-3xl overflow-hidden border border-[var(--border)]">
              <m.div
                style={reduce ? { scale: 1.05 } : { y: yImage, scale: 1.15 }}
                className="absolute inset-0 w-full h-full"
              >
                <Image
                  src="/nosotros.jpg"
                  alt="Casa Nómada Filosofía"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </m.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
