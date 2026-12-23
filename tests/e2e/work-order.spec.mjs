// /work/ in three groups, in this order: client work, our products, demos and
// courses. The portfolio chart (the interest demo) sits in the demos group.
import { test, expect } from "@playwright/test";

for (const width of [360, 1280]) {
  test.describe(`work order at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    test("groups come in order, each with its own cards, and the chart is in demos", async ({ page }) => {
      const { workGroups } = await import("../../src/lib/content.ts");
      const groups = workGroups();
      await page.goto("/work/");
      await expect(page.locator("main h2").filter({ hasText: /^(Client work|Our products|Demos and courses)$/ })).toHaveText(["Client work", "Our products", "Demos and courses"]);
      for (const [key, items] of Object.entries(groups)) {
        const hrefs = await page.locator(`[data-work-group="${key}"] .gallery .title a`).evaluateAll((as) => as.map((a) => a.getAttribute("href")));
        expect(hrefs.map((h) => h.replace(/^.*\/work\/|\/$/g, ""))).toEqual(items.map((i) => i.slug));
      }
      expect(groups.client.length).toBeGreaterThan(0);
      await expect(page.locator('[data-work-group="demos"] [data-portfolio-demo]')).toHaveCount(1);
      await expect(page.locator("[data-portfolio-demo]")).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    });
  });
}
