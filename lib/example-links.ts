import { EXAMPLES, LIVE_EXAMPLES, type Example } from "./examples";
import { BRAND_TEMPLATES } from "./brands";
import { BLOCKED_LAYOUTS, REMOVED_BRANDS } from "./retired-pages";

/**
 * Which brand page an example belongs to, and the reverse.
 *
 * Until 2026-11-16 the link only ran one way: an example linked its brand page,
 * but no brand or template page linked back to its examples. The only route in
 * was the paginated /examples index, so the crawl report listed most examples as
 * orphans (no body-copy link at all), and several were crawled and not indexed.
 *
 * Matching is by name, as the example page always did, with two corrections:
 * a leading "The" is ignored ("The Home Depot" is Home Depot), and a few
 * examples name the company rather than the brand page's short name.
 */

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/^the\s+/, "")
    .replace(/[^a-z0-9]/g, "");

/** Example brand name (normalised) → brand slug, where the names differ. */
const ALIASES: Readonly<Record<string, string>> = {
  costcowholesale: "costco",
  wholefoodsmarket: "whole-foods",
};

const BRAND_BY_NAME: ReadonlyMap<string, string> = (() => {
  const m = new Map<string, string>();
  for (const t of BRAND_TEMPLATES) {
    for (const key of [norm(t.shortName), norm(t.name.replace(/ Receipt$/, ""))]) {
      if (!m.has(key)) m.set(key, t.slug);
    }
  }
  const slugs = new Set(BRAND_TEMPLATES.map((t) => t.slug));
  for (const [name, slug] of Object.entries(ALIASES)) {
    if (slugs.has(slug) && !m.has(name)) m.set(name, slug);
  }
  return m;
})();

/** The brand page slug for an example, or undefined when there is none. */
export function brandSlugForExample(ex: Example): string | undefined {
  return BRAND_BY_NAME.get(norm(ex.brand));
}

/** Examples that show this brand's receipts. */
export function examplesForBrand(brandSlug: string): Example[] {
  return EXAMPLES.filter((ex) => brandSlugForExample(ex) === brandSlug);
}

/**
 * Examples built on this template that have no brand page of their own — the
 * independent businesses (a vet, a plumber, a farmers market) and the brands
 * we carry no template for. Examples with a brand page are linked from it, so
 * listing them here too would only repeat links.
 */
export function examplesForTemplate(templateSlug: string): Example[] {
  return EXAMPLES.filter((ex) => ex.base === templateSlug && !brandSlugForExample(ex));
}

/**
 * The examples a brand or template page links today: live ones only, since a
 * retired example redirects back to that same page (2026-12-19). The two
 * functions above keep the full list because lib/content-dates.ts dates pages
 * by the links they gained on 2026-11-16, and that history must not move.
 */
export function liveExamplesForBrand(brandSlug: string): Example[] {
  return LIVE_EXAMPLES.filter((ex) => brandSlugForExample(ex) === brandSlug);
}

export function liveExamplesForTemplate(templateSlug: string): Example[] {
  return LIVE_EXAMPLES.filter((ex) => ex.base === templateSlug && !brandSlugForExample(ex));
}

/**
 * Where a retired example redirects (2026-12-19): its brand page, where the
 * visitor can make that receipt, or the template it was built on. Null for a
 * store whose layout was withdrawn (2026-12-24): that sample is simply gone.
 */
export function retiredExampleTarget(ex: Example): string | null {
  const brand = brandSlugForExample(ex);
  if (brand && BLOCKED_LAYOUTS.has(brand)) return null;
  return brand && !REMOVED_BRANDS.has(brand) ? `/brands/${brand}` : `/templates/${ex.base}`;
}
