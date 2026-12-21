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
