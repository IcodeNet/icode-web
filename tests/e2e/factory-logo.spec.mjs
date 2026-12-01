// The AI Software Factory logo heads the service and case-study heroes. It is
// visible with its alt text at 360 and 1280 px, reserves its space, sits in a
// card in the light theme, keeps a border in high contrast and forced colours,
// and the dashboard screenshot from the product repository opens with notes.
import { test, expect } from "@playwright/test";

const PAGES = ["/services/ai-software-factory/", "/work/ai-software-factory/"];
const ALT = "IcodeNet AI Software Factory";

for (const width of [360, 1280]) {
  test.describe(`factory logo at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    for (const path of PAGES) {
      test(`${path} shows the logo with its alt text and sizes`, async ({ page }) => {
        await page.goto(path);
        const img = page.getByRole("img", { name: ALT, exact: true });
        await expect(img).toHaveCount(1);
        await expect(img).toBeVisible();
        await expect(img).toHaveAttribute("width", "434");
        await expect(img).toHaveAttribute("height", "139");
        await expect.poll(() => img.evaluate((i) => i.complete && i.naturalWidth > 0)).toBe(true);
        const box = await img.boundingBox();
        expect(box.width).toBeGreaterThan(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
        // The image keeps the logo's shape, so nothing shifts as it loads.
        expect(Math.abs(box.width / box.height - 434 / 139)).toBeLessThan(0.05);
      });
    }
  });
}

test.describe("factory logo themes", () => {
  test.use({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const PATH = PAGES[0];
  const frame = (page) =>
    page.locator("[data-product-logo]").evaluate((el) => {
      const s = getComputedStyle(el);
      return { border: parseFloat(s.borderTopWidth), borderColour: s.borderTopColor, background: s.backgroundColor, padding: parseFloat(s.paddingTop), radius: parseFloat(s.borderTopLeftRadius) };
    });

  test("in the light theme the logo sits in a card", async ({ page }) => {
    await page.goto(PATH);
    await page.evaluate(() => (document.documentElement.dataset.theme = "light"));
    const f = await frame(page);
    expect(f.border).toBeGreaterThan(0);
    expect(f.borderColour).not.toBe("rgba(0, 0, 0, 0)");
    expect(f.background).not.toBe("rgba(0, 0, 0, 0)");
    expect(f.padding).toBeGreaterThan(0);
    expect(f.radius).toBeGreaterThan(0);
  });

  test("in the high contrast theme the logo keeps a visible border", async ({ page }) => {
    await page.goto(PATH);
    await page.evaluate(() => (document.documentElement.dataset.theme = "high-contrast"));
    const f = await frame(page);
    expect(f.border).toBeGreaterThanOrEqual(2);
    expect(f.borderColour).not.toBe("rgba(0, 0, 0, 0)");
    await expect(page.getByRole("img", { name: ALT, exact: true })).toBeVisible();
  });

  test("in forced colours the logo stays visible with a border", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto(PATH);
    const img = page.getByRole("img", { name: ALT, exact: true });
    await expect(img).toBeVisible();
    expect(await img.evaluate((i) => getComputedStyle(i).display)).not.toBe("none");
    expect((await frame(page)).border).toBeGreaterThanOrEqual(2);
  });
});

test.describe("factory dashboard screenshot", () => {
  test.use({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });

  test("the real dashboard opens in the viewer with its notes", async ({ page }) => {
    await page.goto(PAGES[0]);
    const opener = page.locator('.shots a.shot-open[href$="/images/factory/ui-dashboard.webp"]');
    await opener.scrollIntoViewIfNeeded();
    await opener.click();
    const dialog = page.locator("dialog.shot-dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator(".shot-marker")).toHaveCount(6);
  });

  test("both pages link to the public repository", async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      const link = page.getByRole("link", { name: /View on GitHub/ });
      await expect(link).toHaveCount(1);
      await expect(link).toHaveAttribute("href", "https://github.com/IcodeNet/ai-software-factory");
    }
  });
});
