import Image from "next/image";

export type BrandMarkVariant =
  | "logotipo"
  | "vlogotipo"
  | "isotipo-star"
  | "isotipo-connector"
  | "isotipo-compact";

interface BrandAssetSpec {
  src: string;
  width: number;
  height: number;
  defaultAlt: string;
}

export const BRAND_ASSETS: Record<BrandMarkVariant, BrandAssetSpec> = {
  /** Logotipo principal apilado: CASA / NOMADA */
  logotipo: {
    src: "/cn-isotipos/CN_Logotipo 8 (1).png",
    width: 5700,
    height: 2618,
    defaultAlt: "Casa Nómada",
  },
  /** Logotipo horizontal compacto: C. NOMADA */
  vlogotipo: {
    src: "/cn-isotipos/CN_VLogotipo 6.png",
    width: 5700,
    height: 2618,
    defaultAlt: "Casa Nómada",
  },
  /** Isotipo estrella radial de 5 N (cuadrado) */
  "isotipo-star": {
    src: "/cn-isotipos/CN_V2Isotipo 6.png",
    width: 2517,
    height: 2618,
    defaultAlt: "Isotipo Casa Nómada",
  },
  /** Isotipo conector horizontal: C ——— N */
  "isotipo-connector": {
    src: "/cn-isotipos/CN_Isotipo 8 (1).png",
    width: 5700,
    height: 2618,
    defaultAlt: "C — N",
  },
  /** Isotipo monograma compacto: C.N. */
  "isotipo-compact": {
    src: "/cn-isotipos/CN_VIsotipo 6.png",
    width: 5700,
    height: 2618,
    defaultAlt: "C.N.",
  },
};

export interface BrandMarkProps {
  variant: BrandMarkVariant;
  /** "dark" (tinta original oscura sobre crema/blanco) o "light" (invertido blanco sobre #1E1E1E / #02524F) */
  tone?: "dark" | "light";
  /** Si es decorativo, aplica alt="" y aria-hidden="true" para no ensuciar lectores de pantalla */
  decorative?: boolean;
  alt?: string;
  className?: string;
  priority?: boolean;
}

export function BrandMark({
  variant,
  tone = "dark",
  decorative = false,
  alt,
  className = "",
  priority = false,
}: BrandMarkProps) {
  const asset = BRAND_ASSETS[variant];
  const resolvedAlt = decorative ? "" : (alt ?? asset.defaultAlt);
  const toneClass = tone === "light" ? "brightness-0 invert" : "";

  return (
    <Image
      src={asset.src}
      alt={resolvedAlt}
      width={asset.width}
      height={asset.height}
      aria-hidden={decorative ? true : undefined}
      priority={priority}
      className={`object-contain select-none ${toneClass} ${className}`.trim()}
    />
  );
}
