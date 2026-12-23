/**
 * Data for the competitor comparison pages (/compare/[slug]) and the
 * alternatives roundup (/alternatives).
 *
 * FAIRNESS / ACCURACY RULES (read before editing):
 *  - Every claim about a competitor must be verifiable from their public site.
 *  - Where a competitor hides its prices behind a login or membership wall we
 *    say "membership; tiers not publicly listed" or "Not publicly available"
 *    rather than inventing a number.
 *  - Competitor pricing/features were verified as of PRICING_AS_OF. Re-check
 *    quarterly (skill: seo-competitor-pages) and bump LAST_UPDATED + the per
 *    competitor `updated` date when copy materially changes.
 *  - Acknowledge competitor strengths honestly; never make defamatory claims.
 */

import { SITE } from "./site";
import { BRAND_COUNT } from "./counts";
import { FREE_LIMITS, PLANS, formatPlanPrice, proWeeklyTerms } from "./plans";

// Rivals re-fetched live and the table re-verified on 2026-08-22 — ReceiptBaker's
// named-brand and no-signup rows were both wrong, and the ExpressExpense price
// was unsourced. A genuine review of the whole set, so the shared date moves
// rather than a per-competitor one. Stamped 08-23, the day the copy shipped.
// 2026-09-04: the Makecepeit row now reads its own figures from lib/plans.ts.
// It had been claiming "3/day free" AI generations since the allowance became
// 3 a month — a visible, wrong claim about our own free tier on the pages that
// exist to be trusted about who offers what.
// 2026-12-14: every rival re-read live (ReceiptFaker and ReceiptBaker in a
// browser, since their prices render client-side). MakeReceipt dropped its
// Enterprise tier and now gives free templates without a watermark; ReceiptBaker
// is free with no watermark (its paid plans only meter AI); ReceiptFaker raised
// its prices; ExpressExpense no longer advertises a trial. A full review, so the
// shared date moves.
export const LAST_UPDATED = "2026-12-14"; // ISO — shown as the page "last reviewed" date

/**
 * A per-entry review date, for when one competitor is re-checked on its own.
 *
 * MakeReceipt, 2026-09-05: this entry said its membership prices were not
 * published while the same page's FAQ quoted them, dated and sourced — so the
 * page contradicted itself, and five blog posts repeated the wrong half. The
 * prices now appear in the overview, the pricing block and the gaps list.
 * Nothing else on the page changed, so only this entry moves: restamping the
 * comparisons that were not re-read is what IndexNow reads as spam.
 */
const MAKERECEIPT_UPDATED = "2026-12-14";

/**
 * ReceiptFaker and ReceiptBaker, both re-read live in a browser on 2026-10-24.
 * ReceiptFaker has dropped its weekly plan (monthly and yearly only now), and
 * ReceiptBaker went from three metered tiers to two plans at new prices — so
 * both pages were quoting plans that no longer exist. The other comparisons
 * were not re-read, so they keep their own dates.
 */
const RECEIPTFAKER_UPDATED = "2026-12-14";
const RECEIPTBAKER_UPDATED = "2026-12-14";
export const PRICING_AS_OF = "December 2026"; // human-readable disclaimer on pricing tables

/* -------------------------------------------------------------------------- */
/*  Feature matrix                                                            */
/* -------------------------------------------------------------------------- */

export type CellState = "yes" | "no" | "partial";

export interface Cell {
  state: CellState;
  /** Short qualifier shown under the icon, e.g. "348 brands" or "Pro only". */
  note?: string;
}

const yes = (note?: string): Cell => ({ state: "yes", note });
const no = (note?: string): Cell => ({ state: "no", note });
const partial = (note?: string): Cell => ({ state: "partial", note });

export interface FeatureRow {
  id: string;
  label: string;
}

