// The homepage hero: an AI head at the centre of a technology orbit. Eight
// badge links to the pages that show each technology, a pause on hover and on
// focus, a still layout with reduced motion, a plain list of the same links
// without JavaScript, a token gradient behind the stage, and the headline and
// call to action above the fold.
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
  for (const [width, height] of [[1280, 800], [360, 740]]) {
    test(`keeps the headline and the call to action above the fold at ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      for (const sel of [".hero h1", ".hero .button-primary"]) {
        const b = await page.locator(sel).boundingBox();
        expect(b.y + b.height, sel).toBeLessThanOrEqual(height);
      }
    });
  }

  test("draws a gradient from tokens behind the stage", async ({ page }) => {
    await page.goto("/");
    const bg = await stage(page).evaluate((el) => getComputedStyle(el).backgroundImage);
    expect(bg).toContain("radial-gradient");
  });

  test("puts back badges behind the head and front badges in front", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const coreZ = Number(await page.locator("[data-orbit-core]").evaluate((el) => getComputedStyle(el).zIndex));
    const layers = await page.locator("[data-orbit-item]").evaluateAll((els) =>
      els.map((el) => ({ y: parseFloat(el.style.getPropertyValue("--y")), z: Number(getComputedStyle(el).zIndex), s: parseFloat(el.style.getPropertyValue("--s")) })));
    const front = layers.filter((l) => l.z > coreZ), back = layers.filter((l) => l.z < coreZ);
    expect(front.length).toBe(4);
    expect(back.length).toBe(4);
    for (const f of front) for (const b of back) {
      expect(f.y).toBeGreaterThan(b.y);
      expect(f.s).toBeGreaterThan(b.s);
    }
  });

  test("replaces the Humanoid on the home page, which stays on the Eunomia work page", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".hero .humanoid")).toHaveCount(0);
    await expect(page.locator("svg.humanoid")).toHaveCount(0);
    await page.goto("/work/eunomia/");
    await expect(page.locator("svg.humanoid")).toBeVisible();
  });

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
      // The head poster sits at the centre of the stage, loaded eagerly as the largest image.
      const head = page.locator("[data-orbit-core] picture img");
      await expect(head).toBeVisible();
      await expect(head).toHaveAttribute("alt", /synthetic face/);
      await expect(head).toHaveAttribute("loading", "eager");
      await expect(head).toHaveAttribute("fetchpriority", "high");
      await expect(page.locator('[data-orbit-core] source[type="image/avif"]')).toHaveAttribute("srcset", /ai-head-640\.avif 640w, .*ai-head-1024\.avif 1024w/);
      await expect(page.locator('[data-orbit-core] source[type="image/webp"]')).toHaveAttribute("srcset", /ai-head-640\.webp 640w, .*ai-head-1024\.webp 1024w/);
      expect(await head.evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
      const mask = await page.locator("[data-orbit-core]").evaluate((el) => getComputedStyle(el).maskImage || getComputedStyle(el).webkitMaskImage);
      expect(mask).toContain("radial-gradient");
      const box = await stage(page).boundingBox();
      const hb = await head.boundingBox();
      expect(Math.abs(hb.x + hb.width / 2 - (box.x + box.width / 2))).toBeLessThan(2);
      // On a phone the stage sits below the call to action; on a desktop, beside the headline.
      const actions = await page.locator(".hero .actions").boundingBox();
      if (width < 1024) expect(box.y).toBeGreaterThanOrEqual(actions.y + actions.height);
      else expect(box.x).toBeGreaterThan(actions.x + actions.width);
      // Every badge sits inside the stage.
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
    await expect(page.locator("[data-orbit-core] picture img")).toBeVisible();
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
    // The head poster still shows.
    await expect(stage(page).locator("picture img")).toBeVisible();
  });
});
