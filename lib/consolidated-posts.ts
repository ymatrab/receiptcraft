import { isRemovedPost } from "./removed-posts";

/**
 * Blog posts folded into the page that should own their query.
 *
 * The August 2026 sprint published several posts against variants of the same
 * intent, and the content ledger flagged the overlap at the time ("overlaps
 * #13/#16"). Search Console for 1–30 Aug 2026 shows what it cost: seven posts
 * covering roughly 8,900 searches a month between them returned
 *
 *   902 impressions and 2 clicks
 *
 * with the head terms going to /create and the homepage, which sat at position
 * 88–90 apiece because the signal was split eight ways. Three of the posts hold
 * good positions on nothing at all — receipt-maker-free ranks 6th and takes six
 * impressions a month.
 *
 * Consolidating passes their links and topical signal to one owner instead of
 * splitting it. Redirects are permanent (301).
 *
 * These are entries in a map, not deletions: the Sanity documents are untouched
 * and still hold their bodies and images, so reversing a call here is deleting
 * a line. Removing the line restores the post everywhere, because every blog
 * surface reads the same two query helpers.
 *
 * What is deliberately NOT here:
 *
 *  - how-to-make-a-receipt — kept as the canonical how-to. Informational intent
 *    a guide can legitimately own, and the strongest of that group.
 *  - how-to-make-a-receipt-of-payment — a genuinely distinct sub-intent
 *    ("receipt of payment" is its own query with its own volume), not a
 *    rephrasing of the one above.
 *  - best-free-receipt-generator — comparison intent, hub /alternatives. It
 *    takes 543 impressions, the most of the group, and outranks /create for
 *    "receipt maker" (67.8 vs 88.9). That ranking is incidental to what the
 *    page is for; folding a roundup into a tool page would lose the comparison
 *    intent rather than consolidate it.
 */
