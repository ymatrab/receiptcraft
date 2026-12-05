import type { NextConfig } from "next";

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
    ];
  },
};

export default nextConfig;
