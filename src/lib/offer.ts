/**
 * The AI Engineering Assurance Audit: the one fixed-price offer on /ai-assurance/.
 *
 * Owner decisions held here, so the page builds and shows nothing unconfirmed:
 *
 * Starting price: £4,500 plus VAT, confirmed by the owner on 21 Dec 2026. The
 * page shows "From £4,500 + VAT". Set `priceFrom` to null to show "Price on
 * request" instead.
 *
 * TODO(owner): approve publishing the sample audit. While `sampleAuditUrl` is
 * null the page describes the sample without naming the project it was run on,
 * and offers it on request instead of linking to it.
 */
export const AUDIT_OFFER: { priceFrom: string | null; sampleAuditUrl: string | null } = {
  priceFrom: "£4,500",
  sampleAuditUrl: null,
};

/** The price line shown on the page: the confirmed "from" price, or "Price on request". */
export const priceLine = (priceFrom: string | null = AUDIT_OFFER.priceFrom) =>
  priceFrom ? `From ${priceFrom} + VAT` : "Price on request";
