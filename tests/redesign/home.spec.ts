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
