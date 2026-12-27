/**
 * Pages taken off the site in the cleanup of 2026-12-24.
 *
 * The owner approved one plan on 2026-12-23/24: keep only pages that answer a
 * real search with content of their own. Store pages with no clicks, no sales
 * and nothing written about that store were deleted, and so were the store
 * guides made from one shared text. Every deleted address answers 410 Gone
 * (next.config.ts, app/gone), which tells crawlers the removal is deliberate.
 *
 * Framework-free with no data imports: next.config.ts loads this file at build
 * time.
 *
 * Deleting a slug here brings its page back, so do that only once the page has
 * researched content of its own.
 */

/** Store pages (/brands/<slug>) that were deleted. */
export const REMOVED_BRANDS: ReadonlySet<string> = new Set([
  "7-eleven", "academy-sports", "ace-hardware", "adidas", "adobe", "advance-auto-parts", "air-canada",
  "alamo", "alaska-airlines", "albertsons", "amazon-prime", "american-airlines", "american-eagle",
  "anytime-fitness", "apple-services", "apple-store", "apple-tv-plus", "applebees", "arby-s", "arco",
  "audible", "avis", "balenciaga", "banana-republic", "barnes-noble", "bass-pro-shops", "bath-body-works",
  "bed-bath-beyond", "best-western", "big-lots", "biggby-coffee", "blue-bottle-coffee", "boba-guys", "bolt",
  "boots-pharmacy", "bp", "british-airways", "budget-car-rental", "buffalo-wild-wings", "burberry",
  "cabelas", "caffe-nero", "canva", "careem", "caribou-coffee", "carl-s-jr", "carrefour", "cartier",
  "caviar", "chanel", "checkers", "cheesecake-factory", "church-s-chicken", "cinemark", "citgo", "coach",
  "comfort-inn", "conoco", "crate-barrel", "crunch-fitness", "culvers", "dairy-queen", "days-inn",
  "del-taco", "denny-s", "dior", "disney", "domino-s-pizza", "dropbox", "dsw", "duane-reade", "dunkin",
  "edeka", "einstein-bros-bagels", "el-pollo-loco", "emirates", "equinox", "expedia", "family-dollar",
  "fedex", "firehouse-subs", "five-below", "foot-locker", "forever-21", "four-seasons", "fred-meyer",
  "frontier-airlines", "gamestop", "gap", "giant-eagle", "giant-food", "gnc", "goat", "godaddy",
  "golden-corral", "gopuff", "grammarly", "greggs", "grubhub", "gucci", "h-e-b", "h-m", "h-r-block",
  "hardees", "harris-teeter", "hbo-max", "hermes", "hertz", "hilton", "hobby-lobby", "holiday-inn",
  "hollister", "hulu", "hyatt", "ihop", "ikea", "instacart", "j-crew", "jamba-juice", "jcpenney", "jetblue",
  "jimmy-john-s", "joann", "kate-spade", "kohls", "krispy-kreme", "kwik-trip", "la-fitness", "la-quinta",
  "lidl", "little-caesars", "loblaws", "longhorn-steakhouse", "louis-vuitton", "lululemon", "macy-s",
  "marathon-gas", "marco-s-pizza", "marriott", "marshalls", "meijer", "mercadona", "michael-kors",
  "michaels", "micro-center", "microsoft-365", "microsoft-store", "mobil", "mod-pizza",
  "moe-s-southwest-grill", "napa-auto-parts", "national-car-rental", "newegg", "nike", "noodles-company",
  "nordstrom", "notion", "office-depot", "ola", "old-navy", "olive-garden", "orangetheory",
  "outback-steakhouse", "pandora", "papa-john-s", "paramount-plus", "party-city", "patreon", "peacock",
  "pep-boys", "petco", "phillips-66", "philz-coffee", "pizza-hut", "playstation-store", "popeyes",
  "portillos", "postmates", "potbelly", "pottery-barn", "prada", "pret-a-manger", "priceline",
  "quest-diagnostics", "racetrac", "radisson", "raising-canes", "ralph-lauren", "ralphs", "red-lobster",
  "red-robin", "regal-cinemas", "rei", "rite-aid", "ritz-carlton", "roblox", "rolex", "ross-dress-for-less",
  "safeway", "sainsburys", "sam-s-club", "scooter-s-coffee", "shell", "sheraton", "shipt", "shoprite",
  "sixt", "slack", "sobeys", "sonic-drive-in", "southwest-airlines", "spotify", "sprouts", "staples",
  "steak-n-shake", "steam", "stockx", "subway", "sunoco", "sweetgreen", "texaco", "texas-roadhouse",
  "the-coffee-bean", "the-ups-store", "tiffany-co", "tim-hortons", "tj-maxx", "total-wine", "trader-joe-s",
  "twitch", "uniqlo", "urban-outfitters", "usps", "valero", "versace", "victorias-secret", "vitamin-shoppe",
  "vons", "waffle-house", "waitrose", "westin", "white-castle", "williams-sonoma", "winco-foods",
  "wingstop", "world-market", "youtube-tv", "zales", "zaxbys", "zoom",
]);

