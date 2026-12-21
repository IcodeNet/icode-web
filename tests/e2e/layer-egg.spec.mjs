// The layer eggs on /explore/ and on two service pages: the layer list is the
// content, the stage is a picture of it. Most tests switch WebGL off, which
// is also the fallback path; one test lets the 3D stage load.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const AGENT = ["The conversation", "Guardrails and policy", "The orchestrator", "Tools and MCP servers", "Memory and knowledge", "The model"];
const RAG = ["The question", "Retrieval", "Ranking and filtering", "Grounding", "The answer, with citations", "Your documents, chunked and indexed"];
const noWebgl = () => {
  const real = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
    return /webgl/.test(type) ? null : real.call(this, type, ...rest);
  };
};
const watch = (page) => {
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
};
const current = (egg) => egg.locator('[data-egg-layer][aria-current="step"]');

for (const width of [360, 1280]) {
  test.describe(`${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    test("both eggs list every layer, and the controls step through them", async ({ page }) => {
      const errors = watch(page);
      await page.addInitScript(noWebgl);
      await page.goto("/explore/");
      for (const [id, titles] of [["agent", AGENT], ["rag", RAG]]) {
        const egg = page.locator(`[data-egg="${id}"]`);
        await expect(egg.locator("[data-egg-layer]")).toHaveCount(titles.length);
        await expect(egg.locator("[data-egg-title]")).toHaveText(titles);
        await expect(current(egg)).toHaveCount(1);
        await expect(current(egg).locator("[data-egg-title]")).toHaveText(titles[0]);
        await expect(egg.locator("[data-egg-back]")).toHaveAttribute("aria-disabled", "true");
        await egg.locator("[data-egg-deeper]").click();
        await expect(current(egg).locator("[data-egg-title]")).toHaveText(titles[1]);
        await expect(egg.locator("[data-egg-status]")).toHaveText(`Layer 2 of 6: ${titles[1]}`);
        await expect(current(egg).locator(".egg-layer-body")).toBeVisible();
        await egg.locator("[data-egg-back]").click();
        await expect(current(egg).locator("[data-egg-title]")).toHaveText(titles[0]);
        // A title opens its own layer; the last one is the core.
        await egg.getByRole("button", { name: titles[5] }).click();
        await expect(current(egg).locator("[data-egg-title]")).toHaveText(titles[5]);
        await expect(egg.locator("[data-egg-deeper]")).toHaveAttribute("aria-disabled", "true");
      }
      expect(errors).toEqual([]);
    });

    test("no serious axe violations and no sideways scroll, with a layer open", async ({ page }) => {
      await page.addInitScript(noWebgl);
      await page.goto("/explore/");
      await page.locator('[data-egg="agent"] [data-egg-deeper]').click();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
      expect(serious).toEqual([]);
    });

    test("the keyboard reaches and works every control", async ({ page }) => {
      const errors = watch(page);
      await page.addInitScript(noWebgl);
      await page.goto("/explore/");
      const egg = page.locator('[data-egg="agent"]');
      const deeper = egg.locator("[data-egg-deeper]");
      await egg.locator("[data-egg-back]").focus();
      await page.keyboard.press("Tab");
      await expect(deeper).toBeFocused();
      const outline = await deeper.evaluate((el) => getComputedStyle(el).outlineStyle);
      expect(outline, "focus is visible").not.toBe("none");
      await page.keyboard.press("Enter");
      await expect(current(egg).locator("[data-egg-title]")).toHaveText(AGENT[1]);
      await page.keyboard.press("Space");
      await expect(current(egg).locator("[data-egg-title]")).toHaveText(AGENT[2]);
      // The arrow keys turn the egg and leave focus where it is.
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("ArrowLeft");
      await expect(deeper).toBeFocused();
      await page.keyboard.press("Shift+Tab");
      await page.keyboard.press("Enter");
      await expect(current(egg).locator("[data-egg-title]")).toHaveText(AGENT[1]);
      expect(errors).toEqual([]);
    });

    test("without WebGL the poster stays and the layers still change", async ({ page }) => {
      const errors = watch(page);
      await page.addInitScript(noWebgl);
      await page.goto("/explore/");
      const egg = page.locator('[data-egg="rag"]');
      await egg.locator("[data-egg-stage]").click();
      await expect(egg).toHaveAttribute("data-state", "fallback");
      await expect(egg.locator("[data-egg-poster]")).toBeVisible();
      await expect(egg.locator("[data-egg-canvas]")).toBeHidden();
      await expect(current(egg).locator("[data-egg-title]")).toHaveText(RAG[1]);
      expect(errors).toEqual([]);
    });

    test("reduced motion swaps the layer at once, behind a fade", async ({ page }) => {
      await page.addInitScript(noWebgl);
      await page.goto("/explore/");
      const egg = page.locator('[data-egg="agent"]');
      await egg.locator("[data-egg-deeper]").click();
      await expect(egg).toHaveAttribute("data-depth", "1");
      await expect(egg.locator("[data-egg-stage]")).toHaveClass(/is-swapping/);
    });
  });
}

test("the citations layer points at the RAG service, and the wheel guard lapses after a pause", async ({ page }) => {
  // This test is about the wheel guard, not the 3D view. Pressing the stage starts loading the 3D
  // view; with two tests sharing the CI machine, rendering it in software held up the guard's
  // 1.5-second timer (issue #55). Without WebGL the stage stays a picture and the timer runs freely.
  await page.addInitScript(noWebgl);
  await page.goto("/explore/");
  const egg = page.locator('[data-egg="rag"]');
  const links = egg.locator('[data-egg-layer="answer"] .egg-help a');
  await expect(links).toHaveCount(1);
  await expect(links.first()).toHaveAttribute("href", /\/services\/rag-and-knowledge-systems\/$/);
  await expect(egg.locator('a[href$="/services/evaluation-and-observability/"]').first()).toHaveAttribute("href", /evaluation/);
  // After a press the wheel steps the layers; after a pause the page scrolls again.
  const stage = egg.locator("[data-egg-stage]");
  await stage.scrollIntoViewIfNeeded();
  const box = await stage.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.up();
  const guarded = () => page.evaluate(() => {
    const s = document.querySelector('[data-egg="rag"] [data-egg-stage]');
    const e = new WheelEvent("wheel", { deltaY: 1, bubbles: true, cancelable: true });
    s.dispatchEvent(e);
    return e.defaultPrevented;
  });
  // A press hands the wheel to the layers. The press and the wheel go in one synchronous step,
  // so a slow machine cannot let the idle timer run out between them.
  const pressThenWheel = await page.evaluate(() => {
    const s = document.querySelector('[data-egg="rag"] [data-egg-stage]');
    s.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerId: 1 }));
    s.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerId: 1 }));
    const e = new WheelEvent("wheel", { deltaY: 1, bubbles: true, cancelable: true });
    s.dispatchEvent(e);
    return e.defaultPrevented;
  });
  expect(pressThenWheel).toBe(true);
  // Wait for the lapse without sending wheel events, which would restart the idle timer.
  await expect(stage).toHaveAttribute("data-wheel", "page", { timeout: 20000 });
  expect(await guarded()).toBe(false);
});

test("the 3D stage loads only after the visitor acts, and replaces the poster", async ({ page }) => {
  test.slow();
  const errors = watch(page);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/explore/");
  const egg = page.locator('[data-egg="agent"]');
  await page.waitForTimeout(500);
  await expect(egg, "a page that is only loaded keeps its poster").toHaveAttribute("data-state", "poster");
  await egg.locator("[data-egg-deeper]").click();
  // Live where the browser has WebGL 2; the poster fallback where it has not.
  await expect(egg).toHaveAttribute("data-state", /live|fallback/, { timeout: 30000 });
  if ((await egg.getAttribute("data-state")) === "live") {
    await expect(egg.locator("[data-egg-canvas]")).toBeVisible();
    await expect(egg.locator("[data-egg-canvas]")).toHaveAttribute("role", "img");
    const box = await egg.locator("[data-egg-stage]").boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2 + 80, box.y + box.height / 2, { steps: 4 });
    await page.mouse.up();
    await expect(egg, "a drag turns the egg and does not open it").toHaveAttribute("data-depth", "1");
  }
  await expect(current(egg).locator("[data-egg-title]")).toHaveText(AGENT[1]);
  expect(errors).toEqual([]);
});

test("without JavaScript every layer is written out", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const page = await context.newPage();
  await page.goto("/explore/");
  const egg = page.locator('[data-egg="agent"]');
  await expect(egg.locator("[data-egg-poster]")).toBeVisible();
  await expect(egg.locator("[data-egg-bar]")).toBeHidden();
  for (const body of await egg.locator(".egg-layer-body").all()) await expect(body).toBeVisible();
  await expect(egg.locator(".egg-help a").first()).toBeVisible();
  await context.close();
});

for (const [slug, id, titles] of [["agents-and-mcp", "agent", AGENT], ["rag-and-knowledge-systems", "rag", RAG]]) {
  test(`the ${id} egg sits on its service page and does not link to that page`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(`/services/${slug}/`);
    const egg = page.locator(`[data-egg="${id}"]`);
    await expect(egg.locator("[data-egg-title]")).toHaveText(titles);
    await expect(egg.locator(`a[href$="/services/${slug}/"]`)).toHaveCount(0);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
