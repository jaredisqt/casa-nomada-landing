# Rediseño scroll-driven de la Home (`/`) — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convertir la ruta `/` en una experiencia scroll-driven de agencia creativa (parallax por capas, reveals ligados al scroll, cambio de color de la página al hacer scroll, sección horizontal fijada, marquee sensible a la velocidad, cursor contextual y footer "telón") conservando las fuentes y la paleta actuales.

**Architecture:** Tres capas de motion, cada una con un trabajo distinto: (1) **CSS Scroll-Driven Animations** nativas (`animation-timeline: scroll()/view()`) para todo lo decorativo y lineal (parallax del hero, barra de progreso, clip-path reveals, titulares que escalan), como mejora progresiva bajo `@supports`; (2) **Framer Motion** (ya instalado, `LazyMotion` + `m`) para lo que necesita estado o física: palabras que se encienden, cards apiladas, horizontal pin, marquee por velocidad, magnetic, cursor, count-up; (3) **Lenis** para smooth scroll solo en la home y solo con puntero fino. El cambio de color se resuelve con tokens CSS registrados con `@property` que transicionan en `:root`, y un `IntersectionObserver` que escribe `data-scroll-theme` según la sección que cruza el centro del viewport.

**Tech Stack:** Next.js 16.2.9 (App Router), React 19.2, Tailwind CSS v4, framer-motion 12.42, lenis 1.3.x (nuevo), @playwright/test (nuevo, dev).

## Global Constraints

- **Tipografía:** solo `font-bricolage` (Bricolage Grotesque, display) y `font-sans` (Inter, texto). No se agregan fuentes.
- **Paleta:** solo los valores existentes `#FAF8F5`, `#F0ECE6`, `#FFFFFF`, `#1A1A1A`, `#6B6B6B`, `#999999`, `#475C4D`, `#E8E4DE` y transparencias (`rgb(... / α)`) de ellos. Nada de gradientes de texto, neón ni glows de color con offset cero.
- **Copy:** se conserva todo el copy existente en español. Copy nuevo sin em dash (—) visible.
- **Rendimiento:** animar solo `transform`, `translate`, `scale`, `opacity`, `clip-path` y los tokens de color del tema. Nunca `width/height/top/left/margin`. Nada de `transition: all` en código nuevo.
- **Movimiento reducido (por caso, no global):** cada efecto declara su comportamiento con `prefers-reduced-motion`. CSS: animaciones espaciales dentro de `@media (prefers-reduced-motion: no-preference)`. JS: `useReducedMotion()` de framer-motion. Ojo: `<MotionConfig reducedMotion="user">` **no** neutraliza valores ligados con `style={{ x }}`/`useTransform`, por eso cada componente los condiciona explícitamente. Los cambios de color (tier 3) se mantienen.
- **Scroll-driven CSS:** siempre bajo `@supports ((animation-timeline: view()) and (animation-range: entry))` (o `scroll()` + `animation-range: 0% 100%` para timelines de scroll). Son decorativos: sin fallback JS ni polyfill (mejora progresiva). `animation-timeline`/`animation-range` se declaran **después** del shorthand `animation`.
- **Sticky:** ningún ancestro de un elemento `sticky` puede tener `overflow: hidden/auto`; usar `overflow-clip` (`overflow-x-clip`) para recortar.
- **Puntero:** efectos de cursor/magnetic/pointer-parallax solo con `(hover: hover) and (pointer: fine)`. En touch, scroll nativo (Lenis desactivado).
- **Accesibilidad:** contenido en movimiento > 5 s con control de pausa (WCAG 2.2.2). Texto decorativo duplicado con `aria-hidden="true"`. Contraste ≥ 4.5:1 para texto normal en los tres temas.
- **Alcance:** solo la ruta `/`. Lenis, tema por scroll, cursor y barra de progreso se montan en `src/app/page.tsx`, no en el layout raíz, y limpian su estado al desmontar.
- **Next 16:** antes de tocar APIs de Next, leer la guía correspondiente en `node_modules/next/dist/docs/` (AGENTS.md). En `next/image` usar `preload`/`fetchPriority`, no `priority`.

---

## Dirección creativa

Skills consultadas: `modern-web-guidance` (guías `parallax-scroll-effects`, `scroll-entry-exit-effects`, `scrollytelling`, `scroll-progress-indicator`, `motion`, `design-token-reactivity`), `scroll-craft` (curva de sensaciones, un solo pico, variedad de dispositivos, reglas duras), `accessible-animation` (tiers de movimiento), `60fps-animation`, `micro-interaction`, `gsap-web`/`gsap-react` (patrón Lenis) y `writing-plans`.

**Por qué no GSAP:** las skills `gsap-react` recomiendan GSAP "a menos que el usuario ya haya elegido otra librería". El proyecto ya usa Framer Motion en todas las secciones y en el Navbar; sumar GSAP + ScrollTrigger duplicaría el runtime de animación (~70 KB) para efectos que `useScroll`/`useTransform` + sticky y CSS scroll-driven resuelven igual. Lenis se integra sin sincronización especial porque mueve el scroll nativo de `window`, que es lo que lee `useScroll`.

**Conflicto entre skills resuelto:** `accessible-animation` sugiere una red global `animation-duration: 0.01ms !important`; la guía `motion` de `modern-web-guidance` dice explícitamente **no** hacerlo ("can cause certain animations to become more jarring") y manejar el movimiento reducido caso por caso. Se sigue `modern-web-guidance`.

**Viaje y curva de sensaciones (scroll-craft):**

| # | Sección | Tema | Sensación | Dispositivo |
|---|---|---|---|---|
| 1 | Hero | light | Impacto, profundidad | Parallax por capas (CSS `scroll(root)`) + pointer parallax + CTAs magnéticos |
| 2 | Conócenos | light | Intimidad, calma | Manifiesto que se enciende palabra por palabra + clip-path reveal |
| 3 | Marcas | light | Ritmo, energía | Doble marquee que reacciona a la velocidad del scroll |
| 4 | Servicios | light | Sustancia | Cards sticky que se apilan y escalan |
| 5 | Impacto | **ink** `#1A1A1A` | Contraste, tensión silenciosa | Cambio de color de toda la página + count-up |
| 6 | Casos | **forest** `#475C4D` | **Pico** (la sección más larga) | Pin + scroll horizontal + cursor "Ver caso" |
| 7 | Testimonios | light | Resolución, calidez | Regreso a la luz (transición de color) |
| 8 | Contacto | light | Compromiso | "Hablemos." escala con el scroll + submit magnético |
| 9 | Footer | light | Cierre que se sostiene | Footer telón (sticky reveal) |

Frase "cuéntaselo a alguien": *"Es el sitio donde la página entera se vuelve verde y el portafolio se desliza de lado mientras bajas."*

Reglas de scroll-craft adoptadas: nada de indicador "scroll"/flecha animada, nada de contadores `01 / 06`, un solo pico, nunca el mismo dispositivo dos veces seguidas, scrim solo donde hay texto.

---

## Mapa de archivos

| Archivo | Acción | Responsabilidad |
|---|---|---|
| `package.json` | Modificar | deps `lenis`, `@playwright/test`; script `test` |
| `playwright.config.ts` | Crear | Proyectos desktop (1440×900) y mobile (Pixel 7) |
| `tests/redesign/home.spec.ts` | Crear | Pruebas e2e de cada efecto |
| `src/app/globals.css` | Modificar | Tokens `@property`, temas, utilidades scroll-driven |
| `src/app/page.tsx` | Modificar | Ensamblado, montaje de controladores, footer telón |
| `src/components/motion/SmoothScroll.tsx` | Crear | Lenis (home, puntero fino, sin reduced motion) |
| `src/components/motion/ScrollThemeController.tsx` | Crear | `data-scroll-theme` en `<html>` según sección |
| `src/components/motion/ScrollProgress.tsx` | Crear | Barra de progreso CSS-only |
| `src/components/motion/Magnetic.tsx` | Crear | Envoltorio magnético con spring |
| `src/components/motion/usePointerParallax.ts` | Crear | Escribe `--px/--py` en un contenedor |
| `src/components/motion/ScrollWordReveal.tsx` | Crear | Párrafo cuyas palabras se encienden con el scroll |
| `src/components/motion/VelocityMarquee.tsx` | Crear | Marquee infinito sensible a velocidad |
| `src/components/motion/CountUp.tsx` | Crear | Número que cuenta al entrar en viewport |
| `src/components/motion/CursorFollower.tsx` | Crear | Burbuja con etiqueta sobre `[data-cursor]` |
| `src/components/motion/useIsDesktop.ts` | Crear | `matchMedia("(min-width: 1024px)")` vía `useSyncExternalStore` |
| `src/components/sections/home/MarqueeBand.tsx` | Crear | Logos + servicios en marquee, botón de pausa |
| `src/components/sections/home/CollaboratorsSlider.tsx` | Modificar | Exportar `COLLABORATORS` (se sigue usando en `/clientes`) |
| `src/components/sections/Hero.tsx` | Modificar | Capas de parallax, CTAs magnéticos |
| `src/components/sections/home/Conocenos.tsx` | Modificar | Manifiesto + clip reveal |
| `src/components/sections/home/QueHacemos.tsx` | Reescribir | Cards sticky apiladas |
| `src/components/sections/home/Impacto.tsx` | Modificar | Tema ink, count-up, tokens |
| `src/components/sections/home/CasosPreview.tsx` | Reescribir | Pin horizontal desktop, tema forest |
| `src/components/sections/home/Testimonios.tsx` | Modificar | Marca de tema, typo "nostros" |
| `src/components/sections/home/ContactoMini.tsx` | Modificar | "Hablemos." scroll-linked, submit magnético |
| `src/components/layout/Navbar.tsx` | Modificar | Bloquear tokens claros (`theme-lock-light`) |

---

### Task 1: Infraestructura de pruebas (Playwright)

**Files:**
- Modify: `package.json`
- Modify: `.gitignore`
- Create: `playwright.config.ts`
- Create: `tests/redesign/home.spec.ts`

