import type { NextConfig } from "next";
import { mergedPagePairs } from "./lib/merged-pages";
import { REMOVED_POSTS } from "./lib/removed-posts";
import { removedPageSlugs } from "./lib/retired-pages";

/**
 * Deleted pages, sent to app/gone (410). Slugs are grouped into a few rules per
 * section: one rule each would use up hundreds of routes, and one rule for all
 * would pass the 4,096-character limit on a source.
 */
function goneRewrites() {
  const sections = { blog: [...REMOVED_POSTS], ...removedPageSlugs() };
  return Object.entries(sections).flatMap(([section, slugs]) => {
    const rules = [];
    for (let i = 0; i < slugs.length; i += 50) {
      rules.push({
        source: `/${section}/:slug(${slugs.slice(i, i + 50).join("|")})`,
        destination: "/gone",
      });
    }
    return rules;
  });
}

// Security headers applied to every route. HSTS is already injected by Vercel's
// edge; we re-declare it here so the policy is owned by the app and survives a
// platform move. The CSP intentionally only sets `frame-ancestors` (clickjacking
// protection) — a full resource CSP would need to allowlist GA4, Clarity, Stripe,
// Supabase and Sanity and be verified against the live deploy before shipping.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  typescript: { ignoreBuildErrors: true },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // The site's old Vercel address served a full copy of every page (200,
      // canonical pointing at www). Exactly that host goes to the same path on
      // the real domain. Matched on the host alone: preview deployments live on
      // other *.vercel.app names and must keep working.
      {
        source: "/:path*",
        has: [{ type: "host", value: "receiptcraft-pi.vercel.app" }],
        destination: "https://www.makecepeit.com/:path*",
        permanent: true,
      },
      // We ship the icon as /icon.svg, but browsers, crawlers and social
      // scrapers still probe the legacy /favicon.ico path — send them to the
      // SVG instead of returning a 404.
      { source: "/favicon.ico", destination: "/icon.svg", permanent: true },
      // 2026-12-05: the four payment-app brand pages were replaced by one
      // neutral page, the payment receipt template. Fake payment-app
      // confirmations are a common scam, and a third of the old top page's
      // identifiable Google clicks came from "fake … receipt" searches. The
      // brands are gone from lib/brands.ts, so these addresses would 404
      // without this.
      ...["paypal", "venmo", "cash-app", "zelle"].map((slug) => ({
        source: `/brands/${slug}`,
        destination: "/templates/payment-receipt",
        permanent: true,
      })),
      // 2026-12-27: the site credits the company, not a person, so the personal
      // author pages are gone.
      { source: "/authors/:slug", destination: "/authors", permanent: true },
      // Pages merged into another one (lib/merged-pages.ts, 2026-12-24).
      ...mergedPagePairs().map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async rewrites() {
    return { beforeFiles: goneRewrites(), afterFiles: [], fallback: [] };
  },
};

export default nextConfig;
