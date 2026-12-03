// Checks the deployed site, not the build: every page in the live sitemap is
// fetched, and every image it uses (src, srcset, poster and og:image) must
// answer 200 with an image content type and a non-empty body. Run it after a
// deploy: `node scripts/check-live-images.mjs https://icode.net`.
// It exits 1 and lists each broken image with the page that uses it.

const base = (process.argv[2] || process.env.SITE_URL || "https://icode.net").replace(/\/$/, "");
const attempts = Number(process.env.LIVE_CHECK_ATTEMPTS || 3);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, init) {
  let last;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, { redirect: "follow", cache: "no-store", ...init });
      if (res.status < 500) return res;
      last = new Error(`HTTP ${res.status}`);
    } catch (e) {
      last = e;
    }
    await sleep(1000 * (i + 1));
  }
  throw last;
}

function pagesFrom(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

function imagesFrom(html) {
  const found = new Set();
  for (const m of html.matchAll(/<(?:img|source|video)\b[^>]*>/gi)) {
    const tag = m[0];
    for (const attr of ["src", "poster"]) {
      const v = tag.match(new RegExp(`\\s${attr}="([^"]+)"`, "i"));
      if (v && !/^data:/.test(v[1]) && !/\.(mp4|webm|vtt)(\?|$)/i.test(v[1])) found.add(v[1]);
    }
    const set = tag.match(/\ssrcset="([^"]+)"/i);
    if (set) for (const part of set[1].split(",")) {
      const u = part.trim().split(/\s+/)[0];
      if (u && !/^data:/.test(u)) found.add(u);
    }
  }
  const og = html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/i);
  if (og) found.add(og[1]);
  return [...found];
}

const sitemap = await (await get(`${base}/sitemap.xml`)).text();
// Check the deployed copy of each page, whatever host the sitemap names.
const pages = pagesFrom(sitemap).map((u) => base + new URL(u).pathname);
if (!pages.length) {
  console.error(`No pages found in ${base}/sitemap.xml`);
  process.exit(1);
}

const usedBy = new Map();
for (const page of pages) {
  const res = await get(page);
  if (res.status !== 200) {
    console.error(`Page ${page} answered ${res.status}`);
    process.exitCode = 1;
    continue;
  }
  for (const src of imagesFrom(await res.text())) {
    const abs = new URL(src, page).href;
    if (new URL(abs).origin !== new URL(base).origin) continue;
    if (!usedBy.has(abs)) usedBy.set(abs, page);
  }
}

const broken = [];
for (const [url, page] of usedBy) {
  try {
    const res = await get(url);
    const type = res.headers.get("content-type") || "";
    const size = (await res.arrayBuffer()).byteLength;
    if (res.status !== 200 || !type.startsWith("image/") || size === 0) {
      broken.push(`${url} -> ${res.status} ${type || "no type"} ${size} bytes (used on ${page})`);
    }
  } catch (e) {
    broken.push(`${url} -> ${e.message} (used on ${page})`);
  }
}

console.log(`Checked ${usedBy.size} images on ${pages.length} pages of ${base}.`);
if (broken.length) {
  console.error(`${broken.length} broken:\n${broken.join("\n")}`);
  process.exit(1);
}
