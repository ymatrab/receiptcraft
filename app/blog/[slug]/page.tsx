import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { getPost, getPostSlugs, authorSlug, postContentUpdated, postLastModified } from "@/lib/sanity/queries";
import { consolidationTarget } from "@/lib/consolidated-posts";
import { isHiddenFromGoogle } from "@/lib/hidden-posts";
import { isRemovedPost } from "@/lib/removed-posts";
import { liveHref } from "@/lib/live-href";
import { urlForImage, sanityImageProps, sanityImageDimensions } from "@/lib/sanity/client";
import { fitSeoDescription } from "@/lib/seo-description";
import { absoluteUrl, SITE } from "@/lib/site";
import { PLANS, formatPlanPrice, proWeeklyTerms } from "@/lib/plans";
import { hubForPost } from "@/lib/related-posts";
import HandoffCard from "@/components/HandoffCard";
import OfferBar from "@/components/OfferBar";
import SideOfferCard from "@/components/SideOfferCard";

/**
 * Posts where the builder is what the visitor came for, not a footnote.
 *
 * `best-free-receipt-generator` outranks /create on the terms the product
 * actually sells. Semrush, 2026-09-09: "receipt maker" at 60 against /create at
 * 92, "receipt generator" at 63 with /create absent from the SERP, across 45
 * ranking keywords worth 24,770 searches a month.
 *
 * It is not a new arrival, and an earlier draft of this comment said it was.
 * Semrush listed no keywords for the URL on 2026-08-17 and 45 on 09-09, but
 * that is Semrush's coverage catching up, not the page appearing from nothing:
 * lib/consolidated-posts.ts already recorded it at 543 impressions and position
 * 67.8 for "receipt maker" from Search Console on 2026-09-01, which is why that
 * file deliberately does not fold it into /create. Two sources, ~68 then ~60 —
 * a page that has been beating the money page for weeks and is improving.
 *
 * Every one of those visitors met the builder only in the closing CTA, roughly
 * 1,500 words below the fold. This puts the offer where they are.
 *
 * Listed rather than derived from `post.category`: this is about which queries
 * a post wins, which is not something the post's own metadata knows. Add a slug
 * here when Search Console shows it ranking for creation intent.
 */
const BUILDER_OFFER_POSTS: ReadonlySet<string> = new Set(["best-free-receipt-generator"]);

/**
 * How much of the article runs before the offer.
 *
 * Two blocks, not zero. `app/receipt-help/[slug]/page.tsx` settled the same
 * question on 2026-09-01 and landed on answering first and offering second —
 * and a roundup that opens by recommending its own author reads as a
 * bait-and-switch, which is a worse trade than a slightly later CTA.
 */
const OFFER_AFTER_BLOCKS = 2;

/**
 * Posts that carry one offer instead of four (2026-12-13).
 *
 * Every post page added four links to the generator around the article: the
 * hand-off card, the side card, the closing banner and the bottom bar. The
 * store guides were cut to one plain offer after the 2026-12-03 demotion; the
 * blog was not. On a post that explains a term, a tax rule or how to find a
 * lost receipt, four "make a receipt" boxes are the pattern Google's spam
 * review reads as a page built to sell the generator, not to answer.
 *
 * By category, so a new post follows the rule with no list to maintain. Posts
 * filed under How-To and Small Business are the ones about making a receipt,
 * and they keep the full set, which the owner asked to keep on 2026-11-24.
 * Every other category shows the hand-off card and nothing else.
 */
const ONE_OFFER_CATEGORIES: ReadonlySet<string> = new Set([
  "Lost Receipts",
  "Basics",
  "Expenses",
  "Taxes",
  "Legal",
  "Digital",
]);

/** The category whose posts are about finding a receipt the reader lost. */
const LOST_RECEIPT_CATEGORY = "Lost Receipts";

/**
 * The one hub a lost-receipt post may keep its usual card for: the form is
 * the reader's own signed statement that a receipt is missing, which is what
 * the post is about.
 */
const MISSING_RECEIPT_FORM = "/templates/missing-receipt-form";

