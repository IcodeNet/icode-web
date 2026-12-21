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
| `src/lib/offer.ts` | The AI Engineering Assurance Audit on `/ai-assurance/`: its starting price (£4,500 plus VAT) and the sample-report link, which stays empty until the owner approves publishing it. The home page (hero link and a section after the services) and `/services/` link to it, with the price read from this file |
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

`SITE_BASE` sets the base path (default `/`). `SITE_URL` sets the absolute site URL for canonical links and social cards.

## Deploy

The site is https://icode.net, hosted on Azure Static Web Apps (Free tier; the app's own address is https://blue-river-060c72f03.6.azurestaticapps.net). `.github/workflows/deploy-swa.yml` builds the site from `main` and uploads `dist/`. It runs only when started by hand; merging to `main` does not deploy.

### Deploy by hand

From a terminal signed in to `gh`:

```sh
gh workflow run deploy-swa.yml --repo IcodeNet/icode-web --ref main
sleep 5
gh run watch --repo IcodeNet/icode-web "$(gh run list --repo IcodeNet/icode-web --workflow deploy-swa.yml --limit 1 --json databaseId --jq '.[0].databaseId')"
```

The first command starts the deploy; the last follows it until it finishes (the short wait lets GitHub register the new run). From the browser: Actions → Deploy to Azure Static Web Apps → Run workflow → `main`.

Until the deployment token exists, the workflow builds the site and stops before deploying.

One-time setup (owner):
1. In the Azure portal, create a Static Web App: plan **Free**, deployment source **Other**. The Free tier has no running cost.
2. Copy its deployment token (Overview → Manage deployment token).
3. In this repository: Settings → Secrets and variables → Actions → New repository secret `AZURE_STATIC_WEB_APPS_API_TOKEN`.
4. Add the custom domain in the Static Web App. The deploy workflow builds with `SITE_URL` set to https://icode.net, so canonical links, the sitemap and social cards use that address.

`public/staticwebapp.config.json` sets security headers, caching for hashed assets and the 404 page.

## Brand

The logo is the Graph i mark: three linked nodes stacked into an i. To change it, replace `brand/mark-dark.svg`, `brand/mark-light.svg` and `brand/mark-favicon.svg`, then run `npm run brand` (set `CHROME_PATH` if Playwright's Chromium is not installed).
