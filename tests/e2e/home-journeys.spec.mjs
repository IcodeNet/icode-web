// The home page redesign (W17): the new hero line beside the unchanged
// rotating technology orbit, the two journeys (audit and readiness review),
// the six solution areas and the example prices, all read from src/lib, and
// the interest demo and Homer AI moved lower, not removed.
import { test, expect } from "@playwright/test";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const { SOLUTION_AREAS } = await import("../../src/lib/solutions.ts");
const { EXAMPLE_PRICES, examplePriceLine, priceLine, READINESS_OFFER } = await import("../../src/lib/offer.ts");

const sha = (f) => createHash("sha256").update(readFileSync(f)).digest("hex");

test.describe("home page redesign", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  // The owner asked for the rotating stack to stay exactly as it is
  // (23 Dec 2026). A change to any of these files must be a deliberate owner
  // decision: update the hash only then.
  test("the rotating stack's files are unchanged", () => {
    expect(sha("src/components/TechOrbit.astro")).toBe("d90ce55bd7dc3a37f00e7b971a21231df62ab8a1b39acd59b21b59d468f731ca");
    expect(sha("src/lib/orbit.ts")).toBe("9213c03b48cc96f60c0221bfd6fec9201e3d85ccfc7cd8234e55afbf63424a4b");
    expect(sha("src/lib/hero-head.ts")).toBe("3c384356506c7bfe3c35b2f38ec01c4734ba49da5ab8945d34f58d900d37ab77");
  });

  test("the hero keeps the rotating stack beside the new headline", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator(".hero");
    await expect(hero.locator("h1")).toHaveText("Turn AI into measurable business results.");
    const orbit = hero.locator(".hero-art [data-orbit]");
    await expect(orbit).toHaveCount(1);
    await expect(orbit.locator("[data-orbit-stage]")).toHaveCount(1);
    await expect(orbit.locator("[data-orbit-core]")).toHaveCount(1);
    await expect(orbit.locator("[data-orbit-item]")).toHaveCount(8);
  });

  test("the hero offers two journeys: the audit and the readiness review", async ({ page }) => {
    await page.goto("/");
    const journeys = page.locator(".hero .journeys > li");
    await expect(journeys).toHaveCount(2);
    const audit = page.locator(".hero").getByRole("link", { name: "Check the AI-built software you run" });
    await expect(audit).toHaveAttribute("href", /\/ai-assurance\/$/);
    const readiness = page.locator(".hero").getByRole("link", { name: "Automate one process safely" });
    await expect(readiness).toHaveAttribute("href", new RegExp(`${READINESS_OFFER.url}$`));
    await readiness.click();
    await expect(page).toHaveURL(/\/ai-readiness\/$/);
  });

  test("shows the six solution areas from solutions.ts, each linked to a real page", async ({ page, request }) => {
    expect(SOLUTION_AREAS).toHaveLength(6);
    await page.goto("/");
    const items = page.locator("[data-solutions] > li");
    await expect(items).toHaveCount(6);
    for (const [i, a] of SOLUTION_AREAS.entries()) {
      await expect(items.nth(i).locator("h3")).toHaveText(a.title);
      await expect(items.nth(i)).toContainText(a.text);
      const link = items.nth(i).getByRole("link", { name: a.linkText });
      await expect(link).toHaveAttribute("href", new RegExp(`${a.href}$`));
      expect((await request.get(a.href)).status(), a.href).toBe(200);
    }
  });

  test("shows the example prices from offer.ts, labelled as examples and plus VAT", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#prices");
    await expect(section).toContainText("example starting prices");
    await expect(section).toContainText("depends on the scope");
    const prices = section.locator("[data-example-price]");
    await expect(prices).toHaveCount(EXAMPLE_PRICES.items.length);
    for (const [i, item] of EXAMPLE_PRICES.items.entries()) {
      await expect(prices.nth(i)).toHaveText(examplePriceLine(item));
      if (!item.onRequest) await expect(prices.nth(i)).toContainText("+ VAT");
    }
    await expect(section.locator("[data-example-price]", { hasText: priceLine() })).toHaveCount(1);
  });

  // Owner decision, 23 Dec 2026: the readiness review shows "Price on
  // request" on the home page too, from the same source as /ai-readiness/.
  test("the readiness review card shows Price on request, with no figure", async ({ page }) => {
    const item = EXAMPLE_PRICES.items.find((p) => p.title === READINESS_OFFER.title);
    expect(item?.onRequest).toBe(true);
    expect(item?.price).toBeUndefined();
    expect(examplePriceLine(item)).toBe(READINESS_OFFER.priceLine);
    await page.goto("/");
    const card = page.locator("#prices li", { has: page.locator("h3", { hasText: READINESS_OFFER.title }) });
    await expect(card.locator("[data-example-price]")).toHaveText("Price on request");
    await expect(page.locator("main")).not.toContainText("£2,500");
  });

  test("no page in the built site shows the old readiness figure", () => {
    const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
    const hits = walk("dist").filter((f) => /\.(html|xml|txt|js|json)$/.test(f) && readFileSync(f, "utf8").includes("2,500"));
    expect(hits).toEqual([]);
  });

  // Owner decision, 23 Dec 2026: on a phone the rotating stack starts on the
  // first screen, with at least 200 px of it showing at 360 x 800. Phones use
  // their own system fonts, so the exact position varies: about 505 px with
  // Inter, 550 px with Liberation Sans and 600 px with the wide DejaVu Sans
  // (577 px on the site before the redesign).
  test("the rotating stack starts on the first screen of a 360 x 800 phone", async ({ page }) => {
    await page.goto("/");
    const box = await page.locator(".hero-art [data-orbit]").boundingBox();
    expect(box.y).toBeLessThanOrEqual(600);
    expect(Math.min(800, box.y + box.height) - box.y).toBeGreaterThanOrEqual(200);
    // Both journey buttons show; with a wide system font the first may wrap
    // to two lines, which is fine as long as the stack still shows.
    for (const name of ["Check the AI-built software you run", "Automate one process safely"]) {
      await expect(page.locator(".hero").getByRole("link", { name })).toBeVisible();
    }
    await expect(page.locator(".hero .journey-note").first()).toBeHidden();
    await expect(page.locator(".hero .hero-more")).toBeHidden();
  });

  // At 64rem (1024 px) and wider the hero is two columns: the rotating stack
  // sits to the right of the headline and level with it, not below it. On a
  // 360 px phone it sits below (see the first-screen test above).
  test("on a 1280 px screen the rotating stack sits beside the headline, not below it", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    const text = await page.locator(".hero .hero-text").boundingBox();
    const art = await page.locator(".hero .hero-art [data-orbit]").boundingBox();
    expect(art.x).toBeGreaterThanOrEqual(text.x + text.width - 1);
    expect(art.y).toBeLessThan(text.y + text.height);
    expect(art.y + art.height).toBeGreaterThan(text.y);
    expect(art.y + art.height).toBeLessThanOrEqual(800);
  });

  test("on a wide screen the journey notes still show", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await expect(page.locator(".hero .journey-note")).toHaveCount(2);
    await expect(page.locator(".hero .journey-note").nth(0)).toBeVisible();
    await expect(page.locator(".hero .journey-note").nth(1)).toHaveText("The AI readiness review: a short written review of one process, no code needed.");
  });

  test("the audit figure is never typed into the home page", () => {
    expect(readFileSync("src/pages/index.astro", "utf8")).not.toMatch(/4,500/);
  });

  test("the readiness page keeps Price on request", async ({ page }) => {
    await page.goto("/ai-readiness/");
    await expect(page.locator("main")).toContainText("Price on request");
    await expect(page.locator("main")).not.toContainText("£2,500");
  });

  test("the interest demo and Homer AI sit lower, below the new sections", async ({ page }) => {
    await page.goto("/");
    const order = await page.evaluate(() =>
      ["#hero-heading", "#solutions-heading", "#prices-heading", "#clients-heading", "#demo-heading", "#homer-heading", "#training-heading"]
        .map((sel) => document.querySelector(sel))
        .map((el) => [...document.querySelectorAll("h1, h2")].indexOf(el)));
    expect(order.every((n) => n >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  test("the new sections speak as a team and explain their terms", async ({ page }) => {
    await page.goto("/");
    const text = (await page.locator(".hero, #solutions, #prices").allInnerTexts()).join(" ");
    expect(text).not.toMatch(/\bI\b|\bI'm\b|\bmy\b/);
    await expect(page.locator("#prices")).toContainText("A pilot is");
    await expect(page.locator("#prices")).toContainText("A managed service means");
  });

  for (const width of [360, 1280]) {
    test(`no sideways scrolling at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    });
  }
});
