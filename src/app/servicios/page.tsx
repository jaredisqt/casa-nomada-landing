import type { Metadata } from "next";
import Servicios from "@/components/sections/Servicios";
import { SecondaryPageShell } from "@/components/layout/SecondaryPageShell";

export const metadata: Metadata = {
  title: "Servicios | Casa Nómada",
  description:
    "Estrategia Digital, Branding, Creación de Contenido, Campañas de Ads y Desarrollo Web. Construimos ecosistemas de marca premium en Villahermosa y Monterrey.",
};

export default function ServiciosPage() {
  return (
    <SecondaryPageShell>
      <Servicios />
    </SecondaryPageShell>
  );
}
