"use client";

import { useEffect, useRef, type RefObject } from "react";
import { X } from "lucide-react";

interface ShowreelDialogProps {
  ref: RefObject<HTMLDialogElement | null>;
  src: string;
  poster?: string;
}

/** Abre el diálogo y reproduce el video con sonido (requiere el clic del usuario). */
export function openShowreel(dialog: HTMLDialogElement | null) {
  if (!dialog || dialog.open) return;
  dialog.showModal();
  const video = dialog.querySelector("video");
  if (video) {
    video.currentTime = 0;
    video.play().catch(() => {});
  }
}

/**
 * Showreel a pantalla completa en <dialog> modal (guías dialog,
 * light-dismiss-a-dialog y prevent-page-scroll-under-modal-dialog):
 * - closedby="any" para cerrar tocando fuera, con fallback por coordenadas
 *   donde el navegador no lo soporta.
 * - Botón de cierre visible y Esc nativo.
 * - data-lenis-prevent para que Lenis no desplace la página detrás.
 * - Al cerrar se pausa el video.
 */
export function ShowreelDialog({ ref, src, poster }: ShowreelDialogProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const handleClose = () => videoRef.current?.pause();
    dialog.addEventListener("close", handleClose);

    let handleBackdrop: ((event: MouseEvent) => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      handleBackdrop = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const r = dialog.getBoundingClientRect();
        const inside =
          r.top <= event.clientY &&
          event.clientY <= r.top + r.height &&
          r.left <= event.clientX &&
          event.clientX <= r.left + r.width;
        if (!inside) dialog.close();
      };
      dialog.addEventListener("click", handleBackdrop);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (handleBackdrop) dialog.removeEventListener("click", handleBackdrop);
    };
  }, [ref]);

  return (
    <dialog
      ref={ref}
      aria-label="Showreel de Casa Nómada"
      data-lenis-prevent
      className="showreel-dialog"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="relative w-[min(92vw,1280px)] aspect-video rounded-2xl lg:rounded-3xl overflow-hidden bg-black shadow-2xl">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          controls
          playsInline
          preload="none"
          className="absolute inset-0 w-full h-full object-contain"
        />
      </div>
      <form method="dialog" className="absolute -top-3 -right-3 sm:top-3 sm:right-3">
        <button
          type="submit"
          autoFocus
          aria-label="Cerrar showreel"
          className="grid place-items-center w-11 h-11 rounded-full bg-white text-[#1E1E1E] shadow-lg hover:scale-105 active:scale-95 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </form>
    </dialog>
  );
}
