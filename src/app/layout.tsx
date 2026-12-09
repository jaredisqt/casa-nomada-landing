import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import localFont from "next/font/local";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/Providers";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  // Eje de ancho para la tipografía reactiva del hero (el peso ya es variable)
  axes: ["wdth"],
  variable: "--font-bricolage-var",
  display: "swap",
});

const kern = localFont({
  src: [
    {
      path: "../../public/fonts/Kern Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Kern Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-kern-var",
  display: "swap",
});

const awesomeSerif = localFont({
  src: [
    {
      path: "../../public/fonts/AwesomeSerif-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/AwesomeSerifItalic-MedRegular.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/AwesomeSerif-SemiBoldRegular.otf",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-awesome-serif-var",
  display: "swap",
});

// Corte condensado ("Tall") de la misma familia: titulares tipo cartel
const awesomeSerifTall = localFont({
  src: "../../public/fonts/AwesomeSerif-MediumTall.otf",
  weight: "500",
  style: "normal",
  variable: "--font-awesome-tall-var",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Casa Nómada | Agencia Creativa de Élite",
  description:
    "Casa Nómada es una célula creativa en Villahermosa y Monterrey, estructurando marcas de hospitalidad y comercio premium con estrategias digitales, contenido y desarrollo web.",
  icons: {
    icon: "/cn-isotipos/CN_V2Isotipo 6.png",
    apple: "/cn-isotipos/CN_V2Isotipo 6.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#E5E2DC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${bricolageGrotesque.variable} ${kern.variable} ${awesomeSerif.variable} ${awesomeSerifTall.variable}`}
    >
      <body className="font-sans antialiased bg-[var(--bg-primary)] text-[var(--text-primary)] min-h-screen relative noise-overlay overflow-x-clip">
        <Providers>
          <div className="relative">
            <Navbar />
            <main className="pt-[calc(5.5rem+env(safe-area-inset-top,_0px))]">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
