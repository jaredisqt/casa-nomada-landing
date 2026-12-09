"use client";

import { useEffect, type RefObject } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { FlagshipCase } from "@/data/cases";
import { BrandMark } from "@/components/ui/BrandMark";

let supportsDisplayTransitionCache: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransitionCache !== undefined) return supportsDisplayTransitionCache;
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransitionCache = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransitionCache;
}

function supportsTopLayerExit(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

export async function closeCaseDialog(dialog: HTMLDialogElement | null) {
  if (!dialog || !dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 450)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }

  dialog.close();
}

export function openCaseDialog(dialog: HTMLDialogElement | null) {
  if (!dialog || dialog.open) return;
  dialog.removeAttribute("data-closing");
  dialog.showModal();
}

interface CaseDetailDialogProps {
  dialogRef: RefObject<HTMLDialogElement | null>;
  activeCase: FlagshipCase | null;
  onClosed: () => void;
}

export function CaseDetailDialog({
  dialogRef,
  activeCase,
  onClosed,
}: CaseDetailDialogProps) {
  // La ficha solo muestra fotos: la principal (o la primera de la galería si
  // la principal es un video) y hasta tres más debajo.
  const images = activeCase
    ? [
        ...(activeCase.mediaType === "image"
          ? [{ src: activeCase.mediaSrc, alt: `Caso ${activeCase.name}` }]
          : []),
        ...activeCase.gallery
          .filter((shot) => shot.type === "image")
          .map((shot) => ({ src: shot.src, alt: shot.caption })),
      ].filter((img, i, all) => all.findIndex((o) => o.src === img.src) === i)
    : [];
  const mainImage = images[0];
  const stripImages = images.slice(1, 4);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClosed();
    };

    const handleCancel = (event: Event) => {
      event.preventDefault();
      void closeCaseDialog(dialog);
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("cancel", handleCancel);

    let onPointerDown: ((e: PointerEvent) => void) | undefined;
    let onPointerUp: ((e: PointerEvent) => void) | undefined;

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      onPointerDown = (e: PointerEvent) => {
        if (e.target !== dialog) {
          pressedOutside = false;
          return;
        }
        pressedOutside = isOutside(e);
      };
      onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && e.target === dialog && isOutside(e)) {
          void closeCaseDialog(dialog);
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("cancel", handleCancel);
      if (onPointerDown) dialog.removeEventListener("pointerdown", onPointerDown);
      if (onPointerUp) dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [dialogRef, onClosed]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-dialog-title"
      data-lenis-prevent
      className="case-dialog"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      {activeCase && (
        <div className="w-[min(94vw,1000px)] max-h-[88svh] overflow-y-auto overscroll-contain no-scrollbar rounded-3xl lg:rounded-[2.25rem] bg-[var(--bg-primary)] text-[var(--text-primary)] border border-[var(--border)] shadow-2xl p-6 sm:p-8 lg:p-12 relative">
          {/* Encabezado del modal con botón de cierre accesible */}
          <div className="flex items-start justify-between gap-4 pb-6 mb-7 border-b border-[var(--border)]">
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative h-10 w-24 bg-white rounded-xl border border-[var(--border)] px-3 py-1.5 flex items-center justify-center">
                {activeCase.logo ? (
                  <Image src={activeCase.logo} alt={`Logo de ${activeCase.name}`} width={80} height={28} className="h-5 w-auto object-contain brightness-0" />
                ) : (
                  <BrandMark variant="isotipo-compact" decorative className="h-5 w-auto" />
                )}
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  {activeCase.year}
                </p>
                <h1
                  id="case-dialog-title"
                  className="font-bricolage font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[var(--text-primary)]"
                >
                  {activeCase.name}
                </h1>
              </div>
            </div>

            <button
              type="button"
              autoFocus
              onClick={() => void closeCaseDialog(dialogRef.current)}
              aria-label="Cerrar ficha de caso"
              className="w-11 h-11 rounded-full border border-[var(--border)] bg-white text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] flex items-center justify-center shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Media principal: solo imágenes en la ficha */}
          {mainImage && (
            <div className="relative w-full aspect-video min-h-[220px] rounded-2xl lg:rounded-3xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border)] mb-4">
              <Image
                src={mainImage.src}
                alt={mainImage.alt}
                fill
                sizes="(max-width: 1024px) 94vw, 920px"
                className="object-cover"
              />
            </div>
          )}

          {/* Tira de imágenes adicionales del caso */}
          {stripImages.length > 0 && (
            <div
              className={`grid grid-cols-1 gap-3.5 mb-8 ${
                stripImages.length === 1 ? "" : stripImages.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
              }`}
            >
              {stripImages.map((shot) => (
                <div
                  key={shot.src}
                  className="relative aspect-[4/3] min-h-[140px] rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]"
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 640px) 90vw, 300px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Reto / Solución */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] p-6">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)] block mb-2">
                El Reto
              </span>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {activeCase.challenge}
              </p>
            </div>
            <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] p-6">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)] block mb-2">
                Nuestra Solución
              </span>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {activeCase.solution}
              </p>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