**Interfaces:**
- Produces: `npm run test` ejecuta Playwright con proyectos `desktop` y `mobile`; helper `scrollToCenter(page, selector)` en `tests/redesign/home.spec.ts` que usan todas las tareas siguientes.

- [ ] **Step 1: Instalar dependencias**

Run:
```bash
npm install -D @playwright/test
npx playwright install chromium
```

- [ ] **Step 2: Agregar el script `test` en `package.json`** (CLAUDE.md ya documenta `npm run test`, pero el script no existe)

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint",
  "test": "playwright test",
  "doctor": "npx react-doctor@latest"
}
```

- [ ] **Step 3: Ignorar artefactos de Playwright** — agregar al final de `.gitignore`:

```gitignore
# playwright
/test-results/
/playwright-report/
/blob-report/
```

- [ ] **Step 4: Crear `playwright.config.ts`**

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 45_000,
  expect: { timeout: 8_000 },
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 120_000,
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"] },
    },
  ],
});
```

- [ ] **Step 5: Crear la prueba base `tests/redesign/home.spec.ts`**

```ts
import { test, expect, type Page } from "@playwright/test";

export async function scrollToCenter(page: Page, selector: string) {
  await page.evaluate((sel) => {
    document.querySelector(sel)?.scrollIntoView({ block: "center", behavior: "instant" });
  }, selector);
  // deja que IntersectionObserver / rAF corran
  await page.waitForTimeout(400);
}

test.describe("home: base", () => {
  test("renderiza el h1 y no tiene scroll horizontal", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Creatividad");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
```

- [ ] **Step 6: Correr la prueba base**

Run: `npm run test`
Expected: PASS en `desktop` y `mobile` (verifica que la home actual sirve de línea base).

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json .gitignore playwright.config.ts tests/redesign/home.spec.ts
git commit -m "test(home): add playwright e2e setup for redesign"
```

---

### Task 2: Cimientos de motion (Lenis, `overflow-clip`, grano con reduced motion)

**Files:**
- Modify: `package.json` (dep `lenis`)
- Create: `src/components/motion/SmoothScroll.tsx`
- Modify: `src/app/globals.css` (bloque `html { scroll-behavior }` y `.noise-overlay`)
- Modify: `src/app/page.tsx`
- Test: `tests/redesign/home.spec.ts`

**Interfaces:**
- Produces: `export function SmoothScroll(): null` (montado en `page.tsx`). El wrapper de la home pasa a `overflow-x-clip`, requisito de los `sticky` de las Tasks 8, 10 y 11.

- [ ] **Step 1: Escribir la prueba que falla** — agregar a `tests/redesign/home.spec.ts`:

```ts
test.describe("home: smooth scroll", () => {
  test("activa Lenis con puntero fino", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Lenis solo con puntero fino");
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/\blenis\b/);
  });

  test("no activa Lenis con reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForTimeout(500);
    await expect(page.locator("html")).not.toHaveClass(/\blenis\b/);
  });

  test("el wrapper de la home no rompe sticky (overflow clip)", async ({ page }) => {
    await page.goto("/");
    const overflowX = await page.evaluate(
      () => getComputedStyle(document.querySelector("main > div")!).overflowX,
    );
    expect(overflowX).toBe("clip");
  });
});
```

- [ ] **Step 2: Correr para verificar que falla**

Run: `npx playwright test -g "smooth scroll"`
Expected: FAIL (no existe la clase `lenis`; `overflowX` es `"hidden"`).

- [ ] **Step 3: Instalar Lenis**

Run: `npm install lenis`

- [ ] **Step 4: Crear `src/components/motion/SmoothScroll.tsx`**

```tsx
"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";
import "lenis/dist/lenis.css";

/**
 * Smooth scroll solo para la home, solo con puntero fino y sin reduced motion.
 * Lenis mueve el scroll nativo de window, así que useScroll de framer-motion
 * y las CSS scroll timelines siguen funcionando sin sincronización extra.
 */
export function SmoothScroll() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      anchors: true,
    });

    return () => lenis.destroy();
  }, [reduce]);

  return null;
}
```

- [ ] **Step 5: Ajustar `src/app/globals.css`**

Reemplazar:
```css
/* ─── Base ─── */
html {
  scroll-behavior: smooth;
}
```
por:
```css
/* ─── Base ─── */
@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}
```

Y agregar justo después del bloque `.noise-overlay::before { ... }`:
```css
@media (prefers-reduced-motion: reduce) {
  .noise-overlay::before {
    animation: none;
  }
}
```

- [ ] **Step 6: Ajustar `src/app/page.tsx`**

Agregar el import:
```tsx
import { SmoothScroll } from "@/components/motion/SmoothScroll";
```
Reemplazar `<div className="overflow-x-hidden">` por:
```tsx
<div className="overflow-x-clip">
  <SmoothScroll />
```
(`overflow-x: hidden` convierte el div en contenedor de scroll y rompe todo `position: sticky` descendiente; `clip` recorta igual sin ese efecto.)

- [ ] **Step 7: Correr las pruebas**

Run: `npx playwright test -g "smooth scroll|base"`
Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add package.json package-lock.json src/components/motion/SmoothScroll.tsx src/app/globals.css src/app/page.tsx tests/redesign/home.spec.ts
git commit -m "feat(home): add lenis smooth scroll and sticky-safe overflow clip"
```

---

### Task 3: Cambio de color de la página al hacer scroll (temas por sección)

**Files:**
- Modify: `src/app/globals.css`
- Create: `src/components/motion/ScrollThemeController.tsx`
- Modify: `src/components/layout/Navbar.tsx:166`
- Modify: `src/app/page.tsx`
- Test: `tests/redesign/home.spec.ts`

**Interfaces:**
- Produces: atributo `data-theme-section="light" | "ink" | "forest"` que cada sección de las Tasks 4–11 coloca en su elemento raíz; `export type ScrollTheme = "light" | "ink" | "forest"`; `export function ScrollThemeController(): null`. Clase utilitaria `.theme-lock-light`.

- [ ] **Step 1: Escribir la prueba que falla**

```ts
test.describe("home: tema por scroll", () => {
  test("el fondo cambia a ink en Impacto y a forest en Casos", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-scroll-theme", "light");

    await scrollToCenter(page, "#impacto");
    await expect(html).toHaveAttribute("data-scroll-theme", "ink");
    await expect
      .poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor))
      .toBe("rgb(26, 26, 26)");

    await scrollToCenter(page, "#casos");
    await expect(html).toHaveAttribute("data-scroll-theme", "forest");
  });

  test("al salir de la home se limpia el tema", async ({ page }) => {
    await page.goto("/");
    await scrollToCenter(page, "#impacto");
    await page.goto("/servicios");
    await expect(page.locator("html")).not.toHaveAttribute("data-scroll-theme");
  });

  test("el navbar conserva texto oscuro en tema ink", async ({ page }) => {
    await page.goto("/");
    await scrollToCenter(page, "#impacto");
    const color = await page.evaluate(
      () => getComputedStyle(document.querySelector("body > div header")!).getPropertyValue("--text-primary").trim(),
    );
    expect(color.toLowerCase()).toBe("#1a1a1a");
  });
});
```

> Nota: `#impacto` y `#casos` se crean en las Tasks 9 y 10; hasta entonces estas pruebas fallan por selector. Para validar esta tarea de forma aislada, en el Step 6 se marcan temporalmente las secciones actuales.

- [ ] **Step 2: Correr para verificar que falla**

Run: `npx playwright test -g "tema por scroll"`
Expected: FAIL (`data-scroll-theme` no existe).

- [ ] **Step 3: Tokens registrados y temas en `src/app/globals.css`** — agregar después del bloque `:root { ... }`:

```css
/* ─── Scroll themes: on-scroll color change ───
   Registrar los tokens como <color> permite que :root los transicione
   y que todos los descendientes hereden el valor interpolado. */
@property --bg-primary { syntax: "<color>"; inherits: true; initial-value: #FAF8F5; }
@property --bg-secondary { syntax: "<color>"; inherits: true; initial-value: #F0ECE6; }
@property --text-primary { syntax: "<color>"; inherits: true; initial-value: #1A1A1A; }
@property --text-secondary { syntax: "<color>"; inherits: true; initial-value: #6B6B6B; }
@property --text-muted { syntax: "<color>"; inherits: true; initial-value: #999999; }
@property --border { syntax: "<color>"; inherits: true; initial-value: #E8E4DE; }
@property --accent { syntax: "<color>"; inherits: true; initial-value: #475C4D; }

:root {
  transition-property: --bg-primary, --bg-secondary, --text-primary, --text-secondary,
    --text-muted, --border, --accent;
  transition-duration: 700ms;
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}

/* Cambio de color = tier 3 (no vestibular): se mantiene, solo más corto. */
@media (prefers-reduced-motion: reduce) {
  :root { transition-duration: 200ms; }
}

:root[data-scroll-theme="ink"] {
  --bg-primary: #1A1A1A;
  --bg-secondary: rgb(250 248 245 / 0.06);
  --text-primary: #FAF8F5;
  --text-secondary: rgb(250 248 245 / 0.72);
  --text-muted: rgb(250 248 245 / 0.55);
  --border: rgb(250 248 245 / 0.14);
}

:root[data-scroll-theme="forest"] {
  --bg-primary: #475C4D;
  --bg-secondary: rgb(26 26 26 / 0.14);
  --text-primary: #FAF8F5;
  --text-secondary: rgb(250 248 245 / 0.85);
  --text-muted: rgb(250 248 245 / 0.75); /* ≈4.6:1 sobre #475C4D */
  --border: rgb(250 248 245 / 0.22);
  --accent: #FAF8F5;
}

/* Componentes con fondo claro fijo (navbar) no deben heredar el tema. */
.theme-lock-light {
  --bg-primary: #FAF8F5;
  --bg-secondary: #F0ECE6;
  --text-primary: #1A1A1A;
  --text-secondary: #6B6B6B;
  --text-muted: #999999;
  --border: #E8E4DE;
  --accent: #475C4D;
}
```

