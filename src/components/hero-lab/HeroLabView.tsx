"use client";

import { useSyncExternalStore } from "react";
import Hero from "@/components/sections/Hero";
import { SpotlightHero } from "@/components/hero-lab/SpotlightHero";
import { DoorwayHero } from "@/components/hero-lab/DoorwayHero";
import { IndexHero } from "@/components/hero-lab/IndexHero";
import { DepthHero } from "@/components/hero-lab/DepthHero";
import { JourneyHero } from "@/components/hero-lab/JourneyHero";
import { CursorFollower } from "@/components/motion/CursorFollower";
import "@/components/hero-lab/hero-lab.css";

const VARIANTS = {
  a: { name: "Palabra-video", note: "Actual: “nómada” con video en las letras", Component: Hero },
  b: { name: "Linterna", note: "El cursor revela el trabajo en la oscuridad", Component: SpotlightHero },
  c: { name: "Puerta", note: "Un arco se abre a pantalla completa al bajar", Component: DoorwayHero },
  d: { name: "Índice", note: "Los servicios cambian la imagen al pasar", Component: IndexHero },
  e: { name: "Profundidad", note: "Collage en capas con parallax", Component: DepthHero },
  f: { name: "Viaje", note: "El scroll avanza en 3D hasta entrar por una ventana", Component: JourneyHero },
} as const;

type Key = keyof typeof VARIANTS;

const VARIANT_EVENT = "hero-lab-variant-change";

function subscribeVariant(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(VARIANT_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(VARIANT_EVENT, callback);
  };
}

function getClientVariant(): Key {
  const v = new URLSearchParams(window.location.search).get("v");
  return v && v in VARIANTS ? (v as Key) : "f";
}

function getServerVariant(): Key {
  return "f";
}

export function HeroLabView() {
  const key = useSyncExternalStore(subscribeVariant, getClientVariant, getServerVariant);
  const { Component } = VARIANTS[key];

  return (
    <div className="overflow-x-clip">
      <CursorFollower />
      <Component key={key} />

      <section className="grid min-h-[100svh] place-items-center border-t border-[var(--border)] px-6 text-center">
        <p className="max-w-md font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
          Aquí sigue el resto de la home
        </p>
      </section>

      <nav
        aria-label="Variantes de hero"
        className="fixed inset-x-0 bottom-4 z-[1001] mx-auto flex w-max max-w-[calc(100%-2rem)] flex-wrap items-center justify-center gap-1 rounded-full border border-black/10 bg-white/85 p-1.5 shadow-xl shadow-black/10 backdrop-blur-md"
      >
        {(Object.keys(VARIANTS) as Key[]).map((k) => (
          <a
            key={k}
            href={`/hero-lab?v=${k}`}
            title={VARIANTS[k].note}
            aria-current={k === key ? "page" : undefined}
            onClick={(event) => {
              if (
                event.defaultPrevented ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              ) {
                return;
              }
              event.preventDefault();
              window.history.pushState(null, "", `/hero-lab?v=${k}`);
              window.scrollTo({ top: 0, behavior: "instant" });
              window.dispatchEvent(new Event(VARIANT_EVENT));
            }}
            className={`rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
              k === key ? "bg-[#1A1A1A] text-white" : "text-[#1A1A1A] hover:bg-black/5"
            }`}
          >
            <span className="font-mono uppercase opacity-60">{k}</span> {VARIANTS[k].name}
          </a>
        ))}
      </nav>
    </div>
  );
}
