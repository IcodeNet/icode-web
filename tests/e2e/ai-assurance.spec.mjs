// The AI assurance page: it shows the one fixed-price offer, shows no price
// until the owner confirms one, does not name the project the sample audit was
// run on, links the book and EIP, and is reachable from the footer. axe and
// sideways scrolling on every page are covered by pages.spec.mjs.
import { test, expect } from "@playwright/test";

test.describe("AI assurance page", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  test("shows the offer, with no unconfirmed price", async ({ page }) => {
    await page.goto("/ai-assurance/");
    await expect(page.getByRole("heading", { level: 2, name: "AI Engineering Assurance Audit" })).toBeVisible();
    await expect(page.locator("[data-price]")).toHaveText("Price on request");
    await expect(page.locator("main")).not.toContainText("£");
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
