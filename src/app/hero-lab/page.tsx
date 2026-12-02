import type { Metadata } from "next";
import { HeroLabView } from "@/components/hero-lab/HeroLabView";

export const metadata: Metadata = {
  title: "Laboratorio de hero",
  robots: { index: false, follow: false },
};

/**
 * Laboratorio interno (noindex) para comparar propuestas de hero en vivo.
 * Cambia de variante con ?v=a…f en cliente para mantener compatibilidad con `output: "export"`.
 */
export default function HeroLabPage() {
  return <HeroLabView />;
}
