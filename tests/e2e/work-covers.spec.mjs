// Case-study covers: product screenshots where a product can be shown; the two
// anonymised client stories keep their drawing.
import { test, expect } from "@playwright/test";

const IMAGE = ["azure-ai-search-course", "ai-software-factory", "eunomia", "homer-ai", "ask-byron", "icode-workshop", "jeves", "icode-hq", "eval-dashboards", "engineering-intelligence-platform"];
const DRAWING = ["enterprise-knowledge", "citizen-el"];
// These case studies lead with a film on their own page, so only their gallery cover is an image.
const VIDEO_LED = ["eunomia", "homer-ai"];

for (const width of [360, 1280]) {
  test.describe(`work covers at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    test("gallery covers are lazy, sized images with alt text", async ({ page }) => {
      await page.goto("/work/");
      for (const slug of IMAGE) {
        const img = page.locator(`a.cover[href$="/work/${slug}/"] img`);
        await expect(img, slug).toHaveCount(1);
        expect((await img.getAttribute("alt")).length, slug).toBeGreaterThan(20);
        expect(Number(await img.getAttribute("width")), slug).toBeGreaterThan(0);
        expect(Number(await img.getAttribute("height")), slug).toBeGreaterThan(0);
        expect(await img.getAttribute("loading"), slug).toBe("lazy");
      }
      for (const slug of DRAWING) {
        const cover = page.locator(`a.cover[href$="/work/${slug}/"]`);
        await expect(cover.locator("img"), slug).toHaveCount(0);
        await expect(cover.locator(".art svg"), slug).toHaveCount(1);
      }
    });

    for (const slug of IMAGE.filter((s) => !VIDEO_LED.includes(s))) {
      test(`${slug} hero cover is an eager, sized image`, async ({ page }) => {
        await page.goto(`/work/${slug}/`);
        const img = page.locator(".media-lead picture img").first();
        await expect(img).toBeVisible();
        expect((await img.getAttribute("alt")).length).toBeGreaterThan(20);
        expect(Number(await img.getAttribute("width"))).toBeGreaterThan(0);
        expect(Number(await img.getAttribute("height"))).toBeGreaterThan(0);
        expect(await img.getAttribute("loading")).toBe("eager");
        expect(await img.evaluate((i) => i.complete && i.naturalWidth > 0)).toBe(true);
      });
    }

    for (const slug of DRAWING) {
      test(`${slug} keeps its drawing`, async ({ page }) => {
        await page.goto(`/work/${slug}/`);
        await expect(page.locator(".media-lead picture img")).toHaveCount(0);
        await expect(page.locator(".media-lead .art svg")).toHaveCount(1);
      });
    }
  });
}
