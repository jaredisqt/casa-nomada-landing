---
name: casa-nomada-branding
description: Use when creating, styling, editing, or reviewing any UI component, page section, layout, CSS stylesheet, typography, color token, or logo/icon asset in the Casa Nomada project, or before picking any hex color, font class, or brand mark.
---

# Casa Nómada Brand & Design System

## Overview

Official visual identity, typography, color palette, and logo/isotipo rules for **Casa Nómada** — an independent creative studio (*célula creativa independiente*) in **Villahermosa & Monterrey** building brand ecosystems (Strategy, Branding, Content, Ads, Web UI/UX) for hospitality, gastronomy, healthcare, and premium commerce.

**Violating the letter of these brand rules is violating the spirit of the brand.**

## 1. Official Color Palette

Use CSS custom properties from `src/app/globals.css` or these exact hex values. Never introduce terracotta, desert sand, Tailwind blue/emerald/zinc defaults, or unapproved off-whites.

| Color Name | Hex | RGB | CSS Token / Theme | Approved Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Crema Principal** | `#E5E2DC` | `229, 226, 220` | `var(--bg-primary)` | Primary page surface; primary text on `#1E1E1E`; secondary text/accents on `#02524F`. |
| **Gris Detalles** | `#CECECE` | `206, 206, 206` | `var(--bg-secondary)`, `var(--border)` | Structural hairlines, borders, visual rest blocks from cream, and muted labels on dark/green surfaces. |
| **Verde Casa Nómada** | `#02524F` | `2, 82, 79` | `var(--accent)`, `data-theme-section="forest"`, `.surface-forest` | Primary CTA fills, active indicators, serif accent words, and green feature sections. |
| **Negro Claro** | `#1E1E1E` | `30, 30, 30` | `var(--text-primary)`, `data-theme-section="ink"`, `.surface-ink` | Statistics/impact dark view (`#impacto`), dark editorial sections, and primary ink on cream/white. |
| **Blanco Puro** | `#FFFFFF` | `255, 255, 255` | `var(--bg-card)`, `var(--brand-white)` | Elevated cards, form pills, button labels on `#02524F`, and headings on `#02524F`. |
| **Negro Puro** | `#000000` | `0, 0, 0` | `var(--brand-black)` | Maximum-contrast graphic details, video-masked display type, and dark card accents. |

**Technical blend note:** When masking video inside black display type over `#E5E2DC` with `mix-blend-mode: lighten` (e.g., Hero `"nómada"`), apply `filter: saturate(1.18) brightness(0.82)` (`brightness` last) so pixel channels stay `< 220` and never bleed onto the cream background. Inside `.surface-forest` / `data-theme-section="forest"`, `--accent` flips to `#E5E2DC`, so pair solid CTAs/badges on green surfaces with `bg-white text-[#1E1E1E]`.

## 2. Official Typography Hierarchy

All three brand families are configured in `src/app/layout.tsx` and mapped in `src/app/globals.css` (`@theme`):

| Role | Typeface | Tailwind Class | Source | Rules |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Display & Metrics** | **Bricolage Grotesque** | `font-bricolage` | `next/font/google` (`wght` + `wdth`) | Use for `h1`, `h2`, card `h3` headings, monumental words, and numeric metrics (`CountUp`). |
| **Editorial & Accent Titles** | **Awesome Serif Regular** | `font-awesome-serif` | `next/font/local` (`/public/fonts/AwesomeSerif-*.otf`) | Use for secondary editorial titles, pull-quotes, and expressive accent words inside headlines (commonly `font-awesome-serif italic font-normal text-[var(--accent)]`). Never use generic `font-serif`. |
| **Body & UI Copy** | **Kern** | `font-sans` (default on `<body>`) | `next/font/local` (`/public/fonts/Kern Regular.otf`, `Kern Bold.otf`) | Default for all paragraphs, nav links, buttons, inputs, and tags. Never load `Inter` or generic sans fonts. |
| **Micro Metadata** | System Monospace | `font-mono` | Tailwind default | Restrict to `10px–12px` uppercase eyebrows, index counters (`/01`), and technical tags. |

## 3. Official Logos & Isotipos (`/public/cn-isotipos/`)

Always render brand marks through `<BrandMark />` (`@/components/ui/BrandMark`). Never reference legacy `/logo.png` or invent `/logo.svg`.

