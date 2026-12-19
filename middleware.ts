import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { supabaseConfigured } from "@/lib/supabase/config";
import { isRemovedPost } from "@/lib/removed-posts";

/** Signed-in-only areas, gated here rather than inside the pages. */
const PROTECTED = ["/account"];

/**
 * 410 Gone for blog posts removed on 2026-12-19 (lib/removed-posts.ts). A page
 * can only answer 404, and 410 tells crawlers the removal is deliberate, so
 * they drop the URL sooner. Answered before the session refresh: nothing here
 * needs it.
 */
function gone(): NextResponse {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width, initial-scale=1"><title>This article was removed | Makecepeit</title></head><body style="font-family:system-ui,sans-serif;max-width:36rem;margin:4rem auto;padding:0 1rem;line-height:1.6"><h1>This article was removed</h1><p>We took it down while improving the blog.</p><p><a href="/blog">Read the blog</a> or <a href="/create">make a receipt</a>.</p></body></html>`;
  return new NextResponse(html, {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export async function middleware(request: NextRequest) {
  const removed = /^\/blog\/([a-z0-9-]+)\/?$/.exec(request.nextUrl.pathname);
  if (removed && isRemovedPost(removed[1])) return gone();

  const { response, user } = await updateSession(request);

  const { pathname, search } = request.nextUrl;
  const needsAuth = PROTECTED.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  if (needsAuth && supabaseConfigured && !user) {
    /**
     * Gate here, not in the page.
     *
     * The pages still call redirect() as a backstop, but that redirect now sits
     * under the Suspense boundary app/account/loading.tsx creates — so Next
     * streams a 200 carrying the loading skeleton and only bounces once the
     * client payload runs. A visitor without JavaScript sits on a skeleton of a
     * page they are not allowed to see, forever. Redirecting before the render
     * starts makes it a real HTTP redirect again.
     */
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?next=${encodeURIComponent(`${pathname}${search}`)}`;

    const redirect = NextResponse.redirect(url);
    // Carry the refreshed auth cookies onto the redirect. Dropping them here is
    // the classic Supabase SSR mistake: the session refresh is silently lost and
    // the user is bounced again on their next request.
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    return redirect;
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Run on all paths except static assets and image optimization files.
     * This keeps the auth session fresh across the whole app.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
