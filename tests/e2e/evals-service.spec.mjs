// The Evaluation and observability service page: a real hero image, a "tools we
// use" strip naming and linking the three products, no link to the private
// eval-dashboards repository, and no sideways scrolling.
import { test, expect } from "@playwright/test";

const PATH = "/services/evaluation-and-observability/";

for (const width of [360, 1280]) {
  test.describe(`evals service at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    test("shows the hero image with alt text and explicit sizes", async ({ page }) => {
      await page.goto(PATH);
      const img = page.locator(".service-hero picture img");
      await expect(img).toHaveCount(1);
      expect((await img.getAttribute("alt")).length).toBeGreaterThan(20);
      expect(Number(await img.getAttribute("width"))).toBeGreaterThan(0);
      expect(Number(await img.getAttribute("height"))).toBeGreaterThan(0);
      await expect(img).toHaveAttribute("fetchpriority", "high");
      await expect(page.locator(".service-hero figcaption")).toContainText("sample");
      await expect(img).toBeVisible();
      expect(await img.evaluate((i) => i.complete && i.naturalWidth > 0)).toBe(true);
    });

    test("names and links the three products", async ({ page }) => {
      await page.goto(PATH);
      const tools = page.locator("section[aria-labelledby='tools']");
      await expect(tools.getByRole("heading", { name: "eval-dashboards" })).toBeVisible();
      await expect(tools.getByRole("heading", { name: /Jeves/ })).toBeVisible();
      await expect(tools.getByRole("heading", { name: /Langfuse 101/ })).toBeVisible();
      await expect(tools.locator('a[href="https://www.npmjs.com/package/@icodenet/eval-dashboards"]')).toHaveCount(1);
      await expect(tools.locator('a[href="https://icodenet.github.io/eval-dashboards/docs/"]')).toHaveCount(1);
      await expect(tools.locator('a[href="https://github.com/IcodeNet/langfuse-reporter"]')).toHaveCount(1);
      await expect(tools.locator('a[href="https://icodenet.github.io/langfuse-101/"]')).toHaveCount(1);
      const imgs = tools.locator("img");
      expect(await imgs.count()).toBe(2);
      for (const alt of await imgs.evaluateAll((l) => l.map((i) => i.getAttribute("alt")))) expect(alt.length).toBeGreaterThan(20);
      await expect(tools.getByText("The Langfuse 101 guide, dark theme.")).toHaveCount(1);
    });

    test("has no link to the private eval-dashboards repository and no sideways scrolling", async ({ page }) => {
      await page.goto(PATH);
      const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
      expect(hrefs.filter((h) => /github\.com\/IcodeNet\/eval-dashboards/i.test(h))).toEqual([]);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}

test("the eval-dashboards case study uses the image cover", async ({ page }) => {
  await page.goto("/work/eval-dashboards/");
  await expect(page.locator("main figure img").first()).toHaveAttribute("alt", /eval-dashboards report/);
});
