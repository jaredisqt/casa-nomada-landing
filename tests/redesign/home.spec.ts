import { test, expect, type Page } from "@playwright/test";

async function scrollToCenter(page: Page, selector: string) {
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
