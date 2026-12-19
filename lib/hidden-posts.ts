/**
 * Blog posts Google is asked not to index (2026-12-13).
 *
 * From the blog audit of 2026-12-13 (docs/blog-audit-2026-12-13.md), after the
 * site-wide Google demotion of 2026-12-03. Together these 65 posts earned
 * 2,939 Google impressions and 27 clicks from 4 September to 2 December 2026,
 * and none links an outside source. The owner accepted the list on 2026-12-13.
 *
 * Same pattern as the templated receipt-help guides and the zero-impression
 * examples (lib/examples.ts): a `googlebot: noindex, follow` tag only
 * (app/blog/[slug]/page.tsx), so Bing and every other engine keep them. The
 * posts stay live, stay on /blog and look the same to visitors. They are left
 * out of the sitemap (lib/sitemap-sections.ts).
 *
 * 2026-12-19: 66 of the 71 posts on this list were removed outright
 * (lib/removed-posts.ts) and 2 were redirected (lib/consolidated-posts.ts).
 * The three left wait for a rewrite.
 *
 * Deleting a slug here brings that post back for Google. Do that when a post
 * has been rewritten from sources, not before.
 */
export const POSTS_HIDDEN_FROM_GOOGLE: ReadonlySet<string> = new Set([
  // louisvuitton.com and homedepot.com refuse automated reading; bring each
  // back once someone has read those pages and the post is rewritten from them.
  "louis-vuitton-receipt", "home-depot-lowes-receipt-reprint",
  // Bing still shows it (190 impressions, 4 clicks Sep 3 – Dec 12, 2026), so it
  // was kept for a rewrite rather than removed.
  "credit-card-receipt-explained",
]);

export function isHiddenFromGoogle(slug: string): boolean {
  return POSTS_HIDDEN_FROM_GOOGLE.has(slug);
}
