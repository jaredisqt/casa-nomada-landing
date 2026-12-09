"use client";

import { ViewTransition, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { FlagshipCase } from "@/data/cases";
import { CountUp } from "@/components/motion/CountUp";
import LazyVideo from "@/components/ui/LazyVideo";

/**
 * Casos destacados como paneles que se expanden: en escritorio son columnas
 * y la activa se ensancha; en móvil son franjas y la activa se abre.
 * Todo el panel es un solo botón que abre la ficha del caso. En táctil, el
 * primer toque sobre un panel cerrado solo lo abre.
 */
export default function CasesPanels({
  cases,
  onOpen,
}: {
  cases: FlagshipCase[];
  onOpen: (biz: FlagshipCase) => void;
}) {
  const [activeId, setActiveId] = useState(cases[0]?.id);
  // Si el toque empezó sobre un panel cerrado (se mide antes de que el foco lo abra).
  const touchOnClosed = useRef(false);

  // /clientes#madan (o #715) abre directamente ese panel.
  useEffect(() => {
    const openFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      const match = cases.find((c) => c.id === hash || c.legacyId === hash);
      if (match) setActiveId(match.id);
    };
    const timer = setTimeout(openFromHash, 0);
    window.addEventListener("hashchange", openFromHash);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, [cases]);

  return (
    <div className="cases-panels">
      {cases.map((biz) => {
        const active = biz.id === activeId;
        const metrics = biz.phases.flatMap((phase) => phase.metrics ?? []).slice(0, 2);

        return (
          <article
            key={biz.id}
            id={biz.id}
            data-active={active || undefined}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setActiveId(biz.id);
            }}
            className="case-panel scroll-mt-28"
          >
            {biz.legacyId && (
              <span id={biz.legacyId} className="absolute -top-24" aria-hidden="true" />
            )}

            <ViewTransition name={`case-media-${biz.id}`} default="none">
              <div className="case-panel-media">
                {biz.mediaType === "video" ? (
                  <LazyVideo
                    src={biz.mediaSrc}
                    aria-label={`Video del caso ${biz.name}`}
                    className="absolute inset-0 w-full h-full"
                  />
                ) : (
                  <Image
                    src={biz.mediaSrc}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                )}
              </div>
            </ViewTransition>
            <div aria-hidden="true" className="case-panel-shade" />

            <div className="case-panel-head">
              <h3 className="case-panel-name font-bricolage">{biz.name}</h3>
              <p className="case-panel-loc">{biz.location}</p>
            </div>

            {metrics.length > 0 && (
              <dl className="case-panel-metrics">
                {metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt>{metric.label}</dt>
                    <dd className="font-bricolage">
                      <CountUp value={metric.value} className="tabular-nums" />
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <button
              type="button"
              aria-label={`Ver el caso ${biz.name}`}
              data-cursor="Ver caso"
              onPointerDown={(e) => {
                touchOnClosed.current = e.pointerType === "touch" && !active;
              }}
              onFocus={() => setActiveId(biz.id)}
              onClick={() => {
                const firstTouch = touchOnClosed.current;
                touchOnClosed.current = false;
                if (firstTouch) setActiveId(biz.id);
                else onOpen(biz);
              }}
              className="case-panel-hit"
            />
          </article>
        );
      })}
    </div>
  );
}
