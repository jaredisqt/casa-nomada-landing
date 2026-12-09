import { test, expect, type Page } from "@playwright/test";

test("branding: con reduced motion el color sigue cambiando y el texto contrasta con el fondo", async ({ page }) => {
  // Cambio de color = no vestibular: se mantiene con reduced motion (solo más corto).
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const surface = () =>
    page.evaluate(() => getComputedStyle(document.querySelector(".theme-surface")!).backgroundColor);

  await scrollToCenter(page, "#casos");
  await expect.poll(surface).toBe("rgb(2, 82, 79)");
  await expect(page.locator("#casos h2")).toHaveCSS("color", "rgb(255, 255, 255)");

  await scrollToCenter(page, "#contacto-home");
  await expect.poll(surface).toBe("rgb(229, 226, 220)");
  await expect(page.locator("#contacto-home h2").first()).toHaveCSS("color", "rgb(30, 30, 30)");
});

test("branding: sin JS (antes de hidratar) cada sección pinta su propio tema", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("#impacto")).toHaveCSS("background-color", "rgb(30, 30, 30)");
  await expect(page.locator("#casos")).toHaveCSS("background-color", "rgb(2, 82, 79)");
  await expect(page.locator("#contacto-home")).toHaveCSS("background-color", "rgb(229, 226, 220)");
  await context.close();
});

async function scrollToCenter(page: Page, selector: string) {
  // Esperar a la hidratación: el Navbar hace window.scrollTo(0, 0) al montarse,
  // en el mismo commit en que ScrollThemeController escribe data-scroll-theme.
  await page.waitForSelector("html[data-scroll-theme]", { state: "attached" });
  // La página puede seguir creciendo mientras cargan imágenes y secciones
  // dinámicas: reintenta hasta que la sección quede de verdad en el centro.
  for (let attempt = 0; attempt < 8; attempt++) {
    const centered = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (!el) return false;
      el.scrollIntoView({ block: "center", behavior: "instant" });
      return true;
    }, selector);
    // deja que IntersectionObserver / rAF corran
    await page.waitForTimeout(350);
    const crossesCenter = await page.evaluate((sel) => {
      const r = document.querySelector(sel)!.getBoundingClientRect();
      return r.top < innerHeight / 2 && r.bottom > innerHeight / 2;
    }, selector);
    if (centered && crossesCenter) break;
  }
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

  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    test(`sin errores de página ni de hidratación (${reducedMotion})`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.emulateMedia({ reducedMotion });
      await page.goto("/", { waitUntil: "networkidle" });
      await page.waitForSelector("html[data-scroll-theme]", { state: "attached" });
      await page.waitForTimeout(500);
      expect(errors).toEqual([]);
    });
  }
});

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

test.describe("home: tema por scroll", () => {
  test("el fondo cambia a ink en Impacto y a forest en Casos", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-scroll-theme", "light");

    await scrollToCenter(page, "#impacto");
    await expect(html).toHaveAttribute("data-scroll-theme", "ink");
    await expect
      .poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor))
      .toBe("rgb(30, 30, 30)");
    // Toda la página cambia, no solo la sección: la superficie de la home
    // transiciona y la sección clara vecina hereda el tema (sin fondo propio).
    await expect
      .poll(() => page.evaluate(() => getComputedStyle(document.querySelector(".theme-surface")!).backgroundColor))
      .toBe("rgb(30, 30, 30)");
    const neighbour = page.locator("#servicios-home");
    await expect(neighbour).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(neighbour).toHaveCSS("color", "rgb(229, 226, 220)");

    await scrollToCenter(page, "#casos");
    await expect(html).toHaveAttribute("data-scroll-theme", "forest");
    await expect
      .poll(() => page.evaluate(() => getComputedStyle(document.querySelector(".theme-surface")!).backgroundColor))
      .toBe("rgb(2, 82, 79)");
  });

  test("al salir de la home se limpia el tema", async ({ page }) => {
    await page.goto("/");
    await scrollToCenter(page, "#impacto");
    await page.getByRole("link", { name: "Servicios" }).first().click();
    await expect(page).toHaveURL(/\/servicios/);
    await expect(page.locator("html")).not.toHaveAttribute("data-scroll-theme");
  });

  test("el navbar conserva texto oscuro en tema ink", async ({ page }) => {
    await page.goto("/");
    await scrollToCenter(page, "#impacto");
    const color = await page.evaluate(() =>
      getComputedStyle(document.querySelector("body > div header")!)
        .getPropertyValue("--text-primary")
        .trim(),
    );
    // propiedad registrada como <color>: se computa en rgb()
    expect(color).toBe("rgb(30, 30, 30)");
  });
});

