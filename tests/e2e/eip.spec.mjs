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
