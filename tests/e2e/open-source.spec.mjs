// The open-source page: its screenshots carry alt text and explicit sizes,
// load lazily below the first one, the page links the tools, the guide and the
// live eval report, and states the Langfuse independence line. axe and
// sideways scrolling at 360 and 1280 px are covered by pages.spec.mjs, which
// checks every built page; this file adds explicit runs for this page.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const width of [360, 1280]) {
  test.describe(`open source at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    test("has no serious axe violations and no sideways scrolling", async ({ page }) => {
      await page.goto("/open-source/");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
      expect(serious).toEqual([]);
    });

    test("screenshots have alt text, sizes and lazy loading below the first", async ({ page }) => {
      await page.goto("/open-source/");
      const imgs = page.locator("main picture img");
      await expect(imgs).toHaveCount(5);
      for (let i = 0; i < 5; i++) {
        const img = imgs.nth(i);
        expect((await img.getAttribute("alt"))?.length).toBeGreaterThan(30);
        expect(Number(await img.getAttribute("width"))).toBeGreaterThan(0);
        expect(Number(await img.getAttribute("height"))).toBeGreaterThan(0);
        if (i > 0) await expect(img).toHaveAttribute("loading", "lazy");
      }
    });

    test("open-source page shows the dark evals guide screenshot with alt text and sizes", async ({ page }) => {
      await page.goto("/open-source/");
      const img = page.locator('main img[src*="/images/langfuse-101/"]');
      await expect(img).toHaveCount(1);
      expect((await img.getAttribute("alt"))?.length).toBeGreaterThan(30);
      expect(Number(await img.getAttribute("width"))).toBe(1600);
      expect(Number(await img.getAttribute("height"))).toBe(991);
      await expect(img).toHaveAttribute("loading", "lazy");
    });
  });
}

test("links the tools, the guide and the live report", async ({ page }) => {
  await page.goto("/open-source/");
  const main = page.locator("main");
  await expect(main.locator('a[href="https://www.npmjs.com/package/@icodenet/eval-dashboards"]')).toHaveCount(1);
  await expect(main.locator('a[href="https://icodenet.github.io/eval-dashboards/docs/"]')).toHaveCount(1);
  await expect(main.locator('a[href="https://github.com/IcodeNet/langfuse-reporter"]').first()).toBeVisible();
  await expect(main.locator('a[href="https://icodenet.github.io/langfuse-101/"]')).toHaveCount(1);
  await expect(main.locator('a[href*="/eval-dashboard/"]').first()).toBeVisible();
  // Private repositories stay unlinked.
  await expect(page.locator('a[href*="github.com/IcodeNet/eval-dashboards"]')).toHaveCount(0);
  await expect(page.locator('a[href*="github.com/IcodeNet/langfuse-101"]')).toHaveCount(0);
  await expect(main).toContainText("It is not made, sponsored or endorsed by Langfuse.");
});

test("names eval-dashboards in lower case and opens in the present tense", async ({ page }) => {
  await page.goto("/open-source/");
  const main = page.locator("main");
  await expect(main.locator("#eval-dashboards")).toHaveText("eval-dashboards");
  await expect(main.locator('a[href="#eval-dashboards"]')).toHaveText("eval-dashboards");
  await expect(main).not.toContainText(/Eval[ -]dashboards/);
  await expect(main.locator(".subhead")).toContainText("We publish the tools we build for our own AI work");
});

test("the footer and the about page link to the open-source page", async ({ page }) => {
  await page.goto("/about/");
  await expect(page.locator('footer a[href="/open-source/"]')).toHaveCount(1);
  await expect(page.locator('main a[href="/open-source/"]')).toHaveCount(1);
});

test("training page shows the dark evals guide screenshot, links the guide and names Flo", async ({ page }) => {
  await page.goto("/training/");
  const img = page.locator('main img[src*="/images/langfuse-101/"]');
  await expect(img).toHaveCount(1);
  expect((await img.getAttribute("alt"))?.length).toBeGreaterThan(30);
  expect(Number(await img.getAttribute("width"))).toBe(1600);
  expect(Number(await img.getAttribute("height"))).toBe(991);
  const section = page.locator('section[aria-labelledby="evals-guide"]');
  await expect(section.locator('a[href="https://icodenet.github.io/langfuse-101/"]')).toHaveCount(1);
  await expect(section).toContainText("Flo");
  await expect(section).toContainText("fictional");
});
