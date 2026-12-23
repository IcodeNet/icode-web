/**
 * The AI Engineering Assurance Audit: the one fixed-price offer on /ai-assurance/.
 *
 * Owner decisions held here, so the page builds and shows nothing unconfirmed:
 *
 * Starting price: £4,500 plus VAT, confirmed by the owner on 21 Dec 2026. The
 * page shows "From £4,500 + VAT". Set `priceFrom` to null to show "Price on
 * request" instead.
 *
 * Sample audit: the report on iCode's own AI Software Factory, published at
 * `sampleAuditUrl`. Its text is in src/lib/sample-audit.ts.
 */
export const AUDIT_OFFER: { priceFrom: string | null; sampleAuditUrl: string } = {
  priceFrom: "£4,500",
  sampleAuditUrl: "/ai-assurance/sample-report/",
};

/** The price line shown on the page: the confirmed "from" price, or "Price on request". */
export const priceLine = (priceFrom: string | null = AUDIT_OFFER.priceFrom) =>
  priceFrom ? `From ${priceFrom} + VAT` : "Price on request";

/**
 * What the audit's base price covers. Owner decision, 23 Dec 2026 (HQ website
 * plan, decision D2): the £4,500 covers up to 1 repository and 5 working days
 * of the team's work. More repositories or days are priced on request.
 */
export const AUDIT_SCOPE = { repositories: 1, workingDays: 5 };

/** "Up to 1 repository and 5 working days", built from AUDIT_SCOPE. */
export const scopeLine = ({ repositories, workingDays } = AUDIT_SCOPE) =>
  `Up to ${repositories} ${repositories === 1 ? "repository" : "repositories"} and ${workingDays} working ${workingDays === 1 ? "day" : "days"}`;

/**
 * "What the base price covers and what it does not", on /ai-assurance/. The
 * limits match the sample report's own (src/lib/sample-audit.ts, `limits`) and
 * the HQ website plan, change W5.
 */
export const AUDIT_LIMITS = {
  covers:
    "of our team's work: agreeing the scope, running the checks, reading every finding ourselves, the report, the prioritised fix list and the findings call.",
  notIntro: "The audit is not:",
  isNot: [
    "A penetration test. We read your code and its settings; we do not run your system, attack it or try to get past its controls.",
    "An ISO audit. We do not check or certify you against an ISO standard (the international standards for how an organisation is run, such as ISO/IEC 27001 for information security).",
    "A legal compliance review. We do not tell you whether you meet the law, such as data protection law. Your legal advisers do that.",
    "A guarantee. The report says what our checks found. It cannot promise that nothing else is wrong.",
    "A full scan of the third-party packages your code uses. We report their known weaknesses only as GitHub's own alerts (Dependabot) show them, and we do not check their licences.",
  ],
  independence:
    "We audit code we did not write, so we have no work of our own to defend in the report. If any of it is ours, we tell you before work starts and say so in the report. Our sample report is different: it checks our own code, and says so.",
  more: "More repositories or more days: price on request. We agree the scope in writing before any work starts.",
};

/** One way to buy a service. `audit: true` shows the audit's price; every other option shows "Price on request". */
export interface BuyOption {
  title: string;
  text: string;
  audit?: boolean;
}

/**
 * The three ways to buy Engineering intelligence (EIP), shown on its service
 * page. Owner decision, 20 Dec 2026: consulting first, with support sold
 * alongside; the website shows the options, and prices are on request except
 * the audit's.
 */
export const EIP_OPTIONS: { heading: string; intro: string; items: BuyOption[] } = {
  heading: "Three ways to work with us",
  intro: "Start with any one of them. Each is scoped in writing before work begins.",
  items: [
    {
      title: "Setup and rollout",
      text: "We install EIP across your repositories, write your organisation's policy (the house rules your code is checked against), set the merge rules and hand over to your team.",
    },
    {
      title: "A fixed-price review of one of your repositories",
      text: "The AI Engineering Assurance Audit: we run the checks on your code, read every finding ourselves and give you a report and a prioritised fix list.",
      audit: true,
    },
    {
      title: "Support alongside",
      text: "A named contact while your team runs EIP: help with upgrades and with questions about findings.",
    },
  ],
};

/**
 * The pages that show the audit as "A fixed-price place to start", keyed by
 * route, with the line that says why it fits that page. Built by
 * src/components/AuditStart.astro.
 */