- [ ] **Step 4: Crear `src/components/motion/ScrollThemeController.tsx`**

```tsx
"use client";

import { useEffect } from "react";

export type ScrollTheme = "light" | "ink" | "forest";

/**
 * Observa las secciones con [data-theme-section] y aplica a <html> el tema de la
 * que cruza la línea central del viewport. rootMargin -50%/-50% reduce el root a
 * una línea, así siempre hay exactamente una sección "activa".
 */
export function ScrollThemeController() {
  useEffect(() => {
    const root = document.documentElement;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-theme-section]"),
    );
    if (sections.length === 0) return;

    root.dataset.scrollTheme = "light";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const theme = (entry.target as HTMLElement).dataset.themeSection as
            | ScrollTheme
            | undefined;
          if (theme) root.dataset.scrollTheme = theme;
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      delete root.dataset.scrollTheme;
    };
  }, []);

  return null;
}
```

- [ ] **Step 5: Bloquear el navbar en tema claro** — en el `<header ref={navRef}>` de `src/components/layout/Navbar.tsx:166` cambiar:

```tsx
className="fixed top-0 left-0 right-0 z-[1000] pointer-events-none"
```
por:
```tsx
className="theme-lock-light fixed top-0 left-0 right-0 z-[1000] pointer-events-none"
```
(La píldora del navbar tiene fondo fijo `#F4F1ED`; sin esto su texto se volvería crema en el tema ink.)

- [ ] **Step 6: Montar el controlador en `src/app/page.tsx`**

```tsx
import { ScrollThemeController } from "@/components/motion/ScrollThemeController";
```
y como **último hijo** del `<div className="overflow-x-clip">`:
```tsx
<ScrollThemeController />
```
Para validar la tarea antes de las Tasks 9–10, añadir temporalmente `id="impacto" data-theme-section="ink"` al `<section>` de `Impacto.tsx`, `id="casos" data-theme-section="forest"` al `<section>` de `CasosPreview.tsx`, y `data-theme-section="light"` a los `<section>` de `Hero.tsx`, `Conocenos.tsx`, `QueHacemos.tsx` y `ContactoMini.tsx` (las Tasks siguientes los dejan definitivos).

- [ ] **Step 7: Correr las pruebas**

Run: `npx playwright test -g "tema por scroll"`
Expected: PASS. Ojo: Impacto usa hoy `bg-[var(--text-primary)]`, que en tema ink se vuelve crema y deja su texto blanco ilegible; mientras llega la Task 9 (que lo migra a tokens), cambiar temporalmente esa clase por `bg-[#1A1A1A]`.

- [ ] **Step 8: Commit**

```bash
git add src/app/globals.css src/components/motion/ScrollThemeController.tsx src/components/layout/Navbar.tsx src/app/page.tsx src/components/sections tests/redesign/home.spec.ts
git commit -m "feat(home): change page colors on scroll with registered theme tokens"
```

---

### Task 4: Barra de progreso de scroll (CSS-only)

**Files:**
- Create: `src/components/motion/ScrollProgress.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/app/page.tsx`
- Test: `tests/redesign/home.spec.ts`

**Interfaces:**
- Produces: `export function ScrollProgress(): JSX.Element` (server component, sin JS).

- [ ] **Step 1: Escribir la prueba que falla**

```ts
test.describe("home: progreso", () => {
  test("la barra de progreso crece con el scroll", async ({ page }) => {
    await page.goto("/");
    const bar = page.locator("[data-scroll-progress]");
    await expect(bar).toHaveAttribute("aria-hidden", "true");
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight / 2, behavior: "instant" }));
    await page.waitForTimeout(300);
    const scaleX = await bar.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
    expect(scaleX).toBeGreaterThan(0.2);
    expect(scaleX).toBeLessThan(0.9);
  });
});
```

- [ ] **Step 2: Correr para verificar que falla**

Run: `npx playwright test -g "progreso"`
Expected: FAIL (no existe `[data-scroll-progress]`).

- [ ] **Step 3: Crear `src/components/motion/ScrollProgress.tsx`**

```tsx
export function ScrollProgress() {
  return <div data-scroll-progress aria-hidden="true" className="scroll-progress" />;
}
```

- [ ] **Step 4: CSS en `src/app/globals.css`** (al final del archivo, nueva sección)

```css
/* ─── Scroll-driven utilities (progressive enhancement) ─── */
.scroll-progress {
  position: fixed;
  inset: 0 0 auto 0;
  height: 3px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: 0 50%;
  pointer-events: none;
  z-index: 1001;
}

@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: scroll()) {
    @keyframes grow-progress {
      from { transform: scaleX(0); }
      to { transform: scaleX(1); }
    }

    .scroll-progress {
      animation: grow-progress linear both;
      animation-timeline: scroll(root);
    }
  }
}
```

- [ ] **Step 5: Montar en `src/app/page.tsx`**

```tsx
import { ScrollProgress } from "@/components/motion/ScrollProgress";
```
justo después de `<SmoothScroll />`:
```tsx
<ScrollProgress />
```

- [ ] **Step 6: Correr la prueba**

Run: `npx playwright test -g "progreso"`
Expected: PASS (Chromium soporta scroll timelines).

- [ ] **Step 7: Commit**

```bash
git add src/components/motion/ScrollProgress.tsx src/app/globals.css src/app/page.tsx tests/redesign/home.spec.ts
git commit -m "feat(home): add css scroll-driven progress bar"
```

---

### Task 5: Hero con parallax por capas, pointer parallax y CTAs magnéticos

**Files:**
- Create: `src/components/motion/Magnetic.tsx`
- Create: `src/components/motion/usePointerParallax.ts`
- Modify: `src/components/sections/Hero.tsx`
- Modify: `src/app/globals.css`
- Test: `tests/redesign/home.spec.ts`

**Interfaces:**
- Produces:
  - `export function Magnetic(props: { children: ReactNode; strength?: number; className?: string }): JSX.Element` (reutilizado en Task 10).
  - `export function usePointerParallax(ref: RefObject<HTMLElement | null>): void` — escribe `--px` y `--py` en `[-1, 1]` sobre el elemento.
  - Clases CSS `.hero-plane` (variables `--hero-shift`, `--hero-opacity`, `--hero-scale`) y `.hero-depth` (variable `--depth` en px por unidad de puntero).

- [ ] **Step 1: Escribir la prueba que falla**

```ts
test.describe("home: hero", () => {
  test("las capas del hero se desplazan a distinta velocidad", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop");
    await page.goto("/");
    const planes = page.locator("[data-hero-plane]");
    await expect(planes).toHaveCount(4);
    await page.evaluate(() => window.scrollTo({ top: 450, behavior: "instant" }));
    await page.waitForTimeout(300);
    const ys = await planes.evaluateAll((els) =>
      els.map((el) => new DOMMatrix(getComputedStyle(el).transform).f),
    );
    expect(new Set(ys.map((y) => Math.round(y))).size).toBeGreaterThan(2);
  });

  test("con reduced motion las capas no se mueven", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const names = await page
      .locator("[data-hero-plane]")
      .evaluateAll((els) => els.map((el) => getComputedStyle(el).animationName));
    expect(names.every((n) => n === "none")).toBe(true);
    await expect(page.getByRole("link", { name: "Iniciar proyecto" })).toBeVisible();
  });
});
```

- [ ] **Step 2: Correr para verificar que falla**

Run: `npx playwright test -g "hero"`
Expected: FAIL (no existen `[data-hero-plane]`).

- [ ] **Step 3: Crear `src/components/motion/Magnetic.tsx`**

```tsx
"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

interface MagneticProps {
  children: ReactNode;
  /** Fracción de la distancia al centro que se desplaza el elemento. */
  strength?: number;
  className?: string;
}

const SPRING = { stiffness: 220, damping: 16, mass: 0.4 };

export function Magnetic({ children, strength = 0.3, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, SPRING);
  const y = useSpring(my, SPRING);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    my.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <m.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={reduce ? undefined : { x, y }}
      className={className ?? "inline-flex"}
    >
      {children}
    </m.div>
  );
}
```

- [ ] **Step 4: Crear `src/components/motion/usePointerParallax.ts`**

```ts
"use client";

import { useEffect, type RefObject } from "react";

const QUERY =
  "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)";

/** Escribe --px / --py (rango -1..1) en el elemento, una vez por frame. */
export function usePointerParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia(QUERY).matches) return;

    let frame = 0;

    const handleMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const px = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const py = ((event.clientY - rect.top) / rect.height) * 2 - 1;
        el.style.setProperty("--px", px.toFixed(3));
        el.style.setProperty("--py", py.toFixed(3));
      });
    };

    const handleLeave = () => {
      cancelAnimationFrame(frame);
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };

    el.addEventListener("pointermove", handleMove);
    el.addEventListener("pointerleave", handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, [ref]);
}
```

- [ ] **Step 5: CSS del hero en `src/app/globals.css`** (dentro de la sección "Scroll-driven utilities")

```css
/* Hero: palabra monumental en contorno (decorativa) */
.hero-outline {
  color: transparent;
  -webkit-text-stroke: 1.5px color-mix(in srgb, var(--text-primary) 14%, transparent);
}

/* Hero: cada plano sale a distinta velocidad durante los primeros 100vh.
   scroll(root) es correcto porque el hero está al inicio del documento. */
@media (prefers-reduced-motion: no-preference) {
  @supports ((animation-timeline: scroll()) and (animation-range: 0% 100%)) {
    @keyframes hero-plane {
      to {
        transform: translate3d(0, var(--hero-shift, 0), 0) scale(var(--hero-scale, 1));
        opacity: var(--hero-opacity, 1);
      }
    }

    .hero-plane {
      animation: hero-plane linear both;
      animation-timeline: scroll(root);
      animation-range: 0px 100vh;
    }
  }
}

/* Hero: profundidad al mover el mouse. Usa `translate` (propiedad individual)
   para componer con el `transform` del scroll sin pisarlo. */
@media (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) {
  .hero-depth {
    translate:
      calc(var(--px, 0) * var(--depth, 0) * 1px)
      calc(var(--py, 0) * var(--depth, 0) * 1px);
    transition: translate 600ms cubic-bezier(0.16, 1, 0.3, 1);
  }
}
```

