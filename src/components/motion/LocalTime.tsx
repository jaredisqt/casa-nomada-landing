"use client";

import { useSyncExternalStore } from "react";

// Villahermosa y Monterrey comparten zona horaria (sin horario de verano).
const FORMAT = new Intl.DateTimeFormat("es-MX", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "America/Mexico_City",
});

const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
};

/** Hora local en vivo. En SSR muestra "--:--" y se rellena tras hidratar. */
export function LocalTime() {
  const time = useSyncExternalStore(
    subscribe,
    () => FORMAT.format(new Date()),
    () => null,
  );

  return <span data-local-time className="tabular-nums">{time ?? "--:--"}</span>;
}