/** Row order of the feature matrix, shared by every comparison table. */
export const FEATURE_ROWS: FeatureRow[] = [
  { id: "free_start", label: "Free to start" },
  { id: "no_signup", label: "Build without an account" },
  { id: "live_preview", label: "Live preview while editing" },
  { id: "brand_templates", label: "Named-brand templates (Walmart, Target…)" },
  { id: "pdf_export", label: "PDF download" },
  { id: "image_export", label: "PNG / image download" },
  { id: "ai_generator", label: "AI receipt generator" },
  { id: "saved_history", label: "Saved receipt history" },
  { id: "watermark_free", label: "Watermark-free downloads" },
  { id: "transparent_pricing", label: "Public, transparent pricing" },
];

export type Cells = Record<string, Cell>;

/** The "us" column — Makecepeit. Kept accurate to lib/plans.ts. */
export const MAKECEPEIT = {
  name: SITE.name,
  domain: "makecepeit.com",
  url: SITE.url,
  startingPrice: "Free · Pro from $3/wk",
  cells: {
    free_start: yes("Build + watermarked download free"),
    no_signup: yes("Build & download, no signup"),
    live_preview: yes(),
    // Exact, not "350+": this is the dimension we win outright (348 vs their
    // 100+), and a rounded-up range read as a tie with ReceiptFaker.
    brand_templates: yes(`${BRAND_COUNT} brands`),
    pdf_export: yes(),
    image_export: yes("PNG at 3× resolution"),
    // Derived, not typed. This said "3/day free" for weeks after the free
    // allowance became 3 a *month* — an overstatement of our own free tier by
    // roughly thirty times, on the one page whose value depends entirely on
    // being accurate about who offers what.
    ai_generator: yes(`${FREE_LIMITS.aiGenerationsPerMonth}/month free, unlimited on Pro`),
    saved_history: yes("Pro"),
    watermark_free: partial(`Pro, from ${formatPlanPrice(PLANS.pro_weekly)} a week`),
    transparent_pricing: yes(
      `${formatPlanPrice(PLANS.pro_weekly)}/wk · ${formatPlanPrice(PLANS.pro_monthly)}/mo · ${formatPlanPrice(PLANS.pro_yearly)}/yr`
    ),
  } as Cells,
} as const;

/* -------------------------------------------------------------------------- */
/*  Competitors with full "vs" pages                                          */
/* -------------------------------------------------------------------------- */

export interface Competitor {
  slug: string;
  name: string;
  domain: string;
  url: string;
  /** Direct link to the page a pricing claim came from, so a reader can check
   *  it. Null when the tool publishes no pricing page — itself a finding. */
  pricingUrl: string | null;
  /** One-line descriptor used in cards and the hub table. */
  tagline: string;

  // SEO
  seoTitle: string;
  seoDescription: string;
  h1: string;
  /** Unique intro paragraph — never boilerplate across pages. */
  intro: string;

  /** Fair 2–3 sentence overview of the competitor. */
  overview: string;
  /** Honest competitor strengths. */
  strengths: string[];
  /** Factual points where Makecepeit is stronger. */
  gaps: string[];

  pricing: {
    free: string;
    paid: string;
  };

  cells: Cells;

  /** Balanced recommendation. */
  verdict: string;
  chooseUs: string[];
  chooseThem: string[];

  faqs: { question: string; answer: string }[];
  updated: string; // ISO
}

