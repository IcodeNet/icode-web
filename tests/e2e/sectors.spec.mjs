// The sector pages: /sectors/ and one page each for councils, law firms,
// hotels, engineering teams and financial services. Each has one h1, links the audit and its sample report, shows the
// price from offer.ts and ends with the contact route. axe and sideways
// scrolling in both themes are also covered for every page by pages.spec.mjs.
import { test, expect } from "@playwright/test";

const SLUGS = ["councils", "law-firms", "hotels", "engineering-teams", "financial-services"];

test.describe("sector pages", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  for (const slug of SLUGS) {
    test(`/sectors/${slug}/ has one h1, links the audit with the price from offer.ts and fits 360 px`, async ({ page }) => {
      const { priceLine, AUDIT_OFFER } = await import("../../src/lib/offer.ts");
      await page.goto(`/sectors/${slug}/`);
      await expect(page.locator("h1")).toHaveCount(1);
      const main = page.locator("main");
      await expect(main.locator('[data-sector-audit]')).toHaveAttribute("href", /\/ai-assurance\/$/);
      await expect(main.getByRole("link", { name: /Read the sample audit report/ })).toHaveAttribute("href", new RegExp(`${AUDIT_OFFER.sampleAuditUrl}$`));
      await expect(main.locator("[data-price]")).toHaveText(priceLine());
      await expect(main.locator('a[href*="/contact/?from="]').last()).toBeVisible();
      await expect(main).not.toContainText(/\bI\b|\bmy\b/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      await main.locator("[data-sector-audit]").click();
      await expect(page).toHaveURL(/\/ai-assurance\/$/);
    });
  }

  test("the index links to every sector page, shows the price and fits 360 px", async ({ page }) => {
    const { priceLine } = await import("../../src/lib/offer.ts");
    await page.goto("/sectors/");
    await expect(page.locator("h1")).toHaveCount(1);
    for (const slug of SLUGS) {
      await expect(page.locator(`[data-sector-link="${slug}"]`)).toHaveAttribute("href", new RegExp(`/sectors/${slug}/$`));
    }
    await expect(page.locator("main [data-price]")).toHaveText(priceLine());
    await expect(page.locator("main [data-sector-audit]")).toHaveAttribute("href", /\/ai-assurance\/$/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test("the index is linked from the header and the footer, and listed in the sitemap", async ({ page, request }) => {
    await page.goto("/");
    await expect(page.locator("footer").getByRole("link", { name: "Sectors", exact: true })).toHaveAttribute("href", /\/sectors\/$/);
    await page.getByText("Menu", { exact: true }).click();
    const narrow = page.locator(".nav-narrow").getByRole("link", { name: "Sectors", exact: true });
    await expect(narrow).toBeVisible();
    await expect(narrow).toHaveAttribute("href", /\/sectors\/$/);
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const path of ["/sectors/", ...SLUGS.map((s) => `/sectors/${s}/`)]) expect(sitemap).toContain(`${path}</loc>`);
  });

  for (const width of [360, 1280]) {
    test(`/sectors/engineering-teams/ shows its proof and fits ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/sectors/engineering-teams/");
      const main = page.locator("main");
      await expect(page.locator("h1")).toHaveText("AI for engineering teams");
      await expect(main.getByRole("link", { name: /The sample audit report/ })).toHaveAttribute("href", /\/ai-assurance\/sample-report\/$/);
      await expect(main.getByRole("link", { name: /About EIP/ })).toHaveAttribute("href", /\/services\/engineering-intelligence\/$/);
      await expect(main.getByRole("link", { name: /About the AI Software Factory/ })).toHaveAttribute("href", /\/services\/ai-software-factory\/$/);
      await expect(main.getByRole("link", { name: /The free course on GitHub/ })).toHaveAttribute("href", "https://github.com/IcodeNet/langchain-langgraph-course");
      await expect(main).toContainText("two-day workshop");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    });
  }
});