- [ ] **Step 6: Reescribir `src/components/sections/Hero.tsx`** (variants y copy intactos; cambia la estructura de capas)

```tsx
"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { m } from "framer-motion";
import { InteractiveImageAccordion } from "@/components/ui/interactive-image-accordion";
import { Magnetic } from "@/components/motion/Magnetic";
import { usePointerParallax } from "@/components/motion/usePointerParallax";

const titleLines = [
  { text: "Creatividad", highlight: false },
  { text: "que transforma", highlight: false },
  { text: "marcas.", highlight: true },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const lineVariants = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const fadeUpVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const descriptionWords =
  "Una célula creativa basada en Villahermosa y Monterrey, estructurando marcas de hospitalidad y comercio premium.".split(
    " ",
  );

const wordContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.03, delayChildren: 0.5 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  usePointerParallax(sectionRef);

  return (
    <section
      ref={sectionRef}
      data-theme-section="light"
      className="relative w-full min-h-[calc(100svh-5.5rem-env(safe-area-inset-top,_0px))] flex items-center py-8 lg:py-0 overflow-clip"
    >
      {/* Plano 0 (fondo): palabra monumental, la más lenta y opuesta al mouse */}
      <div
        data-hero-plane
        aria-hidden="true"
        className="hero-plane hero-depth pointer-events-none absolute inset-x-0 bottom-[-3vw] select-none text-center [--hero-shift:28vh] [--depth:-18]"
      >
        <span className="hero-outline font-bricolage font-extrabold leading-none tracking-tighter text-[24vw]">
          Nómada
        </span>
      </div>

      {/* Plano 1: glows de acento */}
      <div
        data-hero-plane
        aria-hidden="true"
        className="hero-plane hero-depth pointer-events-none absolute inset-0 [--hero-shift:14vh] [--depth:-8]"
      >
        <div className="absolute top-[20%] right-[-5%] w-[500px] h-[500px] rounded-full bg-[var(--accent)]/[0.04] blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-[var(--accent)]/[0.03] blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 min-h-[85vh]">
          {/* Plano 2: texto. Sale hacia arriba, se atenúa y se reduce */}
          <div
            data-hero-plane
            className="hero-plane hero-depth w-full lg:w-1/2 relative z-20 flex flex-col justify-center text-center lg:text-left mt-10 lg:mt-0 [--hero-shift:-6vh] [--hero-opacity:0.15] [--hero-scale:0.96] [--depth:4]"
          >
            <m.div variants={containerVariants} initial="hidden" animate="visible">
              <h1 className="font-bricolage font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] xl:text-[6rem] tracking-tighter text-[var(--text-primary)] leading-[0.95] mb-8">
                {titleLines.map((line, index) => (
                  <span key={index} className="block overflow-hidden py-1">
                    <m.span
                      variants={lineVariants}
                      className={`block ${line.highlight ? "text-[var(--accent)] italic" : ""}`}
                    >
                      {line.text}
                    </m.span>
                  </span>
                ))}
              </h1>

              <m.p
                variants={wordContainerVariants}
                initial="hidden"
                animate="visible"
                className="text-base sm:text-lg md:text-xl text-[var(--text-secondary)] max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10"
              >
                {descriptionWords.map((word, i) => (
                  <m.span key={i} variants={wordVariants} className="inline-block mr-[0.3em]">
                    {word}
                  </m.span>
                ))}
              </m.p>

              <m.div
                variants={fadeUpVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start sm:items-center"
              >
                <Magnetic className="flex sm:inline-flex">
                  <Link
                    href="/contacto"
                    className="w-full inline-flex items-center justify-center gap-3 bg-[var(--accent)] text-white px-8 py-4 rounded-full font-medium hover:brightness-110 hover:shadow-lg hover:shadow-[var(--accent)]/20 transition-[filter,box-shadow] duration-300 group"
                  >
                    Iniciar proyecto
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
                  </Link>
                </Magnetic>

                <Magnetic className="flex sm:inline-flex" strength={0.2}>
                  <Link
                    href="/clientes"
                    className="w-full inline-flex items-center justify-center px-8 py-4 rounded-full font-medium text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300"
                  >
                    Ver portafolio
                  </Link>
                </Magnetic>
              </m.div>
            </m.div>
          </div>

          {/* Plano 3 (frente): galería. Sale más rápido que el texto */}
          <div
            data-hero-plane
            className="hero-plane hero-depth w-full lg:w-1/2 flex justify-center lg:justify-end mt-8 lg:mt-0 [--hero-shift:-16vh] [--depth:12]"
          >
            <m.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.0, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[500px] lg:max-w-none"
            >
              <InteractiveImageAccordion />
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

Nota: las clases `hero-plane` van en `div` planos, nunca en un `m.*`, para que el `transform` del scroll no choque con el `transform` inline de Framer.

- [ ] **Step 7: Correr las pruebas**

Run: `npx playwright test -g "hero|base"`
Expected: PASS (incluida la de no-overflow horizontal en mobile, que valida el `overflow-clip` del texto de 24vw).

- [ ] **Step 8: Commit**

```bash
git add src/components/motion/Magnetic.tsx src/components/motion/usePointerParallax.ts src/components/sections/Hero.tsx src/app/globals.css tests/redesign/home.spec.ts
git commit -m "feat(hero): layered scroll parallax, pointer depth and magnetic ctas"
```

---

### Task 6: Conócenos: manifiesto palabra por palabra y clip-path reveal

**Files:**
- Create: `src/components/motion/ScrollWordReveal.tsx`
- Modify: `src/components/sections/home/Conocenos.tsx`
- Modify: `src/app/globals.css`
- Test: `tests/redesign/home.spec.ts`

**Interfaces:**
- Produces: `export function ScrollWordReveal(props: { text: string; className?: string }): JSX.Element`; clase CSS `.reveal-clip`.

- [ ] **Step 1: Escribir la prueba que falla**

```ts
test.describe("home: conócenos", () => {
  test("el manifiesto se enciende con el scroll y es legible como un solo texto", async ({ page }) => {
    await page.goto("/");
    const manifesto = page.locator("[data-word-reveal]");
    await expect(manifesto).toContainText(
      "En Casa Nómada, creemos que el éxito de una marca no se mide",
    );
    const first = manifesto.locator("span").first();
    await manifesto.evaluate((el) => el.scrollIntoView({ block: "end", behavior: "instant" }));
    await page.waitForTimeout(200);
    const early = Number(await first.evaluate((el) => getComputedStyle(el).opacity));
    await manifesto.evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
    await page.waitForTimeout(200);
    const late = Number(await first.evaluate((el) => getComputedStyle(el).opacity));
    expect(late).toBeGreaterThan(early);
  });
});
```

- [ ] **Step 2: Correr para verificar que falla**

Run: `npx playwright test -g "conócenos"`
Expected: FAIL (no existe `[data-word-reveal]`).

- [ ] **Step 3: Crear `src/components/motion/ScrollWordReveal.tsx`**

```tsx
"use client";

import { useRef } from "react";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface ScrollWordRevealProps {
  text: string;
  className?: string;
}

/**
 * Párrafo real (<p>) cuyas palabras pasan de opacidad 0.2 a 1 en orden mientras
 * el párrafo recorre el viewport. Opacidad = tier 3: no hace falta desactivarlo,
 * pero con reduced motion se muestra el texto plano.
 */
export function ScrollWordReveal({ text, className }: ScrollWordRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 45%"],
  });

  const words = text.split(" ");

  return (
    <p ref={ref} data-word-reveal className={className}>
      {reduce
        ? text
        : words.map((word, i) => (
            <Word
              key={`${word}-${i}`}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            >
              {word}
            </Word>
          ))}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <>
      <m.span style={{ opacity }}>{children}</m.span>{" "}
    </>
  );
}
```

- [ ] **Step 4: CSS del clip reveal en `src/app/globals.css`** (sección "Scroll-driven utilities")

```css
@media (prefers-reduced-motion: no-preference) {
  @supports ((animation-timeline: view()) and (animation-range: entry)) {
    @keyframes clip-reveal {
      from { clip-path: inset(16% 10% 16% 10% round 2rem); }
      to { clip-path: inset(0 0 0 0 round 1.5rem); }
    }

    .reveal-clip {
      animation: clip-reveal linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 45%;
    }
  }
}
```

- [ ] **Step 5: Modificar `src/components/sections/home/Conocenos.tsx`**

5a. Imports: agregar `useReducedMotion` y el componente.
```tsx
import { m, useReducedMotion, useScroll, useTransform, Variants } from "framer-motion";
import { ScrollWordReveal } from "@/components/motion/ScrollWordReveal";
```

5b. En el componente, después de `const yImage = ...`:
```tsx
const reduce = useReducedMotion();
```

5c. En el `<section ...>` agregar `data-theme-section="light"` y cambiar `overflow-hidden` por `overflow-clip`.

5d. Reemplazar el bloque `<div className="flex flex-col gap-5"> ... </div>` (los dos `<m.p>`) por:
```tsx
<div className="flex flex-col gap-8">
  <ScrollWordReveal
    text="En Casa Nómada, creemos que el éxito de una marca no se mide solo en métricas o likes, sino en su capacidad para generar conversaciones genuinas y conexiones memorables con su audiencia."
    className="font-bricolage font-semibold text-2xl md:text-3xl lg:text-[2.1rem] leading-[1.2] tracking-tight text-[var(--text-primary)]"
  />
  <div className="overflow-hidden">
    <m.p
      variants={textRevealVariants}
      className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed max-w-lg"
    >
      Combinamos análisis estratégico con dirección de arte premium
      para crear ecosistemas digitales vivos, donde cada elemento
      cuenta una historia cohesiva.
    </m.p>
  </div>
