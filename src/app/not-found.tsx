import Link from "next/link";
import { SecondaryPageShell } from "@/components/layout/SecondaryPageShell";
import { Magnetic } from "@/components/motion/Magnetic";
import { RollingLabel } from "@/components/motion/RollingLabel";
import { BrandMark } from "@/components/ui/BrandMark";

export default function NotFound() {
  return (
    <SecondaryPageShell>
      <section className="relative min-h-[76svh] flex items-center justify-center py-24 overflow-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center z-0"
        >
          <span className="hero-outline font-bricolage font-extrabold leading-none tracking-tighter text-[34vw] sm:text-[26vw]">
            404
          </span>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center relative z-10">
          <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.25em] text-[var(--accent)] mb-5">
            <BrandMark variant="isotipo-star" decorative className="w-4 h-4" />
            <span>Error 404</span>
          </div>
          <h1 className="font-bricolage font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[var(--text-primary)] leading-[0.95] mb-5">
            Esta ruta cambió de{" "}
            <span className="font-awesome-serif italic font-normal text-[var(--accent)]">
              rumbo.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-lg mx-auto mb-10 leading-relaxed">
            La página que buscas no existe o fue movida, pero nuestras historias de marca siguen
            listas para explorarse.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Magnetic className="inline-flex">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 bg-[var(--accent)] text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:brightness-110 transition-[filter]"
              >
                <RollingLabel>Volver al inicio</RollingLabel>
              </Link>
            </Magnetic>

            <Link
              href="/clientes"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-[var(--text-primary)] border border-[var(--border)] bg-white hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              Ver portafolio
            </Link>
          </div>
        </div>
      </section>
    </SecondaryPageShell>
  );
}
