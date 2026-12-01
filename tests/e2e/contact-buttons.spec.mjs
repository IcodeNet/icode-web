import { test, expect } from "@playwright/test";

// Every call-to-action button opens the contact form; the email address stays as plain text.
const PAGES = ["/", "/services/", "/services/ai-software-factory/", "/training/", "/explore/"];

for (const path of PAGES) {
  test(`contact buttons on ${path} open the contact page`, async ({ page }) => {
    await page.goto(path);
    const buttons = page.locator("a.button-primary");
    const hrefs = await buttons.evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) expect(href).not.toMatch(/^mailto:/);
    await expect(page.locator('header a.button-primary[href$="/contact/"]').first()).toBeAttached();
  });
}

test("the contact page shows the email address as text", async ({ page }) => {
  await page.goto("/contact/");
  await expect(page.locator("main")).toContainText("byron@icode.net");
  await expect(page.locator("form")).toBeVisible();
});