</div>
```

5e. Reemplazar la columna visual completa (`{/* Visual Column */} <m.div ...> ... </m.div>`) por:
```tsx
{/* Visual Column: clip-path reveal (CSS) + parallax interno (Framer) */}
<div className="reveal-clip relative order-1 lg:order-2 w-full h-[450px] md:h-[550px] lg:h-[650px]">
  <div className="relative w-full h-full rounded-2xl lg:rounded-3xl overflow-hidden border border-[var(--border)]">
    <m.div
      style={reduce ? { scale: 1.05 } : { y: yImage, scale: 1.15 }}
      className="absolute inset-0 w-full h-full"
    >
      <Image
        src="/nosotros.jpg"
        alt="Casa Nómada Filosofía"
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover"
      />
    </m.div>
  </div>
</div>
```

- [ ] **Step 6: Correr las pruebas**

Run: `npx playwright test -g "conócenos"`
Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/components/motion/ScrollWordReveal.tsx src/components/sections/home/Conocenos.tsx src/app/globals.css tests/redesign/home.spec.ts
git commit -m "feat(conocenos): scroll-linked manifesto and clip-path image reveal"
```

---

### Task 7: Banda de marquees sensibles a la velocidad del scroll

**Files:**
- Create: `src/components/motion/VelocityMarquee.tsx`
- Create: `src/components/sections/home/MarqueeBand.tsx`
- Modify: `src/components/sections/home/CollaboratorsSlider.tsx:5`
- Modify: `src/app/globals.css`
- Modify: `src/app/page.tsx`
- Test: `tests/redesign/home.spec.ts`

**Interfaces:**
- Consumes: `COLLABORATORS` exportado desde `CollaboratorsSlider.tsx`.
- Produces: `export function VelocityMarquee(props: { children: ReactNode; baseVelocity?: number; paused?: boolean; className?: string }): JSX.Element`; `export default function MarqueeBand()`.

- [ ] **Step 1: Escribir la prueba que falla**

```ts
test.describe("home: marquee", () => {
  test("se puede pausar y la animación se detiene", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "Pausar animación" });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const track = page.locator("[data-marquee-track]").first();
    const a = await track.evaluate((el) => getComputedStyle(el).transform);
    await page.waitForTimeout(600);
    const b = await track.evaluate((el) => getComputedStyle(el).transform);
    expect(a).toBe(b);
  });

  test("los logos siguen siendo accesibles una sola vez", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("img", { name: "Laut", exact: true })).toHaveCount(1);
  });
});
```

- [ ] **Step 2: Correr para verificar que falla**

Run: `npx playwright test -g "marquee"`
Expected: FAIL (no existe el botón).

- [ ] **Step 3: Exportar los logos** — en `src/components/sections/home/CollaboratorsSlider.tsx` cambiar `const COLLABORATORS = [` por:

```tsx
export const COLLABORATORS = [
```
(El componente se mantiene porque `/clientes` lo usa en `src/components/sections/Clientes.tsx:163` y `:260`.)

- [ ] **Step 4: Crear `src/components/motion/VelocityMarquee.tsx`**

```tsx
"use client";

import { useRef, type ReactNode } from "react";
import {
  m,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

const wrap = (min: number, max: number, value: number) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

interface VelocityMarqueeProps {
  children: ReactNode;
  /** % del track por segundo. Negativo = hacia la izquierda. */
  baseVelocity?: number;
  paused?: boolean;
  className?: string;
}

/**
 * Marquee infinito: avanza solo y acelera / invierte dirección según la
 * velocidad del scroll. Dos copias idénticas; la segunda es aria-hidden.
 */
export function VelocityMarquee({
  children,
  baseVelocity = -2,
  paused = false,
  className,
}: VelocityMarqueeProps) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce || paused) return;
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    const factor = velocityFactor.get();
    if (factor < 0) direction.current = -1;
    else if (factor > 0) direction.current = 1;
    moveBy += direction.current * moveBy * factor;
    baseX.set(baseX.get() + moveBy);
  });

  if (reduce) {
    return (
      <div className={className}>
        <div className="flex flex-wrap items-center justify-center gap-y-6">{children}</div>
      </div>
    );
  }

  return (
    <div className={`overflow-clip ${className ?? ""}`}>
      <m.div data-marquee-track className="flex w-max flex-nowrap" style={{ x }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </m.div>
    </div>
  );
}
```

- [ ] **Step 5: Crear `src/components/sections/home/MarqueeBand.tsx`**

```tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { VelocityMarquee } from "@/components/motion/VelocityMarquee";
import { COLLABORATORS } from "@/components/sections/home/CollaboratorsSlider";

const SERVICE_WORDS = [
  "Estrategia digital",
  "Contenido",
  "Marketing",
  "Campañas de Ads",
  "Páginas web",
  "Dirección de arte",
];

export default function MarqueeBand() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      data-theme-section="light"
      aria-labelledby="marcas-title"
      className="relative w-full overflow-clip py-16 lg:py-24 border-y border-[var(--border)]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mb-10 flex items-center justify-between gap-4">
        <h2
          id="marcas-title"
          className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)] font-medium"
        >
          Marcas que confían en nosotros
        </h2>
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] transition-colors"
        >
          {paused ? (
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          Pausar animación
        </button>
      </div>

      {/* Logos: lentos, hacia la izquierda */}
      <VelocityMarquee
        baseVelocity={-1.2}
        paused={paused}
        className="[mask-image:linear-gradient(to_right,transparent_0,black_128px,black_calc(100%-128px),transparent_100%)]"
      >
        <ul className="flex items-center">
          {COLLABORATORS.map((c) => (
            <li key={c.id} className="relative mx-8 w-28 h-14 md:w-36 md:h-16 flex-shrink-0">
              <Image
                src={c.src}
                alt={c.name}
                fill
                sizes="(max-width: 768px) 112px, 144px"
                className="object-contain brightness-0 opacity-30 hover:opacity-60 transition-opacity duration-500"
              />
            </li>
          ))}
        </ul>
      </VelocityMarquee>

      {/* Servicios: tipografía monumental, dirección contraria (decorativo) */}
      <div aria-hidden="true" className="mt-12 lg:mt-16">
        <VelocityMarquee baseVelocity={1.6} paused={paused}>
          {SERVICE_WORDS.map((word, i) => (
            <span
              key={word}
              className={`font-bricolage font-extrabold tracking-tighter leading-none text-[14vw] md:text-[9vw] px-[0.35em] whitespace-nowrap ${
                i % 2 === 0 ? "text-[var(--text-primary)]" : "marquee-outline"
              }`}
            >
              {word}
              <span className="text-[var(--accent)] pl-[0.35em]">✦</span>
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}
```

Nota sobre la prueba de logos: la segunda copia está dentro de `aria-hidden`, por eso `getByRole("img", { name: "Laut" })` encuentra exactamente uno.

- [ ] **Step 6: CSS del contorno en `src/app/globals.css`**

```css
.marquee-outline {
  color: transparent;
  -webkit-text-stroke: 1.5px var(--text-primary);
}
```

- [ ] **Step 7: Reemplazar la sección de logos en `src/app/page.tsx`**

Quitar el import de `CollaboratorsSlider` y agregar:
```tsx
import MarqueeBand from "@/components/sections/home/MarqueeBand";
```
Reemplazar el bloque:
```tsx
<section className="w-full flex flex-col items-center">
  <h3 ...>Marcas que confían en nosotros</h3>
  <CollaboratorsSlider />
</section>
```
por:
```tsx
<MarqueeBand />
```

- [ ] **Step 8: Correr las pruebas**

Run: `npx playwright test -g "marquee|base"`
Expected: PASS.

- [ ] **Step 9: Commit**

```bash
git add src/components/motion/VelocityMarquee.tsx src/components/sections/home/MarqueeBand.tsx src/components/sections/home/CollaboratorsSlider.tsx src/app/globals.css src/app/page.tsx tests/redesign/home.spec.ts
git commit -m "feat(home): scroll-velocity marquee band with pause control"
```

---

### Task 8: Servicios como cards sticky apiladas

**Files:**
- Modify (reescritura): `src/components/sections/home/QueHacemos.tsx`
- Test: `tests/redesign/home.spec.ts`

**Interfaces:**
- Consumes: `LazyVideo` (`src/components/ui/LazyVideo.tsx`, props `src`, `className`, resto de props de `<video>`).
- Produces: `<section id="servicios-home" data-theme-section="light">`.

- [ ] **Step 1: Escribir la prueba que falla**

```ts
test.describe("home: servicios", () => {
  test("las cards se apilan (sticky) y la de atrás se reduce", async ({ page }) => {
    await page.goto("/");
    const cards = page.locator("#servicios-home [data-stack-card]");
    await expect(cards).toHaveCount(5);
    await expect(cards.first()).toHaveCSS("position", "sticky");
    await cards.nth(4).evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
    await page.waitForTimeout(300);
    const scale = await cards
      .first()
      .locator("article")
      .evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
    expect(scale).toBeLessThan(0.99);
  });

  test("con reduced motion las cards fluyen normal", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("#servicios-home [data-stack-card]").first()).toHaveCSS(
      "position",
      "static",
    );
  });
});
```

- [ ] **Step 2: Correr para verificar que falla**

Run: `npx playwright test -g "servicios"`
Expected: FAIL (no existe `#servicios-home`).

- [ ] **Step 3: Reescribir `src/components/sections/home/QueHacemos.tsx`**

