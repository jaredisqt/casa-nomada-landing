"use client";

import Link from "next/link";
import { Magnetic } from "@/components/motion/Magnetic";

export default function ContactoMini() {
  return (
    <section
      id="contacto-home"
      data-theme-section="light"
      className="py-28 lg:py-40 relative overflow-clip"
    >
      <div className="relative z-10 flex justify-center px-4 sm:px-6 lg:px-8 mb-10 lg:mb-14">
        <p
          aria-hidden="true"
          className="scale-in-view pointer-events-none select-none whitespace-nowrap text-center font-bricolage font-extrabold leading-[0.85] tracking-tighter text-[17vw] lg:text-[13rem] text-[var(--text-primary)]"
        >
          Hablemos<span className="text-[var(--accent)]">.</span>
        </p>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        <div className="border-t border-[var(--border)] pt-12 lg:pt-16">
              <div>
                <div className="text-center mb-10">
                  <h2 className="font-bricolage font-extrabold text-3xl md:text-4xl lg:text-5xl text-[var(--text-primary)] tracking-tight mb-4">
                    Iniciemos la{" "}
                    <span className="font-awesome-serif italic font-normal text-[var(--accent)]">
                      conversación
                    </span>
                  </h2>
                  <p className="text-[var(--text-secondary)] max-w-lg mx-auto text-base md:text-lg">
                    Cuéntanos qué quieres construir y te respondemos con una propuesta de siguientes pasos.
                  </p>
                </div>

                <form
                  className="flex flex-col gap-7 max-w-2xl mx-auto"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                    <div className="relative">
                      <input
                        type="text"
                        aria-label="Nombre completo"
                        placeholder="Nombre completo"
                        className="w-full bg-transparent border-b border-[var(--border)] py-4 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
                      />
                    </div>
                    <div className="relative">
                      <input
                        type="email"
                        aria-label="Correo electrónico"
                        placeholder="Correo electrónico"
                        className="w-full bg-transparent border-b border-[var(--border)] py-4 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <textarea
                      rows={3}
                      aria-label="Cuéntanos un poco sobre tu proyecto"
                      placeholder="Cuéntanos un poco sobre tu proyecto..."
                      className="w-full bg-transparent border-b border-[var(--border)] py-4 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-none text-sm"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
                    <Magnetic className="flex w-full sm:w-auto">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center bg-[var(--accent)] text-white px-10 py-4 rounded-full font-medium hover:brightness-110 hover:shadow-lg hover:shadow-[var(--accent)]/20 transition-[filter,box-shadow] duration-300 w-full sm:w-auto"
                      >
                        Enviar propuesta
                      </button>
                    </Magnetic>
                    <Link
                      href="/contacto"
                      className="text-sm text-[var(--text-muted)] underline underline-offset-4 hover:text-[var(--accent)] transition-colors"
                    >
                      O visita la página de contacto
                    </Link>
                  </div>
                </form>
              </div>
        </div>
      </div>
    </section>
  );
}
