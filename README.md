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
| `src/lib/offer.ts` | The AI Engineering Assurance Audit on `/ai-assurance/`: its starting price (£4,500 plus VAT), its base scope (`AUDIT_SCOPE`: up to 1 repository and 5 working days, owner decision 23 Dec 2026; more is priced on request), the "What the base price covers and what it does not" text (`AUDIT_LIMITS`) and the link to the sample report. The home page (hero link and a section after the services) and `/services/` link to it, with the price read from this file. Also the pages that show the audit as "A fixed-price place to start" (`AUDIT_START`: the Engineering intelligence, AI Software Factory and Evaluation and observability service pages, and the EIP and Factory work pages) and the three ways to buy EIP (`EIP_OPTIONS`; prices on request except the audit). Also the AI readiness review (`READINESS_OFFER`), the no-code first step on `/ai-readiness/`, shown with "Price on request" and "About 2 to 3 working days, plus a call" (owner decisions, 23 Dec 2026) and linked from the footer, `/services/`, `/sectors/` each sector page and the home page hero. Also the example starting prices on the home page (`EXAMPLE_PRICES`, W17): pilot, production delivery and managed service, all plus VAT, the audit's own price from `priceLine()`, and the readiness review with "Price on request" from `READINESS_OFFER`, the same as `/ai-readiness/` (owner decision, 23 Dec 2026). The figures are proposals from an internal planning record; set `show` to false to take the section off the home page |
| `src/lib/forms.ts` | The contact form: the public Web3Forms key, the reply-time promise shown on `/contact/` and `/contact/thanks/` ("We reply within 2 working days", set by the owner on 23 Dec 2026), and the enquiry source. The form's hidden field `enquiry_source` and its email subject ("Enquiry from /ai-assurance/ (ai-assurance)") carry the `?from=` tag of the contact link and the page on this site the visitor came from (`document.referrer`, same site only), cleaned to a path and a short tag of letters, digits and hyphens. No cookie or tracking script. Main calls to action link `/contact/?from=<page>` through `contactFrom()` in `src/lib/url.ts`; the closing band tags itself with its page |
| `src/lib/training-domains.ts` | The 12 AI domains in "Training by AI domain" on `/training/` (owner request, 25 Dec 2026), in the owner's order, each with a one-line explanation, a status (`taught`, `partly` or `preparation`) and the public lessons that teach it. A domain with no published lessons shows "In preparation" and no link. When a new course's first lessons are public, add them to its domain, change the status, and add the repository to `PUBLIC_REPOS` in `tests/e2e/training-domains.spec.mjs`, which checks the order, the shape and that every link goes to a public course repository |
| `src/lib/solutions.ts` | The six solution areas on the home page (business automation, AI customer service, enterprise knowledge AI, AI software engineering, governance and assurance, corporate AI training), each with one sentence and a link to the closest existing page |
| `src/pages/index.astro` | The home page. The hero keeps the rotating technology orbit (`src/components/TechOrbit.astro`, unchanged by owner decision, 23 Dec 2026; `tests/e2e/home-journeys.spec.mjs` guards its files) beside the line "Turn AI into measurable business results" and two journeys: the audit (`/ai-assurance/`) and the AI readiness review (`/ai-readiness/`). Below 48rem the two notes under the journey buttons are left out and the hero spacing is tighter, so the top of the orbit shows on the first screen of a 360 × 800 phone (owner decision, 23 Dec 2026; the audit price is still in the example prices and on `/ai-assurance/`). Then the steps, the six solution areas, the example prices, and the other sections; the interest demo and Homer AI sit lower, before training |
| `src/components/AuditStart.astro` | The audit block, with the price from `src/lib/offer.ts`, used by the sector pages and the pages in `AUDIT_START`. On the sector pages it shows two ways to start: the audit (for teams with code) and the AI readiness review (`src/components/ReadinessStart.astro`, for teams without). The audit's terms live once, in its `terms` list, and both layouts read them. A page passes either `options` (the ways to buy a service) or `readiness` (the two ways to start), never both; the build stops if both are given |
| `src/pages/ai-readiness.astro` | `/ai-readiness/`: the AI readiness review, a short review of one process or one supplier's AI tool, built on the Map, Validate, Automate, Measure steps from the home page. Its calls to action go to `/contact/?from=ai-readiness` |
| `src/lib/sample-audit.ts` | All the text of the sample audit report (`/ai-assurance/sample-report/`, built by `src/pages/ai-assurance/sample-report.astro`) and of its PDF |
| `src/lib/sectors.ts` | All the text of `/sectors/` and the five sector pages (councils and public bodies, solicitors and law firms, hotels and hospitality, engineering teams, and banks, payments and savings; the last also has an optional `proof` section of our own work, with Eunomia's maturity line read from `src/lib/content.ts`), built by `src/pages/sectors/`. The pages show the audit price from `src/lib/offer.ts`, link `/ai-assurance/` and the sample report, show the AI readiness review beside the audit (each sector's `readiness` line), and are linked from the header menu and the footer |
| `src/pages/trust.astro` | `/trust/`, the trust and security page: where client code stays, who sees what, what is kept, the outside services that handle personal data (Azure Static Web Apps, Web3Forms, Zoho Mail, Google (Gmail)) and the contracting company. Every line comes from the privacy page, the audit and EIP pages, the HQ website plan or facts the owner confirmed (23 Dec 2026); it makes no insurance or certification claims. Linked from the footer and the privacy page |
| `public/downloads/` | The sample audit PDF, generated and committed (see below) |
| `src/content/insights/` | Articles in Markdown |
| `src/components/` | Header, footer, logo, the trace and other shared pieces |
| `src/styles/site.css` | Global styles, built from `--ic-*` tokens only |
| `brand/` | Logo sources; `npm run brand` generates `public/brand/` from them |
| `vendor/` | The design-token package, packed from IcodeNet/icode-design-tokens |

## Rules

- Colours, type and spacing come from `@icodenet/icode-design-tokens`. `tests/tokens-only.test.mjs` fails on raw colours or px/rem lengths in site CSS.
- Every page passes axe (no serious or critical issues) at 360 px and 1280 px, in dark and light, with no sideways scrolling at 360 px.
- The site works without JavaScript. Without it the contact form still posts to Web3Forms, with no enquiry source.

## Sample audit report and PDF

The report is the audit of iCode's own AI Software Factory. Its text is in one file, `src/lib/sample-audit.ts`; the page `/ai-assurance/sample-report/` and the PDF both read it. When the text changes, rebuild the PDF and commit it with the text:

```sh
npm run build        # builds the page
npm run build:pdf    # scripts/build-report-pdf.mjs: prints the built page to public/downloads/icode-sample-audit-software-factory.pdf
```

The PDF is text-based and tagged, A4, light theme, with the logo and page numbers. The print rules (no navigation or footer, links written out as text) are at the end of `src/styles/site.css`. `build:pdf` needs the Playwright Chromium (or `CHROME_PATH`) and a prior `npm run build`. The PDF is printed in TrueType fonts (Liberation Sans, with Arial and DejaVu Sans as fallbacks) so every character stays searchable; a test reads the text back with `pdftotext`. Only the text in `src/lib/sample-audit.ts` is published, and the page promises no material that is not public.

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