| `<BrandMark variant>` | File in `/public/cn-isotipos/` | Intrinsic Size | Visual Form | Where to Use |
| :--- | :--- | :--- | :--- | :--- |
| `"logotipo"` | `CN_Logotipo 8 (1).png` | `5700×2618` | Stacked `CASA / NOMADA` | Master brand presence: monumental Footer header, manifesto/about signature (`h-10` to `h-44 w-auto`). |
| `"vlogotipo"` | `CN_VLogotipo 6.png` | `5700×2618` | Horizontal `C. NOMADA` | Compact brand lockup where horizontal space is tight: Navbar left slot (`h-8 sm:h-9 w-auto`), compact headers. |
| `"isotipo-star"` | `CN_V2Isotipo 6.png` | `2517×2618` | Square 5-`N` radial star | Navbar center (`w-7 h-7 sm:w-8 sm:h-8`), marquee separators, eyebrow bullets, line endings, favicon, `404` badge. |
| `"isotipo-connector"` | `CN_Isotipo 8 (1).png` | `5700×2618` | `C ——— N` connector | Small route and editorial connectors: `Villahermosa [C—N] Monterrey` (`h-3` to `h-3.5 w-auto`). |
| `"isotipo-compact"` | `CN_VIsotipo 6.png` | `5700×2618` | `C.N.` monogram | Micro-details, corner seals on cards, contact card stamp, and portfolio fallback logo (`h-4` to `h-6 w-auto`). |

### Mandatory `<BrandMark />` Rules
1. **Dark-background inversion:** Every PNG is dark ink on transparent background. On `#1E1E1E` (`ink`) or `#02524F` (`forest`) surfaces, pass `tone="light"` (applies `brightness-0 invert`).
2. **Decorative accessibility:** For eyebrows, separators, corner seals, and any mark inside `#hero`, pass `decorative` (`alt=""` and `aria-hidden="true"`).

## 4. Reference Implementation

```tsx
import { BrandMark } from "@/components/ui/BrandMark";

export function BrandSectionExample() {
  return (
    <section className="surface-ink py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[var(--text-muted)] mb-4">
          <BrandMark variant="isotipo-star" tone="light" decorative className="w-3.5 h-3.5" />
          Reconocimientos
        </span>
        <h2 className="font-bricolage font-extrabold text-4xl lg:text-5xl tracking-tight text-[var(--text-primary)] mb-10">
          Dirección creativa que{" "}
          <span className="font-awesome-serif italic font-normal text-[#E5E2DC]">trasciende.</span>
        </h2>

        <article className="relative rounded-3xl bg-[var(--bg-card)] text-[#E5E2DC] border border-[var(--border)] p-8">
          <BrandMark
            variant="isotipo-compact"
            tone="light"
            decorative
            className="absolute top-7 right-7 h-4 w-auto opacity-70"
          />
          <h3 className="font-bricolage font-bold text-2xl mb-2">Ecosistemas de hospitalidad</h3>
          <p className="font-sans text-base leading-relaxed text-[var(--text-secondary)]">
            Estrategia, identidad y plataformas digitales desde Villahermosa y Monterrey.
          </p>
        </article>
      </div>
    </section>
  );
}
```

## 5. Rationalizations & Red Flags

| Excuse / Rationalization | Reality |
| :--- | :--- |
| "Casa Nómada sounds like a boutique hotel/coliving, I'll write stay/travel copy and warm terracotta `#C86D51`." | Casa Nómada is a **creative agency**, and its only accent color is `#02524F` green over `#E5E2DC` cream, `#CECECE` gray, `#1E1E1E`, `#FFFFFF`, and `#000000`. |
| "I'll use `#FAF8F5` or `#1A1A1A` — it's almost the same cream/black." | Legacy pre-brand tokens are retired. Always use `#E5E2DC` and `#1E1E1E` (or CSS variables). |
| "I'll use Tailwind `font-serif` for the editorial title." | `font-serif` renders system Times/Georgia. Always use `font-awesome-serif` (`Awesome Serif Regular`) paired with `font-bricolage` and `font-sans` (`Kern`). |
| "I'll drop `<img src='/logo.png'>` in a dark `#1E1E1E` card." | Legacy `/logo.png` is deprecated and dark PNGs vanish on dark surfaces. Use `<BrandMark variant="..." tone="light" />`. |

### Red Flags — STOP and Fix Immediately
- Any hardcoded hex outside `#E5E2DC`, `#CECECE`, `#02524F` (and its `#013D3B`/`#03635F` discipline shades), `#1E1E1E`, `#FFFFFF`, `#000000` (except semantic form error `#B42318`). Use palette-derived mixes rather than unrelated grays for tonal variants.
- Using `font-serif`, `Inter`, or omitting `font-bricolage` / `font-awesome-serif`.
- Referencing `/logo.png` or rendering dark `<BrandMark />` without `tone="light"` on `#1E1E1E` or `#02524F`.
