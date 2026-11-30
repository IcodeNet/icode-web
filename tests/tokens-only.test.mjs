// Site CSS takes colour, type and space only from the design tokens.
// This test reads every .css file and every <style> block in .astro files
// under src/ and fails on raw colours (#hex, rgb(), hsl()) and on px or rem
// lengths. Allowed: 1px (visually hidden helpers), em and ch, percentages,
// unitless numbers, and anything inside an @media condition (custom
// properties do not work there).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

const sources = files("src").filter((f) => f.endsWith(".css") || f.endsWith(".astro"));

function styles(path) {
  const text = readFileSync(path, "utf8");
  if (path.endsWith(".css")) return text;
  return [...text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
}

const RULES = [
  [/#[0-9a-f]{3,8}\b/i, "raw hex colour"],
  [/\b(rgba?|hsla?|oklch|lab|lch)\(/i, "raw colour function"],
  [/(?<![\w-])(?!1px\b)\d*\.?\d+(px|rem)\b/, "raw px or rem length"],
];

export function violations(css) {
  const out = [];
  const lines = css.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, "")).split("\n");
  lines.forEach((line, i) => {
    if (/^\s*@media\b/.test(line)) return;
    for (const [re, why] of RULES) if (re.test(line)) out.push(`${i + 1}: ${why}: ${line.trim()}`);
  });
  return out;
}

test("the checker catches raw values", () => {
  assert.equal(violations("a { color: #fff; }").length, 1);
  assert.equal(violations("a { color: rgb(0 0 0); }").length, 1);
  assert.equal(violations("a { margin: 12px; }").length, 1);
  assert.equal(violations("a { width: 2rem; }").length, 1);
  assert.equal(violations("a { width: 1px; gap: var(--ic-space-2); letter-spacing: -0.02em; }").length, 0);
  assert.equal(violations("@media (min-width: 48rem) {").length, 0);
});

for (const file of sources) {
  test(`${file} uses tokens only`, () => {
    assert.deepEqual(violations(styles(file)), []);
  });
}
