// The EIP case study links the public EIP repository, and only that one.
import { test, expect } from "@playwright/test";

test("the EIP case study links its public repository", async ({ page }) => {
  await page.goto("/work/engineering-intelligence-platform/");
  const main = page.locator("main");
  const repo = main.locator('a[href="https://github.com/IcodeNet/icode-engineering-intelligence-platform"]');
  await expect(repo).toHaveCount(1);
  await expect(repo).toBeVisible();
  await expect(repo).toHaveText(/EIP on GitHub/);
  // No other EIP repository is linked.
  await expect(main.locator('a[href*="github.com/IcodeNet/"][href*="eip"]')).toHaveCount(0);
});

// The case study leads with the real EIP review screenshot, not the drawing,
// and the screenshot opens the full-length review in the viewer.
for (const width of [360, 1280]) {
  test.describe(`EIP work cover at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    test("the EIP case study shows the review screenshot, which opens the full review", async ({ page }) => {
      await page.goto("/work/engineering-intelligence-platform/");
      const lead = page.locator(".media-lead");
      const img = lead.locator("picture img");
      await expect(img).toHaveCount(1);
      await expect(img).toBeVisible();
      await expect(img).toHaveAttribute("src", /\/images\/eip\/pr-review-1280\.webp$/);
      await expect(img).toHaveAttribute("alt", /^EIP's review of a pull request.{40,}/);
      expect(await img.evaluate((i) => i.complete && i.naturalWidth > 0)).toBe(true);
      await expect(lead.locator(".art svg")).toHaveCount(0);
      await expect(lead.locator("figcaption")).toContainText("public Icode Workshop repository");

      const opener = lead.locator("a.shot-open");
      await expect(opener).toHaveAttribute("href", /\/images\/eip\/pr-review-full\.webp$/);
      await opener.click();
      const dialog = page.locator("dialog.shot-dialog");
      await expect(dialog).toBeVisible();
      await expect(dialog.locator(".shot-canvas img")).toHaveAttribute("src", /pr-review-full\.webp$/);
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
    });
  });
}
