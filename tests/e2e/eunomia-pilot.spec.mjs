// /work/eunomia/: says where the product stands (fictional data, a pilot in
// the client's own environment, a proprietary licence) and ends with a
// design-partner pilot call to action that tags the contact link.
import { test, expect } from "@playwright/test";

for (const width of [360, 1280]) {
  test.describe(`eunomia pilot at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    test("shows the maturity line and the pilot call to action", async ({ page }) => {
      await page.goto("/work/eunomia/");
      const maturity = page.locator("main [data-maturity]");
      await expect(maturity).toBeVisible();
      await expect(maturity).toContainText("fictional data");
      await expect(maturity).toContainText("pilot in the client's own environment");
      await expect(maturity).toContainText("proprietary");
      const cta = page.locator(".closing").getByRole("link", { name: "Ask about a design-partner pilot" });
      await expect(cta).toHaveAttribute("href", /\/contact\/\?from=eunomia-pilot$/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      await cta.click();
      await expect(page).toHaveURL(/\/contact\/\?from=eunomia-pilot$/);
      await expect(page.locator("form[data-contact-form]")).toBeVisible();
    });
  });
}

test("other case studies keep the generic closing, tagged with their own page", async ({ page }) => {
  await page.goto("/work/homer-ai/");
  await expect(page.locator("main [data-maturity]")).toHaveCount(0);
  await expect(page.locator(".closing").getByRole("link", { name: "Talk to us about your project" })).toHaveAttribute("href", /\/contact\/\?from=homer-ai$/);
});