export const COMPETITORS: Competitor[] = [
  {
    slug: "makereceipt",
    name: "MakeReceipt",
    domain: "makereceipt.com",
    url: "https://makereceipt.com",
    // /pricing and /membership serve the homepage; prices live on /signup.
    pricingUrl: "https://makereceipt.com/signup",
    tagline: "The long-established, membership-based receipt maker",
    seoTitle: "Makecepeit vs MakeReceipt: Receipt Makers Compared (2026)",
    seoDescription:
      "Makecepeit vs MakeReceipt compared: pricing, templates, AI generation, PDF & PNG export and watermarks, and which one fits which need in 2026.",
    h1: "Makecepeit vs MakeReceipt",
    intro:
      `MakeReceipt is one of the oldest online receipt makers, with a broad template library and a membership model that removes watermarks. Makecepeit is a newer, AI-powered receipt maker with ${BRAND_COUNT} named-brand templates, published prices, and no signup to start building; its free downloads carry a watermark. We make Makecepeit, so here is a field-by-field comparison that also says where MakeReceipt is the better pick.`,
    overview:
      "MakeReceipt bills itself as the original online receipt maker. It has more than 500 templates, both by category (restaurant, gas, grocery, retail, taxi, parking) and for named stores such as Walmart, McDonald's, Costco and Nike, supports multiple currencies, and needs no sign-up to start. Its free templates download without a watermark; Standard and Pro templates carry one until you join. The two memberships are priced on its sign-up page rather than a pricing page — $7.99 and $12.79 a month when we read it on 2026-12-14.",
    strengths: [
      "One of the longest-running receipt makers, with strong brand recognition",
      "Free templates download with no watermark and no sign-up",
      "Multi-currency support",
      "More than 500 category and named-store templates, with logo, font and detail editing",
    ],
    gaps: [
      "No AI receipt generator — every field is filled in by hand",
      "The store templates we opened (Walmart and McDonald's, 23 December 2026) are Pro ones, so they carry a watermark until you buy the Pro membership",
      "Membership prices sit on the sign-up page, not a pricing page — its /pricing shows the homepage; Makecepeit publishes $3/wk, $7.99/mo, $49/yr up front",
    ],
    pricing: {
      free: "Free templates download with no watermark and no sign-up; Standard and Pro templates are watermarked until you join.",
      paid: "Two memberships, read on its sign-up page 2026-12-14: Standard $7.99/month (list $9.99) or $57.50/year, and Pro $12.79/month (list $15.99) or $95.90/year, shown as a 20% sale. Each removes the watermark from the templates in its plan; Pro covers every template. Billing recurs until cancelled. The Enterprise tier listed in August is gone, and /pricing and /membership show the homepage.",
    },
    cells: {
      free_start: yes("Free templates, no watermark"),
      no_signup: yes("No signup for free templates"),
      live_preview: yes(),
      // Corrected 2026-12-23. This said "no named brands"; their sitemap lists
      // Walmart, McDonald's, Costco, CVS, Home Depot and Nike templates.
      brand_templates: yes("Walmart, McDonald's, Costco and others"),
      pdf_export: yes("PDF"),
      image_export: yes("PNG"),
      ai_generator: no(),
      saved_history: partial("Not stated"),
      watermark_free: partial("Free templates only; the rest need a membership"),
      transparent_pricing: partial("Priced on the sign-up page, not a pricing page"),
    },
    verdict:
      `It depends on what the receipt is for. If one of MakeReceipt's free templates is enough, it gives you a clean download with no watermark and no account, which Makecepeit's free tier does not. Both have named-store layouts and export PDF and PNG. Makecepeit adds an AI draft from a sentence and a $3 weekly plan that covers every template, with a watermark on free downloads until you pay for it.`,
    chooseUs: [
      "You want an AI generator to draft a receipt from a plain-text description",
      "You need a store layout without a watermark for one week rather than a monthly membership",
      "You want to see exact prices up front and build without an account",
    ],
    chooseThem: [
      "You want a free, watermark-free receipt and one of its free templates is enough",
      "You specifically want the oldest, most recognized receipt-maker brand",
    ],
    faqs: [
      {
        question: "Is Makecepeit a free alternative to MakeReceipt?",
        answer:
          `Yes. Building, previewing and downloading a receipt on Makecepeit needs no account at all; free downloads carry a watermark, and Pro removes it from ${proWeeklyTerms()}, with no account needed. MakeReceipt's free templates download without a watermark and without an account; its Standard and Pro templates stay watermarked until you buy a membership.`,
      },
      {
        question: "How much does MakeReceipt cost?",
        answer:
          "MakeReceipt sells two memberships, priced on its sign-up page rather than a pricing page — read there on 2026-12-14: Standard at $7.99 a month or $57.50 a year, and Pro at $12.79 a month or $95.90 a year, shown as a 20% sale from $9.99 and $15.99 a month. Standard leaves out the templates marked Pro; Pro includes them all. Its free templates need no membership. Makecepeit's Pro is $3/week, $7.99/month or $49/year with every template included.",
      },
      {
        question: "Does MakeReceipt have an AI receipt generator?",
        answer:
          "No. MakeReceipt receipts are filled in by hand. Makecepeit includes an AI generator that drafts a receipt from a short text description — three a month on a free account, unlimited on Pro.",
      },
    ],
    updated: MAKERECEIPT_UPDATED,
  },
  {
    slug: "receiptfaker",
    name: "ReceiptFaker",
    domain: "receiptfaker.com",
    url: "https://www.receiptfaker.com",
    pricingUrl: "https://www.receiptfaker.com/pricing",
    tagline: "A free, no-signup receipt maker with retailer templates",
    seoTitle: "Makecepeit vs ReceiptFaker: Free Receipt Makers Compared (2026)",
    seoDescription:
      "Makecepeit vs ReceiptFaker compared: free tiers, watermarks, brand templates, AI generation and PDF & PNG export, and which one fits which need in 2026.",
    h1: "Makecepeit vs ReceiptFaker",
    intro:
      "ReceiptFaker is a free, browser-based receipt maker with 100+ retailer templates and no signup to use. Makecepeit covers the same free, fast use case and adds an AI generator, saved receipt history on Pro, and PDF as well as PNG export; its free downloads carry a watermark. We make Makecepeit, so weigh that as you read the comparison below.",
    overview:
      "ReceiptFaker offers 100+ templates for major retailers (Walmart, Target, CVS and more), works in the browser with no download, and is mobile-friendly. It is still free to use without an account, and it also sells monthly and yearly subscriptions whose selling points are removing watermarks and unlimited downloads. It carries prominent disclaimers that receipts are for legitimate business, creative and educational use only.",
    strengths: [
      "Free to use without an account",
      "100+ recognizable retailer templates",
      "No signup required and mobile-friendly",
    ],
    gaps: [
      "No AI receipt generator",
      "No saved receipt history is stated (paid plans save your own templates)",
      "Its FAQ names PNG export only; PDF is not mentioned",
    ],
    pricing: {
      free: "Still free to use without an account. Its FAQ says it is free and that paid plans remove the watermark, while another answer in the same FAQ says it adds no watermarks.",
      paid: "Read on 2026-12-14: $16/month or $70/year (list prices $23 and $117, shown as a sale), up from $13.50 and $60 in October. Both are sold on no watermarks, unlimited downloads and saving your own templates, and say \"cancel any time\", so they renew until cancelled.",
    },
    cells: {
      free_start: yes("Free to use"),
      no_signup: yes("No signup required"),
      live_preview: yes(),
      brand_templates: yes("100+ retailers"),
      pdf_export: partial("FAQ names PNG only"),
      image_export: yes("PNG"),
      ai_generator: no(),
      saved_history: no("Not stated"),
      watermark_free: partial("Paid plans sell watermark removal"),
      transparent_pricing: yes("Monthly and yearly prices listed"),
    },
    verdict:
      `For a quick, free receipt with no account, both tools do the job, and ReceiptFaker's form is the simpler of the two. Makecepeit is the fit when you want to draft receipts with AI, re-open past receipts, export a PDF, or need one of ${BRAND_COUNT} specific store layouts. Both sell a paid plan to remove watermarks: ReceiptFaker at $16 a month, Makecepeit from $3 a week.`,
    chooseUs: [
      "You want an AI generator and saved receipt history",
      "You need reliable PDF and high-resolution PNG export",
      "You prefer a tool positioned around legitimate record-keeping",
    ],
    chooseThem: [
      "You only need a one-off free receipt and nothing else",
      "You want the simplest possible no-signup form",
    ],
    faqs: [
      {
        question: "Should I use Makecepeit or ReceiptFaker?",
        answer:
          `They overlap on the free, no-signup basics. For a single quick receipt, ReceiptFaker is enough. Makecepeit adds an AI generator, saved history on Pro, PDF as well as PNG export, and ${BRAND_COUNT} named-brand templates, which matter if you make receipts regularly. We make Makecepeit.`,
      },
      {
        question: "Is ReceiptFaker free?",
        answer:
          "Yes for basic use — it still offers a free generator with no sign-up. It also sells subscriptions — $16/month or $70/year when we checked on 2026-12-14 — whose selling points are removing watermarks, unlimited downloads and saved templates. Makecepeit is also free to build, preview and download with no account; its free downloads are watermarked, and a Pro plan removes the watermark.",
      },
      {
        question: "Are these receipts legal?",
        answer:
          "Making a receipt is legal for legitimate purposes such as issuing receipts to your own customers, bookkeeping and design mockups. A made receipt is not issued by any store, so it is not proof of purchase. Using any receipt maker to defraud a business or person is illegal. Both tools state legitimate-use-only terms.",
      },
    ],
    updated: RECEIPTFAKER_UPDATED,
  },
  {
    slug: "receiptbaker",
    name: "ReceiptBaker",
    domain: "receiptbaker.com",
    url: "https://receiptbaker.com",
    pricingUrl: "https://receiptbaker.com/pricing",
    tagline: "An AI-enabled receipt generator with a content blog",
    seoTitle: "Makecepeit vs ReceiptBaker: AI Receipt Maker Comparison 2026",
    seoDescription:
      "Makecepeit vs ReceiptBaker compared: AI receipt generation, templates, pricing transparency, PDF & PNG export. See which receipt maker to pick in 2026.",
    h1: "Makecepeit vs ReceiptBaker",
    intro:
      `ReceiptBaker is a receipt generator that offers an AI receipt tool, a custom receipt maker and a content blog covering topics like rental receipts. Makecepeit also offers AI generation, plus ${BRAND_COUNT} named-brand templates and PDF export, but its free downloads carry a watermark where ReceiptBaker's don't. We make Makecepeit; here is a side-by-side look.`,
    overview:
      "ReceiptBaker provides a receipt generator, an AI receipt generator, a custom receipt maker and a template library, alongside an active blog (how-to guides, rental payment receipts and more). Read in a browser on 2026-12-14, its homepage and FAQ say the generator is completely free, with no watermark and no sign-up, and downloads PNG images. Its two paid plans — weekly and monthly — meter AI generations and photorealistic renders. Its pricing page renders prices in the browser rather than in the served HTML, so an automated check comes back empty.",
    strengths: [
      "Offers an AI receipt generator and a custom receipt maker",
      "Active blog with practical guides (e.g. rental receipts for landlords and tenants)",
      "Covers niche receipt types such as rent and rental receipts",
    ],
    gaps: [
      "Both paid plans meter AI — 25 generations a week or 100 a month",
      `A smaller store library: about 50 example templates when we read its site on 23 December 2026, against Makecepeit's ${BRAND_COUNT}`,
      "PNG export only — its FAQ names no PDF",
    ],
    pricing: {
      free: "Free with no watermark and no sign-up, according to its homepage and FAQ (read 2026-12-14). Downloads are PNG images.",
      paid: "Two plans, read on 2026-12-14 and unchanged since October: Weekly $5.00 (list $7.50) with 25 AI generations and 8 photorealistic renders, and Monthly $12.00 (list $20.00) with 100 AI generations and 30 photorealistic renders. Both say \"cancel anytime\", so they renew until cancelled.",
    },
    cells: {
      free_start: yes("Free, no watermark"),
      // Both corrected 2026-08-22 against their live site. "Not confirmed" was
      // wrong — their homepage states "No signup required".
      // Corrected again 2026-12-23: the store row said they had no named
      // brands. /examples lists about 50, Walmart, Target and Costco included.
      no_signup: yes("No signup required"),
      live_preview: yes(),
      brand_templates: yes("About 50, including Walmart and Target"),
      pdf_export: no("PNG only"),
      image_export: yes("PNG"),
      ai_generator: yes("AI receipt generator"),
      saved_history: partial("Not stated"),
      watermark_free: yes("Free, per its FAQ"),
      transparent_pricing: yes("Weekly and monthly prices listed"),
    },
    verdict:
      `For a plain receipt image, ReceiptBaker's free generator is hard to beat: no watermark and no account. That includes its store templates, such as Walmart and Target. Where the two differ is AI, format and range. ReceiptBaker meters AI — $5 a week for 25 generations, or $12 a month for 100 — and exports PNG only. Makecepeit is $3 a week or $7.99 a month for unlimited AI generation, cancels in one click, exports PDF and PNG, and has a wider store library (${BRAND_COUNT} layouts); its own free download is watermarked. ReceiptBaker is worth a look if its blog, rental-receipt templates or photorealistic renders match your niche.`,
    chooseUs: [
      "You want AI generation and pricing you can see before committing",
      `You need a store that isn't among ReceiptBaker's: Makecepeit has ${BRAND_COUNT} store layouts`,
      "You want unlimited AI generation rather than a monthly quota",
    ],
    chooseThem: [
      "You want a free PNG with no watermark, including for the stores it covers",
      "You specifically want its rental/rent-receipt guides and templates",
      "You rely on its blog content for how-to guidance",
    ],
    faqs: [
      {
        question: "Do both Makecepeit and ReceiptBaker have AI receipt generators?",
        answer:
          "Yes. Both offer AI-assisted receipt generation. Makecepeit's AI is free for three receipts a month and unlimited on Pro, with prices published on the pricing page.",
      },
      {
        question: "How much does ReceiptBaker cost?",
        answer:
          "Its basic generator is free with no watermark. Read on 2026-12-14, it also sells two plans for AI: $5 a week (25 AI generations, 8 photorealistic renders) or $12 a month (100 AI generations, 30 renders), both renewing until cancelled. Makecepeit's Pro is $3/week, $7.99/month or $49/year with unlimited AI generation, also renewing until cancelled, with a one-click cancel on the account page.",
      },
      {
        question: "Which has more brand templates?",
        answer:
          `Makecepeit offers ${BRAND_COUNT} named-brand templates. ReceiptBaker's examples page lists about 50 templates, most of them named stores such as Walmart, Target and Costco, and they download free as PNG images. Counted on its live site on 23 December 2026.`,
      },
    ],
    updated: RECEIPTBAKER_UPDATED,
  },
];

