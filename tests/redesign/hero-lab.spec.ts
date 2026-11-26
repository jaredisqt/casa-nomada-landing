import { expect, test } from "@playwright/test";

/** Laboratorio interno de propuestas de hero (/hero-lab?v=a…e). */
for (const v of ["a", "b", "c", "d", "e"]) {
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
