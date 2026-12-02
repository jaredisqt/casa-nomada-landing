import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  experimental: {
    viewTransition: true,
  },
  // Fijar la raíz: un pnpm-lock.yaml en una carpeta superior hacía que Next
  // tomara esa carpeta como raíz del workspace y metiera en el build archivos
  // de otros proyectos (p. ej. un middleware que redirigía a /login).
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
