// The iCode HQ service page and case study: load at 360 and 1280 px, have no
// serious axe violations or sideways scrolling, their images carry alt text and
// sizes, the case study links the public template repository, and the copy
// avoids banned wording and any claim stronger than the agreed ones.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const SERVICE = "/services/icode-hq/";
const CASE = "/work/icode-hq/";
const REPO = "https://github.com/IcodeNet/icode-hq-template";

for (const width of [360, 1280]) {
  for (const path of [SERVICE, CASE]) {
    test.describe(`${path} at ${width}px`, () => {
      test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

      test("loads, with no serious axe violations and no sideways scrolling", async ({ page }) => {
        const response = await page.goto(path);
        expect(response?.status()).toBe(200);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow).toBeLessThanOrEqual(0);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
        expect(serious).toEqual([]);
      });

      test("images have alt text, sizes and do not overflow", async ({ page }) => {
        await page.goto(path);
        const imgs = page.locator("main figure img");
        expect(await imgs.count()).toBeGreaterThanOrEqual(3);
        for (const img of await imgs.all()) {
          expect((await img.getAttribute("alt"))?.length).toBeGreaterThan(20);
          expect(Number(await img.getAttribute("width"))).toBeGreaterThan(0);
          expect(Number(await img.getAttribute("height"))).toBeGreaterThan(0);
          expect(await img.getAttribute("src")).toMatch(/\.webp$/);
          expect(await img.evaluate((el) => el.getBoundingClientRect().width)).toBeLessThanOrEqual(width);
        }
      });
    });
  }
}

test.describe("iCode HQ content", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  test("the service hero loads eagerly and the other images load lazily", async ({ page }) => {
    await page.goto(SERVICE);
    const imgs = page.locator("main figure img");
    await expect(imgs.first()).toHaveAttribute("loading", "eager");
    const n = await imgs.count();
    for (let i = 1; i < n; i++) await expect(imgs.nth(i)).toHaveAttribute("loading", "lazy");
  });

  test("is listed on the services index, in the sitemap and in the footer", async ({ page, request }) => {
    await page.goto("/services/");
    await expect(page.locator('main a[href$="/services/icode-hq/"]')).toHaveCount(1);
    await expect(page.getByText("Nine services in three groups")).toBeVisible();
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/services/icode-hq/</loc>");
    expect(sitemap).toContain("/work/icode-hq/</loc>");
    await expect(page.locator('footer a[href$="/services/icode-hq/"]')).toHaveCount(1);
  });

  test("the case study links the public repository", async ({ page }) => {
    await page.goto(CASE);
    const link = page.getByRole("link", { name: "iCode HQ on GitHub" });
    await expect(link).toHaveAttribute("href", REPO);
    await page.goto(SERVICE);
    await expect(page.locator('main a[href$="/work/icode-hq/"]').first()).toBeVisible();
  });

  test("states its limits and keeps to the agreed wording", async ({ page }) => {
    for (const path of [SERVICE, CASE]) {
      await page.goto(path);
      const text = (await page.locator("main").innerText()).toLowerCase();
      expect(text).not.toMatch(new RegExp(["illus", "trative"].join(""), "i"));
      for (const banned of [/fully autonomous/, /no human needed/, /self-healing/, /\d+\s*%/, /\bsavings?\b/, /\bsaves?\b/, /\bfaster\b/, /\bnow\b/, /guarantee/, /compliant with every/]) {
        expect(text, `${path} ${banned}`).not.toMatch(banned);
      }
      expect(text).not.toMatch(/[£$€]\s?\d/);
      expect(text).not.toMatch(/\(?\+?\d[\d\s()-]{8,}\d/);
      expect(text).not.toMatch(/@(?!icode\.net)[a-z0-9.-]+\.[a-z]{2,}/);
    }
    await page.goto(SERVICE);
    const text = (await page.locator("main").innerText()).toLowerCase();
    for (const limit of ["does not replace your judgement", "does not schedule anything by itself", "no compliance claim", "is not hosted", "paid setup service"]) {
      expect(text).toContain(limit);
    }
  });
});
