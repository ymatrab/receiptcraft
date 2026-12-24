import type { LayoutVariant, ReceiptData, ReceiptProfile, ReceiptTemplate } from "./types";
import { randomReceiptNumber, todayISO, nowHHMM, uid } from "./format";
import { BRAND_TEMPLATES } from "./brands";
import { BRAND_SPEC_PROFILES, BRAND_SPEC_VARIANTS } from "./brand-specs";
import { baseReceipt } from "./receipt-base";

const PROFILE_BY_SLUG: Record<string, ReceiptProfile> = {
  // The "fuel" profile prints a US pump block ("Grade: Unleaded"). An Indian
  // petrol pump bill carries its own nozzle/product/rate/volume rows instead.
  "fuel-bill": "retail",
  uber: "ride",
  lyft: "ride",
  doordash: "delivery",
  "uber-eats": "delivery",
  grubhub: "delivery",
  postmates: "delivery",
  instacart: "delivery",
  amazon: "digital",
  ebay: "digital",
  netflix: "digital",
  spotify: "digital",
  hulu: "digital",
  disney: "digital",
  "apple-services": "digital",
  "google-play": "digital",
  "microsoft-store": "digital",
  steam: "digital",
  "playstation-store": "digital",
  "xbox-store": "digital",
  adobe: "digital",
  zoom: "digital",
  airbnb: "travel",
  expedia: "travel",
  "booking-com": "travel",
  "delta-airlines": "airline",
  "american-airlines": "airline",
  "united-airlines": "airline",
  "southwest-airlines": "airline",
  marriott: "hotel",
  hilton: "hotel",
  hyatt: "hotel",
  hertz: "rental",
  enterprise: "rental",
  avis: "rental",
  // 7-Eleven and QuikTrip references are in-store convenience receipts (no
  // fuel pump block), so they live under retail rather than fuel.
  "7-eleven": "retail",
  shell: "fuel",
  chevron: "fuel",
  exxon: "fuel",
  mobil: "fuel",
  bp: "fuel",
  speedway: "fuel",
  wawa: "fuel",
  quiktrip: "retail",
  sheetz: "fuel",
  costco: "warehouse",
  "sam-s-club": "warehouse",
  // Grocery
  kroger: "grocery",
  publix: "grocery",
  safeway: "grocery",
  aldi: "grocery",
  "whole-foods": "grocery",
  "trader-joe-s": "grocery",
  // Pharmacy
  walgreens: "pharmacy",
  "cvs-pharmacy": "pharmacy",
  // Electronics
  "best-buy": "electronics",
  gamestop: "electronics",
  "apple-store": "electronics",
  // Beauty
  sephora: "beauty",
  "ulta-beauty": "beauty",
  // Home & improvement
  "home-depot": "home",
  "lowe-s": "home",
  ikea: "home",
  michaels: "home",
  joann: "home",
  // Pet
  petco: "pet",
  petsmart: "pet",
  // Auto parts
  autozone: "auto",
  "o-reilly-auto-parts": "auto",
  // Sporting goods
  "dick-s-sporting-goods": "sporting",
  // New luxury + grocery brands
  gucci: "fashion",
  rolex: "fashion",
  "louis-vuitton": "fashion",
  lidl: "grocery",
  zara: "fashion",
  "h-m": "fashion",
  "tj-maxx": "fashion",
  marshalls: "fashion",
  "macy-s": "fashion",
  nordstrom: "fashion",
};

const COFFEE_SLUGS = new Set([
  "starbucks",
  "dunkin",
  "tim-hortons",
  "peet-s-coffee",
  "caribou-coffee",
  "dutch-bros",
  "jamba-juice",
  "boba-guys",
]);

const RESTAURANT_SLUGS = new Set([
  "mcdonalds",
  "burger-king",
  "wendy-s",
  "subway",
  "taco-bell",
  "kfc",
  "chipotle",
  "domino-s-pizza",
  "pizza-hut",
  "papa-john-s",
  "chick-fil-a",
  "panera-bread",
  "five-guys",
  "in-n-out-burger",
  "shake-shack",
  "panda-express",
  "sonic-drive-in",
  "dairy-queen",
  "arby-s",
  "jack-in-the-box",
  "popeyes",
]);

