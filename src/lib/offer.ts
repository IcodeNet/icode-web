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