test.describe("home: progreso", () => {
  test("la barra de progreso crece con el scroll", async ({ page }) => {
    await page.goto("/");
    const bar = page.locator("[data-scroll-progress]");
    await expect(bar).toHaveAttribute("aria-hidden", "true");
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight / 2, behavior: "instant" }),
    );
    await page.waitForTimeout(300);
    const scaleX = await bar.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
    expect(scaleX).toBeGreaterThan(0.2);
    expect(scaleX).toBeLessThan(0.9);
  });
});

test.describe("home: hero", () => {
  /** Margen horizontal recortado del showreel, en px (0 = pantalla completa). */
  const reelInset = (page: Page) =>
    page.locator("[data-hero-reel]").evaluate((el) => {
      const clip = getComputedStyle(el).clipPath;
      if (clip === "none") return 0;
      const values = clip.replace(/^inset\(|\)$/g, "").split(" round ")[0].split(" ");
      const x = values[1] ?? values[0];
      return x.endsWith("%") ? (parseFloat(x) / 100) * el.clientWidth : parseFloat(x);
    });
  const rowX = (page: Page, row: string) =>
    page
      .locator(`[data-hero-row="${row}"]`)
      .evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).e);
  const scrollTo = async (page: Page, y: number) => {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(450);
  };
  const topOf = (page: Page, selector: string) =>
    page.locator(selector).evaluate((el) => el.getBoundingClientRect().top + scrollY);

  test("el titular es accesible como una sola frase", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: "Creatividad que transforma marcas." }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Iniciar proyecto" })).toBeVisible();
    // el texto visible conserva los espacios entre palabras (las letras van en spans)
    const visible = await page.locator("h1").evaluate((el) => (el as HTMLElement).innerText);
    expect(visible.replace(/\s+/g, " ").trim()).toBe("Creatividad que transforma marcas.");
  });

  test("'nómada' muestra video dentro de las letras y es decorativo", async ({ page }) => {
    await page.goto("/");
    const word = page.locator("[data-hero-word]");
    await expect(word).toHaveText("nómada");
    await expect(word.locator("video")).toHaveCount(3);
    expect(await word.evaluate((el) => el.closest('[aria-hidden="true"]') !== null)).toBe(true);
    const blend = await word
      .locator(".hero-word-media")
      .evaluate((el) => getComputedStyle(el).mixBlendMode);
    expect(blend).toBe("lighten");
  });

  test("el orden es apertura → marquees → showreel", async ({ page }) => {
    await page.goto("/");
    const word = await topOf(page, "[data-hero-word]");
    const gallery = await topOf(page, "[data-hero-gallery]");
    const reel = await topOf(page, "[data-hero-reel]");
    expect(word).toBeLessThan(gallery);
    expect(gallery).toBeLessThan(reel);
  });

  test("desktop: las filas de trabajo corren en sentidos opuestos con el scroll", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop");
    await page.goto("/");
    await page.waitForSelector("html[data-scroll-theme]", { state: "attached" });
    const gallery = await topOf(page, "[data-hero-gallery]");
    await scrollTo(page, gallery - 700);
    const a0 = await rowX(page, "a");
    const b0 = await rowX(page, "b");
    await scrollTo(page, gallery - 100);
    expect(await rowX(page, "a")).toBeLessThan(a0 - 30);
    expect(await rowX(page, "b")).toBeGreaterThan(b0 + 30);
  });

  test("desktop: el showreel pasa de marco a pantalla completa al llegar", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop");
    await page.goto("/");
    await page.waitForSelector("html[data-scroll-theme]", { state: "attached" });
    expect(await reelInset(page)).toBeGreaterThan(40);
    await scrollTo(page, await topOf(page, "[data-hero-reel]"));
    await expect.poll(() => reelInset(page), { timeout: 4_000 }).toBeLessThan(1);
    const box = await page.locator("[data-hero-reel]").boundingBox();
    expect(box!.height).toBeGreaterThan(850);
    await expect(page.locator(".hero-reel-caption")).toHaveCSS("opacity", "1");
  });

  test("reduced motion: showreel estático y fotos fijas en 'nómada'", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForSelector("html[data-scroll-theme]", { state: "attached" });
    expect(await reelInset(page)).toBe(0);
    await expect(page.locator("[data-hero-word] video")).toHaveCount(0);
  });

  test("la galería es decorativa: no repite imágenes para lectores de pantalla", async ({ page }) => {
    await page.goto("/");
    const hidden = await page
      .locator("[data-hero-gallery]")
      .evaluate((el) => el.closest('[aria-hidden="true"]') !== null);
    expect(hidden).toBe(true);
    // y no aporta imágenes al árbol de accesibilidad
    await expect(page.locator("#hero").getByRole("img")).toHaveCount(0);
  });
});