const BRAND_ACCENTS: Record<string, string> = {
  walmart: "#0071ce",
  target: "#cc0000",
  uber: "#111827",
  starbucks: "#006241",
  mcdonalds: "#ffbc0d",
  "burger-king": "#d62300",
  "taco-bell": "#702082",
  kfc: "#e4002b",
  chipotle: "#a81612",
  costco: "#005daa",
  "sam-s-club": "#0067a0",
  "whole-foods": "#00674b",
  "trader-joe-s": "#c8102e",
  shell: "#fbd000",
  chevron: "#0054a6",
  bp: "#509e2f",
  "7-eleven": "#008061",
  amazon: "#ff9900",
  ebay: "#e53238",
  netflix: "#e50914",
  spotify: "#1db954",
  airbnb: "#ff385c",
  "delta-airlines": "#c8102e",
  "american-airlines": "#0078d2",
  "united-airlines": "#005daa",
  marriott: "#8b1d41",
  hilton: "#104c97",
  hyatt: "#6d6e71",
  hertz: "#ffd100",
  enterprise: "#169a5a",
  avis: "#d71920",
  zara: "#111111",
  "h-m": "#cc071e",
};

// Per-brand logo size tweaks (multiplier). Most logos look right at the
// profile's default height; these are the exceptions whose wordmark reads too
// large or too small at that height.
const LOGO_SCALE: Record<string, number> = {
  walmart: 1.15,
  target: 0.85, // square bullseye
  amazon: 1.1,
  ebay: 1.1,
  netflix: 1.15,
  spotify: 1.1,
  mcdonalds: 0.8, // tall arches
  starbucks: 0.85,
  shell: 0.85,
  "in-n-out-burger": 1.2,
  subway: 1.15,
  costco: 1.1,
  "best-buy": 0.9,
  ikea: 1.1,
  lyft: 1.1,
  uber: 1.1,
  "burger-king": 0.85,
  kfc: 0.85,
  // Batch 2 — reference designs lead with a large wordmark
  nordstrom: 1.5,
  "macy-s": 1.25,
  "7-eleven": 1.5,
  publix: 1.4,
  zara: 1.3,
  adobe: 1.15,
};

function hashSlug(slug: string): number {
  return [...slug].reduce((acc, char) => acc + char.charCodeAt(0), 0);
}

// Generic (non-brand) template slugs → profile, by keyword. Gives each
// category its native receipt structure (grocery items-sold counter, fuel pump
// block, folio title, ...) instead of the one-size-fits-all retail look.
const PROFILE_KEYWORDS: [RegExp, ReceiptProfile][] = [
  [/grocery/, "grocery"],
  [/coffee|cafe/, "coffee"],
  [/restaurant|fast-food|pizza|catering|^bar$/, "restaurant"],
  [/gas-station|fuel/, "fuel"],
  [/^hotel$/, "hotel"],
  [/pharmacy/, "pharmacy"],
  [/car-rental/, "rental"],
  [/airline/, "airline"],
  [/electronics/, "electronics"],
  [/clothing/, "fashion"],
  [/pet-store/, "pet"],
  [/hardware/, "home"],
  [/auto-repair|towing/, "auto"],
  [/salon|spa-|^spa$|barber/, "beauty"],
];

function inferProfile(template: ReceiptTemplate): ReceiptProfile {
  // Researched corrections first: Wawa's food receipt is not a pump receipt,
  // and Amazon's printable order summary is paper, not a service card.
  if (BRAND_SPEC_PROFILES[template.slug]) return BRAND_SPEC_PROFILES[template.slug];
  if (PROFILE_BY_SLUG[template.slug]) return PROFILE_BY_SLUG[template.slug];
  if (COFFEE_SLUGS.has(template.slug)) return "coffee";
  if (RESTAURANT_SLUGS.has(template.slug)) return "restaurant";
  for (const [re, profile] of PROFILE_KEYWORDS) {
    if (re.test(template.slug)) return profile;
  }
  return "retail";
}

/** Public profile lookup, used by the examples engine for style variety. */
export function profileForTemplate(template: ReceiptTemplate): ReceiptProfile {
  return inferProfile(template);
}

