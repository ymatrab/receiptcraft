/**
 * Pages merged into another page in the cleanup of 2026-12-24.
 *
 * Unlike the deleted pages (lib/retired-pages.ts, 410), these had something a
 * reader might still want, and it now lives on the page they point at: 7
 * template pages, every worked sample (/examples) and the three /compare pages.
 * next.config.ts answers each old address with a permanent redirect, and
 * liveHref() points our own links straight at the new page.
 *
 * Merged articles are in lib/consolidated-posts.ts, not here.
 *
 * Every target must be a page that answers 200: no chains. Framework-free with
 * no data imports, because next.config.ts loads this file at build time.
 */

/** Template pages (/templates/<slug>). The builder can still open the layouts. */
export const MERGED_TEMPLATES: ReadonlyMap<string, string> = new Map([
  ["barber-receipt", "/templates/salon"],
  ["catering-receipt", "/templates/restaurant"],
  ["dry-cleaning-receipt", "/templates/cleaning-service-receipt"],
  ["electronics-store-receipt", "/templates/retail-store"],
  ["pizza-receipt", "/templates/restaurant"],
  ["rent-receipt-india", "/templates/rent-receipt"],
  ["tax-invoice-australia", "/templates/invoice"],
]);

const MERGED_COMPARISONS: ReadonlyMap<string, string> = new Map([
  ["makereceipt", "/blog/makereceipt-alternative"],
  ["receiptbaker", "/blog/receiptbaker-alternative"],
  ["receiptfaker", "/alternatives"],
]);

/**
 * Samples (/examples/<slug>), listed under the page each one points at: the
 * store's own page where it has one, otherwise the template for that kind of
 * business. Includes the samples retired on 2026-12-19.
 */
