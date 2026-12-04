/**
 * One researched receipt guide per store.
 *
 * Until December 2026 every store had three guides (lost receipt, receipt
 * copy, and returns or refunds), each built from a shared text with the
 * store's name filled in. Two guides of the same kind shared about 82% of
 * their wording, and the three for one store repeated the same few facts.
 * Those 219 pages were about half of what Google showed for the site, and
 * they are the largest match to Google's scaled-content and doorway rules in
 * the investigation of the 2026-12-03 demotion
 * (docs/google-drop-investigation-2026-12-04.md).
 *
 * A store listed here gets one guide instead, written from that store's own
 * help pages:
 *
 *  - `slug` is one of the store's three old addresses, the one Google showed
 *    most. The other two redirect to it (lib/intent-pages.ts guideRedirect).
 *  - Every factual sentence is backed by a page in `sources` that was opened
 *    and read on the `checked` date. Where a store does not publish something,
 *    the guide says so or leaves it out. Nothing is filled in from memory.
 *  - The text never mentions this site or its builder. The page adds one
 *    plainly worded offer after the guide, and nothing else.
 *  - A guide is indexable by Google; a store without one keeps its templated
 *    guides, which Google is told not to index.
 *
 * Adding a store is adding an entry. Removing the entry restores the store's
 * three templated guides and their addresses.
 */

export interface StoreGuideSection {
  heading: string;
  body?: string;
  /** An ordered list of short instructions. */
  steps?: string[];
}

export interface StoreGuideSource {
  title: string;
  url: string;
  /** The day the page was opened and read (ISO date). */
  checked: string;
}

export interface StoreGuide {
  /** The guide's address under /receipt-help/. */
  slug: string;
  /** Page title, without the site name. */
  title: string;
  /** Meta description, 140–160 characters. */
  description: string;
  h1: string;
  /** The store-specific short answer. */
  lead: string;
  sections: StoreGuideSection[];
  faqs: { question: string; answer: string }[];
  sources: StoreGuideSource[];
  /** The day this guide went live in this form: its sitemap and "Reviewed" date. */
  updated: string;
}

/** Keyed by brand slug (the same slugs as BRANDS in lib/intent-pages.ts). */
export const STORE_GUIDES: Readonly<Record<string, StoreGuide>> = {};
