"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { m } from "framer-motion";
import { InteractiveImageAccordion } from "@/components/ui/interactive-image-accordion";
import { Magnetic } from "@/components/motion/Magnetic";
import { usePointerParallax } from "@/components/motion/usePointerParallax";

const titleLines = [
  { text: "Creatividad", highlight: false },
  { text: "que transforma", highlight: false },
  { text: "marcas.", highlight: true },
];

/* ─── Framer Motion variants ─── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const lineVariants = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const fadeUpVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const descriptionWords =
  "Una célula creativa basada en Villahermosa y Monterrey, estructurando marcas de hospitalidad y comercio premium.".split(
    " "
  );

const wordContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.5,
    },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  usePointerParallax(sectionRef);

  return (
    <section
      ref={sectionRef}
      data-theme-section="light"
      className="relative w-full min-h-[calc(100svh-5.5rem-env(safe-area-inset-top,_0px))] flex items-center py-8 lg:py-0 overflow-clip"
    >
      {/* Plano 0 (fondo): palabra monumental, la más lenta y opuesta al mouse */}
      <div
        data-hero-plane
        aria-hidden="true"
        className="hero-plane hero-depth pointer-events-none absolute inset-x-0 bottom-[-3vw] select-none text-center [--hero-shift:28vh] [--depth:-18]"
      >
        <span className="hero-outline font-bricolage font-extrabold leading-none tracking-tighter text-[24vw]">
          Nómada
        </span>
      </div>

      {/* Plano 1: glows de acento */}
      <div
        data-hero-plane
        aria-hidden="true"
        className="hero-plane hero-depth pointer-events-none absolute inset-0 [--hero-shift:14vh] [--depth:-8]"
      >
        <div className="absolute top-[20%] right-[-5%] w-[500px] h-[500px] rounded-full bg-[var(--accent)]/[0.04] blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-[var(--accent)]/[0.03] blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 min-h-[85vh]">
          {/* Plano 2: texto. Sale hacia arriba, se atenúa y se reduce */}
          <div
            data-hero-plane
            className="hero-plane hero-depth w-full lg:w-1/2 relative z-20 flex flex-col justify-center text-center lg:text-left mt-10 lg:mt-0 [--hero-shift:-6vh] [--hero-opacity:0.15] [--hero-scale:0.96] [--depth:4]"
          >
            <m.div variants={containerVariants} initial="hidden" animate="visible">
              {/* Main headline */}
              <h1 className="font-bricolage font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] xl:text-[6rem] tracking-tighter text-[var(--text-primary)] leading-[0.95] mb-8">
                {titleLines.map((line, index) => (
                  <span key={index} className="block overflow-hidden py-1">
                    <m.span
                      variants={lineVariants}
                      className={`block ${line.highlight ? "text-[var(--accent)] italic" : ""}`}
                    >
                      {line.text}
                    </m.span>
                  </span>
                ))}
              </h1>

              {/* Staggered word-by-word description */}
              <m.p
                variants={wordContainerVariants}
                initial="hidden"
                animate="visible"
                className="text-base sm:text-lg md:text-xl text-[var(--text-secondary)] max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10"
              >
                {descriptionWords.map((word, i) => (
                  <m.span key={i} variants={wordVariants} className="inline-block mr-[0.3em]">
                    {word}
                  </m.span>
                ))}
              </m.p>

              {/* CTAs magnéticos */}
              <m.div
                variants={fadeUpVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start sm:items-center"
              >
                <Magnetic className="flex sm:inline-flex">
                  <Link
                    href="/contacto"
                    className="w-full inline-flex items-center justify-center gap-3 bg-[var(--accent)] text-white px-8 py-4 rounded-full font-medium hover:brightness-110 hover:shadow-lg hover:shadow-[var(--accent)]/20 transition-[filter,box-shadow] duration-300 group"
                  >
                    Iniciar proyecto
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
                  </Link>
                </Magnetic>

                <Magnetic className="flex sm:inline-flex" strength={0.2}>
                  <Link
                    href="/clientes"
                    className="w-full inline-flex items-center justify-center px-8 py-4 rounded-full font-medium text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300"
                  >
                    Ver portafolio
                  </Link>
                </Magnetic>
              </m.div>
            </m.div>
          </div>

          {/* Plano 3 (frente): galería. Sale más rápido que el texto */}
          <div
            data-hero-plane
            className="hero-plane hero-depth w-full lg:w-1/2 flex justify-center lg:justify-end mt-8 lg:mt-0 [--hero-shift:-16vh] [--depth:12]"
          >
            <m.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.0, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[500px] lg:max-w-none"
            >
              <InteractiveImageAccordion />
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
