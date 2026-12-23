// Page structure on every built page: one h1, no skipped heading levels,
// the header, nav, main and footer landmarks, and no link whose text means
// nothing out of context. Runs on dist/, so build first.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const pages = walk("dist").filter((f) => f.endsWith(".html"));
const VAGUE = new Set(["read more", "more", "here", "click here", "learn more", "link", "this page"]);
const text = (html) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().toLowerCase();

for (const page of pages) {
  test(page, () => {
    const html = readFileSync(page, "utf8");
    const levels = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
    assert.equal(levels.filter((l) => l === 1).length, 1, "exactly one h1");
    levels.slice(1).forEach((level, i) => assert.ok(level <= levels[i] + 1, `h${levels[i]} is followed by h${level}`));
    for (const tag of ["header", "nav", "main", "footer"]) assert.match(html, new RegExp(`<${tag}\\b`), `has <${tag}>`);
    const vague = [...html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)].map((m) => text(m[1])).filter((t) => VAGUE.has(t));
    assert.deepEqual(vague, [], "link text makes sense out of context");
  });
}

// UK company websites must show the registered name, number, place of registration and office.
test("every page footer shows the company's legal details", () => {
  for (const page of pages) {
    const html = readFileSync(page, "utf8");
    if (!/<footer\b/.test(html)) continue;
    const footer = html.slice(html.lastIndexOf("<footer"));
    for (const part of ["iCode.net Limited", "06249773", "England and Wales", "CW9 8PA", "912 2581 47"]) {
      assert.ok(footer.includes(part), `${page}: footer shows ${part}`);
    }
  }
});

// Azure Static Web Apps with trailingSlash "always" redirects every file to "file/", so a script's
// relative import (the 3D egg) resolves under that path and fails. "auto" leaves files alone.
test("static web app config leaves file URLs without a trailing slash", () => {
  const config = JSON.parse(readFileSync("dist/staticwebapp.config.json", "utf8"));
  assert.notEqual(config.trailingSlash, "always");
});

// Azure Static Web Apps serves file types it does not know as application/octet-stream. AVIF is
// not on its list, so without this line every .avif picture is sent with the wrong type, and the
// deploy's live image check (scripts/check-live-images.mjs) fails.
test("static web app config serves .avif pictures as image/avif", () => {
  const config = JSON.parse(readFileSync("dist/staticwebapp.config.json", "utf8"));
  assert.equal(config.mimeTypes?.[".avif"], "image/avif");
});

// Search results cut descriptions at about 160 characters, and every page
// needs its own title so results and browser tabs can be told apart.
const unescape = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
test("every meta description is 160 characters or fewer", () => {
  for (const page of pages) {
    const m = readFileSync(page, "utf8").match(/<meta name="description" content="([^"]*)"/);
    if (!m) continue;
    const d = unescape(m[1]);
    assert.ok(d.length <= 160, `${page}: description is ${d.length} characters`);
  }
});
test("every page has a distinct title", () => {
  const seen = new Map();
  for (const page of pages) {
    const m = readFileSync(page, "utf8").match(/<title>([^<]*)<\/title>/);
    if (!m) continue;
    assert.ok(!seen.has(m[1]), `${page} has the same title as ${seen.get(m[1])}: ${m[1]}`);
    seen.set(m[1], page);
  }
});

// Wording approved on 23 Dec 2026 (website change W1): the course has 16 lessons,
// service closing headings keep the service's own capitals, and the home page
// promises measurement, not savings, because no client result exists yet.
test("W1 wording: 16 lessons, service names keep their capitals, measurement not savings", () => {
  const read = (p) => readFileSync(p, "utf8");
  const assurance = read("dist/ai-assurance/index.html");
  assert.ok(assurance.includes("A 16-lesson course on LangChain and LangGraph"));
  for (const page of pages) assert.doesNotMatch(read(page), /15-lesson|15 lessons/, `${page} still says 15 lessons`);
  assert.ok(read("dist/services/agents-and-mcp/index.html").includes("Talk to us about Agents and MCP"));
  assert.ok(read("dist/services/rag-and-knowledge-systems/index.html").includes("Talk to us about RAG and knowledge systems"));
  const home = read("dist/index.html");
  assert.ok(home.includes("behind approval gates, and we measure the effect from the first weeks."));
  assert.ok(home.includes("what we would measure and what it would take"));
  assert.doesNotMatch(home, /saves money from the first weeks|what it would save/);
});