/**
 * Layouts the builder and the AI no longer open: resale platforms, luxury
 * goods, lab and tax documents, where a made receipt is most often used to
 * pass something off. A subset of REMOVED_BRANDS. Receipts customers already
 * saved are stored whole (the `receipts` table), so they still open and
 * download.
 */
export const BLOCKED_LAYOUTS: ReadonlySet<string> = new Set([
  "apple-store", "balenciaga", "burberry", "cartier", "chanel", "coach", "dior", "goat", "gucci",
  "h-r-block", "hermes", "kate-spade", "louis-vuitton", "michael-kors", "prada", "quest-diagnostics",
  "ralph-lauren", "rolex", "stockx", "tiffany-co", "versace",
]);

/**
 * Stores whose /receipt-help guides were deleted. Seven never got past the
 * shared text and were already hidden from Google; six researched ones had no
 * clicks, or their store's own help page answers the search outright. All of
 * a store's guide addresses go, including the old ones that used to redirect.
 */
export const REMOVED_GUIDE_BRANDS: ReadonlySet<string> = new Set([
  "american-airlines", "dollar-tree", "ebay", "expedia", "grubhub", "hertz", "home-depot", "lyft", "petco",
  "sam-s-club", "spotify", "uber", "wawa",
]);

/** Template pages (/templates/<slug>) that were deleted. */
export const REMOVED_TEMPLATES: ReadonlySet<string> = new Set([
  "proof-of-purchase",
]);

/** Samples (/examples/<slug>) of a store whose layout was withdrawn. */
const REMOVED_EXAMPLES: ReadonlySet<string> = new Set(["gucci-receipt-handbag"]);

const GUIDE = /^(.+)-(?:lost-receipt|receipt-copy|return-policy|refund-policy)$/;

export function isRemovedGuide(slug: string): boolean {
  const m = GUIDE.exec(slug);
  return m !== null && REMOVED_GUIDE_BRANDS.has(m[1]);
}

/** Whether a path is a deleted store, guide, template or sample page. */
export function isRemovedPage(pathname: string): boolean {
  const m = /^\/(brands|receipt-help|templates|examples)\/([a-z0-9-]+)\/?$/.exec(pathname);
  if (!m) return false;
  if (m[1] === "brands") return REMOVED_BRANDS.has(m[2]);
  if (m[1] === "examples") return REMOVED_EXAMPLES.has(m[2]);
  if (m[1] === "templates") return REMOVED_TEMPLATES.has(m[2]);
  return isRemovedGuide(m[2]);
}

/**
 * The same pages as isRemovedPage(), as slugs per section, for the rewrites in
 * next.config.ts that send them to app/gone.
 */
export function removedPageSlugs(): Record<string, string[]> {
  const guides = [...REMOVED_GUIDE_BRANDS].flatMap((b) =>
    ["lost-receipt", "receipt-copy", "return-policy", "refund-policy"].map((kind) => `${b}-${kind}`),
  );
  return {
    brands: [...REMOVED_BRANDS],
    "receipt-help": guides,
    templates: [...REMOVED_TEMPLATES],
    examples: [...REMOVED_EXAMPLES],
  };
}
