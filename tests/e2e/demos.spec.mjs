// The two financial demos on /work/money-over-time/ (invented data).
// Portfolio growth: the keyboard moves the slider, the live region speaks
// when the toggle changes the reading, the toggle hides interest, the tooltip
// stays clear of the plot and the event pins, and the table matches the data.
// When money is available: every milestone has a table row and only one popover
// opens at a time.
import { test, expect } from "@playwright/test";

const path = "/work/money-over-time/";
const box = (l) => l.boundingBox();
const overlaps = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

for (const width of [360, 1280]) {
  test.describe(`${width}px`, () => {
    test.use({ viewport: { width, height: 900 }, reducedMotion: "reduce" });

    test("portfolio growth: keyboard, live region, toggle and tooltip", async ({ page }) => {
      await page.goto(path);
      const demo = page.locator("[data-interest-demo]").first();
      const slider = demo.getByRole("slider", { name: "Month" });
      await slider.scrollIntoViewIfNeeded();
      await expect(slider).toBeVisible();

      const max = Number(await slider.getAttribute("aria-valuemax"));
      expect(await slider.getAttribute("aria-valuemin")).toBe("0");
      await slider.focus();
      await page.keyboard.press("Home");
      await expect(slider).toHaveAttribute("aria-valuenow", "0");
      await page.keyboard.press("ArrowRight");
      await expect(slider).toHaveAttribute("aria-valuenow", "1");
      await page.keyboard.press("PageUp");
      await expect(slider).toHaveAttribute("aria-valuenow", "13");
      await page.keyboard.press("End");
      await expect(slider).toHaveAttribute("aria-valuenow", String(max));
      await expect(slider).toHaveAttribute("aria-valuetext", /contributed £[\d,]+, interest £[\d,]+/);

      // The tooltip never covers the plot or a pin, at either end or mid-way.
      const plot = await box(demo.locator(".plot"));
      const pins = await Promise.all((await demo.locator(".pin").all()).map(box));
      for (const key of ["Home", "PageUp", "PageUp", "End"]) {
        await page.keyboard.press(key);
        const tip = await box(demo.locator("[data-tip]"));
        expect(overlaps(tip, plot), `tooltip clear of the plot after ${key}`).toBe(false);
        for (const pin of pins) expect(overlaps(tip, pin), `tooltip clear of pins after ${key}`).toBe(false);
        expect(tip.x).toBeGreaterThanOrEqual(plot.x - 1);
        expect(tip.x + tip.width).toBeLessThanOrEqual(plot.x + plot.width + 1);
      }

      // The toggle hides interest and the live region says so.
      const live = demo.locator("[data-live]");
      const layer = demo.locator(".interest-layer");
      await expect(layer).toBeVisible();
      await demo.locator("[data-toggle]").uncheck();
      await expect(layer).toBeHidden();
      await expect(live).toContainText("Accrued interest hidden");
      await expect(demo.locator("[data-tip]")).not.toContainText("Interest");
      await demo.locator("[data-toggle]").check();
      await expect(layer).toBeVisible();
      await expect(live).toContainText("Accrued interest shown");

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test("portfolio growth: the table matches the chart data", async ({ page }) => {
      await page.goto(path);
      const demo = page.locator("[data-interest-demo]").first();
      const series = JSON.parse(await demo.getAttribute("data-series"));
      const gbp = (n) => `£${Math.round(n).toLocaleString("en-GB")}`;
      const rows = await demo.locator("table tbody tr").all();
      expect(rows.length).toBeGreaterThan(5);
      for (const row of rows) {
        const [month, contributed, interest, value] = await row.locator("td").allTextContents();
        const point = series.find(([label]) => label === month);
        expect(point, `${month} is in the chart data`).toBeTruthy();
        expect(contributed).toBe(gbp(point[1]));
        expect(interest).toBe(gbp(point[2]));
        expect(value).toBe(gbp(point[1] + point[2]));
      }
      expect(await rows.at(-1).locator("td").first().textContent()).toBe(series.at(-1)[0]);
    });

    test("availability timeline: one row per milestone, one popover at a time", async ({ page }) => {
      await page.goto(path);
      const timeline = page.locator(".timeline");
      const points = timeline.locator("li.point");
      const count = await points.count();
      expect(count).toBeGreaterThan(3);
      const table = page.locator("table").filter({ hasText: "Available by then" });
      await expect(table.locator("tbody tr")).toHaveCount(count);

      await points.nth(1).locator("summary").click();
      await expect(points.nth(1).locator("details")).toHaveAttribute("open", "");
      await points.nth(2).locator("summary").click();
      await expect(points.nth(2).locator("details")).toHaveAttribute("open", "");
      await expect(points.nth(1).locator("details")).not.toHaveAttribute("open", "");
      await expect(timeline.locator("details[open]")).toHaveCount(1);

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}

test("home page: compact chart has a slider and a matching label", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto("/");
  const demo = page.locator("[data-interest-demo]").first();
  await demo.scrollIntoViewIfNeeded();
  await expect(demo.getByRole("slider", { name: "Month" })).toBeVisible();
  await expect(demo.locator("svg[role=img]")).not.toHaveAttribute("aria-label", /listed below/);
  await expect(demo.locator("ol.events")).toHaveCount(0);
});
