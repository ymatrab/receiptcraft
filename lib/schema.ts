import { SITE, absoluteUrl } from "@/lib/site";

/**
 * The subject entity for a template-style page — the JSON-LD statement of what
 * the page actually *is*, as opposed to where it sits (BreadcrumbList) or what
 * it answers (FAQPage).
 *
 * Worth being clear about what this earns, because the examples page already
 * dropped an ItemList on the grounds that schema earning nothing is noise:
 * `CreativeWork` is **not** a Google rich-result type and will not change how
 * the blue link renders. It is here for retrieval and entity understanding —
 * the AI crawlers named in app/robots.ts read JSON-LD to decide what a page is
 * about before deciding whether to cite it, and until now /brands, /examples
 * and /templates described only their breadcrumbs and their FAQs. A page whose
 * only typed statement is "this is a list of links back to the homepage"
 * classifies badly.
 *
 * Kept deliberately small. Every property here is something the page genuinely
 * asserts elsewhere in its own markup; nothing is inferred or padded out to
 * look richer.
 */
export function creativeWorkJsonLd({
  name,
  description,
  path,
  about,
  dateModified,
  image,
}: {
  name: string;
  description: string;
  /** Site-relative canonical path, e.g. `/brands/walmart`. */
  path: string;
  /**
   * The real-world thing the page is about — a brand name on /brands and
   * /examples. Emitted as a bare `Thing`, never as `brand` or `publisher`:
   * "this page is about Walmart receipts" is true, "this was published by
   * Walmart" is not, and the second is the claim a wrong property makes.
   */
  about?: string;
  /** ISO date, from the same content-dates constant the sitemap uses. */
  dateModified?: string;
  /** Site-relative path of the page's own picture; the site-wide one if absent. */
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: "en",
    image: absoluteUrl(image ?? "/opengraph-image"),
    creator: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    ...(about ? { about: { "@type": "Thing", name: about } } : {}),
    ...(dateModified ? { dateModified } : {}),
  };
}

/**
 * The subject entity for a brand or template page: the receipt builder itself,
 * opened on this layout.
 *
 * Added 2026-12-22. Every competitor that kept its rankings through the
 * December 2026 core update marks these pages as a SoftwareApplication or
 * WebApplication with an Offer (docs/competitor-comparison-2026-12-22.md);
 * ours said only CreativeWork, an article. The page is a working tool: the
 * sample on it opens in the builder, so this is what it genuinely is.
 *
 * The Offer is the free tier, as on /create: building and downloading cost
 * nothing, and a free download carries a watermark. `about` keeps the brand a
 * plain Thing, never `brand`, `publisher` or `provider`.
 */
export function webApplicationJsonLd({
  name,
  description,
  path,
  about,
  dateModified,
  image,
}: {
  /** The page's heading, e.g. "Walmart Receipt Generator & Template". */
  name: string;
  description: string;
  /** Site-relative canonical path, e.g. `/brands/walmart`. */
  path: string;
  about?: string;
  /** ISO date, from the same content-dates constant the sitemap uses. */
  dateModified?: string;
  /** Site-relative path of the page's own picture; the site-wide one if absent. */
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: "en",
    image: absoluteUrl(image ?? "/opengraph-image"),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires a web browser with JavaScript",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free to build and download; free downloads carry a watermark.",
    },
    creator: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
    ...(about ? { about: { "@type": "Thing", name: about } } : {}),
    ...(dateModified ? { dateModified } : {}),
  };
}