export const AUDIT_START: Record<string, string> = {
  "/services/engineering-intelligence/":
    "The audit runs the same checks, once, on one of your repositories (more are priced on request), so you see what EIP finds in your own code before you decide on a rollout.",
  "/services/ai-software-factory/":
    "Before you let AI agents prepare changes in your repositories, the audit shows how the code is governed today and what to fix first.",
  "/services/evaluation-and-observability/":
    "If you already run an AI feature, the audit checks the code behind it: who reviews changes, how it handles text it is given, and secrets left in the code.",
  "/work/engineering-intelligence-platform/":
    "The audit uses the same checks once on one of your repositories (more are priced on request), with a plain-English report. It is a low-risk way to see what this platform finds in your code.",
  "/work/ai-software-factory/":
    "The sample audit report is a check of this factory's own code. The audit runs the same checks on yours.",
};

/**
 * The AI readiness review: the second way to start, for buyers who have no
 * software of their own for the audit to check. Shown on /ai-readiness/ and
 * beside the audit on the sector pages and the services index.
 *
 * Owner decision, 23 Dec 2026 (HQ plan decision D2, option b): the review is
 * shown with "Price on request" and no price figure. Do not add one here
 * unless the owner sets it.
 */
export const READINESS_OFFER = {
  title: "AI readiness review",
  url: "/ai-readiness/",
  /** The contact link, tagged so an enquiry shows which page it came from. */
  contactHref: "/contact/?from=ai-readiness",
  priceLine: "Price on request",
  whatYouGet:
    "A short written review of one process or one supplier's AI tool: its risks, the steps that are safe to automate and what to measure, with a call to go through it.",
  whoFor: "Teams with no software of their own to check, or weighing up an AI tool a supplier offers them.",
  /** Set by Byron, 23 Dec 2026. */
  howLong: "About 2 to 3 working days, plus a call to go through the findings.",
} as const;

/** One example starting price on the home page. `audit: true` shows the audit's own price from priceLine(). */
export interface ExamplePrice {
  title: string;
  /** The example figure, without "+ VAT", which examplePriceLine() adds. Ignored when `audit` is true. */
  price?: string;
  /** One plain-English sentence on what it is. */
  text: string;
  /** The closest page on the site, or null when there is none. */
  href: string | null;
  linkText?: string;
  audit?: boolean;
  /** Show READINESS_OFFER.priceLine ("Price on request") instead of a figure. */
  onRequest?: boolean;
}

/**
 * Example starting prices on the home page (W17, 23 Dec 2026). They come from
 * an internal planning record: proposals, not yet tested with buyers. Set
 * `show` to false to take the whole section off the home page, or change a
 * figure here and it changes everywhere it is shown.
 *
 * The AI readiness review has no figure: like /ai-readiness/, it shows
 * READINESS_OFFER.priceLine, "Price on request" (owner decision, 23 Dec 2026).
 * Items with `onRequest: true` show that line and no "+ VAT".
 */
export const EXAMPLE_PRICES: { show: boolean; items: ExamplePrice[] } = {
  show: true,
  items: [
    {
      title: READINESS_OFFER.title,
      onRequest: true,
      text: "A short written review of one process: what is safe to automate, the risks and what to measure.",
      href: READINESS_OFFER.url,
      linkText: "About the AI readiness review",
    },
    {
      title: "Pilot",
      price: "£8,000–£20,000",
      text: "A pilot is a small first version, built on your real data and used by a few of your people for a set number of weeks, to prove it works before you commit more.",
      href: null,
    },
    {
      title: "Production delivery",
      price: "From £25,000",
      text: "The full build, made secure, tested and monitored, so your whole team can rely on it every day.",
      href: null,
    },
    {
      title: "Managed service",
      price: "From £2,000 a month",
      text: "A managed service means our team runs, watches and improves what we built for you, for a monthly fee.",
      href: null,
    },
    {
      title: "AI Engineering Assurance Audit",
      text: "A fixed-price review, in about a week, of how your team builds software with AI, with a written report and a list of fixes.",
      href: "/ai-assurance/",
      linkText: "About the AI Engineering Assurance Audit",
      audit: true,
    },
  ],
};

/** The price shown for one example: the audit's own price line, "Price on request", or the example figure plus VAT. */
export const examplePriceLine = (item: ExamplePrice) =>
  item.audit ? priceLine() : item.onRequest ? READINESS_OFFER.priceLine : `${item.price} + VAT`;
