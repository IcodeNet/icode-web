// Every service except engineering-intelligence (still a drawing until its demo run)
// shows a real product hero image with alt text and explicit sizes.
import { test, expect } from "@playwright/test";

const SLUGS = [
  "ai-strategy-and-enablement",
  "training-and-workshops",
  "icode-hq",
  "rag-and-knowledge-systems",
  "agents-and-mcp",
  "ai-product-engineering",
  "evaluation-and-observability",
  "ai-software-factory",
];

for (const width of [360, 1280]) {
  test.describe(`service heroes at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });
    for (const slug of SLUGS) {
      test(`${slug} shows a hero image`, async ({ page }) => {
        await page.goto(`/services/${slug}/`);
        const img = page.locator(".service-hero picture img");
        await expect(img).toHaveCount(1);
        expect((await img.getAttribute("alt")).length).toBeGreaterThan(20);
        expect(Number(await img.getAttribute("width"))).toBeGreaterThan(0);
        expect(Number(await img.getAttribute("height"))).toBeGreaterThan(0);
        await expect(img).toBeVisible();
        expect(await img.evaluate((i) => i.complete && i.naturalWidth > 0)).toBe(true);
        await expect(page.locator(".service-hero figcaption")).not.toBeEmpty();
      });
    }
  });
}
