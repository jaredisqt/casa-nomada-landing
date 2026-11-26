import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { RollingLabel } from "@/components/motion/RollingLabel";

export const TITLE = "Creatividad que transforma marcas.";

/** CTAs comunes a todas las variantes. `tone` adapta el secundario a fondos oscuros. */
export function HeroCtas({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Magnetic className="inline-flex">
        <Link
          href="/contacto"
          className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-medium text-white transition-[filter,scale] duration-200 hover:brightness-110 active:scale-[0.97]"
        >
          <RollingLabel>Iniciar proyecto</RollingLabel>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </Magnetic>
      <Magnetic className="inline-flex" strength={0.2}>
        <Link
          href="/clientes"
          className={`group inline-flex items-center justify-center gap-2 rounded-full border px-7 py-3.5 text-sm font-medium transition-[color,border-color,scale] duration-200 active:scale-[0.97] ${
            tone === "dark"
              ? "border-white/25 text-white hover:border-white"
              : "border-[var(--border)] bg-white/75 text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          }`}
        >
          <RollingLabel>Ver portafolio</RollingLabel>
          <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-[-45deg]" aria-hidden="true" />
        </Link>
      </Magnetic>
    </div>
  );
}

export const SUBTITLE =
  "Una célula creativa basada en Villahermosa y Monterrey, estructurando marcas de hospitalidad y comercio premium.";
