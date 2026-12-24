import { liveHref } from "./live-href";

/**
 * Hand-written link sentences for sell pages, keyed by the page they appear on.
 *
 * Template, brand and comparison pages are rendered from data, and none of that
 * data can carry a link, so the only internal links in their body copy were the
 * generated ones (hub template, neighbouring brands, related cards). These are
 * the ones a person would write: a hand-off to the page that owns a query, or a
 * pointer to the closer template, placed under the intro where a reader decides.
 *
 * Each entry is one short paragraph. Mark the link as `{link:/path|anchor}`;
 * it renders through CitedText (components/Sources.tsx), which also accepts
 * `{cite:…}` markers.
 *
 * Rules, because these are sell pages:
 *  - link to other sell pages (templates, brands, examples) only — never to
 *    /receipt-help/* or a definition post;
 *  - no links to /create, which has more than it needs;
 *  - state nothing about a brand that is not already true of our template or
 *    common knowledge about the company.
 *
 * Adding or changing an entry changes that page's visible content, so it also
 * moves the page's sitemap date (LINKS_NOV16_UPDATED in lib/content-dates.ts
 * reads this map). A later batch should get its own constant there.
 */
export const CONTEXT_LINKS: Readonly<Record<string, readonly string[]>> = {
  // "walmart receipt generator" → /brands/walmart (ranks 6.5, 2026-11-13).
  "/templates/retail-store": [
    "Rebuilding a supercenter receipt? The {link:/brands/walmart|Walmart receipt generator} opens with a Walmart-style layout, items and tax already filled in.",
    "For a Target-style layout with item numbers and tax flags, use the {link:/brands/target|Target receipt maker}.",
  ],
  "/templates/grocery-store": [
    "Did the grocery run happen at Walmart? Start from the {link:/brands/walmart|Walmart receipt generator}, which already has the store fields and a grocery-and-household basket in place.",
  ],
  "/brands/target": [
    "Bought it at Walmart instead? Use the {link:/brands/walmart|Walmart receipt generator}.",
  ],
  "/compare/receiptbaker": [
    "Both tools have store templates. Ours open in the builder already filled in: see the {link:/brands/walmart|Walmart receipt generator} for an example.",
    "Comparing other receipt makers? See {link:/compare/makereceipt|Makecepeit vs MakeReceipt} and {link:/compare/receiptfaker|Makecepeit vs ReceiptFaker}.",
  ],

  // "restaurant receipt" → /templates/restaurant (ranks 27.2).
  "/brands/mcdonalds": [
    "Need a receipt for a sit-down meal with a server, a table number and a tip line rather than a counter order? Start from the {link:/templates/restaurant|restaurant receipt} template.",
  ],
  "/templates/fast-food-receipt": [
    "Table service with a server and a tip line? Use the {link:/templates/restaurant|restaurant receipt} template instead.",
  ],
  "/templates/catering-receipt": [
    "Serving the meal at your own tables rather than catering an event? The {link:/templates/restaurant|restaurant receipt} template has the server, table and tip lines.",
  ],

  // 2026-11-25: hand-offs to the brand pages that own "walgreens receipt
  // template" (10.2) and "little caesars receipt generator". Their own batch
  // date in lib/content-dates.ts (KEYWORDS_NOV25).
  "/templates/pharmacy": [
    "Need the Walgreens layout, with the register and store line and the myWalgreens savings lines? Start from the {link:/brands/walgreens|Walgreens receipt template}.",
  ],

  // "pharmacy receipt" → /templates/pharmacy (ranks 11.2).
  "/templates/medical-receipt": [
    "Paying for over-the-counter medicine rather than a visit? Use the {link:/templates/pharmacy|pharmacy receipt} template.",
  ],

  // "gas receipts" → /templates/gas-station (ranks 25.5).
  "/templates/car-rental-receipt": [
    "Refuelled before returning the car? Keep the fill-up off the rental receipt and make {link:/templates/gas-station|gas receipts} for it instead, with gallons, price per gallon and pump number.",
  ],
  "/templates/fuel-bill": [
    "For U.S.-style {link:/templates/gas-station|gas receipts} in gallons and dollars, with a pump number and price per gallon, use the gas station template.",
  ],

  // "store receipt" → /templates/retail-store: the related-template line the
  // task asked for on the three specialist store templates.
  "/templates/clothing-store-receipt": [
    "Need a general store receipt? Use the {link:/templates/retail-store|retail store receipt} template.",
  ],
  "/templates/electronics-store-receipt": [
    "Need a general store receipt? Use the {link:/templates/retail-store|retail store receipt} template.",
    "For a Best Buy-style layout with SKUs and a protection plan line, start from the {link:/brands/best-buy|Best Buy receipt template}.",
  ],
  "/templates/hardware-store-receipt": [
    "Need a general store receipt? Use the {link:/templates/retail-store|retail store receipt} template.",
  ],

  // Hand-offs to the sell page that owns a split query (keyword map, 2026-11-16).
  "/templates/restaurant": [
    "Ordered through Deliveroo for delivery? The {link:/brands/deliveroo|Deliveroo receipt generator} adds the delivery fee, service fee and rider tip.",
  ],
  "/templates/taxi": [
    "Riding with Uber? The {link:/brands/uber|Uber receipt generator} lays out an Uber-style trip receipt; this template is for taxis, cabs and other car services.",
    "Booked the ride with Grab in Southeast Asia? Use the {link:/brands/grab|Grab receipt generator}.",
    "Rode with DiDi in Mexico or Latin America? Use the {link:/brands/didi|DiDi receipt generator}.",
  ],

  // SEOZONE batch 2026-11-20: hand-offs between brand pages that split a query,
  // and a body link into each sell page Google has discovered but never crawled.
  "/brands/walmart": [
    "Shopped at Target instead? Use the {link:/brands/target|Target receipt generator}.",
  ],
  "/brands/uber": [
    "Ordered food instead of a ride? Use the {link:/brands/uber-eats|Uber Eats receipt generator}.",
  ],
  "/brands/uber-eats": [
    "Making a receipt for a ride, not a meal? Use the {link:/brands/uber|Uber receipt generator}.",
  ],
  "/brands/chevron": [
    "Not a Chevron station? The {link:/templates/gas-station|gas station receipt generator} works for any fuel stop.",
  ],
};

/** The link paragraphs for one page path, or an empty list. */
export function contextLinksFor(path: string): readonly string[] {
  // A sentence here exists only for its link, so it goes when the page it
  // points at does.
  return (CONTEXT_LINKS[path] ?? []).filter((line) =>
    [...line.matchAll(/\{link:([^|}]+)\|/g)].every((m) => liveHref(m[1]) === m[1])
  );
}
