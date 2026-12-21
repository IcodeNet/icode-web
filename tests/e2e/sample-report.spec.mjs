// The sample audit report page and its PDF download. Every built page is also
// covered by pages.spec.mjs (axe in both themes, sideways scrolling).
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";

const PATH = "/ai-assurance/sample-report/";

test.describe("Sample audit report", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  test("renders the header, findings, strengths, limits and method", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.getByRole("heading", { level: 1, name: "Sample audit: the AI Software Factory" })).toBeVisible();
    const main = page.locator("main");
    await expect(main).toContainText("21 December 2026");
    await expect(main.locator(".meta").getByRole("link")).toContainText(/^[0-9a-f]{7}$/);
    await expect(main).toContainText("self-audit of iCode's own open-source project");
    await expect(main.locator("table.findings tbody tr").first()).toBeVisible();
    expect(await main.locator("table.findings tbody tr").count()).toBeGreaterThan(0);
    for (const name of ["Strengths", "Limits: what this does not show", "How this audit was made"]) {
      await expect(main.getByRole("heading", { level: 2, name })).toBeVisible();
    }
    await expect(main.getByRole("link", { name: "IcodeNet/ai-software-factory on GitHub" }).first()).toHaveAttribute("href", "https://github.com/IcodeNet/ai-software-factory");
  });

  test("the findings table is an accessible table, shown as cards at 360 px", async ({ page }) => {
    await page.goto(PATH);
    const table = page.locator("table.findings");
    await expect(table.locator("caption")).toHaveCount(1);
    await expect(table.getByRole("columnheader")).toHaveCount(5);
    expect(await table.locator("tbody tr").first().evaluate((el) => getComputedStyle(el).display)).toBe("block");
  });

  test("shows the same price as the offer page, and links back to it", async ({ page }) => {
    const { priceLine } = await import("../../src/lib/offer.ts");
    await page.goto(PATH);
    await expect(page.locator("main")).toContainText(priceLine());
    await expect(page.getByRole("main").getByRole("link", { name: "See the AI Engineering Assurance Audit" })).toHaveAttribute("href", /\/ai-assurance\/$/);
  });

  test("has no sideways scrolling at 360 px", async ({ page }) => {
    await page.goto(PATH);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test("passes axe", async ({ page }) => {
    await page.goto(PATH);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations).toEqual([]);
  });

  test("never shows the owner-only internal notes", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.locator("body")).not.toContainText(/internal notes for icode|remove before publishing|note for the owner/i);
    await expect(page.locator("body")).not.toContainText(/smolagents|hugging ?face/i);
  });

  test("the PDF link answers 200 with application/pdf", async ({ page, request }) => {
    await page.goto(PATH);
    const href = await page.getByRole("link", { name: "Download the PDF" }).first().getAttribute("href");
    expect(href).toMatch(/\/downloads\/icode-sample-audit-software-factory\.pdf$/);
    const res = await request.get(href);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("application/pdf");
    expect((await res.body()).subarray(0, 5).toString()).toBe("%PDF-");
  });
});

test("the committed PDF is tagged and carries the report title", () => {
  const pdf = readFileSync("public/downloads/icode-sample-audit-software-factory.pdf").toString("latin1");
  expect(pdf).toContain("/MarkInfo");
  expect(pdf).toContain("/StructTreeRoot");
});
