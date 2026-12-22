import { test, expect } from "@playwright/test";

test("training page offers a free course and paid training for teams", async ({ page }) => {
  await page.goto("/training/");
  const offer = page.locator("section[aria-labelledby='free-and-paid']");
  await expect(offer.getByRole("heading", { level: 2 })).toHaveText("Free courses, and training shaped for your team");
  await expect(offer.getByRole("link", { name: "Start the free course" })).toHaveAttribute("href", "https://github.com/IcodeNet/langchain-langgraph-course");
  await expect(offer.getByText("Price is agreed per team")).toBeVisible();
  await expect(offer.getByRole("link", { name: "See the formats ›" })).toHaveAttribute("href", "#formats");
});

test("on a 360 px screen the two offers stack and nothing is wider than the screen", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/training/");
  const items = page.locator(".offer > li");
  await expect(items).toHaveCount(2);
  const [a, b] = [await items.nth(0).boundingBox(), await items.nth(1).boundingBox()];
  expect(b.y).toBeGreaterThan(a.y + a.height - 1);
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(360);
});

test("on a wide screen the two panels' button rows end level at the bottom", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/training/");
  const rows = page.locator(".offer > li > .actions");
  await expect(rows).toHaveCount(2);
  const [a, b] = [await rows.nth(0).boundingBox(), await rows.nth(1).boundingBox()];
  expect(Math.abs(a.y + a.height - (b.y + b.height))).toBeLessThanOrEqual(1);
});
