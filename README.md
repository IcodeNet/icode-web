# icode-web

The iCode.net Limited website: a static Astro site styled only with the iCode design tokens.

## Run

Prerequisites: Node.js 22.12 or later.

```sh
npm ci
npm run dev       # http://localhost:4321
npm run build     # writes dist/
npm test          # tokens-only check, build, link check, Playwright and axe
```

`npm test` needs Chromium for Playwright: run `npx playwright install chromium` once, or set `CHROME_PATH` to an installed Chrome.

## Structure

| Path | What it holds |
|---|---|
| `src/pages/` | One file per route; services, work and insights pages are generated |
| `src/lib/content.ts` | Levels, services, engagement steps, case studies and clients |
| `src/content/insights/` | Articles in Markdown |
| `src/components/` | Header, footer, logo, the trace and other shared pieces |
| `src/styles/site.css` | Global styles, built from `--ic-*` tokens only |
| `brand/` | Logo sources; `npm run brand` generates `public/brand/` from them |
| `vendor/` | The design-token package, packed from IcodeNet/icode-design-tokens |

## Rules

- Colours, type and spacing come from `@icodenet/icode-design-tokens`. `tests/tokens-only.test.mjs` fails on raw colours or px/rem lengths in site CSS.
- Every page passes axe (no serious or critical issues) at 360 px and 1280 px, in dark and light, with no sideways scrolling at 360 px.
- The site works without JavaScript. The only scripts are the theme preference and its control.

## Base path

`SITE_BASE` sets the base path (default `/`). For a GitHub Pages project URL use `SITE_BASE=/icode-web/`; `SITE_URL` sets the absolute site URL for canonical links and social cards.

## Deploy

`.github/workflows/deploy-pages.yml` deploys to GitHub Pages and runs only by hand.

## Brand

The logo is the Graph i mark: three linked nodes stacked into an i. To change it, replace `brand/mark-dark.svg`, `brand/mark-light.svg` and `brand/mark-favicon.svg`, then run `npm run brand` (set `CHROME_PATH` if Playwright's Chromium is not installed).