test.describe("home: hero interactivo", () => {
  const charWeight = (page: Page, nth: number) =>
    page
      .locator("[data-hero-char]")
      .nth(nth)
      .evaluate((el) => {
        const m = getComputedStyle(el).fontVariationSettings.match(/"wght"\s+([\d.]+)/);
        return m ? Number(m[1]) : 800;
      });

  test("desktop: las letras cerca del cursor cambian de peso", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop");
    await page.goto("/");
    await page.waitForSelector("html[data-scroll-theme]", { state: "attached" });
    await page.waitForTimeout(1600); // entrada del titular
    const box = await page.locator("[data-hero-char]").first().boundingBox();
    await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await page.mouse.move(box!.x + box!.width / 2 + 2, box!.y + box!.height / 2);
    await expect.poll(() => charWeight(page, 0)).toBeLessThan(700);
  });

  test("reduced motion: el titular no reacciona al cursor", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForSelector("html[data-scroll-theme]", { state: "attached" });
    const box = await page.locator("[data-hero-char]").first().boundingBox();
    await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await page.waitForTimeout(500);
    expect(await charWeight(page, 0)).toBe(800);
  });

  test("el showreel se abre en un diálogo con sonido y se cierra con Esc", async ({ page }) => {
    await page.goto("/");
    await page.waitForSelector("html[data-scroll-theme]", { state: "attached" });
    await page.getByRole("button", { name: "Ver showreel completo" }).click();
    const dialog = page.getByRole("dialog", { name: "Showreel de Casa Nómada" });
    await expect(dialog).toBeVisible();
    // centrado en la pantalla
    const box = await dialog.boundingBox();
    const vw = page.viewportSize()!.width;
    expect(Math.abs(box!.x + box!.width / 2 - vw / 2)).toBeLessThan(4);
    // selector directo: cerrado, el diálogo pierde su rol y getByRole no lo encuentra
    const video = page.locator("dialog video");
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.muted)).toBe(false);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  });

  test("desktop: las cards de la galería se inclinan en 3D al pasar el mouse", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop");
    await page.goto("/");
    await page.waitForSelector("html[data-scroll-theme]", { state: "attached" });
    await page.waitForTimeout(1800);
    // la galería empieza bajo la apertura: llevarla a la pantalla
    await page.evaluate(() => {
      const top = document.querySelector("[data-hero-gallery]")!.getBoundingClientRect().top;
      window.scrollTo({ top: top + scrollY - 150, behavior: "instant" });
    });
    await page.waitForTimeout(500);
    // la primera card cuyo centro horizontal y parte superior estén en pantalla
    const index = await page.locator("[data-tilt-card]").evaluateAll((els) =>
      els.findIndex((el) => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        return cx > 200 && cx < innerWidth - 200 && r.top > 0 && r.top < innerHeight - 120;
      }),
    );
    expect(index).toBeGreaterThanOrEqual(0);
    const card = page.locator("[data-tilt-card]").nth(index);
    const box = await card.boundingBox();
    const y = Math.min(box!.y + 60, 860);
    await page.mouse.move(box!.x + box!.width * 0.4, y);
    await page.mouse.move(box!.x + box!.width * 0.45, y);
    await expect
      .poll(() => card.evaluate((el) => getComputedStyle(el).transform))
      .not.toBe("none");
  });

  test("los CTAs conservan su nombre accesible con el texto rodante", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Iniciar proyecto", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Ver portafolio", exact: true })).toBeVisible();
  });

  test("no muestra la píldora de ubicación y hora", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("[data-local-time]")).toHaveCount(0);
  });
});

test.describe("home: conócenos", () => {
  test("el manifiesto se enciende con el scroll y es legible como un solo texto", async ({ page }) => {
    await page.goto("/");
    const manifesto = page.locator("[data-word-reveal]");
    await expect(manifesto).toContainText(
      "En Casa Nómada, creemos que el éxito de una marca no se mide",
    );
    await page.waitForSelector("html[data-scroll-theme]", { state: "attached" });
    // La última palabra es la última en encenderse: apagada al entrar, encendida al salir.
    const last = manifesto.locator("span").last();
    await manifesto.evaluate((el) => el.scrollIntoView({ block: "end", behavior: "instant" }));
    await page.waitForTimeout(300);
    const early = Number(await last.evaluate((el) => getComputedStyle(el).opacity));
    await manifesto.evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
    await page.waitForTimeout(300);
    const late = Number(await last.evaluate((el) => getComputedStyle(el).opacity));
    expect(early).toBeLessThan(0.5);
    expect(late).toBeGreaterThan(0.95);
  });
});

