// The Engineering intelligence service page: loads at 360 and 1280 px, has no
// serious axe violations or sideways scrolling, links to the case study and
// the contact page, carries no repository link, and avoids banned wording.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PATH = "/services/engineering-intelligence/";

for (const width of [360, 1280]) {
  test.describe(`engineering intelligence at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    test("loads, with no serious axe violations and no sideways scrolling", async ({ page }) => {
      const response = await page.goto(PATH);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
      expect(serious).toEqual([]);
    });
  });
}

test.describe("engineering intelligence content", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  test("links to the case study and the contact page", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    await expect(main.locator('a[href$="/work/engineering-intelligence-platform/"]').first()).toBeVisible();
    await expect(page.locator('a[href$="/contact/"]').first()).toHaveCount(1);
  });

  test("is listed on the services index and in the sitemap", async ({ page, request }) => {
    await page.goto("/services/");
    await expect(page.locator('main a[href$="/services/engineering-intelligence/"]')).toHaveCount(1);
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/services/engineering-intelligence/</loc>");
  });

  test("has no repository link", async ({ page }) => {
    await page.goto(PATH);
    const hrefs = await page.locator("main a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    expect(hrefs.filter((h) => /github\.com|gitlab|bitbucket/i.test(h))).toEqual([]);
    // The only picture is the hero: EIP's review on a public pull request.
    expect(await page.locator("main img").count()).toBe(1);
  });

  test("keeps to the agreed wording", async ({ page }) => {
    await page.goto(PATH);
    const text = (await page.locator("main").innerText()).toLowerCase();
    for (const banned of [/\bmost\b/, /every team/, /\bformerly\b/, /\brenamed\b/, /\bpreviously\b/, /\bpilot\b/, /\bmilestone/, /\bnow\b/, /\d+\s*%/, /\bsavings?\b/, /\bsaves?\b/]) {
      expect(text, String(banned)).not.toMatch(banned);
    }
    expect(text).not.toMatch(/\(?\+?\d[\d\s()-]{8,}\d/);
    expect(text).not.toMatch(/@(?!icode\.net)[a-z0-9.-]+\.[a-z]{2,}/);
  });
});
