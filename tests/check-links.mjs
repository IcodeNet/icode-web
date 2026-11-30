// Checks every internal link, image and asset reference in dist/ resolves
// to a built file. External links are not fetched.
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";

const root = "dist";
const base = (process.env.SITE_BASE ?? "/").replace(/\/?$/, "/");
const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const pages = walk(root).filter((f) => f.endsWith(".html"));
const broken = [];

for (const page of pages) {
  const html = readFileSync(page, "utf8");
  // A srcset holds a comma-separated list of "url width" candidates.
  const refs = [...html.matchAll(/(href|src|srcset)="([^"]+)"/g)].flatMap(([, attr, value]) =>
    attr === "srcset" ? value.split(",").map((c) => c.trim().split(/\s+/)[0]) : [value],
  );
  for (const ref of refs) {
    if (/^(https?:|mailto:|data:|#)/.test(ref)) continue;
    const [path] = ref.split(/[?#]/);
    let target;
    if (path.startsWith("/")) {
      if (!path.startsWith(base)) {
        broken.push(`${page}: ${ref} (outside base ${base})`);
        continue;
      }
      target = join(root, path.slice(base.length));
    } else {
      target = join(dirname(page), path);
    }
    const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, "index.html")));
    if (!ok) broken.push(`${page}: ${ref}`);
  }
}

if (broken.length) {
  console.error(`Broken internal links (${broken.length}):\n` + broken.join("\n"));
  process.exit(1);
}
console.log(`Checked ${pages.length} pages: no broken internal links.`);
