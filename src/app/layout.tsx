import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/Providers";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  // Eje de ancho para la tipografía reactiva del hero (el peso ya es variable)
  axes: ["wdth"],
  variable: "--font-bricolage",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Casa Nómada | Agencia Creativa de Élite",
  description:
    "Casa Nómada es una célula creativa en Villahermosa y Monterrey, estructurando marcas de hospitalidad y comercio premium con estrategias digitales, contenido y desarrollo web.",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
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
      className={`${bricolageGrotesque.variable} ${inter.variable}`}
    >
      <body className="font-sans antialiased bg-[var(--bg-primary)] text-[var(--text-primary)] min-h-screen relative noise-overlay overflow-x-hidden">
        <Providers>
          <div className="relative ">
            <Navbar />
            <main className="pt-[calc(5.5rem+env(safe-area-inset-top,_0px))]">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}