/**
 * Table cells are stored as plain strings, and the seeder wrote some of them
 * with markdown: "**Total due**", "[Sales receipt](/templates/sales-receipt)".
 * Until 2026-12-19 readers saw the asterisks and brackets. This draws the two
 * forms the cells use, bold and links, and leaves any other text as it is.
 */
function inlineCell(cell: string): ReactNode {
  const parts: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(cell))) {
    if (m.index > last) parts.push(cell.slice(last, m.index));
    if (m[1] !== undefined) parts.push(<strong key={m.index}>{m[1]}</strong>);
    else {
      const to = liveHref(m[3]);
      parts.push(to ? <a key={m.index} href={to}>{m[2]}</a> : m[2]);
    }
    last = m.index + m[0].length;
  }
  if (last === 0) return cell;
  if (last < cell.length) parts.push(cell.slice(last));
  return parts;
}

// Inline body images (![alt](…) authored in the seeder) preserve their natural
// aspect ratio — hero crops to 16:9, but in-content visuals can be any shape.
const portableComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      const img = value as { asset?: unknown; alt?: string } | undefined;
      if (!img?.asset) return null;
      // Below the hero, so lazy. WebP + srcset instead of one 1600px PNG
      // (1–1.6 MB each); see sanityImageProps.
      const { src, srcSet } = sanityImageProps(img as Parameters<typeof urlForImage>[0], {
        widths: [480, 800, 1200, 1440],
      });
      const dims = sanityImageDimensions(img);
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          srcSet={srcSet}
          sizes="(min-width: 768px) 720px, 100vw"
          width={dims?.width}
          height={dims?.height}
          loading="lazy"
          decoding="async"
          alt={img.alt ?? ""}
          className="my-8 h-auto w-full rounded-2xl"
        />
      );
    },
    // Comparison tables authored as pipe tables in the seeder. First row = header.
    table: ({ value }) => {
      const rows = (value as { rows?: { cells?: string[] }[] } | undefined)?.rows ?? [];
      if (rows.length === 0) return null;
      const [head, ...body] = rows;
      return (
        <div className="my-8 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            {head?.cells && (
              <thead>
                <tr>
                  {head.cells.map((cell, i) => (
                    <th
                      key={i}
                      className="border border-slate-300 bg-slate-50 px-3 py-2 font-semibold text-slate-900"
                    >
                      {inlineCell(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {body.map((row, ri) => (
                <tr key={ri}>
                  {(row.cells ?? []).map((cell, ci) => (
                    <td
                      key={ci}
                      className="border border-slate-300 px-3 py-2 align-top text-slate-700"
                    >
                      {inlineCell(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
  },
  marks: {
    // A link to a deleted page shows its words only; one to a merged page goes
    // straight to the page that replaced it (lib/live-href.ts).
    link: ({ children, value }) => {
      const to = liveHref((value as { href?: string } | undefined)?.href ?? "");
      return to ? <a href={to}>{children}</a> : <>{children}</>;
    },
  },
  block: {
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-4 border-indigo-300 bg-slate-50 py-2 pl-4 pr-3 italic text-slate-700">
        {children}
      </blockquote>
    ),
  },
};

// Kept well below the sitemap's hourly revalidate so a scheduled post's page can
// never lag behind the sitemap advertising it. A not-yet-live slug is cached as
// notFound() for at most this long, so once publishedAt passes, the stale 404
// clears within minutes instead of up to an hour — and the /api/revalidate
// webhook purges it immediately when Sanity actually publishes.
export const revalidate = 300;

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };
  const description = fitSeoDescription(post.seoDescription ?? post.excerpt, { neutral: true });
  // Setting openGraph here replaces the root metadata's openGraph wholesale, so
  // `images: undefined` did not fall back to the site image — it emitted a
  // summary_large_image card with no image at all. About 136 of 172 posts were
  // affected, including the site's largest impression page. Same bug already
  // fixed on /create.
  const ogImage = post.mainImage
    ? urlForImage(post.mainImage).width(1200).height(630).url()
    : absoluteUrl("/opengraph-image");
  // Blog headlines are already long and self-describing, and the root layout
  // appends " | Makecepeit" (13 chars) to every one. On 15 posts that pushed the
  // title past 70 characters — where Google truncates and drops the suffix
  // anyway, so the brand cost 13 characters of headline and returned nothing.
  // Keep the suffix where it fits; drop it where it would only cause a trim.
  const rawTitle = post.seoTitle ?? post.title;
  const title =
    `${rawTitle} | ${SITE.name}`.length > 60 ? { absolute: rawTitle } : rawTitle;

  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    // 2026-12-13: posts on the blog audit's hide list are kept out of Google's
    // index only (lib/hidden-posts.ts), the way the templated receipt-help
    // guides and the zero-impression examples are. `robots` itself stays
    // index/follow, so Bing and other engines keep them.
    ...(isHiddenFromGoogle(post.slug)
      ? { robots: { index: true, follow: true, googleBot: { index: false, follow: true } } }
      : {}),
    openGraph: {
      title: post.seoTitle ?? post.title,
      description,
      type: "article",
      publishedTime: post.publishedAt,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle ?? post.title,
      description,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // Posts folded into another page 301 there. Checked before getPost so it
  // holds whether or not the Sanity document still exists — the documents are
  // deliberately left in place, so this is the only thing standing between an
  // indexed URL and a live duplicate. See lib/consolidated-posts.ts.
  const consolidated = consolidationTarget(slug);
  if (consolidated) permanentRedirect(consolidated);
  // Removed posts answer 410 from middleware.ts; this is the backstop.
  if (isRemovedPost(slug)) notFound();

  const post = await getPost(slug);
  if (!post) notFound();

  // The hand-set "Content updated" date, never Sanity's _updatedAt — see
  // postContentUpdated in lib/sanity/queries.ts. The sitemap uses the same rule.
  const contentUpdated = postContentUpdated(post);
  const dateModified = postLastModified(post);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription ?? post.excerpt,
    datePublished: post.publishedAt,
    dateModified,
    // author.url pointed at /about, which describes the company rather than the
    // person — the Person entity had nowhere to resolve to. It now points at the
    // author's own page, which carries the matching Person block.
    author: {
      "@type": post.authorName ? "Person" : "Organization",
      name: post.authorName ?? SITE.name,
      url: post.authorName
        ? absoluteUrl(`/authors/${authorSlug({ slug: post.authorSlug, name: post.authorName })}`)
        : SITE.url,
      ...(post.authorJobTitle ? { jobTitle: post.authorJobTitle } : {}),
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/logo-1024.png`,
        width: 1024,
        height: 1024,
      },
    },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    image: post.mainImage
      ? [urlForImage(post.mainImage).width(1200).height(675).url()]
      : [absoluteUrl("/opengraph-image")],
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
      { "@type": "ListItem", position: 3, name: post.title, item: absoluteUrl(`/blog/${post.slug}`) },
    ],
  };

  const faqs = post.faqs ?? [];

  // Split the body so the builder offer can sit inside the article rather than
  // after it. Null unless this post is one of BUILDER_OFFER_POSTS and has more
  // blocks than the lead — a two-block post would put the offer at the end,
  // which is where it already is.
  const bodyBlocks: unknown[] = Array.isArray(post.body) ? post.body : [];
  const offerBody =
    BUILDER_OFFER_POSTS.has(slug) && bodyBlocks.length > OFFER_AFTER_BLOCKS
      ? {
          lead: bodyBlocks.slice(0, OFFER_AFTER_BLOCKS),
          rest: bodyBlocks.slice(OFFER_AFTER_BLOCKS),
        }
      : null;
  // The one contextual link up to the page that owns this post's subject (see
  // hubForPost). Same placement as the builder offer: after the lead, so the
  // article answers first. Posts too short to split get it after the body.
  //
  // 2026-11-18: a post with no owner page now hands off to the template
  // library instead of nothing — every page has a next step to a sell page
  // (strategy rule 3). /templates, not /create, which already has 1,600+ links.
  const ownHub = offerBody ? null : hubForPost(slug);
  const hub = offerBody ? null : ownHub ?? { href: "/templates", label: "receipt templates" };
  // One offer, not four (see ONE_OFFER_CATEGORIES): the card below stays, and
  // the closing banner, the bottom bar and the side card are not rendered.
  const oneOffer = !offerBody && !!post.category && ONE_OFFER_CATEGORIES.has(post.category);
  // A lost-receipt post says what a receipt made here is not, in the words the
  // store guides use (app/receipt-help/[slug]/page.tsx), and says it after the
  // article has covered every way to get the real one.
  const lostReceipt =
    oneOffer && post.category === LOST_RECEIPT_CATEGORY && ownHub?.href !== MISSING_RECEIPT_FORM;
  const hubSplit =
    hub && !lostReceipt && bodyBlocks.length > OFFER_AFTER_BLOCKS ? OFFER_AFTER_BLOCKS : bodyBlocks.length;
  // 2026-11-20: a card with a button, not a sentence with a text link in it.
  // The blog took 356 sessions in the week to 11-19 and produced 13 builder
  // opens. The button text keeps the hub's keyword: it is the anchor text.
  const hubAside = hub && lostReceipt ? (
    <HandoffCard
      heading="No copy from the store?"
      href={hub.href}
      label={ownHub ? `Open the ${ownHub.label.replace(/ generator$/, " template")}` : "Browse receipt templates"}
      location="blog_card"
    >
      You can write up your own record of the purchase. It is not a copy issued by the store,
      and it won&apos;t work for a return, a refund or an expense claim.
    </HandoffCard>
  ) : hub && (
    <HandoffCard
      heading={ownHub ? "Making one?" : "Need to make a receipt?"}
      href={hub.href}
      label={ownHub ? `Open the ${hub.label}` : "Browse receipt templates"}
      location="blog_card"
    >
      {ownHub
        ? "The fields this guide covers are already laid out. Building and previewing are free; the free download carries a watermark."
        : "Pick a template, fill in the details and watch it build. Building and previewing are free; the free download carries a watermark."}
    </HandoffCard>
  );
  // The same destination for the bottom bar (components/OfferBar.tsx).
  const bar = offerBody
    ? { href: "/create", label: "Open the receipt maker" }
    : ownHub
      ? { href: ownHub.href, label: `Open the ${ownHub.label}` }
      : { href: "/templates", label: "Browse receipt templates" };
  // The card beside the article from xl (components/SideOfferCard.tsx): the
  // bar's destination, with a sample receipt from the owner page's template.
  // Posts with no owner page show a general store receipt.
  const sideSlug = ownHub?.href.match(/^\/(?:brands|templates)\/([^/]+)$/)?.[1] ?? "retail-store";
  const side = {
    heading: ownHub ? "Making one?" : "Need to make a receipt?",
    label: offerBody
      ? "Open the receipt maker"
      : ownHub
        ? ownHub.label.replace(/^./, (ch) => ch.toUpperCase())
        : "Browse receipt templates",
  };
  const faqJsonLd =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  return (
    // From xl: the post and a side card in two columns (2026-11-24). Below xl
    // it is the same single 768px column as before.
    // One-offer posts have no side card, so they stay one column at every width.
    <div
      className={
        oneOffer
          ? "mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6 sm:pt-16"
          : "mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6 sm:pt-16 xl:grid xl:max-w-6xl xl:grid-cols-[minmax(0,1fr)_17rem] xl:items-start xl:gap-12 xl:px-8"
      }
    >
      <div className="min-w-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      {/* Visible breadcrumb — matches breadcrumbJsonLd (Home / Blog / title).
          On phones the title is left out: it repeated the H1 right below it
          and took two lines of an 844px screen that showed no article text. */}
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-indigo-600">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/blog" className="hover:text-indigo-600">Blog</Link>
          </li>
          <li aria-hidden="true" className="hidden sm:list-item">/</li>
          <li className="hidden font-medium text-slate-900 sm:list-item">{post.title}</li>
        </ol>
      </nav>

      <article className="mt-4 sm:mt-6">
        {post.category && (
          <span className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            {post.category}
          </span>
        )}
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{post.title}</h1>
        <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
          {post.authorName && (
            <Link
              href={`/authors/${authorSlug({ slug: post.authorSlug, name: post.authorName })}`}
              rel="author"
              className="hover:text-indigo-600"
            >
              {post.authorName}
            </Link>
          )}
          {post.authorName && post.publishedAt && <span>·</span>}
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString()}
            </time>
          )}
          {/* "Updated" only when the text really changed (hand-set in Sanity). */}
          {contentUpdated && (
            <>
              <span>·</span>
              <span>
                Updated{" "}
                <time dateTime={contentUpdated}>
                  {new Date(contentUpdated).toLocaleDateString()}
                </time>
              </span>
            </>
          )}
        </div>

        {post.mainImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            // Usually the post's LCP element: eager, high priority, and WebP at
            // the widths the 720px column needs (was a 1 MB PNG).
            {...sanityImageProps(post.mainImage, { widths: [480, 800, 1200, 1440], height: 810 })}
            sizes="(min-width: 768px) 720px, 100vw"
            width={1440}
            height={810}
            fetchPriority="high"
            alt={post.title}
            className="mt-5 aspect-video h-auto w-full rounded-2xl object-cover sm:mt-8"
          />
        )}

        <div className="prose prose-slate mt-5 max-w-none sm:mt-8 prose-headings:font-bold prose-a:text-indigo-600 prose-code:font-medium prose-code:before:content-none prose-code:after:content-none">
          {post.body ? (
            offerBody ? (
              <>
                <PortableText value={offerBody.lead as never} components={portableComponents} />
                {/* The price comes from lib/plans.ts rather than a number
                    written here: nine live pages once promised "your first
                    three" when the real limit was one, and every one of them
                    was a hand-written claim. */}
                <HandoffCard
                  heading="Want to skip the comparison?"
                  href="/create"
                  label="Open the receipt maker"
                  location="blog_card"
                >
                  {SITE.name} is the generator we build. Fill in the shop, items and totals and
                  watch it build as you type. No sign-up to build, preview or download. Free
                  downloads carry a watermark; Pro removes it, from{" "}
                  {proWeeklyTerms()}. The rest of this guide covers
                  the alternatives.
                </HandoffCard>
                <PortableText value={offerBody.rest as never} components={portableComponents} />
              </>
            ) : hubAside ? (
              <>
                <PortableText value={bodyBlocks.slice(0, hubSplit) as never} components={portableComponents} />
                {hubAside}
                <PortableText value={bodyBlocks.slice(hubSplit) as never} components={portableComponents} />
              </>
            ) : (
              <PortableText value={post.body as never} components={portableComponents} />
            )
          ) : (
            <p className="text-slate-500">This article has no content yet.</p>
          )}
        </div>

        {faqs.length > 0 && (
          <section className="mt-12" aria-labelledby="post-faq-heading">
            <h2 id="post-faq-heading" className="text-2xl font-bold text-slate-900">
              Frequently asked questions
            </h2>
            <dl className="mt-6 space-y-4">
              {faqs.map((f) => (
                <div key={f.question} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <dt className="font-semibold text-slate-900">{f.question}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-slate-600">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </article>

      {!oneOffer && (
      <div
        data-offer-cta=""
        className="mt-16 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 px-6 py-10 text-center"
      >
        <h2 className="text-2xl font-bold text-white">Need a receipt right now?</h2>
        <p className="mt-2 text-indigo-100">Build one free in your browser. Free downloads carry a watermark.</p>
        <Link
          href="/create"
          className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-indigo-700"
        >
          Open the receipt maker
        </Link>
      </div>
      )}

      {!oneOffer && (
      <OfferBar
        href={bar.href}
        text="Need a receipt right now?"
        label={bar.label}
        shortLabel="Make a receipt now"
        location="blog"
        phoneShowAtPercent={15}
      />
      )}
      </div>

      {/* Desktop, 1280px and wider. Nov 6–23: 177 desktop sessions landed on
          a post and 22 opened the builder; the first screen was the title and
          cover image, and the first offer sat at 600–1,040px. */}
      {!oneOffer && (
      <SideOfferCard
        href={bar.href}
        heading={side.heading}
        sub="Fill it in, download a PDF or PNG"
        label={side.label}
        previewSlug={sideSlug}
        passPrice={formatPlanPrice(PLANS.pro_weekly)}
        location="blog_side"
      />
      )}
    </div>
  );
}
