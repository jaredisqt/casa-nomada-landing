import type { Metadata } from "next";
import Contacto from "@/components/sections/Contacto";
import { SecondaryPageShell } from "@/components/layout/SecondaryPageShell";

export const metadata: Metadata = {
  title: "Contacto | Casa Nómada",
  description:
    "Iniciemos la conversación — cuéntanos sobre tu proyecto de branding, estrategia, contenido o desarrollo web en Villahermosa y Monterrey.",
};

export default function ContactoPage() {
  return (
    <SecondaryPageShell>
      <Contacto />
    </SecondaryPageShell>
  );
}
