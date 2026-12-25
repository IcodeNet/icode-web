// "Training by AI domain" on /training/ (owner request, 25 Dec 2026): the 12
// domains from src/lib/training-domains.ts, in the owner's order, each with
// its published lessons or an "In preparation" label and no link.
import { test, expect } from "@playwright/test";

const { TRAINING_DOMAINS, STATUS_TEXT } = await import("../../src/lib/training-domains.ts");

const ORDER = [
  "Retrieval augmented generation (RAG): knowledge management with grounded answers",
  "Model governance: bias mitigation, explainability, compliance, regulations",
  "Prompt engineering or fine-tuning foundation models",
  "Training and deploying traditional ML models: regression, clustering for predictive tasks",
  "Model evaluation: benchmarking AI performance",
  "Building autonomous agents: multi-agent simulations, decision-making AI",
  "Content generation: text, images, video",
  "Conversational AI and virtual assistants: chatbots, voice assistants",
  "Text analysis: named-entity recognition (NER), sentiment analysis, summarisation",
  "Synthetic data generation",
  "Semantic search and question answering: search, Q&A, enterprise knowledge bases",
  "Hosting and deploying custom foundation models: cloud and edge",
];
// Course repositories checked public on 25 Dec 2026. A new course goes here
// when its first lessons are public.
const PUBLIC_REPOS = [
  "langchain-langgraph-course",
  "senior-ai-engineer-labs",
  "homer-ai",
  "langfuse-101",
  "icode-course-agents-evals",
  "icode-bitesize",
  "icode-course-prompt-engineering",
];

test.describe("the domain data file", () => {
  test("holds the 12 domains in the owner's order, with unique ids", () => {
    expect(TRAINING_DOMAINS.map((d) => d.title)).toEqual(ORDER);
    const ids = TRAINING_DOMAINS.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z][a-z-]*$/);
  });

  test("every domain has an explanation, a known status, and lessons only when something is published", () => {
    for (const d of TRAINING_DOMAINS) {
      expect(d.explain.length, d.id).toBeGreaterThan(20);
      expect(Object.keys(STATUS_TEXT), d.id).toContain(d.status);
      if (d.status === "preparation") expect(d.lessons, d.id).toEqual([]);
      else expect(d.lessons.length, d.id).toBeGreaterThan(0);
    }
  });

  test("every lesson links a public iCode course repository", () => {
    for (const d of TRAINING_DOMAINS) {
      for (const l of d.lessons) {
        expect(l.course.length, d.id).toBeGreaterThan(0);
        expect(l.lesson.length, d.id).toBeGreaterThan(0);
        const m = l.href.match(/^https:\/\/github\.com\/IcodeNet\/([^/]+)(\/|$)/);
        expect(m, l.href).not.toBeNull();
        expect(PUBLIC_REPOS, l.href).toContain(m[1]);
      }
    }
  });
});

test("the Training page shows the 12 domains in order, with lessons or In preparation", async ({ page }) => {
  await page.goto("/training/");
  const section = page.locator("section[aria-labelledby='domains']");
  await expect(section.getByRole("heading", { level: 2 })).toHaveText("Training by AI domain");
  await expect(section.locator(".domains > li h3")).toHaveText(ORDER);
  for (const d of TRAINING_DOMAINS) {
    const item = section.locator(`.domains > li[data-domain='${d.id}']`);
    await expect(item.locator(".domain-status")).toHaveText(STATUS_TEXT[d.status]);
    const links = item.locator("a");
    await expect(links).toHaveCount(d.lessons.length);
    for (const [i, l] of d.lessons.entries()) {
      await expect(links.nth(i)).toHaveAttribute("href", l.href);
      await expect(links.nth(i)).toHaveText(`${l.course}: ${l.lesson}`);
    }
  }
  await expect(section.locator(".domains > li[data-status='preparation']")).toHaveCount(
    TRAINING_DOMAINS.filter((d) => d.status === "preparation").length,
  );
  // The free course, bespoke training and the workshop stay on the page.
  for (const id of ["free-and-paid", "topics", "formats", "agenda"]) {
    await expect(page.locator(`section[aria-labelledby='${id}']`)).toHaveCount(1);
  }
});

for (const width of [360, 1280]) {
  test(`at ${width} px the domain list fits the screen with no sideways scroll`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/training/");
    const box = await page.locator("section[aria-labelledby='domains']").boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
