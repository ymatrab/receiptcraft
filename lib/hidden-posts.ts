/**
 * Blog posts Google is asked not to index (2026-12-13).
 *
 * From the blog audit of 2026-12-13 (docs/blog-audit-2026-12-13.md), after the
 * site-wide Google demotion of 2026-12-03. Together these 65 posts earned
 * 2,939 Google impressions and 27 clicks from 4 September to 2 December 2026,
 * and none links an outside source. The owner accepted the list on 2026-12-13.
 *
 * Same pattern as the templated receipt-help guides and the zero-impression
 * examples (lib/examples.ts): a `googlebot: noindex, follow` tag only
 * (app/blog/[slug]/page.tsx), so Bing and every other engine keep them. The
 * posts stay live, stay on /blog and look the same to visitors. They are left
 * out of the sitemap (lib/sitemap-sections.ts).
 *
 * Deleting a slug here brings that post back for Google. Do that when a post
 * has been rewritten from sources, not before.
 */
export const POSTS_HIDDEN_FROM_GOOGLE: ReadonlySet<string> = new Set([
  // "What Reddit says" round-ups that link no Reddit thread (27).
  "audit-no-receipts-reddit", "best-receipt-maker-reddit", "best-receipt-printer-reddit",
  "bpa-receipts-reddit", "cash-payment-proof-reddit", "digitize-old-receipts-reddit",
  "donation-receipts-reddit", "ebay-etsy-receipts-reddit", "expense-report-tips-reddit",
  "expensify-vs-ramp-reddit", "faded-receipt-fix-reddit", "fake-receipt-reddit",
  "freelancer-receipts-reddit", "how-long-to-keep-receipts-reddit",
  "irs-receipt-photos-reddit", "keep-every-receipt-reddit", "lost-receipt-advice-reddit",
  "mileage-tracking-reddit", "organize-receipts-reddit", "receipt-checks-at-door-reddit",
  "receipt-generator-legal-reddit", "receipt-rewards-apps-reddit", "receipt-templates-reddit",
  "rent-receipt-reddit", "return-without-receipt-reddit", "small-business-receipts-reddit",
  "uber-lyft-receipts-reddit",
  // Sprint posts on the shared "generator for …" outline, with no matching
  // template page to redirect to (6).
  "ai-receipt-generator-from-text-description", "food-truck-receipt-generator-tax-tip",
  "paid-invoice-receipt-generator-freelancers", "receipt-generator-multiple-tax-lines",
  "receipt-generator-personal-trainers", "receipt-maker-farmers-market-sellers",
  // No Google impressions in the 90 days and no outside source (32).
  "audit-without-receipts-cohan-rule", "bank-statement-as-proof-of-purchase",
  "cash-payment-receipt-services", "cash-receipt-definition", "credit-card-receipt-explained",
  "donation-receipt-requirements", "expense-receipt-policy", "freelancer-receipts",
  "gift-receipt-explained", "handwritten-receipts-valid", "home-office-deduction-receipts",
  "how-receipt-ocr-works", "how-stores-verify-receipts", "how-to-number-receipts",
  "how-to-spot-a-fake-receipt", "itemized-hotel-receipt-reimbursement",
  "itemized-receipt-guide", "meal-receipts-business-expenses",
  "organize-receipts-expense-reports", "partial-payment-receipt",
  "receipt-for-services-rendered", "receipt-organization-systems",
  "receipt-requirements-by-country", "receipt-survey-code", "receipts-ui-ux-mockups",
  "recording-receipts-bookkeeping", "return-without-receipt-policies",
  "security-deposit-receipt", "small-business-deductions-receipts",
  "switch-to-digital-receipts", "warranty-claim-without-receipt", "what-is-a-receipt-number",
  // Added 2026-12-13, after the rewrite pass. Two could not be rewritten from
  // the store's own pages because louisvuitton.com and homedepot.com refuse
  // automated reading; bring each back once someone has read those pages and
  // the post is rewritten from them. The third is a sprint post whose subject
  // what-counts-as-proof-of-purchase already covers.
  "louis-vuitton-receipt", "home-depot-lowes-receipt-reprint",
  "proof-of-purchase-receipt-generator-pdf",
  // Added 2026-12-17 (January 2027 core update prep). "25 Receipt Statistics
  // for 2026": most entries carry no figure ("surveys find large majorities")
  // and none links its source, a third is about receipt fraud, and it earned
  // 71 impressions, 1 click and 0 builder opens from Sep 4 to Dec 2. Bring it
  // back only after a rewrite where every figure links its primary source.
  "receipt-statistics",
  // Added 2026-12-17 after reviewing the last 17 posts untouched since summer.
  // Sep 3 – Dec 2: receipt-vs-ticket earned 109 impressions and 0 clicks on
  // noise queries ("recipe meaning ticket"); receipt-book-vs-digital earned 15
  // impressions and 0 clicks, and its query belongs to how-to-fill-out-a-receipt-book
  // (1,005 impressions). Both stay live for visitors.
  "receipt-vs-ticket", "receipt-book-vs-digital",
]);

export function isHiddenFromGoogle(slug: string): boolean {
  return POSTS_HIDDEN_FROM_GOOGLE.has(slug);
}
