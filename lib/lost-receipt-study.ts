/**
 * Lost-receipt study, published 2026-12-24 at /guides/lost-receipt-statistics.
 *
 * Every row is read off the store's own researched guide in lib/store-guides.ts,
 * where each fact carries its official source and the date it was read. When a
 * guide changes, change the row here too: every number on the page is counted
 * from this file, none is typed into the copy.
 *
 * Only the 48 chains with a till, counter or pump are here. The other twelve
 * guides cover hotels, airlines, delivery apps and online services, where a
 * paper till receipt is not what gets lost; they appear in LOOKBACK only.
 */
export type StudyGroup = "Restaurants and coffee" | "Fuel and convenience" | "Groceries and warehouse" | "Other retail";

/**
 * What the published returns policy says about a store purchase without a receipt.
 * - "possible": a refund or credit may be given with no receipt
 * - "if found": only if the store can verify the purchase another way
 * - "required": a receipt or other proof of purchase is required
 * - "not stated": the pages read do not say
 */
export type NoReceiptReturn = "possible" | "if found" | "required" | "not stated";

export interface StudyRow {
  slug: string;
  name: string;
  group: StudyGroup;
  /** Published route to a copy of, or the details from, a counter receipt when
   *  no app, account or loyalty number was used. Null: none described. */
  route: string | null;
  /** The route asks for the payment card or its number. */
  byCard?: boolean;
  /** An account or app lists at least some past orders or purchases. */
  record: boolean;
  /** Retail and grocery only. */
  returns?: NoReceiptReturn;
  /** Days allowed to claim missed loyalty points from a paper receipt. */
  claimDays?: number;
}

const R = "Restaurants and coffee" as const;
const F = "Fuel and convenience" as const;
const G = "Groceries and warehouse" as const;
const O = "Other retail" as const;

export const STUDY: StudyRow[] = [
  { slug: "burger-king-receipt-copy", name: "Burger King", group: R, route: null, record: true },
  { slug: "chick-fil-a-receipt-copy", name: "Chick-fil-A", group: R, route: null, record: true, claimDays: 30 },
  { slug: "chipotle-receipt-copy", name: "Chipotle", group: R, route: "Customer Care, with the date, time, restaurant, items and total", record: true, claimDays: 30 },
  { slug: "domino-s-pizza-lost-receipt", name: "Domino's", group: R, route: null, record: false, claimDays: 30 },
  { slug: "dunkin-lost-receipt", name: "Dunkin'", group: R, route: null, record: true },
  { slug: "kfc-receipt-copy", name: "KFC", group: R, route: null, record: false },
  { slug: "mcdonalds-receipt-copy", name: "McDonald's", group: R, route: null, record: true, claimDays: 7 },
  { slug: "panda-express-receipt-copy", name: "Panda Express", group: R, route: null, record: true, claimDays: 7 },
  { slug: "panera-bread-receipt-copy", name: "Panera Bread", group: R, route: null, record: true, claimDays: 30 },
  { slug: "peet-s-coffee-refund-policy", name: "Peet's Coffee", group: R, route: null, record: true },
  { slug: "pizza-hut-receipt-copy", name: "Pizza Hut", group: R, route: null, record: true },
  { slug: "popeyes-refund-policy", name: "Popeyes", group: R, route: null, record: false, claimDays: 2 },
  { slug: "starbucks-receipt-copy", name: "Starbucks", group: R, route: null, record: true },
  { slug: "subway-lost-receipt", name: "Subway", group: R, route: "Receipt request form, passed to the restaurant owner", record: true, claimDays: 30 },
  { slug: "taco-bell-receipt-copy", name: "Taco Bell", group: R, route: null, record: true, claimDays: 5 },
  { slug: "tim-hortons-lost-receipt", name: "Tim Hortons", group: R, route: null, record: true },
  { slug: "wendy-s-refund-policy", name: "Wendy's", group: R, route: null, record: false, claimDays: 1 },

  { slug: "7-eleven-receipt-copy", name: "7-Eleven", group: F, route: null, record: true },
  { slug: "bp-lost-receipt", name: "BP", group: F, route: null, record: true },
  { slug: "chevron-lost-receipt", name: "Chevron and Texaco", group: F, route: null, record: true },
  { slug: "exxon-receipt-copy", name: "Exxon and Mobil", group: F, route: null, record: true },
  { slug: "shell-receipt-copy", name: "Shell", group: F, route: "Ask the station; a manual receipt if it cannot find the sale", record: true },

  { slug: "aldi-lost-receipt", name: "ALDI", group: G, route: "The store's manager, with the card you paid with", byCard: true, record: true, returns: "possible" },
  { slug: "costco-lost-receipt", name: "Costco", group: G, route: "Membership counter, with photo ID and membership number", record: true, returns: "possible" },
  { slug: "kroger-receipt-copy", name: "Kroger", group: G, route: null, record: true, returns: "possible" },
  { slug: "publix-receipt-copy", name: "Publix", group: G, route: "The store may find a card purchase", byCard: true, record: true, returns: "possible" },
  { slug: "safeway-lost-receipt", name: "Safeway", group: G, route: null, record: true, returns: "not stated" },
  { slug: "trader-joe-s-return-policy", name: "Trader Joe's", group: G, route: null, record: false, returns: "not stated" },
  { slug: "walmart-return-policy", name: "Walmart", group: G, route: "Online lookup by store, date, total and card digits", byCard: true, record: true, returns: "possible" },
  { slug: "whole-foods-lost-receipt", name: "Whole Foods Market", group: G, route: null, record: true, returns: "required" },

  { slug: "apple-store-receipt-copy", name: "Apple", group: O, route: null, record: true, returns: "not stated" },
  { slug: "autozone-lost-receipt", name: "AutoZone", group: O, route: "Customer Support gives the transaction details for a return", record: true, returns: "if found", claimDays: 90 },
  { slug: "barnes-noble-lost-receipt", name: "Barnes & Noble", group: O, route: null, record: true, returns: "required" },
  { slug: "best-buy-receipt-copy", name: "Best Buy", group: O, route: "Any store's service counter, with the credit card", byCard: true, record: true, returns: "possible" },
  { slug: "cvs-pharmacy-return-policy", name: "CVS Pharmacy", group: O, route: null, record: true, returns: "possible" },
  { slug: "gamestop-lost-receipt", name: "GameStop", group: O, route: "The store may be able to locate the purchase", record: true, returns: "if found" },
  { slug: "gucci-lost-receipt", name: "Gucci", group: O, route: null, record: true, returns: "required" },
  { slug: "h-m-receipt-copy", name: "H&M", group: O, route: null, record: true, returns: "required" },
  { slug: "ikea-receipt-copy", name: "IKEA", group: O, route: "Support center, with card digits, store, date and amount", byCard: true, record: true, returns: "required" },
  { slug: "lowe-s-receipt-copy", name: "Lowe's", group: O, route: "Lookup by phone number, credit card or checking account", byCard: true, record: true, returns: "if found", claimDays: 45 },
  { slug: "macy-s-lost-receipt", name: "Macy's", group: O, route: "A store colleague or Customer Care may find it", byCard: true, record: true, returns: "possible" },
  { slug: "nike-return-policy", name: "Nike", group: O, route: null, record: true, returns: "if found" },
  { slug: "nordstrom-return-policy", name: "Nordstrom", group: O, route: "The store should be able to find the purchase in other ways", record: true, returns: "possible" },
  { slug: "sephora-lost-receipt", name: "Sephora", group: O, route: null, record: true, returns: "if found" },
  { slug: "target-receipt-copy", name: "Target", group: O, route: "Guest Services can try a lookup with the card", byCard: true, record: true, returns: "possible" },
  { slug: "ulta-beauty-receipt-copy", name: "Ulta Beauty", group: O, route: null, record: true, returns: "if found" },
  { slug: "walgreens-receipt-copy", name: "Walgreens", group: O, route: null, record: true, returns: "possible" },
  { slug: "zara-return-policy", name: "Zara", group: O, route: "Online recovery form, with item references, card number and date", byCard: true, record: true, returns: "required" },
];

