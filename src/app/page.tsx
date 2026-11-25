import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import CollaboratorsSlider from "@/components/sections/home/CollaboratorsSlider";
import Conocenos from "@/components/sections/home/Conocenos";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollThemeController } from "@/components/motion/ScrollThemeController";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

const QueHacemos = dynamic(() => import("@/components/sections/home/QueHacemos"), { ssr: true });
const Impacto = dynamic(() => import("@/components/sections/home/Impacto"), { ssr: true });
const CasosPreview = dynamic(() => import("@/components/sections/home/CasosPreview"), { ssr: true });
const Testimonios = dynamic(() => import("@/components/sections/home/Testimonios"), { ssr: true });
const ContactoMini = dynamic(() => import("@/components/sections/home/ContactoMini"), { ssr: true });

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      <SmoothScroll />
      <ScrollProgress />
      <Hero />
      <Conocenos />
      <section data-theme-section="light" className="w-full flex flex-col items-center">
        <h3 className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)] text-center mb-6 font-medium">
          Marcas que confían en nosotros
        </h3>
        <CollaboratorsSlider />
      </section>
      <QueHacemos />
      <Impacto />
      <CasosPreview />
      <Testimonios />
      <ContactoMini />
      <Footer />
      <ScrollThemeController />
    </div>
  );
}
