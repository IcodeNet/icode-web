// The privacy page (/privacy/): says the contact form also sends the page and
// link tag the visitor came from (website change W4), with no cookie.
import { test, expect } from "@playwright/test";

test.describe("privacy page", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  test("explains the enquiry source and fits 360 px", async ({ page }) => {
    await page.goto("/privacy/");
    const main = page.locator("main");
    await expect(main.locator("[data-enquiry-source]")).toHaveText(
      "The form also sends the page and the link tag you came from, so we know which page led to your enquiry. No cookie is used for this.",
    );
    await expect(main).toContainText("It sets no cookies and runs no analytics or advertising scripts.");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});
