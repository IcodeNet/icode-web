// Every service shows a real product hero image with alt text and explicit sizes.
// Engineering intelligence shows a crop of EIP's review, and its viewer opens the whole comment.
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
  "engineering-intelligence",
];

for (const width of [360, 1280]) {
  test.describe(`service heroes at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });
    for (const slug of SLUGS) {
      test(`${slug} shows a hero image`, async ({ page }) => {
        await page.goto(`/services/${slug}/`);
        const img = page.locator(".service-hero figure picture img");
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

test.describe("engineering intelligence hero", () => {
  test.use({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });

  test("shows the review crop and opens the whole review with notes", async ({ page }) => {
    await page.goto("/services/engineering-intelligence/");
    await expect(page.locator(".service-hero .art > svg")).toHaveCount(0);
    await expect(page.locator(".service-hero picture img")).toHaveAttribute("src", /\/images\/eip\/pr-review-1280\.webp$/);
    await expect(page.locator(".service-hero figcaption")).toHaveText(/public Icode Workshop repository: risk tier, 14 dimensions and findings\./);
    const opener = page.locator(".service-hero a.shot-open");
    await expect(opener).toHaveAttribute("href", /\/images\/eip\/pr-review-full\.webp$/);
    await opener.click();
    const dialog = page.locator("dialog.shot-dialog");
    await expect(dialog.locator(".shot-canvas img")).toHaveAttribute("src", /pr-review-full\.webp$/);
    const count = await dialog.locator(".shot-marker").count();
    expect(count).toBeGreaterThanOrEqual(4);
    expect(count).toBeLessThanOrEqual(6);
  });
});
