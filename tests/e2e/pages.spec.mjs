// Every built page, at a 360 px phone width and a 1280 px desktop width, in
// dark and light themes: no serious or critical axe violations, and no
// sideways scrolling. Pages are checked with reduced motion, so axe reads the
// settled page rather than a frame of an entrance animation.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const pages = walk("dist")
  .filter((f) => f.endsWith("index.html") || f.endsWith("404.html"))
  .map((f) => "/" + relative("dist", f).split(sep).join("/").replace(/index\.html$/, ""));

for (const width of [360, 1280]) {
  for (const scheme of ["dark", "light"]) {
    test.describe(`${width}px ${scheme}`, () => {
      test.use({ viewport: { width, height: 800 }, colorScheme: scheme, reducedMotion: "reduce" });
      for (const path of pages) {
        test(path, async ({ page }) => {
          await page.addInitScript((theme) => localStorage.setItem("icode-theme", theme), scheme);
          await page.goto(path);
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
          expect(overflow, "no horizontal scrolling").toBeLessThanOrEqual(0);
          const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
          const serious = results.violations
            .filter((v) => v.impact === "serious" || v.impact === "critical")
            .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
          expect(serious).toEqual([]);
        });
      }
    });
  }
}

test.describe("360px high contrast", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });
  for (const path of pages) {
    test(path, async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem("icode-theme", "high-contrast"));
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("data-theme", "high-contrast");
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      const serious = results.violations
        .filter((v) => v.impact === "serious" || v.impact === "critical")
        .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
      expect(serious).toEqual([]);
    });
  }
});

test.describe("theme and navigation", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });
  test("the mobile menu opens without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
    const page = await context.newPage();
    await page.goto("/");
    await page.getByText("Menu", { exact: true }).click();
    await expect(page.locator(".nav-narrow").getByRole("link", { name: "Services" })).toBeVisible();
    await context.close();
  });
  test("on a short screen the open mobile menu scrolls to its Contact button", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 390 });
    await page.goto("/");
    await page.getByText("Menu", { exact: true }).click();
    const contact = page.locator(".nav-narrow").getByRole("link", { name: "Contact us" });
    await contact.scrollIntoViewIfNeeded();
    await expect(contact).toBeInViewport();
  });
  test("the mobile menu offers one way to contact us: the button", async ({ page }) => {
    await page.goto("/");
    await page.getByText("Menu", { exact: true }).click();
    const menu = page.locator(".nav-narrow");
    await expect(menu.locator('a[href$="/contact/"]')).toHaveCount(1);
    await expect(menu.getByRole("link", { name: "Contact us" })).toBeVisible();
  });
  test("Escape closes the mobile menu", async ({ page }) => {
    await page.goto("/");
    await page.getByText("Menu", { exact: true }).click();
    await expect(page.locator(".nav-narrow")).toHaveAttribute("open", "");
    await page.keyboard.press("Escape");
    await expect(page.locator(".nav-narrow")).not.toHaveAttribute("open", /.*/);
  });
  test("Tab moves from the open menu button into the menu links", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByText("Menu", { exact: true });
    await toggle.click();
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => document.activeElement?.closest(".nav-narrow") !== null && document.activeElement?.tagName === "A");
    expect(focused, "the first Tab after opening lands on a menu link").toBe(true);
  });
  test("the theme control saves a choice", async ({ page }) => {
    await page.goto("/");
    await page.selectOption("#theme-select", "light");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.selectOption("#theme-select", "system");
    await page.reload();
    await expect(page.locator("html")).not.toHaveAttribute("data-theme", /.+/);
  });
  test("a first visit is dark, whatever the system setting", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("#theme-select")).toHaveValue("dark");
  });
});

test.describe("motion", () => {
  test.use({ viewport: { width: 360, height: 800 } });
  test("the home page does not scroll sideways while animations run", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(1500);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

// The logo follows the active theme in every combination of system setting
// and theme switch: its wordmark always contrasts with the header behind it.
test.describe("logo follows the theme", () => {
  const lum = ([r, g, b]) => {
    const f = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  for (const scheme of ["dark", "light"]) {
    for (const choice of ["system", "dark", "light", "high-contrast"]) {
      test(`system ${scheme}, switch ${choice}`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
        await page.goto("/");
        await page.selectOption("#theme-select", choice);
        const [fill, behind] = await page.evaluate(() => {
          const parse = (c) => {
            const m = c.match(/[\d.]+/g).map(Number);
            return { rgb: m.slice(0, 3), a: m.length > 3 ? m[3] : 1 };
          };
          const word = document.querySelector(".site-header .wordmark");
          const fill = parse(getComputedStyle(word).fill).rgb;
          // The header is translucent: blend its colour over the page colour.
          const header = parse(getComputedStyle(document.querySelector(".site-header")).backgroundColor);
          const page = parse(getComputedStyle(document.documentElement).backgroundColor).rgb;
          const behind = header.rgb.map((c, i) => Math.round(c * header.a + page[i] * (1 - header.a)));
          return [fill, behind];
        });
        expect(ratio(fill, behind)).toBeGreaterThanOrEqual(4.5);
      });
    }
  }
});

// With motion on, axe reads each page once its reveals have settled: the
// viewport is made as tall as the page, so every section has fully entered
// and the hero entrance has finished.
test.describe("normal motion, after reveals settle", () => {
  for (const [width, scheme] of [[360, "dark"], [1280, "light"]]) {
    for (const path of pages) {
      test(`${width}px ${scheme} ${path}`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: "no-preference" });
        await page.addInitScript((theme) => localStorage.setItem("icode-theme", theme), scheme);
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path);
        const height = await page.evaluate(() => document.documentElement.scrollHeight);
        await page.setViewportSize({ width, height: Math.min(height, 16000) });
        await page.waitForTimeout(1500);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        const serious = results.violations
          .filter((v) => v.impact === "serious" || v.impact === "critical")
          .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
        expect(serious).toEqual([]);
      });
    }
  }
});

test.describe("transcripts", () => {
  for (const [name, film] of [["eunomia-platforms", "Eunomia for savings platforms"], ["homer-ai-overview", "Homer AI: why build a tiny LLM"], ["langchain-course-90s", "The free LangChain and LangGraph course"], ["workshop-how-it-works-90s", "How Icode Workshop works"]]) {
    test(`${name} names the film in its heading`, async ({ page }) => {
      await page.goto(`/transcripts/${name}/`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(`Transcript: ${film}`);
    });
  }
  test("the Homer AI transcript keeps the narration and adds a present-tense iCode note with real links", async ({ page }) => {
    await page.goto("/transcripts/homer-ai-overview/");
    const note = page.getByRole("complementary", { name: "About this film" });
    await expect(note).toContainText("Homer AI is a course from the iCode team");
    await expect(note.locator('a[href="/work/homer-ai/"]')).toHaveCount(1);
    for (const href of await note.locator("a").evaluateAll((as) => as.map((a) => a.getAttribute("href")))) {
      const res = await page.request.get(href);
      expect(res.status(), href).toBe(200);
    }
  });
});

test("the automations headline reads take on the busywork", async ({ page }) => {
  await page.goto("/work/automations/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Automations that take on the busywork");
});