const SAMPLES_BY_TARGET: Readonly<Record<string, readonly string[]>> = {
  "/brands/airbnb": [
    "airbnb-receipt-stay", "airbnb-receipt-week-stay",
  ],
  "/brands/aldi": [
    "aldi-receipt-budget-groceries", "aldi-sud-receipt-germany", "aldi-receipt-weekly",
  ],
  "/brands/amazon": [
    "amazon-receipt-order",
  ],
  "/brands/asda": [
    "asda-receipt-uk", "asda-receipt-weekly-shop",
  ],
  "/brands/autozone": [
    "autozone-receipt-parts",
  ],
  "/brands/best-buy": [
    "best-buy-receipt-headphones", "best-buy-receipt-laptop",
  ],
  "/brands/burger-king": [
    "burger-king-receipt-whopper-meal",
  ],
  "/brands/chevron": [
    "chevron-receipt-gas", "chevron-receipt-fillup",
  ],
  "/brands/chick-fil-a": [
    "chick-fil-a-receipt-sandwich-meal", "chick-fil-a-receipt-breakfast",
  ],
  "/brands/chili-s": [
    "chilis-receipt-dinner",
  ],
  "/brands/chipotle": [
    "chipotle-receipt-burrito-bowl", "chipotle-receipt-two-burritos",
  ],
  "/brands/circle-k": [
    "circle-k-receipt-gas-snacks", "circle-k-receipt-snack-run",
  ],
  "/brands/coles": [
    "coles-receipt-australia", "coles-receipt-aus-shop",
  ],
  "/brands/costa-coffee": [
    "costa-coffee-receipt-cappuccino",
  ],
  "/brands/costco": [
    "costco-receipt-bulk-haul", "costco-receipt-monthly-stockup",
  ],
  "/brands/cracker-barrel": [
    "cracker-barrel-receipt",
  ],
  "/brands/cvs-pharmacy": [
    "cvs-pharmacy-receipt-essentials", "cvs-receipt-prescription-only", "cvs-receipt-vitamins",
  ],
  "/brands/delta-airlines": [
    "delta-receipt-flight",
  ],
  "/brands/dick-s-sporting-goods": [
    "dicks-sporting-goods-receipt",
  ],
  "/brands/dollar-tree": [
    "dollar-tree-receipt",
  ],
  "/brands/doordash": [
    "doordash-receipt-food-delivery", "doordash-receipt-grocery",
  ],
  "/brands/dutch-bros": [
    "dutch-bros-receipt-energy",
  ],
  "/brands/exxon": [
    "exxon-receipt-fuel", "exxon-receipt-snacks",
  ],
  "/brands/five-guys": [
    "five-guys-receipt-burger-fries", "five-guys-receipt-little-burger",
  ],
  "/brands/food-lion": [
    "food-lion-receipt-groceries",
  ],
  "/brands/grab": [
    "grab-receipt-ride-singapore",
  ],
  "/brands/harbor-freight": [
    "harbor-freight-receipt-tools",
  ],
  "/brands/home-depot": [
    "home-depot-receipt-hardware", "home-depot-receipt-paint-project",
  ],
  "/brands/in-n-out-burger": [
    "in-n-out-receipt-double-double",
  ],
  "/brands/jack-in-the-box": [
    "jack-in-the-box-receipt",
  ],
  "/brands/jersey-mike-s": [
    "jersey-mikes-receipt-sub",
  ],
  "/brands/kfc": [
    "kfc-receipt-bucket-meal", "kfc-receipt-family-bucket",
  ],
  "/brands/kroger": [
    "kroger-receipt-weekly-groceries", "kroger-receipt-bulk-shop",
  ],
  "/brands/lowe-s": [
    "lowes-receipt-tools", "lowes-receipt-appliance",
  ],
  "/brands/lyft": [
    "lyft-receipt-airport-ride", "lyft-receipt-lux-ride",
  ],
  "/brands/mcdonalds": [
    "mcdonalds-receipt-big-mac-meal", "mcdonalds-receipt-breakfast", "mcdonalds-receipt-family-meal",
  ],
  "/brands/motel-6": [
    "motel-6-receipt-stay",
  ],
  "/brands/panda-express": [
    "panda-express-receipt-plate",
  ],
  "/brands/panera-bread": [
    "panera-receipt-soup-sandwich", "panera-receipt-you-pick-two", "panera-receipt-coffee-subscription",
  ],
  "/brands/peet-s-coffee": [
    "peets-coffee-receipt-latte", "peets-receipt-beans",
  ],
  "/brands/planet-fitness": [
    "planet-fitness-receipt-membership",
  ],
  "/brands/publix": [
    "publix-receipt-groceries", "publix-receipt-subs",
  ],
  "/brands/qdoba": [
    "qdoba-receipt-burrito",
  ],
  "/brands/rewe": [
    "rewe-receipt-germany",
  ],
  "/brands/sephora": [
    "sephora-receipt-makeup", "sephora-receipt-skincare",
  ],
  "/brands/shake-shack": [
    "shake-shack-receipt-shackburger",
  ],
  "/brands/sheetz": [
    "sheetz-receipt-mto", "sheetz-receipt-mto-order",
  ],
  "/brands/speedway": [
    "speedway-receipt-gas-snacks",
  ],
  "/brands/starbucks": [
    "starbucks-receipt-two-lattes-muffin", "starbucks-receipt-frappuccino-order",
    "starbucks-receipt-holiday-order",
  ],
  "/brands/taco-bell": [
    "taco-bell-receipt-cravings-box", "taco-bell-receipt-party-pack",
  ],
  "/brands/target": [
    "target-receipt-household-run", "target-receipt-clothing",
  ],
  "/brands/tesco": [
    "tesco-receipt-uk-shop",
  ],
  "/brands/uber": [
    "uber-receipt-ride-downtown", "uber-receipt-comfort-ride", "uber-receipt-pool-ride",
  ],
  "/brands/uber-eats": [
    "uber-eats-receipt-order",
  ],
  "/brands/ulta-beauty": [
    "ulta-receipt-beauty", "ulta-receipt-haircare",
  ],
  "/brands/walgreens": [
    "walgreens-receipt-pharmacy", "walgreens-receipt-photo-order", "walgreens-receipt-otc",
  ],
  "/brands/walmart": [
    "walmart-receipt-grocery-haul", "walmart-receipt-electronics",
  ],
  "/brands/wawa": [
    "wawa-receipt-hoagie-gas",
  ],
  "/brands/wegmans": [
    "wegmans-receipt-groceries", "wegmans-receipt-shop",
  ],
  "/brands/wendy-s": [
    "wendys-receipt-baconator", "wendys-receipt-biggie-bag",
  ],
  "/brands/whataburger": [
    "whataburger-receipt-meal", "whataburger-receipt-breakfast",
  ],
  "/brands/whole-foods": [
    "whole-foods-receipt-organic", "whole-foods-receipt-prepared-foods",
  ],
  "/templates/airline-receipt": [
    "jetblue-receipt-flight", "southwest-receipt-flight",
  ],
  "/templates/auto-repair": [
    "jiffy-lube-receipt-oil-change", "midas-receipt-brakes", "discount-tire-receipt",
  ],
  "/templates/bar": [
    "bar-receipt-night-out",
  ],
  "/templates/car-rental-receipt": [
    "hertz-receipt-rental",
  ],
  "/templates/cash-receipt": [
    "farmers-market-receipt",
  ],
  "/templates/childcare-receipt": [
    "daycare-receipt-monthly", "childcare-receipt-monthly",
  ],
  "/templates/cleaning-service-receipt": [
    "house-cleaning-receipt", "carpet-cleaning-receipt", "dry-cleaning-receipt-suits",
    "cleaning-receipt-move-out",
  ],
  "/templates/clothing-store-receipt": [
    "nike-receipt-jordans", "macys-receipt-shoes", "lululemon-receipt-yoga",
    "adidas-receipt-soccer", "foot-locker-receipt-dunks", "old-navy-receipt-kids",
    "uniqlo-receipt-basics",
  ],
  "/templates/coffee-shop": [
    "dunkin-receipt-coffee-donuts", "tim-hortons-receipt-double-double", "caribou-coffee-receipt-mocha",
    "pret-a-manger-receipt-london", "jamba-juice-receipt-smoothie", "auntie-annes-receipt-pretzel",
    "baskin-robbins-receipt-icecream", "cold-stone-receipt-icecream", "greggs-receipt-uk",
    "caffe-nero-receipt-uk", "dunkin-receipt-dozen-donuts", "tim-hortons-receipt-timbits",
    "bakery-receipt-birthday-cake",
  ],
  "/templates/donation-receipt": [
    "goodwill-donation-receipt", "church-donation-receipt",
  ],
  "/templates/fast-food-receipt": [
    "subway-receipt-catering-box", "popeyes-receipt-family-feast", "wingstop-receipt-party-pack",
    "raising-canes-receipt-caniac", "culvers-receipt-value-basket", "arbys-receipt-meat-mountain",
    "sonic-receipt-happy-hour", "food-truck-receipt-tacos",
  ],
  "/templates/florist-receipt": [
    "florist-receipt-anniversary-bouquet",
  ],
  "/templates/gas-station": [
    "shell-receipt-fuel-fillup", "bp-receipt-petrol", "mobil-receipt-gas", "7-eleven-receipt-snacks",
    "esso-receipt-uk", "shell-receipt-premium-fillup",
  ],
  "/templates/grocery-store": [
    "trader-joes-receipt-snacks", "safeway-receipt-groceries", "heb-receipt-groceries",
    "sams-club-receipt-bulk", "carrefour-receipt-france", "mercadona-receipt-spain",
    "lidl-receipt-groceries", "sainsburys-receipt-uk", "woolworths-receipt-australia",
    "loblaws-receipt-canada", "sprouts-receipt-groceries", "vons-receipt-groceries",
    "meijer-receipt-groceries", "albertsons-receipt-groceries", "edeka-receipt-germany",
    "monoprix-receipt-france", "jumbo-receipt-netherlands", "migros-receipt-switzerland",
    "ica-receipt-sweden", "metro-receipt-canada", "sams-club-receipt-bulk-run",
    "meijer-receipt-grocery", "heb-receipt-texas-run", "safeway-receipt-deli",
    "sprouts-receipt-organic-haul", "sainsburys-receipt-meal-deal", "instacart-receipt-costco",
  ],
  "/templates/gym-membership-receipt": [
    "la-fitness-receipt-membership",
  ],
  "/templates/handyman-receipt": [
    "plumber-receipt-repair", "electrician-receipt-service", "hvac-receipt-service",
    "lawn-care-receipt", "pest-control-receipt", "handyman-receipt-fence-repair",
  ],
  "/templates/hotel": [
    "marriott-receipt-hotel-stay", "hilton-receipt-folio", "hyatt-receipt-hotel-stay",
    "holiday-inn-receipt-stay", "best-western-receipt-folio", "ritz-carlton-receipt-stay",
    "premier-inn-receipt-uk", "travelodge-receipt-uk", "marriott-receipt-weekend",
    "hilton-receipt-business-stay", "expedia-receipt-package",
  ],
  "/templates/invoice": [
    "freelance-invoice-example", "web-design-invoice-example",
  ],
  "/templates/liquor-store-receipt": [
    "liquor-store-receipt-party",
  ],
  "/templates/medical-receipt": [
    "urgent-care-receipt-visit", "dental-receipt-cleaning", "vet-receipt-checkup",
    "physical-therapy-receipt",
  ],
  "/templates/parking": [
    "airport-parking-receipt", "city-garage-parking-receipt", "parking-receipt-airport-week",
  ],
  "/templates/pet-store-receipt": [
    "petco-receipt-aquarium",
  ],
  "/templates/pharmacy": [
    "rite-aid-receipt-pharmacy", "boots-receipt-uk", "rite-aid-receipt-otc",
  ],
  "/templates/rent-receipt": [
    "apartment-rent-receipt",
  ],
  "/templates/restaurant": [
    "popeyes-receipt-chicken-combo", "subway-receipt-footlong", "dominos-receipt-large-pizza",
    "olive-garden-receipt-dinner-for-two", "arbys-receipt-roast-beef", "raising-canes-receipt-box-combo",
    "wingstop-receipt-wings", "pizza-hut-receipt-large-pizza", "papa-johns-receipt-pizza",
    "cheesecake-factory-receipt-dinner", "texas-roadhouse-receipt-steak", "ihop-receipt-pancakes",
    "grubhub-receipt-delivery", "jimmy-johns-receipt-sub", "moes-receipt-burrito",
    "sonic-drive-in-receipt", "waffle-house-receipt", "dennys-receipt-grand-slam",
    "applebees-receipt-dinner", "buffalo-wild-wings-receipt", "outback-receipt-steak",
    "nandos-receipt-uk", "wagamama-receipt-uk", "dominos-receipt-two-pizzas",
    "pizza-hut-receipt-dinner-box", "applebees-receipt-2-for-25", "texas-roadhouse-receipt-family-pack",
    "olive-garden-receipt-take-home", "cheesecake-factory-receipt-cheesecake",
    "ihop-receipt-family-feast", "little-caesars-receipt-deep-dish", "catering-receipt-office-lunch",
  ],
  "/templates/retail-store": [
    "apple-store-receipt-airpods", "nike-receipt-sneakers", "ikea-receipt-furniture",
    "macys-receipt-clothing", "gamestop-receipt-games", "old-navy-receipt-clothes",
    "h-m-receipt-clothing", "petco-receipt-pet-supplies", "staples-receipt-office",
    "nike-receipt-running-gear", "lululemon-receipt-leggings", "adidas-receipt-shoes",
    "foot-locker-receipt-sneakers", "tj-maxx-receipt", "ross-receipt-clothing",
    "kohls-receipt-clothing", "nordstrom-receipt-clothing", "barnes-noble-receipt-books",
    "microsoft-store-receipt", "apple-store-receipt-iphone", "gamestop-receipt-console",
    "ikea-receipt-kitchen", "kohls-receipt-bedding", "rei-receipt-camping",
    "bookstore-receipt-summer-reads",
  ],
  "/templates/sales-receipt": [
    "car-wash-receipt", "food-truck-receipt", "regal-receipt-movie-night", "ups-store-receipt-shipping",
  ],
  "/templates/salon": [
    "great-clips-receipt-haircut", "nail-salon-receipt-manicure", "barber-receipt-fade-beard",
  ],
  "/templates/spa-receipt": [
    "spa-receipt-massage-day",
  ],
  "/templates/taxi": [
    "bolt-receipt-ride-london", "yellow-cab-receipt-nyc", "ola-receipt-india",
    "cabify-receipt-spain",
  ],
  "/templates/towing-receipt": [
    "towing-receipt-flatbed",
  ],
  "/templates/tutoring-receipt": [
    "math-tutor-receipt", "language-lessons-receipt", "tutoring-receipt-sat-prep",
  ],
  "/templates/veterinary-receipt": [
    "veterinary-receipt-annual-checkup",
  ],
};