```tsx
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Briefcase,
  Camera,
  Sparkles,
  TrendingUp,
  Globe,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import LazyVideo from "@/components/ui/LazyVideo";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  mediaSrc: string;
  mediaType: "video" | "image";
}

const SERVICES: ServiceItem[] = [
  {
    id: "estrategias",
    title: "Estrategias Digitales",
    description:
      "Alineamos objetivos de negocio con acciones tácticas para posicionar tu proyecto en el segmento premium.",
    icon: Briefcase,
    mediaSrc: "/work-media/work-1.jpg",
    mediaType: "image",
  },
  {
    id: "contenido",
    title: "Creación de Contenido",
    description:
      "Producimos narrativas visuales y editoriales impecables que capturan la atención y generan conversión.",
    icon: Camera,
    mediaSrc: "/work-media/work-3.mp4",
    mediaType: "video",
  },
  {
    id: "marketing",
    title: "Marketing Digital",
    description:
      "Conectamos tu marca con su audiencia ideal a través de campañas de posicionamiento orgánico.",
    icon: Sparkles,
    mediaSrc: "/work-media/work-2.jpg",
    mediaType: "image",
  },
  {
    id: "ads",
    title: "Campañas de Ads",
    description:
      "Maximizamos tu retorno de inversión con pauta digital ultra-segmentada y optimización continua.",
    icon: TrendingUp,
    mediaSrc: "/work-media/work-7.mp4",
    mediaType: "video",
  },
  {
    id: "sitios",
    title: "Páginas Web",
    description:
      "Diseñamos y desarrollamos plataformas web ultra rápidas, responsivas y de estética impecable.",
    icon: Globe,
    mediaSrc: "/work-media/services.png",
    mediaType: "image",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function QueHacemos() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="servicios-home" data-theme-section="light" className="relative py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
        >
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-muted)] mb-4">
              <span className="w-6 h-px bg-[var(--accent)]" />
              Nuestros servicios
            </span>
            <h2 className="font-bricolage font-extrabold text-3xl lg:text-5xl text-[var(--text-primary)] tracking-tight">
              ¿Qué hace Casa Nómada?
            </h2>
          </div>
          <Link
            href="/servicios"
            prefetch={false}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:gap-3 transition-[gap] duration-300"
          >
            Ver todos los servicios
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </m.div>

        <div ref={stackRef} className="relative flex flex-col gap-6 md:gap-10">
          {SERVICES.map((service, index) => (
            <StackCard
              key={service.id}
              service={service}
              index={index}
              total={SERVICES.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StackCard({
  service,
  index,
  total,
  progress,
}: {
  service: ServiceItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  // Cada card se reduce un 4% por cada card que queda encima al final.
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const Icon = service.icon;

  return (
    <div
      data-stack-card
      className="sticky motion-reduce:static"
      style={{ top: `calc(7rem + ${index * 1.5}rem)` }}
    >
      <m.article
        style={reduce ? undefined : { scale }}
        className="group relative grid h-[72svh] min-h-[440px] max-h-[640px] origin-top grid-rows-[1fr_auto] md:grid-rows-1 md:grid-cols-2 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] shadow-xl shadow-black/[0.04]"
      >
        <div className="relative order-1 md:order-2 min-h-[200px] overflow-hidden">
          {service.mediaType === "video" ? (
            <LazyVideo
              src={service.mediaSrc}
              aria-label={`Video descriptivo de ${service.title}`}
              className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <Image
              src={service.mediaSrc}
              alt={service.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}
        </div>

        <div className="order-2 md:order-1 flex flex-col justify-between gap-6 p-6 md:p-10 lg:p-14">
          <div className="w-12 h-12 rounded-2xl bg-[var(--accent)]/10 flex items-center justify-center">
            <Icon className="w-6 h-6 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-bricolage font-extrabold text-3xl md:text-4xl lg:text-5xl tracking-tight text-[var(--text-primary)] mb-4">
              {service.title}
            </h3>
            <p className="text-[var(--text-secondary)] text-base lg:text-lg leading-relaxed max-w-md">
              {service.description}
            </p>
          </div>
          <Link
            href="/servicios"
            prefetch={false}
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:gap-3 transition-[gap] duration-300"
          >
            Conocer más
            <span className="sr-only"> sobre {service.title}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </m.article>
    </div>
  );
}
```

- [ ] **Step 4: Correr las pruebas**

Run: `npx playwright test -g "servicios|base"`
Expected: PASS en desktop y mobile.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/home/QueHacemos.tsx tests/redesign/home.spec.ts
git commit -m "feat(servicios): sticky stacking service cards"
```

---

### Task 9: Impacto en tema ink con count-up

**Files:**
- Create: `src/components/motion/CountUp.tsx`
- Modify: `src/components/sections/home/Impacto.tsx`
- Modify: `src/app/globals.css`
- Test: `tests/redesign/home.spec.ts`

**Interfaces:**
- Produces: `export function CountUp(props: { value: string; className?: string }): JSX.Element` (acepta `"10+"`, `"+5.3M"`, `"+21K"`); `<section id="impacto" data-theme-section="ink">`; clase CSS `.slide-in-x`.

- [ ] **Step 1: Escribir la prueba que falla**

```ts
test.describe("home: impacto", () => {
  test("los números terminan en su valor real y son accesibles", async ({ page }) => {
    await page.goto("/");
    await scrollToCenter(page, "#impacto");
    const metric = page.locator("#impacto [data-count-up]").nth(1);
    await expect(metric).toHaveText("+5.3M", { timeout: 4_000 });
    await expect(page.locator("#impacto .sr-only", { hasText: "+5.3M" })).toHaveCount(1);
  });
});
```

- [ ] **Step 2: Correr para verificar que falla**

Run: `npx playwright test -g "impacto"`
Expected: FAIL (no existe `[data-count-up]`).

- [ ] **Step 3: Crear `src/components/motion/CountUp.tsx`**

```tsx
"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

interface CountUpProps {
  /** Valor final tal como se muestra, p. ej. "10+", "+5.3M", "+21K". */
  value: string;
  className?: string;
}

const PATTERN = /^([^\d]*)([\d.]+)(.*)$/;

/**
 * SSR y no-JS muestran el valor final. Al entrar en viewport cuenta desde 0
 * escribiendo textContent (sin re-render). El valor real vive en un sr-only
 * para que los lectores de pantalla no lean números intermedios.
 */
export function CountUp({ value, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const match = value.match(PATTERN);
    if (!el || !match || !inView || reduce) return;

    const [, prefix, num, suffix] = match;
    const target = parseFloat(num);
    const decimals = num.includes(".") ? num.split(".")[1].length : 0;

    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <>
      <span ref={ref} data-count-up aria-hidden="true" className={className}>
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
```

- [ ] **Step 4: CSS `.slide-in-x` en `src/app/globals.css`** (sección "Scroll-driven utilities")

```css
@media (prefers-reduced-motion: no-preference) {
  @supports ((animation-timeline: view()) and (animation-range: entry)) {
    @keyframes slide-in-x {
      from { transform: translateX(12%); opacity: 0.2; }
    }

    .slide-in-x {
      animation: slide-in-x linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 40%;
    }
  }
}
```

- [ ] **Step 5: Reescribir el JSX de `src/components/sections/home/Impacto.tsx`** (se conservan `METRICS`, `sectionVariants`, `fadeUpVariants`; se agrega el import de `CountUp`)

```tsx
import { CountUp } from "@/components/motion/CountUp";
```

```tsx
export default function Impacto() {
  return (
    <section
      id="impacto"
      data-theme-section="ink"
      className="py-32 lg:py-48 text-[var(--text-primary)] relative overflow-clip"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          <m.div variants={fadeUpVariants}>
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-muted)] mb-6">
              <span className="w-6 h-px bg-[var(--text-muted)]" />
              Nuestro impacto
            </span>
            <h2 className="font-bricolage font-extrabold text-4xl lg:text-6xl tracking-tight mb-6 leading-[1.05]">
              Diseño que trasciende.{" "}
              <span className="slide-in-x inline-block text-[var(--text-muted)]">
                Resultados que perduran.
              </span>
            </h2>
            <p className="text-[var(--text-secondary)] text-base lg:text-lg leading-relaxed max-w-lg">
              No hacemos proyectos para llenar portafolios; construimos sistemas
              y estéticas que impulsan el crecimiento y conectan profundamente
              con tu audiencia.
            </p>
          </m.div>

          <div className="grid grid-cols-3 gap-6 lg:gap-8">
            {METRICS.map((metric) => (
              <m.div
                key={metric.label}
                variants={fadeUpVariants}
                className="flex flex-col border-l border-[var(--border)] pl-5 lg:pl-6"
              >
                <CountUp
                  value={metric.value}
                  className="font-bricolage font-bold text-3xl lg:text-6xl mb-2 tabular-nums"
                />
                <span className="text-xs font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {metric.label}
                </span>
              </m.div>
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
}
```

Nota: los números ahora usan `--text-primary` (crema en ink). El verde `#475C4D` sobre `#1A1A1A` daba ≈2.5:1, por debajo del 3:1 que exige incluso el texto grande.

- [ ] **Step 6: Correr las pruebas**

Run: `npx playwright test -g "impacto|tema por scroll"`
Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/components/motion/CountUp.tsx src/components/sections/home/Impacto.tsx src/app/globals.css tests/redesign/home.spec.ts
git commit -m "feat(impacto): ink theme moment with accessible count-up metrics"
```

---

### Task 10: Casos de éxito: pin + scroll horizontal (pico) y cursor contextual

**Files:**
- Create: `src/components/motion/useIsDesktop.ts`
- Create: `src/components/motion/CursorFollower.tsx`
- Modify (reescritura): `src/components/sections/home/CasosPreview.tsx`
- Modify: `src/app/page.tsx`
- Test: `tests/redesign/home.spec.ts`

**Interfaces:**
- Produces: `export function useIsDesktop(): boolean`; `export function CursorFollower(): JSX.Element | null` (lee `data-cursor="<etiqueta>"` del elemento bajo el puntero); `<section id="casos" data-theme-section="forest">`.

- [ ] **Step 1: Escribir la prueba que falla**

```ts
test.describe("home: casos", () => {
  test("desktop: la sección se fija y el track se desplaza horizontalmente", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop");
    await page.goto("/");
    const section = page.locator("#casos");
    const height = await section.evaluate((el) => el.getBoundingClientRect().height);
    expect(height).toBeGreaterThan(900 * 1.5);

    await section.evaluate((el) =>
      window.scrollTo({ top: el.offsetTop + el.offsetHeight - window.innerHeight, behavior: "instant" }),
    );
    await page.waitForTimeout(400);
    const tx = await page
      .locator("#casos [data-cases-track]")
      .evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).e);
    expect(tx).toBeLessThan(-200);
  });

  test("mobile y reduced motion: carrusel nativo sin pin", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const height = await page
      .locator("#casos")
      .evaluate((el) => el.getBoundingClientRect().height / window.innerHeight);
    expect(height).toBeLessThan(1.5);
    await expect(page.locator("#casos").getByRole("link", { name: /Laut/ }).first()).toBeVisible();
  });

  test("desktop: el cursor muestra 'Ver caso' sobre una card", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop");
    await page.goto("/");
    await scrollToCenter(page, "#casos");
    await page.locator('#casos [data-cursor="Ver caso"]').first().hover();
    await expect(page.locator("[data-cursor-follower]")).toContainText("Ver caso");
  });
});
```

- [ ] **Step 2: Correr para verificar que falla**

Run: `npx playwright test -g "casos"`
Expected: FAIL.

- [ ] **Step 3: Crear `src/components/motion/useIsDesktop.ts`**

```ts
"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(min-width: 1024px)";

