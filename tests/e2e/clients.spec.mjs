// The clients list: every entry in `clients` (src/lib/content.ts) appears on
// /about/ with its kind of work, and by name in the home page band, which
// wraps without sideways scrolling at 360 px.
import { test, expect } from "@playwright/test";

for (const width of [360, 1280]) {
  test.describe(`clients at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    test("/about/ lists every client with the kind of work, and no years", async ({ page }) => {
      const { clients } = await import("../../src/lib/content.ts");
      await page.goto("/about/");
      const items = page.locator("#clients .clients li");
      await expect(items).toHaveCount(clients.length);
      for (const [i, c] of clients.entries()) {
        await expect(items.nth(i).locator("h3")).toHaveText(c.name);
        await expect(items.nth(i).locator("p")).toHaveText(c.work);
      }
      await expect(page.locator("#clients")).toContainText("iCode.net Limited has delivered for");
      expect(await page.locator("#clients .clients").innerText()).not.toMatch(/\b(19|20)\d\d\b/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    });

    test("the home page band names every client and fits", async ({ page }) => {
      const { clients } = await import("../../src/lib/content.ts");
      await page.goto("/");
      const band = page.locator("main ul.clients li");
      await expect(band).toHaveText(clients.map((c) => c.name));
      for (const li of await band.all()) {
        const box = await li.boundingBox();
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    });
  });
}
