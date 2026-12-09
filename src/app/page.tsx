import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import Conocenos from "@/components/sections/home/Conocenos";
import MarqueeBand from "@/components/sections/home/MarqueeBand";
import { Pausa } from "@/components/ui/Pausa";
import { VideoPill } from "@/components/ui/VideoPill";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { CursorFollower } from "@/components/motion/CursorFollower";
import { ScrollThemeController } from "@/components/motion/ScrollThemeController";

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
      <CursorFollower />

      {/* Contenido opaco por encima del footer: al terminar, se "levanta" como un telón */}
      <div className="theme-surface relative z-10 bg-[var(--bg-primary)] lg:shadow-[0_40px_80px_-40px_rgb(0_0_0/0.25)]">
        <Hero />
        <Conocenos />
        <MarqueeBand />
        <QueHacemos />
        <Impacto />
        <Pausa theme="ink">
          Las cifras cuentan una parte. <VideoPill src="/cases/laut.mp4" start={2} /> El resto se ve en el trabajo.
        </Pausa>
        <CasosPreview />
        <Testimonios />
        <ContactoMini />
      </div>

      <div
        data-footer-curtain
        data-theme-section="light"
        className="relative z-0 lg:sticky lg:bottom-0 motion-reduce:lg:static"
      >
        <Footer />
      </div>

      <ScrollThemeController />
    </div>
  );
}
