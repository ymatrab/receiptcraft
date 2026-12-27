/**
 * Blog posts removed from the site (2026-12-19). Their URLs answer 410 Gone
 * (next.config.ts, app/gone), and every list, related-posts box and sitemap leaves them
 * out (withoutConsolidated and isRetiredPost in lib/consolidated-posts.ts).
 *
 * All of them were already hidden from Google (lib/hidden-posts.ts, Dec 13–17)
 * and none earned their keep anywhere else. From 3 September to 2 December
 * 2026 the 71 hidden posts together earned 38 Google clicks and 9 Bing clicks;
 * from 24 October to 18 December, 22 engaged GA4 sessions started on them,
 * with 6 builder opens, no downloads and no purchases. After the disavowed
 * spam domains, no backlink points at any of them. Analysis, page by page:
 * docs/hidden-and-redirected-pages-2026-12-19.md. The owner approved removing
 * them on 2026-12-19.
 *
 * Why remove pages Google already ignores: since the 2026-12-03 demotion
 * Googlebot crawls about a tenth as much as before, and noindexed pages still
 * take some of those visits. A 410 stops that, leaving the crawl for the
 * rewritten pages waiting to be re-read.
 *
 * The Sanity documents stay. Deleting a slug here brings the post back, so do
 * that only after a rewrite from sources.
 */
export const REMOVED_POSTS: ReadonlySet<string> = new Set([
  "audit-no-receipts-reddit", "best-receipt-printer-reddit", "bpa-receipts-reddit",
  "cash-payment-proof-reddit", "digitize-old-receipts-reddit",
  "donation-receipts-reddit", "ebay-etsy-receipts-reddit",
  "expense-report-tips-reddit", "expensify-vs-ramp-reddit",
  "faded-receipt-fix-reddit", "fake-receipt-reddit", "freelancer-receipts-reddit",
  "how-long-to-keep-receipts-reddit", "irs-receipt-photos-reddit",
  "keep-every-receipt-reddit", "lost-receipt-advice-reddit",
  "mileage-tracking-reddit", "organize-receipts-reddit",
  "receipt-checks-at-door-reddit", "receipt-generator-legal-reddit",
  "receipt-rewards-apps-reddit", "receipt-templates-reddit", "rent-receipt-reddit",
  "return-without-receipt-reddit", "small-business-receipts-reddit",
  "uber-lyft-receipts-reddit", "ai-receipt-generator-from-text-description",
  "food-truck-receipt-generator-tax-tip",
  "paid-invoice-receipt-generator-freelancers",
  "receipt-generator-multiple-tax-lines", "receipt-generator-personal-trainers",
  "receipt-maker-farmers-market-sellers", "audit-without-receipts-cohan-rule",
  "bank-statement-as-proof-of-purchase", "cash-payment-receipt-services",
  "cash-receipt-definition", "donation-receipt-requirements",
  "expense-receipt-policy", "freelancer-receipts", "gift-receipt-explained",
  "handwritten-receipts-valid", "home-office-deduction-receipts",
  "how-receipt-ocr-works", "how-stores-verify-receipts", "how-to-number-receipts",
  "how-to-spot-a-fake-receipt", "itemized-hotel-receipt-reimbursement",
  "itemized-receipt-guide", "meal-receipts-business-expenses",
  "organize-receipts-expense-reports", "partial-payment-receipt",
  "receipt-for-services-rendered", "receipt-organization-systems",
  "receipt-requirements-by-country", "receipt-survey-code",
  "receipts-ui-ux-mockups", "recording-receipts-bookkeeping",
  "return-without-receipt-policies", "security-deposit-receipt",
  "small-business-deductions-receipts", "switch-to-digital-receipts",
  "warranty-claim-without-receipt", "what-is-a-receipt-number",
  "receipt-statistics", "receipt-vs-ticket", "receipt-book-vs-digital",
  // 2026-12-24 cleanup (approved by the owner): the last three hidden posts,
  // and eleven that were risky or drew no search the site should answer.
  "are-receipts-recyclable", "credit-card-receipt-explained", "dog-bill-of-sale", "gross-receipts",
  "home-depot-lowes-receipt-reprint", "how-long-to-keep-receipts-uk", "how-to-notarize-a-bill-of-sale",
  "louis-vuitton-receipt", "money-order-receipt", "photography-receipt-generator",
  "receipt-fraud-explained", "stockx-receipt", "store-receipt-checks-rights", "uber-lyft-receipt-download",
]);

export function isRemovedPost(slug: string): boolean {
  return REMOVED_POSTS.has(slug);
}