export const STUDY_GROUPS: StudyGroup[] = [R, F, G, O];

/** How far back each company says its records go. Includes the hotels, airlines
 *  and online services. Sorted shortest first. */
export const LOOKBACK: { slug: string; name: string; months: number; what: string }[] = [
  { slug: "subway-lost-receipt", name: "Subway", months: 3, what: "Past orders in your account" },
  { slug: "publix-receipt-copy", name: "Publix", months: 6, what: "Purchases in a Club Publix account (180 days)" },
  { slug: "chick-fil-a-receipt-copy", name: "Chick-fil-A", months: 12, what: "Transaction history" },
  { slug: "h-m-receipt-copy", name: "H&M", months: 12, what: "Orders in its system" },
  { slug: "hilton-lost-receipt", name: "Hilton", months: 12, what: "Online receipts, from check-out" },
  { slug: "marriott-receipt-copy", name: "Marriott", months: 12, what: "Bills for US and Canada stays" },
  { slug: "netflix-receipt-copy", name: "Netflix", months: 12, what: "Billing history" },
  { slug: "pizza-hut-receipt-copy", name: "Pizza Hut", months: 12, what: "Orders in your account" },
  { slug: "united-airlines-receipt-copy", name: "United Airlines", months: 12, what: "Receipts, from the flight date" },
  { slug: "walmart-return-policy", name: "Walmart", months: 12, what: "Store purchases made with a saved card" },
  { slug: "target-receipt-copy", name: "Target", months: 12, what: "Linked store purchases (about two years for Target.com orders)" },
  { slug: "barnes-noble-lost-receipt", name: "Barnes & Noble", months: 14, what: "bn.com orders" },
  { slug: "southwest-airlines-receipt-copy", name: "Southwest Airlines", months: 18, what: "Past trips in your account" },
  { slug: "costco-lost-receipt", name: "Costco", months: 24, what: "Warehouse receipts online; the membership counter can print older ones" },
  { slug: "delta-airlines-receipt-copy", name: "Delta Air Lines", months: 24, what: "My Receipts" },
  { slug: "macy-s-lost-receipt", name: "Macy's", months: 24, what: "Receipt information it can usually retrieve" },
  { slug: "best-buy-receipt-copy", name: "Best Buy", months: 120, what: "Receipt copies it can look up" },
];

const RETAIL = STUDY.filter((r) => r.returns);

export const STUDY_COUNTS = {
  guides: 60,
  stores: STUDY.length,
  route: STUDY.filter((r) => r.route).length,
  noRoute: STUDY.filter((r) => !r.route).length,
  byCard: STUDY.filter((r) => r.byCard).length,
  record: STUDY.filter((r) => r.record).length,
  retail: RETAIL.length,
  possible: RETAIL.filter((r) => r.returns === "possible").length,
  ifFound: RETAIL.filter((r) => r.returns === "if found").length,
  required: RETAIL.filter((r) => r.returns === "required").length,
  notStated: RETAIL.filter((r) => r.returns === "not stated").length,
};

export function groupCount(g: StudyGroup) {
  const rows = STUDY.filter((r) => r.group === g);
  return { stores: rows.length, route: rows.filter((r) => r.route).length };
}

export const CLAIMS = STUDY.filter((r) => r.claimDays).sort(
  (a, b) => a.claimDays! - b.claimDays! || a.name.localeCompare(b.name),
);
