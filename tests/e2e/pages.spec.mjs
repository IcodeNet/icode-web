// Every built page, at a 360 px phone width and a 1280 px desktop width, in
// dark and light themes: no serious or critical axe violations, and no
// sideways scrolling. Pages are checked with reduced motion, so axe reads the
// settled page rather than a frame of an entrance animation.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const pages = walk("dist")
  .filter((f) => f.endsWith("index.html") || f.endsWith("404.html"))
  .map((f) => "/" + relative("dist", f).split(sep).join("/").replace(/index\.html$/, ""));

for (const width of [360, 1280]) {
  for (const scheme of ["dark", "light"]) {
    test.describe(`${width}px ${scheme}`, () => {
      test.use({ viewport: { width, height: 800 }, colorScheme: scheme, reducedMotion: "reduce" });
      for (const path of pages) {
        test(path, async ({ page }) => {
          await page.goto(path);
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
          expect(overflow, "no horizontal scrolling").toBeLessThanOrEqual(0);
          const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
          const serious = results.violations
            .filter((v) => v.impact === "serious" || v.impact === "critical")
            .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
          expect(serious).toEqual([]);
        });
      }
    });
  }
}

test.describe("360px high contrast", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });
  for (const path of pages) {
    test(path, async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem("icode-theme", "high-contrast"));
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("data-theme", "high-contrast");
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      const serious = results.violations
        .filter((v) => v.impact === "serious" || v.impact === "critical")
        .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
      expect(serious).toEqual([]);
    });
  }
});

test.describe("theme and navigation", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });
  test("the mobile menu opens without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
    const page = await context.newPage();
    await page.goto("/");
    await page.getByText("Menu", { exact: true }).click();
    await expect(page.locator(".nav-narrow").getByRole("link", { name: "Services" })).toBeVisible();
    await context.close();
  });
  test("Escape closes the mobile menu", async ({ page }) => {
    await page.goto("/");
    await page.getByText("Menu", { exact: true }).click();
    await expect(page.locator(".nav-narrow")).toHaveAttribute("open", "");
    await page.keyboard.press("Escape");
    await expect(page.locator(".nav-narrow")).not.toHaveAttribute("open", /.*/);
  });
  test("Tab moves from the open menu button into the menu links", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByText("Menu", { exact: true });
    await toggle.click();
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => document.activeElement?.closest(".nav-narrow") !== null && document.activeElement?.tagName === "A");
    expect(focused, "the first Tab after opening lands on a menu link").toBe(true);
  });
  test("the theme control saves a choice", async ({ page }) => {
    await page.goto("/");
    await page.selectOption("#theme-select", "light");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.selectOption("#theme-select", "system");
    await page.reload();
    await expect(page.locator("html")).not.toHaveAttribute("data-theme", /.+/);
  });
});

test.describe("motion", () => {
  test.use({ viewport: { width: 360, height: 800 } });
  test("the home page does not scroll sideways while animations run", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(1500);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
