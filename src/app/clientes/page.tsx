import type { Metadata } from "next";
import Clientes from "@/components/sections/Clientes";
import { SecondaryPageShell } from "@/components/layout/SecondaryPageShell";

export const metadata: Metadata = {
  title: "Clientes & Portafolio | Casa Nómada",
  description:
    "Casos de éxito y archivo de proyectos de Casa Nómada — branding, estrategia digital, contenido audiovisual y desarrollo web.",
};

export default function ClientesPage() {
  return (
    <SecondaryPageShell>
      <Clientes />
    </SecondaryPageShell>
  );
}