const MERGED_SAMPLES: ReadonlyMap<string, string> = new Map(
  Object.entries(SAMPLES_BY_TARGET).flatMap(([target, slugs]) => slugs.map((s): [string, string] => [s, target])),
);

/** The page a merged address now lives on, or null when the address was not merged. */
export function mergedPageTarget(pathname: string): string | null {
  if (/^\/examples(?:\/page\/\d+)?\/?$/.test(pathname)) return "/templates";
  const m = /^\/(templates|examples|compare)\/([a-z0-9-]+)\/?$/.exec(pathname);
  if (!m) return null;
  const map = m[1] === "templates" ? MERGED_TEMPLATES : m[1] === "examples" ? MERGED_SAMPLES : MERGED_COMPARISONS;
  return map.get(m[2]) ?? null;
}

/**
 * Every merged address as [old path, new path], for the redirects in
 * next.config.ts. mergedPageTarget() above answers from the same maps.
 */
export function mergedPagePairs(): [string, string][] {
  const under = (dir: string, map: ReadonlyMap<string, string>) =>
    [...map].map(([slug, to]): [string, string] => [`/${dir}/${slug}`, to]);
  return [
    ["/examples", "/templates"],
    ["/examples/page/:page(\\d+)", "/templates"],
    ...under("templates", MERGED_TEMPLATES),
    ...under("examples", MERGED_SAMPLES),
    ...under("compare", MERGED_COMPARISONS),
  ];
}
