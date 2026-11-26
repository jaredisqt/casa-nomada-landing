"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HeroCtas, SUBTITLE, TITLE } from "./shared";

const SERVICES = [
  { name: "Branding", desc: "Identidad, naming y sistemas visuales", src: "/work-media/work-6.jpg" },
  { name: "Contenido", desc: "Foto, video y dirección de redes", src: "/work-media/work-2.jpg" },
  { name: "Publicidad", desc: "Campañas y pauta digital que convierten", src: "/work-media/work-4.jpg" },
  { name: "Web", desc: "Sitios y experiencias digitales", src: "/work-media/work-5.jpg" },
];

/**
 * D · Índice. El hero es el menú: los servicios en tipografía monumental y, al
 * pasar el cursor o enfocar cada uno, la imagen grande de la derecha cambia
 * (fundido + leve zoom). Sin animación automática: nada se mueve solo.
 */
export function IndexHero() {
  const [active, setActive] = useState(0);
  const current = SERVICES[active];

  return (
    <section id="hero" className="relative">
      <div className="mx-auto grid min-h-[calc(100svh-5.5rem)] max-w-[96rem] gap-8 px-4 pb-10 pt-6 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="flex flex-col lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)] sm:text-[11px]">
            <span>Estudio creativo</span>
            <span>Índice</span>
          </div>

          <h1 className="lab-rise mt-6 max-w-xl font-bricolage text-[clamp(1.75rem,3vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.03em]">
            {TITLE.replace(" marcas.", "")} <span className="text-[var(--accent)]">marcas.</span>
          </h1>

          <ul className="mt-6 lg:mt-auto">
            {SERVICES.map((s, i) => (
              <li key={s.name} className="border-t border-[var(--border)] last:border-b">
                <Link
                  href="/servicios"
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-describedby={i === active ? "lab-index-desc" : undefined}
                  data-active={i === active ? "" : undefined}
                  className="lab-index-item group flex items-baseline gap-4 py-1 font-bricolage text-[clamp(2.75rem,7.5vw,8.5rem)] font-extrabold leading-[0.95] tracking-[-0.05em]"
                >
                  <span className="w-10 shrink-0 font-mono text-xs font-normal tracking-normal text-[var(--text-secondary)] sm:text-sm">
                    ({String(i + 1).padStart(2, "0")})
                  </span>
                  <span className="lab-index-name">{s.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-[var(--bg-secondary)] lg:mt-10 lg:aspect-auto lg:flex-1">
            {SERVICES.map((s, i) => (
              <Image
                key={s.src}
                src={s.src}
                alt=""
                fill
                priority={i === 0}
                sizes="(max-width: 1024px) 100vw, 40vw"
                data-active={i === active ? "" : undefined}
                className="lab-index-media object-cover"
              />
            ))}
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/60 to-transparent p-6 text-white">
              <span id="lab-index-desc" className="max-w-[16rem] text-sm leading-snug">
                {current.desc}
              </span>
              <span className="font-mono text-xs">
                {String(active + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">{SUBTITLE}</p>
          <HeroCtas />
        </div>
      </div>
    </section>
  );
}
