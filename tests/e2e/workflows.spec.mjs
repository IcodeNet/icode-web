// The workflow pattern diagrams on /services/agents-and-mcp/: each of the four
// is visible at a 360 px phone width and a 1280 px desktop width, in every
// theme, has an accessible name that lists its steps, fits inside its card,
// and the page never scrolls sideways.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const path = "/services/agents-and-mcp/";
const patterns = [
  ["invoice-agent", /^Invoice agent workflow, 6 steps: 1\. .+ 5\. A person approves; 6\. .+\.$/],
  ["client-onboarding", /^Client onboarding workflow, 5 steps: 1\. Onboarding form; .+\.$/],
  ["support-triage", /^Support form triage workflow, 5 steps: .+ 5\. A person sends it\.$/],
  ["voice-and-text-assistant", /^Voice and text assistant workflow, 4 steps: .+ 4\. Hand off to a person when unsure\.$/],
];

for (const width of [360, 1280]) {
  for (const theme of ["dark", "light", "high-contrast"]) {
    test(`${width}px ${theme}: every diagram is visible, named and fits`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.addInitScript((t) => localStorage.setItem("icode-theme", t), theme);
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 2, name: "Workflow patterns" })).toBeVisible();
      for (const [id, name] of patterns) {
        const card = page.locator(`[data-workflow="${id}"]`);
        const images = card.getByRole("img");
        await expect(images).toHaveCount(1);
        const diagram = images.first();
        await diagram.scrollIntoViewIfNeeded();
        await expect(diagram).toBeVisible();
        await expect(diagram).toHaveAccessibleName(name);
        const [d, c] = [await diagram.boundingBox(), await card.boundingBox()];
        expect(d.x).toBeGreaterThanOrEqual(c.x);
        expect(d.x + d.width).toBeLessThanOrEqual(c.x + c.width + 1);
        // The labels stay readable: the drawing is not shrunk below 85 per cent.
        const scale = await diagram.evaluate((svg) => svg.getBoundingClientRect().width / svg.viewBox.baseVal.width);
        expect(scale).toBeGreaterThanOrEqual(0.85);
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, "no horizontal scrolling").toBeLessThanOrEqual(0);
      const results = await new AxeBuilder({ page }).include(".workflows").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(results.violations.map((v) => v.id)).toEqual([]);
    });
  }
}