test.describe("home: marquee", () => {
  test("no hay botón de pausa", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Pausar animación" })).toHaveCount(0);
  });

  test("con reduced motion el marquee queda estático", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForSelector("html[data-scroll-theme]", { state: "attached" });
    await expect(page.locator("[data-marquee-track]")).toHaveCount(0);
  });

  test("el marquee avanza solo", async ({ page }) => {
    await page.goto("/");
    const track = page.locator("[data-marquee-track]").first();
    // scrollIntoViewIfNeeded espera estabilidad; un marquee nunca está quieto
    await track.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await page.waitForTimeout(200);
    const a =await track.evaluate((el) => getComputedStyle(el).transform);
    await page.waitForTimeout(600);
    const b = await track.evaluate((el) => getComputedStyle(el).transform);
    expect(a).not.toBe(b);
  });

  test("los logos siguen siendo accesibles una sola vez", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("img", { name: "Laut", exact: true })).toHaveCount(1);
  });
});

test.describe("home: servicios", () => {
  test("las cards se apilan (sticky) y la de atrás se reduce", async ({ page }) => {
    await page.goto("/");
    const cards = page.locator("#servicios-home [data-stack-card]");
    await expect(cards).toHaveCount(5);
    await expect(cards.first()).toHaveCSS("position", "sticky");
    await cards.nth(4).evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
    await page.waitForTimeout(400);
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

test.describe("home: impacto", () => {
  test("los números terminan en su valor real y son accesibles", async ({ page }) => {
    await page.goto("/");
    await scrollToCenter(page, "#impacto");
    const metric = page.locator("#impacto [data-count-up]").nth(1);
    await expect(metric).toHaveText("+5.3M", { timeout: 4_000 });
    await expect(page.locator("#impacto .sr-only", { hasText: "+5.3M" })).toHaveCount(1);
  });

  test("el texto de Impacto usa tokens del tema (legible en ink)", async ({ page }) => {
    await page.goto("/");
    await scrollToCenter(page, "#impacto");
    await expect
      .poll(() =>
        page.locator("#impacto h2").evaluate((el) => getComputedStyle(el).color),
      )
      .toBe("rgb(229, 226, 220)");
  });
});

test.describe("home: casos", () => {
  test("desktop: la sección se fija y el track se desplaza horizontalmente", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop");
    await page.goto("/");
    await page.waitForSelector("html[data-scroll-theme]", { state: "attached" });
    const section = page.locator("#casos");
    await expect
      .poll(() => section.evaluate((el) => el.getBoundingClientRect().height))
      .toBeGreaterThan(900 * 1.5);

    await section.evaluate((el: HTMLElement) =>
      window.scrollTo({
        top: el.offsetTop + el.offsetHeight - window.innerHeight,
        behavior: "instant",
      }),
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
    await page.waitForSelector("html[data-scroll-theme]", { state: "attached" });
    const height = await page
      .locator("#casos")
      .evaluate((el) => el.getBoundingClientRect().height / window.innerHeight);
    expect(height).toBeLessThan(1.5);
    await expect(page.locator("#casos").getByRole("link", { name: /Laut/ }).first()).toBeVisible();
  });

  test("desktop: el cursor muestra 'Ver caso' sobre una card", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop");
    await page.goto("/");
    await page.waitForSelector("html[data-scroll-theme]", { state: "attached" });
    // Inicio del pin: la primera card está en pantalla. locator.hover() no sirve
    // aquí porque espera estabilidad y el track se mueve con el scroll.
    await page.locator("#casos").evaluate((el) =>
      window.scrollTo({ top: (el as HTMLElement).offsetTop, behavior: "instant" }),
    );
    await page.waitForTimeout(400);
    const box = await page.locator('#casos [data-cursor="Ver caso"]').first().boundingBox();
    expect(box).not.toBeNull();
    await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 3);
    await page.mouse.move(box!.x + box!.width / 2 + 5, box!.y + box!.height / 3);
    await expect(page.locator("[data-cursor-follower]")).toContainText("Ver caso");
  });
});

test.describe("home: cierre", () => {
  test("vuelve a tema claro en testimonios y contacto", async ({ page }) => {
    await page.goto("/");
    await scrollToCenter(page, "#casos");
    await expect(page.locator("html")).toHaveAttribute("data-scroll-theme", "forest");
    await scrollToCenter(page, "#testimonials");
    await expect(page.locator("html")).toHaveAttribute("data-scroll-theme", "light");
  });

  test("desktop: el footer queda fijo detrás del contenido (telón)", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop");
    await page.goto("/");
    const curtain = page.locator("[data-footer-curtain]");
    await expect(curtain).toHaveCSS("position", "sticky");
    const footerHeight = await curtain.evaluate((el) => el.getBoundingClientRect().height);
    expect(footerHeight).toBeLessThan(900);
  });

  test("el copy de testimonios no tiene el typo", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("No lo decimos solo nosotros")).toBeVisible();
  });

  test("'Hablemos.' es decorativo y el submit sigue accesible", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#contacto-home p[aria-hidden='true']")).toContainText("Hablemos");
    await expect(page.getByRole("button", { name: "Enviar propuesta" })).toBeVisible();
  });
});