export function useIsDesktop() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(QUERY);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
```

- [ ] **Step 4: Crear `src/components/motion/CursorFollower.tsx`**

```tsx
"use client";

import { useEffect, useState } from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const SPRING = { stiffness: 500, damping: 40, mass: 0.5 };

/**
 * Burbuja con etiqueta que sigue al puntero SOLO sobre elementos con
 * [data-cursor]. No oculta el cursor del sistema. Solo puntero fino.
 */
export function CursorFollower() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, SPRING);
  const sy = useSpring(y, SPRING);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);

    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset.cursor ?? null);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <m.div
      data-cursor-follower
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[1002] flex h-24 w-24 items-center justify-center rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-semibold uppercase tracking-[0.15em]"
      style={{ x: reduce ? x : sx, y: reduce ? y : sy, translateX: "-50%", translateY: "-50%" }}
      initial={false}
      animate={{ scale: label ? 1 : 0, opacity: label ? 1 : 0 }}
      transition={{ duration: reduce ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      {label}
    </m.div>
  );
}
```

- [ ] **Step 5: Reescribir `src/components/sections/home/CasosPreview.tsx`**

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { m, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import LazyVideo from "@/components/ui/LazyVideo";
import { useIsDesktop } from "@/components/motion/useIsDesktop";

interface CaseStudy {
  id: string;
  title: string;
  category: string;
  mediaSrc: string;
  mediaType: "video" | "image";
  logoSrc: string;
  logoAlt: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "laut",
    title: "Laut",
    category: "Branding & Identidad Visual",
    mediaSrc: "/cases/laut.mp4",
    mediaType: "video",
    logoSrc: "/cases/logos/laut-logo.png",
    logoAlt: "Logo de Laut",
  },
  {
    id: "madan",
    title: "Madan",
    category: "Estrategia & Contenido Premium",
    mediaSrc: "/cases/madan.mp4",
    mediaType: "video",
    logoSrc: "/cases/logos/madan-logo.jpg.png",
    logoAlt: "Logo de Madan",
  },
  {
    id: "unilabor",
    title: "Unilabor",
    category: "Branding & Desarrollo Web",
    mediaSrc: "/cases/unilabor.jpg",
    mediaType: "image",
    logoSrc: "/cases/logos/unilabor-logo.png",
    logoAlt: "Logo de Unilabor",
  },
  {
    id: "7quince",
    title: "7:Quince",
    category: "Contenido & Campañas de Ads",
    mediaSrc: "/cases/715.jpg",
    mediaType: "image",
    logoSrc: "/cases/logos/715-logo.png",
    logoAlt: "Logo de 7:Quince",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function CasosPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [paddingLeft, setPaddingLeft] = useState(16);
  const [distance, setDistance] = useState(0);
  const distanceMV = useMotionValue(0);

  const reduce = useReducedMotion();
  const isDesktop = useIsDesktop();
  const pinned = isDesktop && !reduce;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(() => -scrollYProgress.get() * distanceMV.get());

  const measure = useCallback(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;
    const rect = container.getBoundingClientRect();
    const pad = rect.left + (parseFloat(getComputedStyle(container).paddingLeft) || 0);
    setPaddingLeft(pad);
    const d = Math.max(0, track.scrollWidth - window.innerWidth);
    distanceMV.set(d);
    setDistance(d);
  }, [distanceMV]);

  useEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, pinned]);

  return (
    <section
      ref={sectionRef}
      id="casos"
      data-theme-section="forest"
      className="relative"
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div
        className={
          pinned
            ? "sticky top-0 flex h-svh flex-col justify-center overflow-clip pt-[5.5rem]"
            : "py-24 lg:py-32 overflow-clip"
        }
      >
        <div ref={containerRef} className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-muted)] mb-4">
                <span className="w-6 h-px bg-[var(--accent)]" />
                Portafolio
              </span>
              <h2 className="font-bricolage font-extrabold text-3xl lg:text-6xl text-[var(--text-primary)] tracking-tight">
                Casos de Éxito
              </h2>
              <p className="text-[var(--text-secondary)] mt-3 max-w-md text-base lg:text-lg">
                Marcas que confiaron en nuestra visión para escalar al siguiente nivel.
              </p>
            </div>
            <Link
              href="/clientes"
              prefetch={false}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:gap-3 transition-[gap] duration-300 group"
            >
              Ver todos los proyectos
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </m.div>
        </div>

        <div
          className={pinned ? "mt-10" : "mt-12 horizontal-scroll"}
          style={pinned ? undefined : { scrollPaddingLeft: `${paddingLeft}px` }}
        >
          <m.div
            ref={trackRef}
            data-cases-track
            className="flex w-max gap-5 lg:gap-6 pb-4"
            style={{ x: pinned ? x : 0, paddingLeft, paddingRight: paddingLeft }}
          >
            {CASE_STUDIES.map((study) => (
              <div
                key={study.id}
                className="scroll-snap-card flex-shrink-0 w-[80vw] sm:w-[65vw] md:w-[50vw] lg:w-[min(38vw,72svh)]"
              >
                <Link
                  href={`/clientes#${study.id}`}
                  prefetch={false}
                  data-cursor="Ver caso"
                  className="group block"
                >
                  <div className="relative w-full aspect-[4/3] rounded-2xl lg:rounded-3xl overflow-hidden mb-5 bg-[var(--bg-secondary)] border border-[var(--border)]">
                    {study.mediaType === "video" ? (
                      <LazyVideo
                        src={study.mediaSrc}
                        aria-label={`Video del caso de ${study.title}`}
                        className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <Image
                        src={study.mediaSrc}
                        alt={`Caso de estudio: ${study.title}`}
                        fill
                        sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 38vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm border border-white/50">
                      <Image
                        src={study.logoSrc}
                        alt={study.logoAlt}
                        width={72}
                        height={24}
                        className="h-5 w-auto object-contain brightness-0"
                      />
                    </div>
                  </div>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)] mb-1.5">
                        {study.category}
                      </p>
                      <h3 className="font-bricolage font-bold text-xl lg:text-2xl text-[var(--text-primary)]">
                        {study.title}
                      </h3>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:translate-x-1 transition-[color,translate] duration-300 mt-1 flex-shrink-0" />
                  </div>
                </Link>
              </div>
            ))}

            {/* Cierre del recorrido horizontal */}
            <div className="scroll-snap-card flex-shrink-0 w-[70vw] sm:w-[45vw] lg:w-[min(28vw,52svh)]">
              <Link
                href="/contacto"
                data-cursor="Hablemos"
                className="flex aspect-[3/4] lg:aspect-[4/3] flex-col justify-between rounded-2xl lg:rounded-3xl border border-dashed border-[var(--border)] p-8 text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors"
              >
                <span className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)]">
                  Siguiente caso
                </span>
                <span className="font-bricolage font-extrabold text-3xl lg:text-4xl leading-tight tracking-tight">
                  ¿Tu marca es la siguiente?
                </span>
                <ArrowRight className="w-6 h-6" aria-hidden="true" />
              </Link>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
```

Notas:
- En SSR `useIsDesktop()` devuelve `false`, así que el HTML inicial es el carrusel nativo y en desktop se convierte en pin tras hidratar. La sección está muy por debajo del fold, así que ese cambio no afecta CLS (solo cuentan desplazamientos visibles).
- Sin `overflow-hidden` en ningún ancestro del `sticky` (ver Task 2).

- [ ] **Step 6: Montar el cursor en `src/app/page.tsx`**

```tsx
import { CursorFollower } from "@/components/motion/CursorFollower";
```
después de `<ScrollProgress />`:
```tsx
<CursorFollower />
```

- [ ] **Step 7: Correr las pruebas**

Run: `npx playwright test -g "casos|tema por scroll|base"`
Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add src/components/motion/useIsDesktop.ts src/components/motion/CursorFollower.tsx src/components/sections/home/CasosPreview.tsx src/app/page.tsx tests/redesign/home.spec.ts
git commit -m "feat(casos): pinned horizontal showcase on forest theme with contextual cursor"
```

---

### Task 11: Cierre: testimonios, "Hablemos." y footer telón

**Files:**
- Modify: `src/components/sections/home/Testimonios.tsx`
- Modify: `src/components/sections/home/ContactoMini.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/app/page.tsx` (versión final)
- Test: `tests/redesign/home.spec.ts`

**Interfaces:**
- Consumes: `Magnetic` (Task 5), `SmoothScroll`, `ScrollProgress`, `CursorFollower`, `ScrollThemeController`, `MarqueeBand`.
- Produces: `src/app/page.tsx` final; clase CSS `.scale-in-view`.

- [ ] **Step 1: Escribir la prueba que falla**

```ts
test.describe("home: cierre", () => {
  test("vuelve a tema claro en testimonios y contacto", async ({ page }) => {
    await page.goto("/");
    await scrollToCenter(page, "#testimonials");
    await expect(page.locator("html")).toHaveAttribute("data-scroll-theme", "light");
  });

  test("desktop: el footer queda fijo detrás del contenido (telón)", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop");
    await page.goto("/");
    await expect(page.locator("[data-footer-curtain]")).toHaveCSS("position", "sticky");
    const footerHeight = await page
      .locator("[data-footer-curtain]")
      .evaluate((el) => el.getBoundingClientRect().height);
    expect(footerHeight).toBeLessThan(900);
  });

  test("el copy de testimonios no tiene el typo", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("No lo decimos solo nosotros")).toBeVisible();
  });
});
```

