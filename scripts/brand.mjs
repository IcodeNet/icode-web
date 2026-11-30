// Generates every brand asset in public/brand/ from three source files:
//   brand/mark-dark.svg     the mark for dark backgrounds (64 x 64 viewBox)
//   brand/mark-light.svg    the mark for light backgrounds (64 x 64 viewBox)
//   brand/mark-favicon.svg  a bolder cut of the mark for 16-64 px icons; it
//                           fills a 64 x 64 tile edge to edge
// To change the logo, replace those files and run `npm run brand`.
//
// Outputs: mark-dark.svg, mark-light.svg, lockup-dark.svg, lockup-light.svg,
// favicon.svg, favicon-32.png, apple-touch-icon.png (180) and social-card.png
// (1200 x 630). PNGs are rendered in Chromium through Playwright.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const tokens = JSON.parse(await readFile("node_modules/@icodenet/icode-design-tokens/dist/tokens.json", "utf8"));
const dark = tokens.themes.dark.color;
const light = tokens.themes.light.color;
const font = tokens.core.font.display.replaceAll('"', "'");
const out = "public/brand";
await mkdir(out, { recursive: true });

const inner = (svg) => svg.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
const markDark = await readFile("brand/mark-dark.svg", "utf8");
const markLight = await readFile("brand/mark-light.svg", "utf8");
const markFavicon = await readFile("brand/mark-favicon.svg", "utf8");

const lockup = (mark, ink, sub) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 64" role="img" aria-label="iCode.net">
<g>${inner(mark)}</g>
<text x="78" y="44" font-family="${font}" font-size="34" font-weight="800" fill="${ink}" letter-spacing="-0.5">iCode<tspan fill="${sub}" font-weight="600">.net</tspan></text>
</svg>
`;
// The favicon is the bold mark on the workshop glow tile, so it reads on any browser tab.
const [glowFrom, glowTo] = dark["page-bg"].match(/#[0-9a-f]{6}/gi);
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><radialGradient id="glow" cx="30%" cy="20%" r="90%"><stop offset="0" stop-color="${glowFrom}"/><stop offset=".6" stop-color="${glowTo}"/></radialGradient></defs><rect width="64" height="64" rx="14" fill="url(#glow)"/>${inner(markFavicon)}</svg>
`;

await writeFile(`${out}/mark-dark.svg`, markDark);
await writeFile(`${out}/mark-light.svg`, markLight);
await writeFile(`${out}/lockup-dark.svg`, lockup(markDark, dark.ink, dark.soft));
await writeFile(`${out}/lockup-light.svg`, lockup(markLight, light.ink, light.soft));
await writeFile(`${out}/favicon.svg`, favicon);

const svgData = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage();
async function png(path, width, height, html) {
  await page.setViewportSize({ width, height });
  await page.setContent(`<!doctype html><html><body style="margin:0">${html}</body></html>`);
  await page.screenshot({ path, omitBackground: true });
}
const icon = (size) => `<img src="${svgData(favicon)}" width="${size}" height="${size}" style="display:block">`;
await png(`${out}/favicon-32.png`, 32, 32, icon(32));
await png(`${out}/apple-touch-icon.png`, 180, 180, icon(180));
await png(
  `${out}/social-card.png`,
  1200,
  630,
  `<div style="width:1200px;height:630px;background:${dark["page-bg"]};display:flex;flex-direction:column;justify-content:center;padding:0 96px;box-sizing:border-box;font-family:${font}">
  <img src="${svgData(lockup(markDark, dark.ink, dark.soft))}" width="540" alt="">
  <p style="color:${dark.soft};font-size:40px;line-height:1.3;margin:48px 0 0;max-width:900px">AI systems that cite their sources, ask before they act and prove they work.</p>
  <p style="color:${dark.accent};font-size:28px;margin:32px 0 0;font-weight:600">icode.net</p>
</div>`,
);
await browser.close();
console.error(`Brand assets written to ${out}/`);
