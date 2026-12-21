// Builds public/downloads/icode-sample-audit-software-factory.pdf from the built page.
//
//   npm run build && npm run build:pdf
//
// It serves dist/ on a local port, opens /ai-assurance/sample-report/ in
// Chromium (through Playwright) in print mode with the light theme, and saves
// a tagged, text-based A4 PDF with the page numbers in the footer. Commit the
// PDF. Set CHROME_PATH to use an installed Chrome instead of Playwright's.
import { createServer } from "node:http";
import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { join, extname, normalize } from "node:path";
import { chromium } from "@playwright/test";

const DIST = "dist";
// SITE_BASE is the base path the site was built with (see astro.config.mjs).
const SITE_BASE = (process.env.SITE_BASE ?? "/").replace(/\/?$/, "/");
// Fonts with TrueType outlines. Chromium writes these into the PDF with a full
// character-to-text map, so every character (such as "+" and ")") can be
// copied and searched. OpenType (CFF) fonts such as the system Inter come out
// as Type 3 fonts, which some PDF readers cannot map back to text.
const PRINT_FONTS = '"Liberation Sans", Arimo, Arial, Helvetica, "DejaVu Sans", sans-serif';
const PAGE = `${SITE_BASE}ai-assurance/sample-report/`;
const OUT = "public/downloads/icode-sample-audit-software-factory.pdf";
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".woff": "font/woff", ".json": "application/json" };

await stat(join(DIST, "ai-assurance/sample-report/index.html")).catch(() => {
  console.error(`Missing ${DIST}/ai-assurance/sample-report/index.html: run "npm run build" first.`);
  process.exit(1);
});

const tokens = JSON.parse(await readFile("node_modules/@icodenet/icode-design-tokens/dist/tokens.json", "utf8"));
const light = tokens.themes.light.color;
const font = PRINT_FONTS;

const server = createServer(async (req, res) => {
  try {
    // Look at the trailing slash before normalising: on Windows normalize()
    // turns "/" into "\\". Then drop the site base path to find the file.
    let pathname = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (pathname.startsWith(SITE_BASE)) pathname = "/" + pathname.slice(SITE_BASE.length);
    if (pathname.endsWith("/")) pathname += "index.html";
    const path = normalize(pathname).replace(/^(\.\.[/\\])+/, "");
    const data = await readFile(join(DIST, path));
    res.writeHead(200, { "Content-Type": TYPES[extname(path)] ?? "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404).end("Not found");
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
try {
  const context = await browser.newContext({ colorScheme: "light", reducedMotion: "reduce", viewport: { width: 794, height: 1123 } });
  await context.addInitScript(() => localStorage.setItem("icode-theme", "light"));
  const page = await context.newPage();
  await page.goto(origin + PAGE, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print", colorScheme: "light", reducedMotion: "reduce" });
  await page.addStyleTag({ content: `:root { --ic-font-ui: ${PRINT_FONTS}; --ic-font-display: ${PRINT_FONTS}; }` });
  await page.evaluate(() => document.fonts.ready);
  const footer = `<div style="width:100%;font-family:${font.replaceAll('"', "'")};font-size:8px;color:${light.soft};padding:0 16mm;display:flex;justify-content:space-between">
    <span>iCode.net Limited · Sample audit: the AI Software Factory</span>
    <span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`;
  const pdf = await page.pdf({
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    tagged: true,
    outline: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: footer,
  });
  await mkdir("public/downloads", { recursive: true });
  await writeFile(OUT, pdf);
  console.log(`Wrote ${OUT} (${Math.round(pdf.length / 1024)} KB)`);
} finally {
  await browser.close();
  server.close();
}
