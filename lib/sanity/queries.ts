import { groq } from "next-sanity";
import { sanityClient } from "./client";
import { isRetiredPost, withoutConsolidated } from "../consolidated-posts";
import { sanityConfigured } from "./config";

export interface BlogPostStub {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  /**
   * When a reader-visible part of the post last really changed, set by hand in
   * Sanity ("Content updated"). Not Sanity's own `_updatedAt`: that moves on any
   * edit, even a one-link swap, and showing it as "Updated" would claim
   * freshness the text does not have — the thing Google's freshness guidance
   * warns about. Carried on the stub because the sitemap is built from the list.
   * Read it through `postLastModified`, never directly.
   */
  contentUpdatedAt?: string;
  mainImage?: import("@sanity/image-url/lib/types/types").SanityImageSource;
  category?: string;
}

export interface BlogPostFaq {
  question: string;
  answer: string;
}

export interface BlogPost extends BlogPostStub {
  body?: unknown;
  seoTitle?: string;
  seoDescription?: string;
  authorName?: string;
  authorSlug?: string;
  authorJobTitle?: string;
  faqs?: BlogPostFaq[];
}

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * The date a post was last really changed, or null when it has not changed
 * since publication. One rule for the page's "Updated" line, its BlogPosting
 * `dateModified` and the sitemap, so the three can never disagree.
 *
 * Only a `contentUpdatedAt` at least a day after `publishedAt` counts: a same-day
 * correction is part of publishing, and a date before publication (bulk-authored
 * posts were written before their scheduled date) would make dateModified
 * precede datePublished.
 */
export function postContentUpdated(p: { publishedAt?: string; contentUpdatedAt?: string }): string | null {
  if (!p.publishedAt || !p.contentUpdatedAt) return null;
  const updated = new Date(p.contentUpdatedAt).getTime();
  const published = new Date(p.publishedAt).getTime();
  if (Number.isNaN(updated) || Number.isNaN(published)) return null;
  return updated - published >= DAY_MS ? p.contentUpdatedAt : null;
}

/** `postContentUpdated`, or the publish date when the post has not changed since. */
export function postLastModified(p: { publishedAt?: string; contentUpdatedAt?: string }): string | undefined {
  return postContentUpdated(p) ?? p.publishedAt;
}

// Only published posts whose publish date has passed — lets Sanity schedule posts.
const PUBLISHED = `_type == "post" && !(_id in path("drafts.**")) && publishedAt <= now()`;

const LIST_QUERY = groq`*[${PUBLISHED}] | order(publishedAt desc){
  _id, contentUpdatedAt, title, "slug": slug.current, excerpt, publishedAt, mainImage,
  "category": category->title
}`;

const SLUGS_QUERY = groq`*[${PUBLISHED}].slug.current`;

const POST_QUERY = groq`*[${PUBLISHED} && slug.current == $slug][0]{
  _id, contentUpdatedAt, title, "slug": slug.current, excerpt, publishedAt, mainImage, body,
  seoTitle, seoDescription, faqs, "category": category->title,
  "authorName": author->name, "authorSlug": author->slug.current, "authorJobTitle": author->jobTitle
}`;

/**
 * Every live post, consolidated ones removed.
 *
 * Filtered here rather than at each call site because this one helper feeds the
 * blog index, the sitemap, llms-full.txt, the author pages and the related-post
 * picker. A post folded into another page must not keep appearing in listings
 * or get submitted for indexing — see lib/consolidated-posts.ts.
 */
export async function getAllPosts(): Promise<BlogPostStub[]> {
  if (!sanityConfigured) return [];
  try {
    return withoutConsolidated<BlogPostStub>(await sanityClient.fetch(LIST_QUERY));
  } catch {
    return [];
  }
}

export async function getPostSlugs(): Promise<string[]> {
  if (!sanityConfigured) return [];
  try {
    const slugs: string[] = await sanityClient.fetch(SLUGS_QUERY);
    // Consolidated posts are redirected and removed posts answer 410, so
    // pre-rendering them would build a page nobody can reach.
    return slugs.filter((s) => !isRetiredPost(s));
  } catch {
    return [];
  }
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  if (!sanityConfigured) return null;
  try {
    return await sanityClient.fetch(POST_QUERY, { slug });
  } catch {
    return null;
  }
}

const LIVE_QUERY = groq`defined(*[${PUBLISHED} && slug.current == $slug][0]._id)`;

/**
 * Whether a post is live right now, read past the CDN. The publish webhook asks
 * this seconds after Sanity's write, before the CDN has caught up, and a stale
 * "no" would keep a fresh post from being submitted to IndexNow until the cron.
 * Scheduled posts answer false until their publishedAt passes.
 */
export async function isPostLive(slug: string): Promise<boolean> {
  if (!sanityConfigured || isRetiredPost(slug)) return false;
  try {
    return await sanityClient.withConfig({ useCdn: false }).fetch(LIVE_QUERY, { slug });
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------------------- */
/*  Authors                                                                   */
/* -------------------------------------------------------------------------- */

export interface Author {
  name: string;
  slug: string;
  bio?: string;
  jobTitle?: string;
  sameAs?: string[];
  postCount?: number;
}

/**
 * Slug for an author page.
 *
 * The `slug` field was added to the schema after the existing author document
 * was created, so it is empty until someone opens the Studio. Deriving it from
 * the name means author pages work immediately rather than 404ing on a field
 * nobody has filled in yet, and a slug set later simply takes precedence.
 */
export function authorSlug(a: { slug?: string | null; name: string }): string {
  if (a.slug) return a.slug;
  return a.name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const AUTHOR_FIELDS = `name, "slug": slug.current, bio, jobTitle, sameAs,
  "postCount": count(*[${PUBLISHED} && references(^._id)])`;

const AUTHORS_QUERY = groq`*[_type == "author"]{ ${AUTHOR_FIELDS} }`;

export async function getAuthors(): Promise<Author[]> {
  if (!sanityConfigured) return [];
  try {
    const rows: Author[] = await sanityClient.fetch(AUTHORS_QUERY);
    return rows.map((a) => ({ ...a, slug: authorSlug(a) }));
  } catch {
    return [];
  }
}

/** One author by slug, matching either the stored slug or the derived one. */
export async function getAuthor(slug: string): Promise<Author | null> {
  const all = await getAuthors();
  return all.find((a) => a.slug === slug) ?? null;
}
