// The automations page: each workflow drawing is an image with a concise
// label, shows the layout that fits the screen, never makes the page scroll
// sideways, and has an ordered list of steps that names every node and
// sub-node in the drawing. The flow animation stops under reduced motion.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const FLOWS = ["invoice-agent", "client-onboarding", "support-triage", "voice-assistant"];

for (const width of [360, 1280]) {
  test.describe(`automations at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    test("has no serious axe violations and no sideways scrolling", async ({ page }) => {
      await page.goto("/work/automations/");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
      expect(serious).toEqual([]);
    });

    test("each drawing is a labelled image with a matching list of steps", async ({ page }) => {
      await page.goto("/work/automations/");
      const orient = width >= 1024 ? "h" : "v";
      for (const id of FLOWS) {
        const svg = page.locator(`svg[data-flow="${id}"][data-orient="${orient}"]`);
        await expect(svg).toBeVisible();
        await expect(page.locator(`svg[data-flow="${id}"]:not([data-orient="${orient}"])`)).toBeHidden();
        await expect(svg).toHaveAttribute("role", "img");
        const label = (await svg.getAttribute("aria-label")) ?? "";
        expect(label.length).toBeGreaterThan(30);
        expect(label.length).toBeLessThan(240);

        // The drawing never pushes past its own box.
        const box = await svg.evaluate((el) => {
          const parent = el.parentElement.getBoundingClientRect();
          return { right: parent.right, page: document.documentElement.clientWidth };
        });
        expect(box.right).toBeLessThanOrEqual(box.page);

        const steps = page.locator(`ol[data-steps="${id}"]`);
        await expect(steps).toBeVisible();
        const text = (await steps.innerText()).toLowerCase();
        const names = await svg.locator("[data-node]").evaluateAll((els) => els.map((e) => e.getAttribute("data-node")));
        expect(names.length).toBeGreaterThan(2);
        for (const name of names) expect(text, `the steps mention ${name}`).toContain(name.toLowerCase());

        // And the other way: every step in the list is a node in the drawing.
        const listed = await steps.locator("li strong").allInnerTexts();
        const topLevel = await svg.locator("g.node[data-node]").evaluateAll((els) => els.map((e) => e.getAttribute("data-node")));
        expect(listed.length).toBe(topLevel.length);
        for (const label of listed) expect(topLevel, `the drawing shows ${label}`).toContain(label.trim());
      }
    });
  });
}

test.describe("automations at 1024px", () => {
  test.use({ viewport: { width: 1024, height: 800 }, reducedMotion: "reduce" });

  test("a wide drawing keeps readable text, overflows its own box and scrolls by keyboard", async ({ page }) => {
    await page.goto("/work/automations/");
    const svg = page.locator('svg[data-flow="invoice-agent"][data-orient="h"]');
    const canvas = svg.locator("xpath=..");
    const sizes = await canvas.evaluate((el) => ({ scroll: el.scrollWidth, client: el.clientWidth }));
    expect(sizes.scroll).toBeGreaterThan(sizes.client);
    // The drawing never shrinks below 90% of its natural size.
    const scale = await svg.evaluate((el) => el.getBoundingClientRect().width / el.viewBox.baseVal.width);
    expect(scale).toBeGreaterThanOrEqual(0.89);
    await canvas.focus();
    await expect(canvas).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => canvas.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  });
});

// Forced colours: the text follows the system colours whatever the site theme,
// including when the system scheme and the site theme differ.
for (const [scheme, theme] of [["light", null], ["dark", "light"]]) {
  test(`forced colours keep the labels visible (system ${scheme}, site ${theme ?? "default"})`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, forcedColors: "active", colorScheme: scheme });
    if (theme) await context.addInitScript((t) => localStorage.setItem("icode-theme", t), theme);
    const page = await context.newPage();
    await page.goto("/work/automations/");
    const svg = page.locator('svg[data-flow="voice-assistant"][data-orient="h"]');
    const fills = await svg.evaluate((el) => {
      const body = getComputedStyle(document.body).color;
      const pick = (sel) => [...el.querySelectorAll(sel)].map((n) => getComputedStyle(n).fill);
      return { body, labels: [...pick(".t-label"), ...pick(".t-sub"), ...pick(".t-type"), ...pick(".edge-label text")] };
    });
    expect(fills.labels.length).toBeGreaterThan(3);
    for (const fill of fills.labels) expect(fill).toBe(fills.body);
    await context.close();
  });
}

test("reduced motion stops the flow along the links", async ({ browser }) => {
  for (const [motion, display] of [["reduce", "none"], ["no-preference", "inline"]]) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: motion });
    const page = await context.newPage();
    await page.goto("/work/automations/");
    const pulse = page.locator('svg[data-flow="invoice-agent"][data-orient="h"] .pulse').first();
    expect(await pulse.evaluate((el) => getComputedStyle(el).display)).toBe(display);
    await context.close();
  }
});

test("the page names no one and uses no banned wording", async ({ page }) => {
  await page.goto("/work/automations/");
  const text = await page.locator("main").innerText();
  // The owner retired one caption word site-wide; it is spelt in parts so a search for it finds nothing.
  expect(text).not.toMatch(new RegExp(["illus", "trative"].join(""), "i"));
  expect(text).not.toMatch(/@|\+44|\bI\b/);
});

test("the footer and the sitemap link to the automations page", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('footer a[href="/work/automations/"]')).toHaveCount(1);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/work/automations/</loc>");
});