export function competitorBySlug(slug: string): Competitor | undefined {
  return COMPETITORS.find((c) => c.slug === slug);
}

/* -------------------------------------------------------------------------- */
/*  Other well-known alternatives — lighter cards on the /alternatives hub    */
/*  (no full "vs" page yet). Kept factual, with public pricing where known.   */
/* -------------------------------------------------------------------------- */

export interface OtherAlternative {
  name: string;
  url: string;
  blurb: string;
  pricing: string;
  bestFor: string;
}

export const OTHER_ALTERNATIVES: OtherAlternative[] = [
  {
    name: "Receiptmakerly",
    url: "https://receiptmakerly.com",
    blurb:
      "A polished receipt maker with custom fonts and a wide style library. Subscription-only, with no free tier, but every plan includes all templates and watermark-free PDF or PNG export, and receipts can be emailed to a customer.",
    pricing: "$8.90/mo or $47/yr, 14-day refund policy (no free tier; checked 15 Dec 2026)",
    bestFor: "Regular use on a flat subscription, with custom fonts and PDF export.",
  },
  {
    name: "ExpressExpense",
    url: "https://expressexpense.com",
    blurb:
      "A receipt maker with iOS and Android apps and one free receipt style. Full access is a monthly or annual membership.",
    // The "$9–$49/mo" range that used to sit here had no source, on a page that
    // promises every figure links to one. Rechecked 2026-08-22: their /pricing
    // and /membership both 302 to the homepage, so no price is publicly
    // quotable. Say that, rather than repeat an unsourced number.
    pricing: "One free receipt style; membership price not published (checked 14 Dec 2026)",
    bestFor: "Users who want native mobile apps alongside the web tool.",
  },
];

/**
 * How many generators /alternatives ranks: Makecepeit, the tracked competitors
 * and the other alternatives. The home page link quoted "7" while the page
 * showed 6 (audit, 2026-12-14), so both now count the same arrays.
 */
export const ALTERNATIVE_COUNT = 1 + COMPETITORS.length + OTHER_ALTERNATIVES.length;
