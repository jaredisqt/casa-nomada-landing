import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import Conocenos from "@/components/sections/home/Conocenos";
import MarqueeBand from "@/components/sections/home/MarqueeBand";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollThemeController } from "@/components/motion/ScrollThemeController";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { CursorFollower } from "@/components/motion/CursorFollower";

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
      <Hero />
      <Conocenos />
      <MarqueeBand />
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
