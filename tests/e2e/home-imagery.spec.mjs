// The home page shows real product images in its two panels and in the service
// tiles (all but engineering-intelligence, which keeps its drawing). Each image
// has alt text and explicit sizes, and none is eager.
import { test, expect } from "@playwright/test";

for (const width of [360, 1280]) {
  test.describe(`home imagery at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    test("panels and tiles render images with alt text and sizes", async ({ page }) => {
      await page.goto("/");
      const imgs = page.locator(".media-frame > img.panel-shot, .service-tiles .tile-art img");
      await expect(imgs).toHaveCount(2 + 8);
      for (const img of await imgs.all()) {
        await img.scrollIntoViewIfNeeded();
        expect((await img.getAttribute("alt")).length).toBeGreaterThan(40);
        expect(Number(await img.getAttribute("width"))).toBeGreaterThan(0);
        expect(Number(await img.getAttribute("height"))).toBeGreaterThan(0);
        expect(await img.getAttribute("loading")).toBe("lazy");
        expect(await img.getAttribute("decoding")).toBe("async");
        await expect(img).toBeVisible();
        await expect.poll(() => img.evaluate((i) => i.complete && i.naturalWidth > 0)).toBe(true);
        expect((await img.boundingBox()).width).toBeLessThanOrEqual(width);
      }
    });

    test("engineering intelligence keeps its drawing", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator(".service-tiles .tile-art svg")).toHaveCount(1);
    });
  });
}
