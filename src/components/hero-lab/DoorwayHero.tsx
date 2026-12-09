import { HeroCtas, SUBTITLE, TITLE } from "./shared";

/**
 * C · Puerta. Un arco la puerta de la "casa" con video en medio de un
 * titular partido en dos columnas. Al bajar (escenario fijo), las palabras se
 * apartan hacia los lados y el arco se abre hasta llenar la pantalla.
 * Sin scroll-driven animations o con reduced motion queda el arco estático.
 */
export function DoorwayHero() {
  return (
    <section id="hero" className="lab-door relative">
      <div className="lab-door-stage relative h-[calc(100svh-5.5rem)] min-h-[34rem] overflow-hidden">
        <div aria-hidden="true" className="lab-door-media absolute inset-0 bg-[#1E1E1E]">
          <video
            src="/cases/laut.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <p className="lab-door-caption absolute inset-x-0 bottom-0 p-6 font-bricolage text-3xl font-bold tracking-tight text-white sm:p-10 lg:text-6xl">
            Abrimos la puerta a <span className="font-awesome-serif italic font-normal text-[#E5E2DC]">tu marca.</span>
          </p>
        </div>

        <h1
          aria-label={TITLE}
          className="pointer-events-none relative z-10 flex flex-wrap content-start gap-x-[0.25em] px-4 pt-8 md:grid md:h-full md:grid-cols-[1fr_24vw_1fr] md:content-center md:gap-x-0 md:gap-y-1 md:px-[2vw] md:pt-0 font-bricolage text-[clamp(2.25rem,6.2vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.05em] text-[var(--text-primary)]"
        >
          <span aria-hidden="true" className="lab-door-left md:text-right">Creatividad</span>
          <span aria-hidden="true" className="hidden md:block" />
          <span aria-hidden="true" className="lab-door-right">que</span>
          <span aria-hidden="true" className="lab-door-left md:text-right">transforma</span>
          <span aria-hidden="true" className="hidden md:block" />
          <span aria-hidden="true" className="lab-door-right text-[var(--accent)]">marcas.</span>
        </h1>

        <div className="lab-door-meta absolute inset-x-0 bottom-0 z-20 flex flex-col gap-5 px-4 pb-8 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">{SUBTITLE}</p>
          <HeroCtas />
        </div>
      </div>
    </section>
  );
}
