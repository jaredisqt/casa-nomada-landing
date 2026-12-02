import { expect, test } from "@playwright/test";

/** Laboratorio interno de propuestas de hero (/hero-lab?v=a…f). */
for (const v of ["a", "b", "c", "d", "e", "f"]) {
  test(`hero-lab ${v}: titular accesible, sin overflow horizontal ni errores`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`/hero-lab?v=${v}`);
    await expect(
      page.getByRole("heading", { level: 1, name: "Creatividad que transforma marcas." }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Iniciar proyecto" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}

test("hero-lab no se indexa", async ({ page }) => {
  await page.goto("/hero-lab");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("hero-lab d: el índice cambia la imagen al enfocar un servicio", async ({ page }) => {
  await page.goto("/hero-lab?v=d");
  await page.getByRole("link", { name: /Publicidad/ }).focus();
  await expect(page.locator("#lab-index-desc")).toHaveText(/Campañas/);
});

test("hero-lab f: el scroll avanza hasta que la ventana llena el escenario", async ({ page }) => {
  await page.goto("/hero-lab?v=f");
  const ratio = () =>
    page.evaluate(() => {
      const w = document.querySelector(".lab-trip-window")!.getBoundingClientRect();
      return w.width / document.querySelector(".lab-trip-stage")!.clientWidth;
    });
  expect(await ratio()).toBeLessThan(0.2);
  await page.evaluate(() => {
    const s = document.querySelector("#hero")!.getBoundingClientRect();
    window.scrollTo({ top: s.bottom + scrollY - innerHeight, behavior: "instant" });
  });
  await expect.poll(ratio).toBeCloseTo(1, 2);
  await expect(page.locator(".lab-trip-arrival")).toHaveCSS("opacity", "1");
  // los botones ya no se ven: tampoco deben recibir foco
  await expect(page.locator(".lab-trip-meta")).toHaveCSS("visibility", "hidden");
});

test("hero-lab f: con reduced motion no se fija la pantalla ni hay video", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/hero-lab?v=f");
  const h = await page.locator("#hero").evaluate((el) => el.getBoundingClientRect().height / innerHeight);
  expect(h).toBeLessThanOrEqual(1);
  await expect(page.locator("#hero video")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Iniciar proyecto" })).toBeVisible();
});
