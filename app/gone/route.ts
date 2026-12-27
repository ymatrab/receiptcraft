/**
 * 410 Gone for deleted pages: blog posts (lib/removed-posts.ts, 2026-12-19) and
 * store, guide and template pages (lib/retired-pages.ts, 2026-12-24). A page
 * can only answer 404, and 410 tells crawlers the removal is deliberate, so
 * they drop the URL sooner.
 *
 * next.config.ts rewrites each deleted address here. It used to be answered in
 * middleware.ts, which meant running a function on every request to the site.
 * The CDN keeps this answer for a day.
 */
export const dynamic = "force-dynamic";

export function GET(): Response {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width, initial-scale=1"><title>This page was removed | Makecepeit</title></head><body style="font-family:system-ui,sans-serif;max-width:36rem;margin:4rem auto;padding:0 1rem;line-height:1.6"><h1>This page was removed</h1><p>We took it down while tidying the site. These are still here:</p><ul><li><a href="/templates">Receipt templates</a></li><li><a href="/brands">Store receipt layouts</a></li><li><a href="/create">The receipt maker</a></li><li><a href="/blog">The blog</a></li></ul></body></html>`;
  return new Response(html, {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
