// /sectors/financial-services/ (W13, decision D3): fits 360 px and 1280 px
// with no sideways scrolling and passes axe; is listed on /sectors/ and in the
// sitemap; every internal link on the page resolves; Eunomia's maturity line
// is shown word for word as on /work/eunomia/; and the page names no client.
// Banking and payments experience is shown only by a link to /about/#clients.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const path = "/sectors/financial-services/";

for (const width of [360, 1280]) {
  test(`${path} fits ${width} px with no sideways scrolling and passes axe`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id)).toEqual([]);
  });
}

test("it is listed on /sectors/ and in the sitemap", async ({ page, request }) => {
  await page.goto("/sectors/");
  await expect(page.locator('[data-sector-link="financial-services"]')).toHaveAttribute("href", /\/sectors\/financial-services\/$/);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain(`${path}</loc>`);
});

test("its proof shows Eunomia's maturity line, the demos and the clients link, and every internal link resolves", async ({ page, request }) => {
  const { workBySlug } = await import("../../src/lib/content.ts");
  await page.goto(path);
  const proof = page.locator("[data-sector-proof]");
  await expect(proof.locator("[data-maturity]")).toHaveText(workBySlug("eunomia").maturity);
  await expect(proof.locator('a[href$="/work/eunomia/"]')).toBeVisible();
  await expect(proof.locator('a[href$="/work/money-over-time/"]')).toBeVisible();
  await expect(proof.locator('a[href$="/about/#clients"]')).toBeVisible();
  const hrefs = await page.locator("main a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  for (const href of new Set(hrefs)) {
    const response = await request.get(href.split("#")[0]);
    expect(response.status(), href).toBe(200);
  }
});

test("it names no client and speaks as a team", async ({ page }) => {
  const { clients } = await import("../../src/lib/content.ts");
  await page.goto(path);
  const text = await page.locator("body").innerText();
  for (const { name } of clients) {
    for (const part of name.split(" / ")) expect(text, part).not.toContain(part);
  }
  await expect(page.locator("main")).not.toContainText(/\bI\b|\bmy\b/);
});
