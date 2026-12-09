"use client";

import { useEffect, useRef } from "react";
import { HeroCtas, SUBTITLE, TITLE } from "./shared";

const CLIPS = ["/work-media/work-3.mp4", "/cases/laut.mp4", "/work-media/work-7.mp4"];

/**
 * B · Linterna. Apertura oscura: el trabajo está debajo, apagado y en gris, y el
 * cursor lo revela en color con un foco circular (máscara radial). Sin puntero
 * fino el foco deriva solo; con reduced motion queda fijo.
 *
 * Un solo juego de videos: el foco es un agujero en la capa de sombra (no un
 * segundo video encima), así lo revelado siempre está sincronizado.
 */
export function SpotlightHero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let rect: DOMRect | null = null;
    const invalidate = () => {
      rect = null;
    };
    const move = (e: PointerEvent) => {
      rect ??= el.getBoundingClientRect();
      el.style.setProperty("--mouse-x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
      el.style.setProperty("--mouse-y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
    };
    const enter = () => {
      rect = null;
      el.dataset.lit = "";
    };
    const leave = () => delete el.dataset.lit;
    el.dataset.pointer = "fine";
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    addEventListener("scroll", invalidate, { passive: true });
    addEventListener("resize", invalidate);
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      removeEventListener("scroll", invalidate);
      removeEventListener("resize", invalidate);
    };
  }, []);

  return (
    <section
      ref={ref}
      id="hero"
      className="lab-spot relative isolate flex min-h-[calc(100svh-5.5rem)] flex-col overflow-hidden bg-[#1E1E1E] text-[#E5E2DC]"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 grid grid-cols-3">
        {CLIPS.map((src) => (
          <video key={src} src={src} autoPlay loop muted playsInline className="h-full w-full object-cover" />
        ))}
      </div>
      <div aria-hidden="true" className="lab-spot-shade absolute inset-0 -z-10" />

      <div className="mx-auto flex w-full max-w-[96rem] flex-1 flex-col px-4 pb-10 pt-6 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between border-b border-white/15 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60 sm:text-[11px]">
          <span>Estudio creativo</span>
          <span className="lab-spot-hint hidden items-center gap-2 sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[#02524F]" /> Mueve el cursor: ilumina el trabajo
          </span>
        </div>

        <h1
          aria-label={TITLE}
          className="lab-rise mt-auto font-bricolage text-[clamp(3rem,9.5vw,10rem)] font-extrabold leading-[0.88] tracking-[-0.05em]"
        >
          <span aria-hidden="true" className="block">Creatividad que</span>
          <span aria-hidden="true" className="block">
            transforma <span className="text-[#CECECE]">marcas.</span>
          </span>
        </h1>

        <div className="lab-rise mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between [animation-delay:200ms]">
          <p className="max-w-md text-base leading-relaxed text-white/70 sm:text-lg">{SUBTITLE}</p>
          <HeroCtas tone="dark" />
        </div>
      </div>
    </section>
  );
}
