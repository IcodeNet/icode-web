// The AI Software Factory service page: loads at 360 and 1280 px, has no
// serious axe violations or sideways scrolling, its screenshots carry alt text
// and sizes, it links to the public repository, and it avoids
// banned wording and any claim stronger than the agreed ones.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PATH = "/services/ai-software-factory/";

for (const width of [360, 1280]) {
  test.describe(`ai software factory at ${width}px`, () => {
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

    test("screenshots have alt text and sizes and do not overflow", async ({ page }) => {
      await page.goto(PATH);
      const imgs = page.locator("main .shots img");
      expect(await imgs.count()).toBeGreaterThanOrEqual(2);
      for (const img of await imgs.all()) {
        expect((await img.getAttribute("alt"))?.length).toBeGreaterThan(20);
        expect(Number(await img.getAttribute("width"))).toBeGreaterThan(0);
        expect(Number(await img.getAttribute("height"))).toBeGreaterThan(0);
        expect(await img.getAttribute("src")).toMatch(/\.webp$/);
        const box = await img.evaluate((el) => el.getBoundingClientRect().width);
        expect(box).toBeLessThanOrEqual(width);
      }
    });
  });
}

test.describe("ai software factory content", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  test("is listed on the services index and in the sitemap, and links to the contact page", async ({ page, request }) => {
    await page.goto("/services/");
    await expect(page.locator('main a[href$="/services/ai-software-factory/"]')).toHaveCount(1);
    await expect(page.getByText("Nine services in three groups")).toBeVisible();
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/services/ai-software-factory/</loc>");
    await page.goto(PATH);
    await expect(page.locator('main a.button-primary[href*="/contact/?from="]').first()).toBeVisible();
  });

  test("links only to the public repository, never into its private paths", async ({ page }) => {
    await page.goto(PATH);
    const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    const repoLinks = hrefs.filter((h) => /github\.com\/IcodeNet\/ai-software-factory/i.test(h));
    expect(repoLinks).toEqual(["https://github.com/IcodeNet/ai-software-factory"]);
  });

  test("keeps to the agreed wording and makes no stronger claim", async ({ page }) => {
    await page.goto(PATH);
    const text = (await page.locator("main").innerText()).toLowerCase();
    // The owner retired one caption word site-wide; it is spelt in parts so a search for it finds nothing.
    expect(text).not.toMatch(new RegExp(["illus", "trative"].join(""), "i"));
    for (const banned of [/retrain/, /fully autonomous/, /no human needed/, /self-healing/, /learns continuously/, /\d+\s*%/, /\bsavings?\b/, /\bsaves?\b/, /\bfaster\b/, /\bnow\b/]) {
      expect(text, String(banned)).not.toMatch(banned);
    }
    // The only price allowed is the audit's, in the "A fixed-price place to start" block, read from offer.ts.
    const { priceLine } = await import("../../src/lib/offer.ts");
    await expect(page.locator("main .audit-start [data-price]")).toHaveText(priceLine());
    const withoutAudit = (await page.locator("main").evaluate((m) => {
      const copy = m.cloneNode(true);
      copy.querySelectorAll(".audit-start").forEach((el) => el.remove());
      return copy.textContent;
    })).toLowerCase();
    expect(withoutAudit).not.toMatch(/[£$€]\s?\d/);
    expect(text).not.toMatch(/\(?\+?\d[\d\s()-]{8,}\d/);
    expect(text).not.toMatch(/@(?!icode\.net)[a-z0-9.-]+\.[a-z]{2,}/);
    expect(text).toContain("never merges");
  });
});
