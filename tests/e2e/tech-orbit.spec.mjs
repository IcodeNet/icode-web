// The technology orbit on the homepage hero: eight badge links to the pages
// that show each technology, a pause on hover and on focus, a still layout
// with reduced motion, and a plain list of the same links without JavaScript.
import { test, expect } from "@playwright/test";

const targets = [
  ["n8n: n8n workflows", "/work/automations/"],
  ["EIP: Engineering Intelligence Platform", "/work/engineering-intelligence-platform/"],
  ["LLM from scratch: Homer AI course", "/work/homer-ai/"],
  ["Claude: iCode HQ", "/work/icode-hq/"],
  ["AI agents: AI Software Factory", "/services/ai-software-factory/"],
  ["Langfuse: Jeves", "/work/jeves/"],
  ["Azure AI: Ask Byron", "/work/ask-byron/"],
  ["Training: Icode Workshop", "/work/icode-workshop/"],
];

const stage = (page) => page.getByRole("group", { name: /Technologies we work with/ });
const positions = (page) =>
  page.locator("[data-orbit-item]").evaluateAll((els) => els.map((el) => {
    const r = el.getBoundingClientRect();
    return [Math.round(r.x * 10) / 10, Math.round(r.y * 10) / 10];
  }));

test.describe("technology orbit", () => {
  for (const width of [360, 1280]) {
    test(`renders eight links to real pages at ${width}px`, async ({ page, request }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const links = stage(page).getByRole("link");
      await expect(links).toHaveCount(8);
      for (const [name, href] of targets) {
        const link = stage(page).getByRole("link", { name, exact: true });
        await expect(link).toHaveAttribute("href", href);
        await expect(link).toBeVisible();
        expect((await request.get(href)).status(), href).toBe(200);
      }
      await expect(page.locator("[data-orbit-canvas]")).toHaveAttribute("aria-hidden", "true");
      // Every badge sits inside the stage, below the hero text.
      const box = await stage(page).boundingBox();
      const actions = await page.locator(".hero .actions").boundingBox();
      expect(box.y).toBeGreaterThan(actions.y + actions.height);
      for (const b of await page.locator("[data-orbit-item]").evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON()))) {
        expect(b.left).toBeGreaterThanOrEqual(box.x - 1);
        expect(b.right).toBeLessThanOrEqual(box.x + box.width + 1);
        expect(b.top).toBeGreaterThanOrEqual(box.y - 1);
        expect(b.bottom).toBeLessThanOrEqual(box.y + box.height + 1);
      }
    });
  }

  test("moves, and pauses while the pointer is over the stage", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    await stage(page).scrollIntoViewIfNeeded();
    const a = await positions(page);
    await page.waitForTimeout(600);
    expect(await positions(page)).not.toEqual(a);

    const box = await stage(page).boundingBox();
    await page.mouse.move(box.x + 8, box.y + 8);
    await expect(page.locator("[data-orbit]")).toHaveAttribute("data-orbit-paused", "true");
    const held = await positions(page);
    await page.waitForTimeout(600);
    expect(await positions(page)).toEqual(held);

    await page.mouse.move(2, 2);
    await expect(page.locator("[data-orbit]")).toHaveAttribute("data-orbit-paused", "false");
    await page.waitForTimeout(400);
    expect(await positions(page)).not.toEqual(held);
  });

  test("pauses while keyboard focus is inside, with a visible focus ring", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const first = stage(page).getByRole("link").first();
    await first.focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Shift+Tab");
    await expect(first).toBeFocused();
    await expect(page.locator("[data-orbit]")).toHaveAttribute("data-orbit-paused", "true");
    const outline = await first.evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outline).not.toBe("none");
    const held = await positions(page);
    await page.waitForTimeout(500);
    expect(await positions(page)).toEqual(held);
  });

  test("reduced motion gives a still, evenly spaced layout", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    await expect(page.locator("[data-orbit]")).toHaveAttribute("data-orbit-paused", "true");
    const a = await positions(page);
    await page.waitForTimeout(600);
    expect(await positions(page)).toEqual(a);
    // Evenly spaced: the badges sit at equal angles around the ellipse.
    const angles = await page.locator("[data-orbit-item]").evaluateAll((els) => {
      const st = els[0].closest("[data-orbit-stage]");
      const rx = parseFloat(getComputedStyle(st).getPropertyValue("--rx"));
      const ry = parseFloat(getComputedStyle(st).getPropertyValue("--ry"));
      return els.map((el) => {
        const x = parseFloat(el.style.getPropertyValue("--x")), y = parseFloat(el.style.getPropertyValue("--y"));
        return rx > 0 && ry > 0 ? Math.atan2(y, x) : NaN;
      });
    });
    const steps = angles.map((t, i) => {
      let d = angles[(i + 1) % angles.length] - t;
      while (d < 0) d += 2 * Math.PI;
      return d;
    });
    // The orbit is a rotated circle in x/y units, so every step is 45 degrees.
    for (const d of steps) expect(Math.abs(d - Math.PI / 4)).toBeLessThan(0.01);
  });
});

test.describe("technology orbit without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("shows the same links as a simple list", async ({ page }) => {
    await page.goto("/");
    const list = stage(page).getByRole("list");
    await expect(list).toBeVisible();
    await expect(list.getByRole("listitem")).toHaveCount(8);
    for (const [name, href] of targets) {
      const link = list.getByRole("link", { name, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", href);
    }
    // A plain list: the items flow in a row, not absolutely placed.
    const pos = await list.locator("li").first().evaluate((el) => getComputedStyle(el).position);
    expect(pos).toBe("static");
  });
});
