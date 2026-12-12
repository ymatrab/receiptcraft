import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Retrieval crawlers — the ones that fetch a page to answer a question a user
 * just asked, and can cite us in the answer.
 *
 * The wildcard rule below already allows these, so naming them changes nothing
 * today. They are listed anyway so the intent is auditable: if the wildcard is
 * ever tightened, an explicit block keeps AI retrieval working instead of
 * silently cutting off every citation the GEO work is aimed at.
 *
 * Training crawlers (GPTBot, Google-Extended, ClaudeBot) are a separate
 * decision and are deliberately NOT listed here. They remain allowed by the
 * wildcard. Recorded so that staying allowed is a choice rather than an
 * oversight — blocking them would not affect retrieval or citation.
 */
const AI_RETRIEVAL_AGENTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "Bingbot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  // Same access as the wildcard: private routes stay private for AI crawlers
  // too. An explicit rule replaces the wildcard for a named agent rather than
  // adding to it, so these must be repeated, not omitted.
  const allow = ["/", "/api/logo"];
  // /login?next=… variants are NOT blocked here, on purpose (changed
  // 2026-12-12). From 2026-09-03 they were disallowed to save crawl budget, but
  // a blocked URL can't show Google its noindex tag, so links to the variants
  // left some of them "Indexed, though blocked by robots.txt" in Search Console:
  // URL-only index entries we can't remove. Letting Googlebot fetch them means
  // it reads the noindex in app/login/page.tsx and drops them. The crawl cost is
  // small on a site this size; index noise matters more while Google is
  // re-judging the site.
  const disallow = ["/admin", "/account", "/api/"];

  return {
    rules: [
      {
        userAgent: "*",
        // Allow the brand-logo proxy that brand/example pages embed — longest
        // match wins, so /api/logo stays crawlable while the rest of /api/ and
        // the private routes stay out of the index.
        allow,
        // /login and its ?next=/?signup= variants are crawlable. Bare /login
        // is indexable for the branded "makecepeit login" query; the variants
        // carry noindex (see the note above).
        disallow,
      },
      ...AI_RETRIEVAL_AGENTS.map((userAgent) => ({ userAgent, allow, disallow })),
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
