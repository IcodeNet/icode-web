// "A fixed-price place to start": the service and work pages listed in
// AUDIT_START (src/lib/offer.ts) link the audit and its sample report, with
// the price from offer.ts. The EIP service page also lists the three ways to
// buy it, with "Price on request" on every option except the audit.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const { AUDIT_START, AUDIT_OFFER, EIP_OPTIONS, priceLine } = await import("../../src/lib/offer.ts");

for (const width of [360, 1280]) {
  test.describe(`audit start block at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    for (const path of Object.keys(AUDIT_START)) {
      test(`${path} links the audit and the sample report`, async ({ page }) => {
        await page.goto(path);
        const block = page.locator("main .audit-start");
        await expect(block).toHaveCount(1);
        await expect(block).toContainText("A fixed-price place to start");
        await expect(block.locator("[data-sector-audit]")).toHaveAttribute("href", /\/ai-assurance\/$/);
        await expect(block.getByRole("link", { name: /Read the sample audit report/ })).toHaveAttribute("href", new RegExp(`${AUDIT_OFFER.sampleAuditUrl}$`));
        await expect(block.locator("[data-price]")).toHaveText(priceLine());
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        const results = await new AxeBuilder({ page }).include(".audit-start").analyze();
        expect(results.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id)).toEqual([]);
      });
    }
  });
}

test.describe("EIP ways to buy", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  test("the EIP service page lists the three options; only the audit has a price", async ({ page }) => {
    await page.goto("/services/engineering-intelligence/");
    const options = page.locator("main [data-buy-options] .tile");
    await expect(options).toHaveCount(EIP_OPTIONS.items.length);
    for (const [i, o] of EIP_OPTIONS.items.entries()) {
      await expect(options.nth(i).locator("h3")).toHaveText(o.title);
      await expect(options.nth(i).locator("[data-option-price]")).toHaveText(o.audit ? priceLine() : "Price on request");
    }
  });

  test("other pages in the block show no options", async ({ page }) => {
    await page.goto("/services/ai-software-factory/");
    await expect(page.locator("main [data-buy-options]")).toHaveCount(0);
  });
});