export const CONSOLIDATED_POSTS: ReadonlyMap<string, string> = new Map([
  // Commercial duplicates of the builder. /create owns "receipt maker" and
  // "create a receipt" as of 2026-09-01.
  ["create-a-receipt", "/create"],
  ["receipt-maker-free", "/create"],
  ["receipt-generator-free", "/create"],
  ["online-receipt-maker", "/create"],
  // Same how-to, different phrasing. The ledger already marked these as
  // overlapping each other.
  ["make-a-receipt", "/blog/how-to-make-a-receipt"],
  // The Amazon retrieval pair. Measured on the Semrush positions export of
  // 2026-09-09: four queries worth 3,220 searches a month where both pages
  // rank, and the guide wins every head-to-head.
  //
  //                                        help   blog
  //   how to get a receipt from amazon       52     61   (1,900/mo)
  //   how do i get a receipt from amazon     39     45   (1,000/mo)
  //   how to get receipts from amazon        50     60   (  210/mo)
  //   where to find amazon receipt           35      -   (  110/mo)
  //
  // Worth being clear about what this does and does not buy. These are
  // retrieval queries — someone wants their own Amazon receipt, which we cannot
  // give them — so consolidating earns no revenue. It is here because two of
  // our pages were splitting one signal for free, not because the traffic
  // converts. The guide is the right owner: it answers with Amazon's own
  // invoice route, which is what the searcher actually needs.
  ["amazon-receipt-download", "/receipt-help/amazon-receipt-copy"],
  // A blog duplicate of a brand sell page. Search Console, 2026-11-16:
  // /brands/home-depot ranks 7.5 for "home depot receipt generator" (165
  // impressions) while this post takes 20 at 22.3 for the same query. The
  // owner allowed this one 301 on 2026-11-16 as an explicit exception to the
  // no-merge ruling for our own pages — do not read it as precedent. The post's
  // body was not merged into the brand page; nothing in it was verified as
  // unique enough to move.
  ["home-depot-receipt-generator", "/brands/home-depot"],
  // The four Walmart sprint posts. Search Console, Oct 28–Nov 24 2026: between
  // them 2,382 impressions and 15 clicks, almost all on "walmart receipt
  // generator / maker / template", against 2,853 impressions and 143 clicks for
  // /brands/walmart on the same searches. None of the 18 visitors who landed
  // on them bought; /brands/walmart sold 5 from 152. A live Google check on
  // 2026-11-27 showed the "printable" post at #3 for "walmart receipt
  // generator" and the brand page outside the top 20, so the split was costing
  // the page that sells its place.
  //
  // Retitling was tried first (Sanity patch of 2026-11-17 gave each a
  // different subject); Google still showed them, under their old titles, for
  // the brand page's searches. The owner approved these four 301s on
  // 2026-11-27. Like the Home Depot line above, that approval covers these
  // slugs only. /blog/cvs-pharmacy-receipt and /blog/stockx-receipt were
  // looked at the same day and left live: their searches are the bare brand
  // name ("cvs receipts", "stockx receipt"), not the generator searches.
  // (The CVS post was sent to its store guide on 2026-12-13, see the last
  // group below. That is a different reason, and the StockX post is still live.)
  ["walmart-receipt-generator", "/brands/walmart"],
  ["walmart-receipt-maker", "/brands/walmart"],
  ["walmart-receipt-template", "/brands/walmart"],
  ["printable-walmart-receipt-generator", "/brands/walmart"],
  // Two sprint posts that carry their template's own keyword in the title and
  // take most of the impressions on its search. Search Console, Oct 28–Nov 24
  // 2026, position on the shared search:
  //
  //                                    post            template
  //   cash receipt generator           p32 (97 impr)   p85 (25 impr)
  //   donation receipt generator       p13 (56 impr)   p38 (46 impr)
  //
  // Neither post brought one visitor in Oct 25–Nov 25; the cash template had
  // two and sold one. A live Google check on 2026-11-28 found no blog article
  // on page one for any template search, so a post cannot win these and a
  // template can. The owner approved these two 301s on 2026-11-28, for these
  // slugs only.
  //
  // Looked at the same day and left live: itemized-receipt-template (ranks for
  // "what is an itemized receipt", and the template is already ahead of it on
  // the maker searches), oil-change-receipt (an explainer at p2 for "oil
  // change receipts", edited 2026-11-25) and 501c3-donation-receipt-template
  // (the tax-requirement searches, a different subject).
  ["cash-receipt-generator", "/templates/cash-receipt"],
  ["free-donation-receipt-template", "/templates/donation-receipt"],
  // The Walmart receipt-lookup pair. Both are retrieval posts: the searcher
  // wants their own Walmart receipt, which only Walmart can give. Search
  // Console, Sep 4-Dec 2 2026: walmart-receipt-lookup took 25,748 impressions
  // and 25 clicks (10,041 impressions on "walmart receipt lookup" at p9); the
  // Reddit post took none. Neither cited a source, and each linked the Walmart
  // generator four times and the builder three or four times. That is the
  // pattern the receipt-help guides were rewritten to remove after the
  // 2026-12-03 demotion, and an outside review on 2026-12-13 named this pair.
  //
  // The researched Walmart guide (lib/store-guides.ts, live 2026-12-05) answers
  // the same search from Walmart's own help pages: Purchase History, the
  // receipt lookup tool and returns. It is a real replacement, not a nearby
  // page. Prepared 2026-12-13 on the owner's go-ahead, for these two slugs only.
  ["walmart-receipt-lookup", "/receipt-help/walmart-return-policy"],
  ["walmart-receipt-lookup-reddit", "/receipt-help/walmart-return-policy"],
  // Six more store posts of the same kind, each sent to that store's
  // researched guide. Search Console, Sep 4-Dec 2 2026:
  //
  //                                 impressions  clicks  position
  //   cvs-pharmacy-receipt                8,791      24       8.6
  //   doordash-receipt                    1,667       4       8.5
  //   burger-king-receipt                 1,283       7       7.2
  //   target-receipt-lookup               1,278       5       8.5
  //   costco-receipt-copy                 1,126       3       9.2
  //   costco-receipt-copy-reddit            188       1       9.6
  //
  // 14,333 impressions and 44 clicks between them, on searches for the
  // shopper's own receipt ("cvs pharmacy receipts", "burger king receipt",
  // "can target look up receipt with credit card"). GA4, Oct 21-Dec 2: 13
  // builder opens and no checkout from all six. None cites a source, and the
  // CVS, DoorDash and Burger King posts tell the reader to recreate the
  // receipt (the CVS title says so). The brand pages for all five stores
  // linked to them under "Related reading", next to the make-a-receipt button.
  //
  // Each target is the store's guide in lib/store-guides.ts (live 2026-12-05),
  // written from the store's own help pages, and each answers the post's
  // search: CVS emailed receipts and prescription history, DoorDash's
  // Download Receipt, Burger King's Recent Orders, Target's Purchase History
  // and Guest Services lookup, Costco's two years of online receipts and the
  // membership counter. Checked live on 2026-12-13: all five guides answer
  // 200 and are open to Google. Prepared 2026-12-13 on the owner's go-ahead,
  // for these six slugs only.
  ["cvs-pharmacy-receipt", "/receipt-help/cvs-pharmacy-return-policy"],
  ["doordash-receipt", "/receipt-help/doordash-receipt-copy"],
  ["burger-king-receipt", "/receipt-help/burger-king-receipt-copy"],
  ["target-receipt-lookup", "/receipt-help/target-receipt-copy"],
  ["costco-receipt-copy", "/receipt-help/costco-lost-receipt"],
  ["costco-receipt-copy-reddit", "/receipt-help/costco-lost-receipt"],
  // The blog audit of 2026-12-13 (docs/blog-audit-2026-12-13.md): 31 posts
  // whose subject a template page already sells. Search Console, Sep 4-Dec 2
  // 2026: 1,665 impressions and 7 clicks between all 31. GA4, Oct 21-Dec 2:
  // 62 visits, 6 builder opens, no checkout.
  //
  // They were written to two outlines. The fourteen "How to make a … receipt"
  // posts from July all end on "The bottom line"; the August "… receipt
  // generator" posts all open with "What is a …?" and carry a "Makecepeit"
  // section. None cites
  // a source. After the 2026-12-03 demotion that is the scaled, templated
  // content the recovery plan asks to remove, and each one competes with the
  // template page for its own search.
  //
  // Posts with 3 or more clicks or 300 or more impressions were left live
  // (how-to-make-a-grocery-receipt, how-to-make-a-mechanic-receipt,
  // how-to-make-a-tutoring-receipt, veterinary-receipt-generator,
  // photography-receipt-generator and others). The owner accepted these 31 on
  // 2026-12-13 as an exception to the no-merge ruling, for these slugs only.
  // The July "How to make a … receipt" posts.
  ["how-to-make-a-salon-receipt", "/templates/salon"],
  ["how-to-make-a-catering-receipt", "/templates/restaurant"],
  ["how-to-make-a-gas-receipt", "/templates/gas-station"],
  ["how-to-make-a-parking-receipt", "/templates/parking"],
  ["how-to-make-a-restaurant-receipt", "/templates/restaurant"],
  ["how-to-make-a-cleaning-receipt", "/templates/cleaning-service-receipt"],
  ["how-to-make-an-auto-repair-receipt", "/templates/auto-repair"],
  ["how-to-make-a-contractor-receipt", "/templates/handyman-receipt"],
  ["how-to-make-a-daycare-receipt", "/templates/childcare-receipt"],
  ["how-to-make-a-taxi-receipt", "/templates/taxi"],
  ["how-to-make-a-hotel-receipt", "/templates/hotel"],
  // The August "… receipt generator" sprint posts.
  ["airline-ticket-receipt-generator-baggage-fees", "/templates/airline-receipt"],
  ["dental-payment-receipt-generator", "/templates/dental-receipt"],
  ["pizza-receipt-generator-delivery-fee", "/templates/restaurant"],
  ["gym-membership-receipt-generator", "/templates/gym-membership-receipt"],
  ["towing-service-receipt-generator", "/templates/towing-receipt"],
  ["dry-cleaning-receipt-generator", "/templates/cleaning-service-receipt"],
  ["car-rental-receipt-generator-mileage-fees", "/templates/car-rental-receipt"],
  ["florist-receipt-generator-custom-logo", "/templates/florist-receipt"],
  ["sales-receipt-maker-split-payment", "/templates/sales-receipt"],
  ["hardware-store-receipt-generator-itemized-materials", "/templates/hardware-store-receipt"],
  ["pet-grooming-receipt-generator", "/templates/pet-store-receipt"],
  ["coffee-shop-receipt-generator-modifiers", "/templates/coffee-shop"],
  ["pharmacy-receipt-generator-itemized-products", "/templates/pharmacy"],
  ["spa-receipt-generator-gratuity", "/templates/spa-receipt"],
  ["electronics-store-receipt-generator-sku", "/templates/retail-store"],
  ["clothing-store-receipt-generator-discount", "/templates/clothing-store-receipt"],
  // September and October template posts.
  ["business-receipt-template", "/create"],
  ["editable-home-depot-receipt-template", "/brands/home-depot"],
  ["charity-donation-receipt-template", "/templates/donation-receipt"],
  ["donation-receipt-template", "/templates/donation-receipt"],
  // 2026-12-19: two hidden posts with Google clicks, sent to the page that
  // answers the same search (docs/hidden-and-redirected-pages-2026-12-19.md).
  ["best-receipt-maker-reddit", "/create"],
  ["proof-of-purchase-receipt-generator-pdf", "/blog/prove-purchase-without-receipt"],
  // The site cleanup of 2026-12-24, approved by the owner as one plan
  // (docs/site-cleanup-plan-2026-12-23.csv): 93 articles whose useful parts were
  // written into the page they now point at. The full text stays in Sanity.
  ["expressexpense-alternative", "/alternatives"],
  ["receiptfaker-alternative", "/alternatives"],
  ["receiptmakerly-alternative", "/alternatives"],
  ["best-receipt-scanning-app-reddit", "/blog/best-receipt-scanning-apps"],
  ["as-is-bill-of-sale", "/blog/car-sale-receipt"],
  ["boat-bill-of-sale", "/blog/car-sale-receipt"],
  ["motorcycle-bill-of-sale", "/blog/car-sale-receipt"],
  ["trailer-bill-of-sale", "/blog/car-sale-receipt"],
  ["email-receipt-best-practices", "/blog/digital-receipts-guide"],
  ["email-receipt-to-yourself", "/blog/digital-receipts-guide"],
  ["how-restaurants-split-receipts", "/blog/how-split-payments-appear-on-receipt"],
  ["how-to-correct-an-issued-receipt", "/blog/how-to-make-a-receipt"],
  ["how-to-make-a-receipt-of-payment", "/blog/how-to-make-a-receipt"],
  ["how-to-make-a-receipt-online", "/blog/how-to-make-a-receipt"],
  ["how-to-write-a-receipt", "/blog/how-to-make-a-receipt"],
  ["how-to-write-a-sale-receipt", "/blog/how-to-make-a-receipt"],
  ["simple-receipt-generator", "/blog/how-to-make-a-receipt"],
  ["do-stores-keep-receipt-copies", "/blog/how-to-replace-a-lost-receipt"],
  ["purchase-order-number", "/blog/how-to-write-a-purchase-order"],
  ["purchase-order-vs-invoice", "/blog/how-to-write-a-purchase-order"],
  ["how-long-to-keep-receipts", "/blog/irs-75-dollar-receipt-rule"],
  ["receipt-for-tax-deduction", "/blog/irs-75-dollar-receipt-rule"],
  ["receipts-to-keep-for-taxes", "/blog/irs-75-dollar-receipt-rule"],
  ["scanned-receipts-irs", "/blog/irs-75-dollar-receipt-rule"],
  ["self-employed-receipt-tracking", "/blog/irs-75-dollar-receipt-rule"],
  ["business-travel-receipt-checklist", "/blog/lost-receipt-expense-report"],
  ["employee-reimbursement-rules", "/blog/lost-receipt-expense-report"],
  ["expense-report-receipts-guide", "/blog/lost-receipt-expense-report"],
  ["per-diem-vs-actual-expenses", "/blog/lost-receipt-expense-report"],
  ["mileage-reimbursement-form", "/blog/mileage-log-receipts"],
  ["what-counts-as-proof-of-purchase", "/blog/prove-purchase-without-receipt"],
  ["receipt-qr-codes-barcodes", "/blog/receipt-maker-qr-code-barcode"],
  ["duplicate-receipt-meaning", "/blog/reprint-receipt-meaning"],
  ["void-receipt-meaning", "/blog/reprint-receipt-meaning"],
  ["bpa-receipt-paper", "/blog/thermal-receipt-printers-guide"],
  ["receipt-paper-sizes", "/blog/thermal-receipt-printers-guide"],
  ["what-is-a-receipt", "/blog/types-of-receipts"],
  ["what-is-a-till-receipt", "/blog/types-of-receipts"],
  ["credit-receipt-vs-refund-receipt", "/blog/what-is-a-refund-receipt"],
  ["receipt-maker-custom-logo-no-watermark", "/create"],
  ["cash-back-receipt-meaning", "/guides/receipt-anatomy"],
  ["parts-of-a-receipt", "/guides/receipt-anatomy"],
  ["service-charge-vs-gratuity-on-receipt", "/guides/receipt-anatomy"],
  ["sku-meaning-receipt", "/guides/receipt-anatomy"],
  ["receipts-as-legal-documents", "/guides/receipt-legality"],
  ["what-is-an-official-receipt", "/guides/receipt-legality"],
  ["what-makes-a-receipt-valid", "/guides/receipt-legality"],
  ["how-to-make-a-mechanic-receipt", "/templates/auto-repair"],
  ["statement-of-account", "/templates/billing-statement"],
  ["petty-cash-receipt", "/templates/cash-receipt"],
  ["babysitting-receipt", "/templates/childcare-receipt"],
  ["credit-memo", "/templates/credit-note"],
  ["credit-note-uk", "/templates/credit-note"],
  ["501c3-donation-receipt-template", "/templates/donation-receipt"],
  ["charitable-donation-receipt-taxes", "/templates/donation-receipt"],
  ["church-donation-receipt-template", "/templates/donation-receipt"],
  ["donation-acknowledgement-letter", "/templates/donation-receipt"],
  ["goodwill-donation-receipt-template", "/templates/donation-receipt"],
  ["estimate-vs-invoice", "/templates/estimate"],
  ["how-to-write-a-quote", "/templates/estimate"],
  ["fast-food-receipt-generator-order-number", "/templates/fast-food-receipt"],
  ["how-to-make-a-grocery-receipt", "/templates/grocery-store"],
  ["cis-invoice-uk", "/templates/invoice"],
  ["commercial-invoice", "/templates/invoice"],
  ["deposit-invoice", "/templates/invoice"],
  ["final-notice-invoice-letter", "/templates/invoice"],
  ["how-to-invoice-as-a-1099-contractor", "/templates/invoice"],
  ["how-to-make-a-landscaping-invoice", "/templates/invoice"],
  ["how-to-make-an-invoice", "/templates/invoice"],
  ["how-to-make-an-itemized-invoice", "/templates/invoice"],
  ["how-to-send-an-invoice", "/templates/invoice"],
  ["invoice-number", "/templates/invoice"],
  ["invoice-payment-terms", "/templates/invoice"],
  ["packing-slip-vs-invoice", "/templates/invoice"],
  ["payment-reminder-email", "/templates/invoice"],
  ["progress-billing-invoice", "/templates/invoice"],
  ["receipt-vs-invoice", "/templates/invoice"],
  ["retainer-invoice", "/templates/invoice"],
  ["sole-trader-invoice-uk", "/templates/invoice"],
  ["what-does-an-invoice-look-like", "/templates/invoice"],
  ["itemized-receipt-template", "/templates/itemized-receipt"],
  ["oil-change-receipt", "/templates/oil-change-receipt"],
  ["loan-repayment-receipt", "/templates/payment-receipt"],
  ["zelle-cash-app-venmo-receipts", "/templates/payment-receipt"],
  ["pro-forma-invoice-vs-receipt", "/templates/proforma-invoice"],
  ["how-to-write-a-rent-receipt", "/templates/rent-receipt"],
  ["rent-receipt-for-hra", "/templates/rent-receipt"],
  ["ontario-rent-receipt", "/templates/rent-receipt-ontario"],
  ["superbill-template", "/templates/superbill"],
  ["how-to-make-a-tutoring-receipt", "/templates/tutoring-receipt"],
  ["vat-invoice-requirements-uk", "/templates/vat-receipt"],
  ["vat-receipt-explained", "/templates/vat-receipt"],
  ["veterinary-receipt-generator", "/templates/veterinary-receipt"],
]);

/** Where a consolidated post's URL should send readers, or null if it is live. */
export function consolidationTarget(slug: string): string | null {
  return CONSOLIDATED_POSTS.get(slug) ?? null;
}

/**
 * Whether a post's URL no longer shows the post: consolidated (redirects) or
 * removed (410, lib/removed-posts.ts).
 */
export function isRetiredPost(slug: string): boolean {
  return CONSOLIDATED_POSTS.has(slug) || isRemovedPost(slug);
}

/** Drop consolidated and removed posts from any list of slugs or post stubs. */
export function withoutConsolidated<T extends { slug: string }>(posts: T[]): T[] {
  return posts.filter((p) => !isRetiredPost(p.slug));
}
