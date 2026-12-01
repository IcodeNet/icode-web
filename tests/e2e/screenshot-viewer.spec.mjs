// The screenshot viewer: a native dialog that opens from any product screenshot,
// with numbered notes over the image and the same notes as a list beside it.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGE = "/services/ai-software-factory/";

for (const width of [360, 1280]) {
  test.describe(`screenshot viewer at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    test("opens from the hero, moves focus in, and Escape returns it", async ({ page }) => {
      await page.goto(PAGE);
      const opener = page.locator(".service-hero a.shot-open");
      await expect(opener).toHaveAttribute("aria-label", /^Open larger: .{20,}/);
      await expect(opener).toHaveAttribute("aria-haspopup", "dialog");
      await opener.focus();
      await page.keyboard.press("Enter");
      const dialog = page.locator("dialog.shot-dialog");
      await expect(dialog).toBeVisible();
      await expect(dialog.locator(".shot-canvas img")).toBeVisible();
      expect(await page.evaluate(() => document.activeElement?.closest("dialog") !== null)).toBe(true);
      // The heading names the picture, not the viewer.
      const heading = dialog.locator("#shot-title");
      await expect(heading).not.toBeEmpty();
      await expect(heading).not.toHaveText("Larger view");
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(opener).toBeFocused();
    });

    test("opens from the shots section and the Close button works", async ({ page }) => {
      await page.goto(PAGE);
      const opener = page.locator(".shots a.shot-open").first();
      await opener.scrollIntoViewIfNeeded();
      await opener.click();
      const dialog = page.locator("dialog.shot-dialog");
      await expect(dialog).toBeVisible();
      // A native modal: the page behind it is inert.
      expect(await dialog.evaluate((d) => d.matches(":modal"))).toBe(true);
      await dialog.getByRole("button", { name: /^Close/ }).click();
      await expect(dialog).toBeHidden();
      await expect(opener).toBeFocused();
    });

    test("the large image loads only when opened", async ({ page }) => {
      // The home page shows a small tile of the diagram; the large file is a different one.
      const requested = [];
      page.on("request", (r) => requested.push(r.url()));
      await page.goto("/");
      const opener = page.locator('a.shot-open[href$="grounded-answers.webp"]');
      await opener.scrollIntoViewIfNeeded();
      await page.waitForLoadState("networkidle");
      expect(requested.some((u) => u.endsWith("grounded-answers.webp"))).toBe(false);
      expect(await page.locator("dialog.shot-dialog").count()).toBe(0);
      await opener.click();
      await expect(page.locator("dialog.shot-dialog .shot-canvas img")).toHaveAttribute("src", /grounded-answers\.webp$/);
      await expect.poll(() => requested.some((u) => u.endsWith("grounded-answers.webp"))).toBe(true);
    });

    test("markers and list items stay in sync", async ({ page }) => {
      await page.goto(PAGE);
      await page.locator(".service-hero a.shot-open").click();
      const dialog = page.locator("dialog.shot-dialog");
      const markers = dialog.locator(".shot-marker");
      const items = dialog.locator(".shot-note");
      const count = await markers.count();
      expect(count).toBeGreaterThanOrEqual(3);
      expect(count).toBeLessThanOrEqual(6);
      await expect(items).toHaveCount(count);
      // The list reads without the markers: every note has a title and text.
      for (const li of await items.all()) {
        await expect(li.locator(".shot-note-title")).not.toBeEmpty();
        await expect(li.locator(".shot-note-text")).not.toBeEmpty();
      }
      for (const m of await markers.all()) expect(await m.getAttribute("aria-label")).toMatch(/^Note \d+: .+/);

      await markers.nth(1).focus();
      await expect(markers.nth(1)).toHaveAttribute("aria-pressed", "true");
      await expect(items.nth(1)).toHaveClass(/is-active/);
      await expect(items.nth(0)).not.toHaveClass(/is-active/);
      await expect(markers.nth(0)).toHaveAttribute("aria-pressed", "false");

      await page.keyboard.press("ArrowRight");
      await expect(markers.nth(2)).toBeFocused();
      await expect(items.nth(2)).toHaveClass(/is-active/);
      await expect(items.nth(1)).not.toHaveClass(/is-active/);

      await items.nth(0).locator(".shot-note-title").click();
      await expect(markers.nth(0)).toHaveAttribute("aria-pressed", "true");
      await page.keyboard.press("ArrowLeft");
      await expect(items.nth(count - 1).locator(".shot-note-title")).toBeFocused();
      await expect(markers.nth(count - 1)).toHaveAttribute("aria-pressed", "true");

      // Markers sit inside the image.
      const box = await dialog.locator(".shot-canvas img").boundingBox();
      for (const m of await markers.all()) {
        const b = await m.boundingBox();
        expect(b.x + b.width / 2).toBeGreaterThan(box.x);
        expect(b.x + b.width / 2).toBeLessThan(box.x + box.width);
      }
      await expect(dialog.getByRole("heading", { name: "How it works" })).toBeVisible();
      await expect(dialog.getByRole("heading", { name: "Using it in your business" })).toBeVisible();
    });

    test("axe finds no serious violations with the viewer open", async ({ page }) => {
      await page.goto(PAGE);
      await page.locator(".service-hero a.shot-open").click();
      await expect(page.locator("dialog.shot-dialog .shot-canvas img")).toBeVisible();
      const results = await new AxeBuilder({ page }).include("dialog.shot-dialog").analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
    });

    test("no sideways scroll, open or closed", async ({ page }) => {
      await page.goto(PAGE);
      const sideways = () => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(await sideways()).toBe(false);
      await page.locator(".service-hero a.shot-open").click();
      const dialog = page.locator("dialog.shot-dialog");
      await expect(dialog.locator(".shot-canvas img")).toBeVisible();
      expect(await sideways()).toBe(false);
      expect(await dialog.evaluate((d) => d.scrollWidth <= d.clientWidth)).toBe(true);
    });

    test("an image without notes opens too, with natural size on offer when it is wider than the screen", async ({ page }) => {
      await page.goto("/open-source/");
      const opener = page.locator('a.shot-open[href$="jeves-reports-1000.webp"]');
      await opener.scrollIntoViewIfNeeded();
      await opener.click();
      const dialog = page.locator("dialog.shot-dialog");
      await expect(dialog.locator(".shot-canvas img")).toBeVisible();
      await expect(dialog.locator(".shot-marker")).toHaveCount(0);
      if (width === 360) {
        const toggle = dialog.getByRole("button", { name: "Natural size" });
        await expect(toggle).toBeVisible();
        await toggle.click();
        await expect(toggle).toHaveAttribute("aria-pressed", "true");
        expect(await dialog.locator(".shot-scroller").evaluate((s) => s.scrollWidth > s.clientWidth)).toBe(true);
        const sideways = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
        expect(sideways).toBe(false);
      }
    });
  });
}

test("without JavaScript the opener is a link to the full image", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:${process.env.PORT ?? "4321"}${PAGE}`);
  const href = await page.locator(".service-hero a.shot-open").getAttribute("href");
  expect(href).toMatch(/\.webp$/);
  await context.close();
});
