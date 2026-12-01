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

// Azure Static Web Apps with trailingSlash "always" redirects every file to "file/", so a script's
// relative import (the 3D egg) resolves under that path and fails. "auto" leaves files alone.
test("static web app config leaves file URLs without a trailing slash", () => {
  const config = JSON.parse(readFileSync("dist/staticwebapp.config.json", "utf8"));
  assert.notEqual(config.trailingSlash, "always");
});
