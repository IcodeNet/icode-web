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

test.describe("course and Workshop films (W10)", () => {
  for (const [name, title] of [["langchain-course-90s", "The free LangChain and LangGraph course"], ["workshop-how-it-works-90s", "How Icode Workshop works"]]) {
    test(`${name} has a poster, English captions, no autoplay, a transcript and its credit`, async ({ page }) => {
      await page.goto("/training/");
      const section = page.locator("section[aria-labelledby='films']");
      const video = section.locator(`video[aria-label="${title}"]`);
      await expect(video).toHaveCount(1);
      await expect(video).not.toHaveAttribute("autoplay", /.*/);
      await expect(video).toHaveAttribute("preload", "none");
      const poster = await video.getAttribute("poster");
      expect(poster).toBe(`/media/${name}-poster.webp`);
      const track = video.locator('track[kind="captions"][srclang="en"]');
      await expect(track).toHaveCount(1);
      const captions = await page.request.get(await track.getAttribute("src"));
      expect(captions.status()).toBe(200);
      expect((await captions.text()).startsWith("WEBVTT")).toBe(true);
      for (const href of [poster, `/media/${name}.mp4`, `/transcripts/${name}/`]) {
        const res = await page.request.head(href);
        expect(res.status(), href).toBe(200);
      }
      const figure = section.locator("figure", { has: page.locator(`video[aria-label="${title}"]`) });
      await expect(figure).toContainText('"Inspired" by Kevin MacLeod');
      await expect(figure).toContainText("AI-generated voice");
      await expect(figure.locator(`a[href="/transcripts/${name}/"]`)).toHaveCount(1);
    });
  }

  test("the transcripts lead back to Training and keep the bf_emma credit", async ({ page }) => {
    await page.goto("/transcripts/langchain-course-90s/");
    await expect(page.getByRole("link", { name: "Back to Training" })).toHaveAttribute("href", "/training/");
    await expect(page.locator("main")).toContainText("bf_emma");
    await expect(page.locator("main")).toContainText("a refund over fifty pounds waits for a person to approve it");
  });
});

test("training page shows a sample two-day agenda in four half-day sessions, and what each person needs", async ({ page }) => {
  await page.goto("/training/");
  const section = page.locator("section[aria-labelledby='agenda']");
  await expect(section.getByRole("heading", { level: 2 })).toHaveText("The two-day workshop: a sample agenda");
  await expect(section).toContainText("This is a sample agenda");
  await expect(section.locator(".sessions > li")).toHaveCount(4);
  await expect(section.locator(".sessions .length")).toHaveText(["Lessons 1 to 4", "Lessons 5 to 7", "Lessons 8 to 12", "Lessons 13 to 16"]);
  await expect(section).toContainText("Python 3.11 or later");
  await expect(section).toContainText("Node.js 22.13 or later");
  await expect(section).toContainText("Ollama");
  await expect(section.locator('a[href="https://github.com/IcodeNet/langchain-langgraph-course#what-you-need"]')).toHaveCount(1);
  await expect(section).not.toContainText("open source");
});

for (const width of [360, 1280]) {
  test(`at ${width} px the films and agenda fit the screen with no sideways scroll`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/training/");
    for (const id of ["films", "agenda"]) {
      const box = await page.locator(`section[aria-labelledby='${id}']`).boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