- [ ] **Step 2: Correr para verificar que falla**

Run: `npx playwright test -g "cierre"`
Expected: FAIL.

- [ ] **Step 3: `src/components/sections/home/Testimonios.tsx`**

Envolver el componente y corregir el typo:
```tsx
export default function Testimonios() {
  return (
    <div data-theme-section="light">
      <AnimatedTestimonials
        title="No lo decimos solo nosotros, también nuestros clientes"
        /* ...resto de props sin cambios... */
      />
    </div>
  );
}
```

- [ ] **Step 4: CSS `.scale-in-view` en `src/app/globals.css`** (sección "Scroll-driven utilities")

```css
@media (prefers-reduced-motion: no-preference) {
  @supports ((animation-timeline: view()) and (animation-range: entry)) {
    @keyframes scale-in-view {
      from { transform: translateY(10vh) scale(0.72); opacity: 0.15; }
    }

    .scale-in-view {
      transform-origin: 50% 100%;
      animation: scale-in-view linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 40%;
    }
  }
}
```

- [ ] **Step 5: `src/components/sections/home/ContactoMini.tsx`**

5a. Import:
```tsx
import { Magnetic } from "@/components/motion/Magnetic";
```

5b. En el `<section ...>` agregar `id="contacto-home" data-theme-section="light"`.

5c. Inmediatamente dentro de `<div className="container mx-auto ... max-w-4xl relative z-10">`, antes del `<m.div initial="hidden" ...>`, agregar:
```tsx
<p
  aria-hidden="true"
  className="scale-in-view pointer-events-none select-none text-center font-bricolage font-extrabold leading-[0.85] tracking-tighter text-[22vw] lg:text-[13rem] text-[var(--text-primary)] mb-10 lg:mb-14"
>
  Hablemos<span className="text-[var(--accent)]">.</span>
</p>
```

5d. Envolver el botón submit:
```tsx
<Magnetic className="flex w-full sm:w-auto">
  <button
    type="submit"
    className="inline-flex items-center justify-center gap-3 bg-[var(--accent)] text-white px-10 py-4 rounded-full font-medium hover:brightness-110 hover:shadow-lg hover:shadow-[var(--accent)]/20 transition-[filter,box-shadow] duration-300 group/btn w-full sm:w-auto"
  >
    Enviar propuesta
    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
  </button>
</Magnetic>
```

- [ ] **Step 6: `src/app/page.tsx` final**

```tsx
import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import Conocenos from "@/components/sections/home/Conocenos";
import MarqueeBand from "@/components/sections/home/MarqueeBand";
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
      <div className="relative z-10 bg-[var(--bg-primary)] lg:shadow-[0_40px_80px_-40px_rgb(0_0_0/0.25)]">
        <Hero />
        <Conocenos />
        <MarqueeBand />
        <QueHacemos />
        <Impacto />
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
```

Si la prueba de altura del footer falla (footer ≥ alto del viewport en 1440×900), cambiar `lg:sticky` por `[@media(min-width:1024px)_and_(min-height:820px)]:sticky` y la misma condición para `bottom-0`; un footer más alto que el viewport hace el telón confuso.

- [ ] **Step 7: Correr toda la suite**

Run: `npm run test`
Expected: PASS en `desktop` y `mobile`.

- [ ] **Step 8: Commit**

```bash
git add src/components/sections/home/Testimonios.tsx src/components/sections/home/ContactoMini.tsx src/app/globals.css src/app/page.tsx tests/redesign/home.spec.ts
git commit -m "feat(home): closing sequence with scaling cta headline and footer curtain reveal"
```

---

### Task 12: Verificación final (no se omite)

**Files:** ninguno nuevo; correcciones donde fallen las comprobaciones.

- [ ] **Step 1: Lint y build**

Run:
```bash
npm run lint
npm run build
```
Expected: 0 errores. Revisar avisos de `react-hooks/exhaustive-deps` en los componentes nuevos.

- [ ] **Step 2: Suite e2e completa**

Run: `npm run test`
Expected: PASS en ambos proyectos.

- [ ] **Step 3: Recorrido visual en el navegador** (`npm run dev`, http://localhost:3000)

Revisar a 1440×900, 1280×720 y 390×844 (mobile):
- Hero: las cuatro capas se separan al bajar; "Nómada" en contorno no se corta raro; los CTAs atraen al mouse.
- Conócenos: el manifiesto se enciende de izquierda a derecha; la imagen se abre con el clip.
- Marquees: aceleran con el scroll rápido, invierten al subir, el botón pausa ambos.
- Servicios: las 5 cards se apilan sin saltos; los videos cargan al acercarse.
- Impacto: toda la página pasa a `#1A1A1A` de forma suave; los números cuentan una sola vez.
- Casos (pico): la página pasa a verde, la sección se fija y las cards recorren de derecha a izquierda; la burbuja "Ver caso" aparece solo sobre las cards; la card final lleva a /contacto.
- Testimonios: la página vuelve a crema.
- Contacto: "Hablemos." crece al entrar.
- Footer: se descubre por debajo del contenido.
- Navbar legible en los tres temas.

- [ ] **Step 4: Movimiento reducido**

En DevTools > Rendering > Emulate CSS `prefers-reduced-motion: reduce`, recargar y recorrer: sin parallax, sin pin, sin escala, sin Lenis, marquees estáticos en grid, cards de servicios en flujo normal; los cambios de color siguen (200 ms). Todo el contenido visible y legible.

- [ ] **Step 5: Navegador sin scroll-driven animations**

Abrir en un navegador sin soporte (o desactivar con DevTools > Rendering el flag correspondiente): todo se ve en su estado final estático (hero completo, imagen sin clip, "Hablemos." a tamaño final). Esa es la mejora progresiva esperada.

- [ ] **Step 6: Rendimiento**

Chrome DevTools > Performance, grabar un scroll completo en desktop: sin long tasks > 50 ms durante el scroll; la transición de tema no debe producir frames > 16 ms sostenidos. Lighthouse (mobile): CLS < 0.1, sin regresión de LCP frente a `main`. Si la transición de tokens en `:root` resulta cara, reducir `transition-property` a `--bg-primary, --text-primary` y dejar el resto instantáneo.

- [ ] **Step 7: Teclado y lector de pantalla**

Tab por toda la página: orden lógico, foco visible en CTAs, botón de pausa, links de cards y card final. El manifiesto y las métricas se leen como texto completo (sin números intermedios).

- [ ] **Step 8: Otras rutas**

Navegar `/` → `/servicios` → `/clientes` → `/`: sin `data-scroll-theme` residual, sin Lenis fuera de la home, el slider de `/clientes` sigue funcionando.

- [ ] **Step 9: Commit de correcciones (si hubo)**

```bash
git add -A
git commit -m "fix(home): address redesign verification findings"
```

---

## Fuera de alcance (posibles siguientes pasos)

- Page transitions entre rutas con View Transitions (skill `page-transition-animation`).
- Video "scrubbed" por scroll en el hero (scroll-craft `scrub`), requiere assets codificados con GOP denso.
- Aplicar el sistema de temas por scroll a `/servicios` y `/clientes`.
- Testimonios reales con fotos propias (hoy usan `randomuser.me`).

---

## Desviaciones durante la ejecución (2026-11-24)

Ejecutado en la rama `feat/home-scroll-redesign`. Todo lo anterior se implementó; estos puntos difieren del texto del plan:

- **Cambio de color del tema (Task 3):** los tokens ya no se transicionan en `:root`. Medido con GPU integrada, interpolar 7 tokens heredados recalculaba el estilo de toda la página en cada frame (p95 33–50 ms). Ahora los tokens cambian al instante y solo `body` y `.theme-surface` (el wrapper de la home) animan `background-color` 600 ms. p95 resultante: 16.8 ms.
- **Movimiento reducido:** `useReducedMotion()` de framer-motion devolvía `true` en el primer render del cliente y rompía la hidratación para usuarios con movimiento reducido. Se reemplazó por `src/components/motion/usePrefersReducedMotion.ts` (`useSyncExternalStore`, `false` en servidor) en todos los componentes nuevos.
- **`CursorFollower`:** lee `(hover: hover) and (pointer: fine)` con `useSyncExternalStore` en vez de `setState` dentro de un effect (regla `react-hooks/set-state-in-effect`).
- **`next.config.ts`:** se fijó `turbopack.root`. Un `pnpm-lock.yaml` en `C:\Users\kobra` hacía que Next tomara esa carpeta como raíz y metiera en el build local un `src/middleware.ts` ajeno (todas las rutas redirigían a `/login`).
- **`layout.tsx`:** `data-scroll-behavior="smooth"` en `<html>`, requerido por Next 16 cuando hay `scroll-behavior: smooth`.
- **Ajustes visuales tras capturas:** métricas de Impacto en `lg:text-5xl` (a 6xl "+5.3M" tocaba el divisor); "Hablemos." a `17vw` en mobile (a 22vw se salía de la pantalla).
- **Pruebas:** `workers: 3` en Playwright (el dev server se saturaba); `scrollToCenter` espera a `html[data-scroll-theme]` porque el Navbar hace `window.scrollTo(0, 0)` al montarse; se añadieron pruebas de hidratación con y sin movimiento reducido y de que el marquee avanza; varias aserciones se ajustaron a valores computados reales (`rgb()` en propiedades registradas, última palabra del manifiesto, mouse por coordenadas sobre el track en movimiento).
- **Pendiente conocido (preexistente):** el Navbar hace `window.scrollTo(0, 0)` al montarse (`src/components/layout/Navbar.tsx:133-135`), así que al recargar a media página el usuario vuelve arriba en lugar de conservar su posición.
