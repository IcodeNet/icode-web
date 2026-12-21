// The AI assurance page: it shows the one fixed-price offer with the
// starting price the owner confirmed, does not name the project the sample audit was
// run on, links the book and EIP, and is reachable from the footer. axe and
// sideways scrolling on every page are covered by pages.spec.mjs.
import { test, expect } from "@playwright/test";

test.describe("AI assurance page", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  test("shows the offer, with its confirmed starting price", async ({ page }) => {
    await page.goto("/ai-assurance/");
    await expect(page.getByRole("heading", { level: 2, name: "AI Engineering Assurance Audit" })).toBeVisible();
    await expect(page.locator("[data-price]")).toHaveText("From £4,500 + VAT");
  });

  test("does not name the audited project, and links the proof", async ({ page }) => {
    await page.goto("/ai-assurance/");
    const main = page.locator("main");
    await expect(main).not.toContainText(/smolagents|hugging ?face/i);
    await expect(main).not.toContainText(/write and run their own code|AI-written code/i);
    await expect(main.getByRole("link", { name: "Read the book: Building Trustworthy AI Agents" })).toHaveAttribute("href", "https://icodenet.github.io/enterprise-sovereign-hub/");
    await expect(main.getByRole("link", { name: "EIP on GitHub" })).toHaveAttribute("href", "https://github.com/IcodeNet/icode-engineering-intelligence-platform");
    await expect(main.locator('a[href$="/contact/"]').first()).toBeVisible();
  });

  test("is linked from the footer", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("footer").getByRole("link", { name: "AI assurance audit" })).toHaveAttribute("href", /\/ai-assurance\/$/);
  });
});

test.describe("AI assurance entry points", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  test("the home page links to the audit from the hero and its own section, with the price from offer.ts", async ({ page }) => {
    const { priceLine } = await import("../../src/lib/offer.ts");
    await page.goto("/");
    const hero = page.locator('[data-assurance-entry="hero"]');
    await expect(hero).toHaveAttribute("href", /\/ai-assurance\/$/);
    await expect(hero).toContainText(priceLine().replace("From ", "from ").replace(" + VAT", ""));
    const section = page.locator('[data-assurance-entry="home-section"]');
    await expect(section).toHaveAttribute("href", /\/ai-assurance\/$/);
    await expect(page.locator("[data-price]")).toHaveText(priceLine());
    await section.click();
    await expect(page).toHaveURL(/\/ai-assurance\/$/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test("the home page has no sideways scrolling at 360 px", async ({ page }) => {
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test("the services page links to the audit, with the price from offer.ts", async ({ page }) => {
    const { priceLine } = await import("../../src/lib/offer.ts");
    await page.goto("/services/");
    const link = page.locator('[data-assurance-entry="services"]');
    await expect(link).toHaveAttribute("href", /\/ai-assurance\/$/);
    await expect(page.locator("[data-price]")).toHaveText(priceLine());
    await link.click();
    await expect(page).toHaveURL(/\/ai-assurance\/$/);
    await page.goto("/services/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});
