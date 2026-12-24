import { consolidationTarget } from "./consolidated-posts";
import { isRemovedPost } from "./removed-posts";
import { mergedPageTarget } from "./merged-pages";
import { BLOCKED_LAYOUTS, isRemovedPage } from "./retired-pages";

const OWN_ORIGIN = /^https?:\/\/(?:www\.)?makecepeit\.com(?=\/|$)/i;

/**
 * Where a link written in an article or a data file should point today, or
 * null when its page was deleted, in which case the words are shown without a
 * link. Links to a merged page go straight to the page that replaced it, so no
 * reader or crawler is sent through a redirect.
 *
 * Added with the 2026-12-24 cleanup, which took 460 pages off the site: the
 * articles live in Sanity and link each other by hand, and this keeps every
 * one of those links right without editing each article.
 */
export function liveHref(href: string): string | null {
  const local = href.replace(OWN_ORIGIN, "");
  const path = local === "" ? "/" : local;
  if (!path.startsWith("/") || path.startsWith("//")) return href;

  const [, pathname, rest] = /^([^?#]*)(.*)$/.exec(path)!;
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;

  if (clean === "/create") {
    const slug = /[?&]template=([a-z0-9-]+)/.exec(rest)?.[1];
    return slug && BLOCKED_LAYOUTS.has(slug) ? "/create" : href;
  }
  if (isRemovedPage(clean)) return null;
  const merged = mergedPageTarget(clean);
  if (merged) return liveHref(merged);
  const post = /^\/blog\/([a-z0-9-]+)$/.exec(clean)?.[1];
  if (post) {
    if (isRemovedPost(post)) return null;
    const target = consolidationTarget(post);
    if (target) return liveHref(target);
  }
  return href;
}