// Spread layout templates across brands so two stores in the same category
// don't render the same way. Round-robin within each profile group.
const VARIANT_ORDER: LayoutVariant[] = [
  "classic",
  "modern",
  "pos",
  "euro",
  "compact",
  "elegant",
];
// Brands recreated after a real-world reference receipt pin a specific
// template (see each brand's defaults in lib/brands.ts for the matching
// greeting / sections / card-auth data).
const VARIANT_OVERRIDE: Record<string, LayoutVariant> = {
  mcdonalds: "classic", // Uber-style wordmark receipt
  ebay: "modern", // Grailed-style marketplace
  chipotle: "classic", // Spice Taj-style restaurant
  bp: "classic", // IndianOil-style fuel
  lyft: "classic", // Ola-style ride
  doordash: "modern", // Swiggy-style delivery
  grubhub: "modern", // Zomato-style delivery
  "best-buy": "modern", // Nova modern-POS
  amazon: "classic", // UPS-style shipping
  postmates: "modern", // RapidRoute-style courier
  kroger: "classic", // Ralphs-style grocery
  // Batch 2 (references 11-20)
  nordstrom: "classic", // PRADA luxury
  "macy-s": "classic", // BURBERRY luxury
  zara: "classic", // Aurelia Luxe boutique
  "apple-services": "modern", // Cash App payment
  "google-play": "classic", // Horizon Bank transfer
  adobe: "classic", // SilverPeak credit-card receipt
  safeway: "classic", // King Soopers grocery
  publix: "modern", // Publix grocery
  "7-eleven": "classic", // 7-Eleven convenience
  quiktrip: "classic", // Circle K convenience
};

// 2026-12-05: four payment-app brands left BRAND_TEMPLATES (lib/brands.ts).
// They sat just before Gucci and each took a turn in the round-robin below,
// one "retail" and three "digital". Their turns are still counted, so no
// other brand's receipt layout moves because they are gone.
const RETIRED_TURNS_BEFORE: Record<string, ReceiptProfile[]> = {
  gucci: ["retail", "digital", "digital", "digital"],
};

const VARIANT_BY_SLUG: Record<string, LayoutVariant> = (() => {
  const seen: Partial<Record<ReceiptProfile, number>> = {};
  const map: Record<string, LayoutVariant> = {};
  for (const t of BRAND_TEMPLATES) {
    for (const r of RETIRED_TURNS_BEFORE[t.slug] ?? []) seen[r] = (seen[r] ?? 0) + 1;
    const p = inferProfile(t);
    const i = seen[p] ?? 0;
    seen[p] = i + 1;
    map[t.slug] = BRAND_SPEC_VARIANTS[t.slug] ?? VARIANT_OVERRIDE[t.slug] ?? VARIANT_ORDER[i % VARIANT_ORDER.length];
  }
  return map;
})();

const BRAND_SLUGS = new Set(BRAND_TEMPLATES.map((t) => t.slug));

function brandMetadata(template: ReceiptTemplate) {
  return {
    receiptProfile: inferProfile(template),
    // A generic template is a category ("Sales receipt"), so naming it fits. A
    // brand's own receipt never prints "SALES RECEIPT" over the logo, and the
    // heading was one of the things marking ours as not the real thing.
    hideTitle: BRAND_SLUGS.has(template.slug) || template.defaults.hideTitle || undefined,
    brandAccent: BRAND_ACCENTS[template.slug] ?? "#4f46e5",
    logoScale: LOGO_SCALE[template.slug] ?? 1,
    layoutSeed: hashSlug(template.slug),
    // Brands use the per-profile round-robin; generic templates spread across
    // the variants by slug hash so no two category pages render identically.
    layoutVariant:
      VARIANT_BY_SLUG[template.slug] ?? VARIANT_ORDER[hashSlug(template.slug) % VARIANT_ORDER.length],
  };
}

// baseReceipt lives in ./receipt-base so browser code can use it without
// pulling in every brand template; re-exported for existing callers.
export { baseReceipt } from "./receipt-base";

export function receiptFromTemplate(template: ReceiptTemplate): ReceiptData {
  const base = baseReceipt();
  return {
    ...base,
    ...template.defaults,
    ...brandMetadata(template),
    items: template.defaults.items.map((item) => ({ ...item, id: uid() })),
    receiptNumber: randomReceiptNumber(),
    date: todayISO(),
    time: nowHHMM(),
  };
}

/** Deterministic version for statically rendered template previews. */
export function previewFromTemplate(template: ReceiptTemplate): ReceiptData {
  const base = baseReceipt();
  const hash = hashSlug(template.slug);
  return {
    ...base,
    ...template.defaults,
    ...brandMetadata(template),
    items: template.defaults.items,
    receiptNumber: String(280000 + hash).slice(0, 6),
    date: `2026-06-${String((hash % 20) + 1).padStart(2, "0")}`,
    time: `${String(8 + (hash % 12)).padStart(2, "0")}:${String((hash * 7) % 60).padStart(2, "0")}`,
  };
}
