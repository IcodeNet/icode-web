import { test, expect } from "@playwright/test";

// A link to a section leaves clear space between the sticky header and the heading it jumps to.
const CASES = [
  ["/services/ai-software-factory/", "how"],
  ["/services/agents-and-mcp/", "layers"],
  ["/about/", "company"],
  ["/explore/", "agent"],
  ["/explore/", "rag"],
];

for (const width of [360, 1280]) {
  for (const [path, id] of CASES) {
    test(`#${id} on ${path} clears the header at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`${path}#${id}`);
      await page.waitForTimeout(300);
      const header = await page.locator(".site-header").boundingBox();
      const heading = await page.locator(`#${id}`).boundingBox();
      const gap = heading.y - (header.y + header.height);
      // About --ic-space-6 of clear space: not flush, and not far down the page either.
      expect(gap).toBeGreaterThanOrEqual(24);
      expect(gap).toBeLessThanOrEqual(48);
    });
  }
}
