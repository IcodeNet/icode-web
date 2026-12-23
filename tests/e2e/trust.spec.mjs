// The trust and security page (/trust/): one h1, the sections a cautious buyer
// asks about, only the sub-processors the site uses, no insurance or
// certification claims, linked from the footer on every page and listed in the
// sitemap. axe and sideways scrolling in every theme are also covered by
// pages.spec.mjs.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("trust page", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  test("renders its sections at 360 px without sideways scrolling and passes axe", async ({ page }) => {
    await page.goto("/trust/");
    await expect(page.locator("h1")).toHaveText("Trust and security");
    const main = page.locator("main");
    for (const id of ["your-code", "who-sees-what", "retention", "sub-processors", "contract"]) {
      await expect(main.locator(`h2#${id}`)).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id)).toEqual([]);
  });

  test("lists only the sub-processors the site uses and makes no insurance or certification claims", async ({ page }) => {
    await page.goto("/trust/");
    const main = page.locator("main");
    const names = await main.locator("#sub-processors + p + ul > li > strong").allTextContents();
    expect(names).toEqual(["Microsoft Azure Static Web Apps", "Web3Forms", "Zoho Mail", "Google (Gmail)"]);
    await expect(main).toContainText("Contract terms on request.");
    // Web3Forms carries the fields the form sends, including the enquiry source (W4).
    await expect(main.locator("#sub-processors + p + ul > li", { hasText: "Web3Forms" })).toContainText("name, email, company and message you type, and the page and link tag you came from");
    await expect(main).not.toContainText(/insur|certif|\bISO\b|SOC 2|Cyber Essentials/i);
    await expect(main).not.toContainText(/\bI\b|\bmy\b/);
    const mails = await main.locator('a[href^="mailto:"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    for (const m of mails) expect(m).toMatch(/^mailto:byron@icode\.net/);
  });

  test("is linked from the footer and the privacy page, and listed in the sitemap", async ({ page, request }) => {
    await page.goto("/");
    const link = page.locator("footer").getByRole("link", { name: "Trust and security", exact: true });
    await expect(link).toHaveAttribute("href", /\/trust\/$/);
    await link.click();
    await expect(page).toHaveURL(/\/trust\/$/);
    await page.goto("/privacy/");
    await expect(page.locator('main a[href$="/trust/"]')).toHaveCount(1);
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/trust/</loc>");
  });
});
