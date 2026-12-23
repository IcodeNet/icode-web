// The AI readiness review (HQ website plan W8; owner decision D2, 23 Dec 2026):
// a no-code first step at /ai-readiness/, shown with "Price on request" and no
// price figure, linked from the footer, the services page and the sectors
// index, listed in the sitemap, and shown beside the audit on every sector
// page as the second of two starting points.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const { READINESS_OFFER, AUDIT_OFFER, priceLine } = await import("../../src/lib/offer.ts");
const SLUGS = ["councils", "law-firms", "hotels", "engineering-teams", "financial-services"];
const MONEY = /[£$€]\s?\d/;

for (const width of [360, 1280]) {
  test.describe(`AI readiness page at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    test("renders with no sideways scrolling and passes axe", async ({ page }) => {
      await page.goto("/ai-readiness/");
      await expect(page.locator("h1")).toHaveText("Automate one process safely");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(results.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id)).toEqual([]);
    });

    test("sector pages show both starting points, side by side on wide screens, without sideways scrolling", async ({ page }) => {
      for (const slug of SLUGS) {
        await page.goto(`/sectors/${slug}/`);
        const block = page.locator("main .audit-start");
        await expect(block.getByRole("heading", { level: 2, name: "Two ways to start" })).toBeVisible();
        await expect(block.locator('[data-start="audit"] [data-sector-audit]')).toHaveAttribute("href", /\/ai-assurance\/$/);
        await expect(block.locator('[data-start="audit"] [data-price]')).toHaveText(priceLine());
        await expect(block.locator('[data-start="readiness"] [data-sector-readiness]')).toHaveAttribute("href", /\/ai-readiness\/$/);
        await expect(block.locator('[data-start="readiness"] [data-readiness-price]')).toHaveText("Price on request");
        await expect(block.locator('[data-start="readiness"] [data-readiness-length]')).toHaveText(READINESS_OFFER.howLong);
        await expect(block.locator('[data-start="readiness"]').getByRole("link", { name: /Ask about a readiness review/ })).toHaveAttribute("href", /\/contact\/\?from=ai-readiness$/);
        // From 64rem (1024 px) the two panels sit side by side, the readiness
        // review to the right of the audit with their tops level; at 360 px
        // they stack, the readiness review below the audit.
        const audit = await block.locator('[data-start="audit"]').boundingBox();
        const ready = await block.locator('[data-start="readiness"]').boundingBox();
        if (width >= 1024) {
          expect(ready.x).toBeGreaterThanOrEqual(audit.x + audit.width - 1);
          expect(Math.abs(ready.y - audit.y)).toBeLessThanOrEqual(1);
        } else {
          expect(ready.y).toBeGreaterThanOrEqual(audit.y + audit.height - 1);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        const results = await new AxeBuilder({ page }).include(".audit-start").analyze();
        expect(results.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id)).toEqual([]);
      }
    });
  });
}

test.describe("AI readiness offer", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  test("the price reads 'Price on request' and no money amount appears on the page", async ({ page }) => {
    expect(READINESS_OFFER.priceLine).toBe("Price on request");
    await page.goto("/ai-readiness/");
    await expect(page.locator("main [data-price]")).toHaveText("Price on request");
    await expect(page.locator("main [data-readiness-length]")).toHaveText("About 2 to 3 working days, plus a call to go through the findings.");
    expect(await page.locator("body").innerText()).not.toMatch(MONEY);
    await expect(page.locator("main")).not.toContainText(/\bI\b|\bmy\b/);
  });

  test("every call to action goes to /contact/ tagged from=ai-readiness", async ({ page }) => {
    await page.goto("/ai-readiness/");
    const ctas = page.locator("main").getByRole("link", { name: "Ask about a readiness review" });
    expect(await ctas.count()).toBeGreaterThanOrEqual(3);
    for (const cta of await ctas.all()) await expect(cta).toHaveAttribute("href", /\/contact\/\?from=ai-readiness$/);
    await ctas.first().click();
    await expect(page).toHaveURL(/\/contact\/\?from=ai-readiness$/);
  });

  test("the page links the audit for teams that do have code", async ({ page }) => {
    await page.goto("/ai-readiness/");
    await expect(page.locator("main").getByRole("link", { name: /About the AI Engineering Assurance Audit/ })).toHaveAttribute("href", /\/ai-assurance\/$/);
  });

  test("is linked from the footer, the services page and the sectors index, and listed in the sitemap", async ({ page, request }) => {
    await page.goto("/");
    await expect(page.locator("footer").getByRole("link", { name: "AI readiness review" })).toHaveAttribute("href", /\/ai-readiness\/$/);
    await page.goto("/services/");
    await expect(page.locator('[data-readiness-entry="services"]')).toHaveAttribute("href", /\/ai-readiness\/$/);
    await expect(page.locator("main [data-readiness-price]")).toHaveText("Price on request");
    await expect(page.locator("main [data-price]")).toHaveText(priceLine());
    await page.goto("/sectors/");
    await expect(page.locator("main [data-sector-readiness]")).toHaveAttribute("href", /\/ai-readiness\/$/);
    await page.locator("main [data-sector-readiness]").click();
    await expect(page).toHaveURL(/\/ai-readiness\/$/);
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/ai-readiness/</loc>");
  });

  test("the audit's own sample report link is unchanged on sector pages", async ({ page }) => {
    await page.goto("/sectors/hotels/");
    await expect(page.locator("main").getByRole("link", { name: /Read the sample audit report/ })).toHaveAttribute("href", new RegExp(`${AUDIT_OFFER.sampleAuditUrl}$`));
  });
});
