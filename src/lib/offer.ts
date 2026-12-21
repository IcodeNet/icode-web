/**
 * The AI Engineering Assurance Audit: the one fixed-price offer on /ai-assurance/.
 *
 * Owner decisions held here, so the page builds and shows nothing unconfirmed:
 *
 * TODO(owner): confirm the starting price before this goes live. While
 * `priceFrom` is null the page says "Price on request". Set it to the confirmed
 * figure, for example "£3,000" (the indicative figure in the value review of
 * 21 Dec 2026), and the page shows "From £3,000 + VAT".
 *
 * TODO(owner): approve publishing the sample audit. While `sampleAuditUrl` is
 * null the page describes the sample without naming the project it was run on,
 * and offers it on request instead of linking to it.
 */
export const AUDIT_OFFER: { priceFrom: string | null; sampleAuditUrl: string | null } = {
  priceFrom: null,
  sampleAuditUrl: null,
};

/** The price line shown on the page: the confirmed "from" price, or "Price on request". */
export const priceLine = (priceFrom: string | null = AUDIT_OFFER.priceFrom) =>
  priceFrom ? `From ${priceFrom} + VAT` : "Price on request";
