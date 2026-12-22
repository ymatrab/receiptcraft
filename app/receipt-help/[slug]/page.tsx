import { Fragment } from "react";
import type { Metadata } from "next";
import Reviewed from "@/components/Reviewed";
import { intentReviewedAt } from "@/lib/content-dates";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import {
  getIntentPage,
  guideRedirect,
  intentContent,
  intentHandoff,
  poss,
  siblingIntents,
  storeGuideFor,
  INTENT_SLUGS,
  type IntentKind,
} from "@/lib/intent-pages";
import { getTemplate } from "@/lib/templates";
import { anBrand, brandCategoryFor } from "@/lib/brands";
import { hubTemplateForBrand } from "@/lib/topic-clusters";
import { PLANS, formatPlanPrice, proWeeklyTerms } from "@/lib/plans";
import { fitSeoDescription } from "@/lib/seo-description";
import { absoluteUrl, SITE } from "@/lib/site";
import RelatedPosts from "@/components/RelatedPosts";
import HandoffCard from "@/components/HandoffCard";
import OfferBar from "@/components/OfferBar";
import HandoffRow from "@/components/HandoffRow";
import SideOfferCard from "@/components/SideOfferCard";

/** Which blog categories suit each guide. A "can I return without a receipt"
 *  page wants the legal reading; a lost-receipt page wants the recovery
 *  reading. Falls back to Lost Receipts, which fits every kind. */
const RELATED_CATEGORIES: Record<IntentKind, readonly string[]> = {
  "lost-receipt": ["Lost Receipts"],
  "receipt-copy": ["Lost Receipts"],
  "return-policy": ["Legal", "Lost Receipts"],
  "refund-policy": ["Legal", "Lost Receipts"],
};

export function generateStaticParams() {
  return INTENT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getIntentPage(slug);
  if (!page) return { title: "Not found" };
  const c = intentContent(page);
  // Composed to length in intentContent(), so it needs no padding — filler was
  // landing on these pages as a literal "Editable." after a finished sentence.
  const description = fitSeoDescription(c.description, { preformatted: true });
  return {
    title: c.title,
    description,
    alternates: { canonical: `/receipt-help/${slug}` },
    // 2026-12-04, after Google demoted the site: a templated guide is one of
    // four shared texts with the store's name filled in. Two guides of the
    // same kind share about 82% of their wording, and the 14 with rewritten
    // sections still share 49–76%. Google is told not to index those while
    // each store's guide is rewritten from that store's own help pages.
    // `robots` itself stays index/follow, so Bing and every other engine keep
    // them, and nothing changes for visitors. A store's researched guide
    // (lib/store-guides.ts) carries no such tag: it inherits the site default.
    ...(storeGuideFor(page)
      ? {}
      : { robots: { index: true, follow: true, googleBot: { index: false, follow: true } } }),
    openGraph: {
      title: c.title,
      description,
      url: absoluteUrl(`/receipt-help/${slug}`),
      siteName: SITE.name,
      type: "article",
      // Setting openGraph explicitly drops the default opengraph-image, so
      // re-add it — otherwise social previews render with no image.
      images: [absoluteUrl("/opengraph-image")],
    },
    // Mirror OG onto the Twitter card; without this it falls back to the
    // sitewide homepage title/description.
    twitter: {
      card: "summary_large_image",
      title: c.title,
      description,
      images: [absoluteUrl("/opengraph-image")],
    },
  };
}

export default async function IntentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getIntentPage(slug);
  if (!page) notFound();

  // An old address of a store that now has one researched guide goes to that
  // guide, permanently. Deleting the store's entry in lib/store-guides.ts
  // brings this address back.
  const moved = guideRedirect(page);
  if (moved) permanentRedirect(moved);
  // Set only on the address of a researched store guide. Such a page shows the
  // guide, its sources and one offer, and none of the templated guides' blocks.
  const guide = storeGuideFor(page);

  const c = intentContent(page);
  const brandTemplate = getTemplate(page.brandSlug);
  const logo = brandTemplate?.defaults.logoDataUrl ?? "";
  const siblings = siblingIntents(page);
  const handoff = intentHandoff(page);
  const passPrice = formatPlanPrice(PLANS.pro_weekly);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    dateModified: intentReviewedAt(page.brandSlug),
    mainEntity: c.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
    url: absoluteUrl(`/receipt-help/${slug}`),
  };

  // HowTo over the first section that actually renders a step list — on these
  // pages that is "Where to look first", the procedure the whole page exists to
  // give. Google retired the HowTo rich result, but models still parse the
  // markup, and it makes each step individually extractable instead of
  // something an engine has to infer from prose.
  //
  // Built from the rendered sections, so a page without steps emits no HowTo
  // rather than markup describing a procedure it does not show.
  const stepSection = c.sections.find((sec) => sec.steps && sec.steps.length > 0);
  const howToJsonLd = stepSection
    ? {
        "@context": "https://schema.org",
        "@type": "HowTo",
        // A store guide covers several things, so its HowTo is named after the
        // section the steps belong to, not after the whole page.
        name: guide ? stepSection.heading : c.h1,
        description: guide ? (stepSection.body ?? c.lead) : c.lead,
        url: absoluteUrl(`/receipt-help/${slug}`),
        step: stepSection.steps!.map((text, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: `Step ${i + 1}`,
          text,
        })),
      }
    : null;

  // The template this brand is a spoke of (Whole Foods → grocery store). These
  // guides carry half the site's impressions and linked no template page at
  // all; the brand page alone was their only route into the creation pages.
  const hubTemplate = getTemplate(hubTemplateForBrand(page.brandSlug, brandCategoryFor(page.brandSlug)));

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Receipt Help", item: absoluteUrl("/receipt-help") },
      { "@type": "ListItem", position: 3, name: c.h1, item: absoluteUrl(`/receipt-help/${slug}`) },
    ],
  };

  return (
    // From xl: the article and a side card (SideOfferCard) in two columns.
    // Below xl it is the same single 768px column as before.
    <div
      className={
        guide
          ? "mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8"
          : "mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 xl:grid xl:max-w-6xl xl:grid-cols-[minmax(0,1fr)_17rem] xl:items-start xl:gap-12"
      }
    >
      <div className="min-w-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {howToJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
      )}

      <nav className="text-sm text-slate-500">
        <Link href="/receipt-help" className="hover:text-slate-700">Receipt Help</Link>
        <span className="px-1">/</span>
        {/* 2026-12-22: a researched guide no longer links the store's own
            receipt template anywhere, the breadcrumb included. Competitors that
            kept their rankings in the December 2026 core update have no "lost
            your receipt" pages at all; ours paired "I lost my Walmart receipt"
            with "open the Walmart receipt template", which reads as a way round
            the store. See docs/competitor-comparison-2026-12-22.md. */}
        {guide ? (
          <span>{page.brandName}</span>
        ) : (
          <Link href={`/brands/${page.brandSlug}`} className="hover:text-slate-700">{page.brandName}</Link>
        )}
      </nav>

      <div className="mt-4 flex items-center gap-3">
        {/* No store logo on a researched guide: a help page about a store,
            under that store's logo, reads as the store's own page. */}
        {logo && !guide && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logo} alt={`${page.brandName} logo`} className="h-8 w-auto max-w-[120px] object-contain" />
        )}
      </div>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{c.h1}</h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">{c.lead}</p>
      {guide && (
        <p className="mt-3 text-sm text-slate-500">
          An independent guide, written from {poss(page.brandName)} own help pages, which are
          listed under Sources. {SITE.name} is not affiliated with {page.brandName}.
        </p>
      )}
      {/* 2026-10-22: one line above the fold. Most visitors here want their own
          receipt back and leave once the answer says they can't have it — the
          box under the first section and the closing CTA are both below the
          fold, and only 25% of visitors ever open the builder. This stays a
          single line so the page still answers the query first. */}
      {c.seeAlso && (
        <p className="mt-3 text-sm text-slate-600">
          {c.seeAlso.text}{" "}
          <Link
            href={`/receipt-help/${c.seeAlso.slug}`}
            className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-2 hover:decoration-indigo-700"
          >
            {c.seeAlso.anchor}
          </Link>
          .
        </p>
      )}
      {/* 2026-11-16: on brands with a sell-page hand-off, the line above the
          fold sends readers to that page (the brand template, or the example
          that owns the brand's "receipt template" query) instead of /create,
          and states the download terms before the click. */}
      {/* 2026-11-23, phones: the same offer as one tappable row, and from
          2026-11-24 on desktop too (there the sentence was the first screen's
          only offer: small grey text with a link). */}
      {!guide && (
        <HandoffRow
          href={handoff?.href ?? `/create?template=${encodeURIComponent(page.brandSlug)}`}
          title={`Make ${anBrand(page.brandName)}-style receipt`}
          sub={`For your own records · free with a watermark · Pro removes it from ${proWeeklyTerms()}`}
          brandName={page.brandName}
          logo={logo}
          className="mt-4"
        />
      )}
      {/* 2026-12-04: the sentence that followed this row was hidden at every
          screen size and kept in the HTML only for its link text. Text and
          links a visitor can never see are what Google's hidden-text policy
          describes, so it is removed; the row above and the card below carry
          the same links in view. */}

      {c.sections.map((s, si) => (
        <Fragment key={s.heading}>
        {/* The offer, moved up to sit directly under the first answer.
            It used to live only in the closing CTA ~650 words down, below the
            fold: 23 of these pages held 9,820 impressions and produced 11
            clicks in Aug 2026. It stays *after* the first section on purpose —
            lib/intent-pages.ts settled on 2026-09-01 that these pages answer
            the query first and offer the builder afterwards, not as the lead.
            The closing CTA stays too, as the exit for anyone who reads on. */}
        {si === 1 && !guide && (
          // 2026-11-20: a card with a button. This was a sentence with two
          // text links in it; receipt-help took 688 sessions in the week to
          // 11-19 and 100 of them opened the builder. Both links still go to
          // pages that can rank (2026-10-27), never to /create?template=…,
          // which canonicalises to /create. The button text keeps the brand
          // page's keyword: it is the anchor text.
          <HandoffCard
            heading="Need a receipt for your own records?"
            href={`/brands/${page.brandSlug}`}
            label={`Open the ${page.brandName} receipt generator`}
            location="receipt_help_card"
          >
            You can fill one in with the items, prices, date and store details of your real
            purchase. It is not a copy issued by {page.brandName}, so it won&apos;t work for a
            return or an expense claim.
            {/* Hidden on phones only, where it pushed the button a screen
                down; it stays in the HTML as the guide's link to its hub. */}
            {hubTemplate && (
              <span className="hidden sm:inline">
                {" "}
                If your copy looked different, use the general{" "}
                <Link
                  href={`/templates/${hubTemplate.slug}`}
                  className="font-medium text-white underline decoration-indigo-200 underline-offset-2 hover:decoration-white"
                >
                  {hubTemplate.name.toLowerCase()} template
                </Link>
                .
              </span>
            )}
          </HandoffCard>
        )}
        <section className="mt-8">
          <h2 className="text-xl font-bold text-slate-900">{s.heading}</h2>
          {s.body && <p className="mt-2 leading-relaxed text-slate-600">{s.body}</p>}
          {s.steps && (
            <ol className="mt-3 space-y-2">
              {s.steps.map((step, i) => (
                <li key={i} className="flex gap-3 text-slate-600">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          )}
          {s.cite && (
            <p className="mt-3 leading-relaxed text-slate-600">
              {s.cite.fact ? `${s.cite.fact} ` : null}
              Check{" "}
              <a
                href={s.cite.url}
                target="_blank"
                rel="noopener"
                className="font-medium text-indigo-600 underline decoration-indigo-300 underline-offset-2 hover:decoration-indigo-600"
              >
                {s.cite.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{" "}
              for the current rules — policies change, and the brand&apos;s own page is
              the only authoritative version.{" "}
              <span className="text-sm text-slate-500">
                Link checked {new Date(s.cite.verifiedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
                .
              </span>
            </p>
          )}
        </section>
        </Fragment>
      ))}

      {/* A researched store guide carries one offer, here, after it has said
          everything the store offers. The templated guides repeat theirs six
          times: row, card, banner, closing box, phone bar and side card. */}
      {/* 2026-12-22: the offer is the general template for this kind of shop,
          never the store's own receipt template, and it no longer answers "no
          copy from the store?" (see the breadcrumb note above). */}
      {guide && (
        <HandoffCard
          heading="Keeping your own purchase records?"
          href={hubTemplate ? `/templates/${hubTemplate.slug}` : "/templates"}
          label={hubTemplate ? `Open the ${hubTemplate.name.toLowerCase()} template` : "Browse receipt templates"}
          location="receipt_help_guide"
        >
          {SITE.name} makes receipts for your own records. One you make is not a copy issued by{" "}
          {page.brandName}, and it won&apos;t work for a return, a refund or an expense claim.
        </HandoffCard>
      )}

      {/* CTA */}
      {!guide && (
        <div
          data-offer-cta=""
          className="mt-12 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 px-6 py-10 text-center"
        >
          <h2 className="text-2xl font-bold text-white">{c.ctaHeading}</h2>
          <p className="mt-2 text-indigo-100">Match the items, prices, date and store details — then download as PDF or PNG.</p>
          <Link
            href={`/create?template=${encodeURIComponent(page.brandSlug)}`}
            className="mt-6 inline-block rounded-full bg-white px-7 py-3.5 text-base font-semibold text-indigo-700 shadow-lg hover:scale-105"
          >
            Open the {page.brandName} receipt builder
          </Link>
          {/* These pages carry most of the site's traffic and send it straight at
              a template. What the download costs belongs here, before the click,
              not in the modal after it. */}
          <p className="mt-3 text-sm text-indigo-100">
            Free to build and download with no sign-up. Free downloads carry a
            watermark; Pro removes it, from {proWeeklyTerms()}.
          </p>
        </div>
      )}

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="text-xl font-bold text-slate-900">Frequently asked questions</h2>
        <dl className="mt-4 space-y-4">
          {c.faqs.map((f) => (
            <div key={f.question} className="rounded-2xl border border-slate-200 bg-white p-5">
              <dt className="font-semibold text-slate-900">{f.question}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-slate-600">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* The hand-off again, for readers who reached the end without
          getting their original back. */}
      {handoff && !guide && (
        <div
          data-offer-cta=""
          className="mt-12 rounded-2xl border border-indigo-200 bg-indigo-50/60 px-5 py-4"
        >
          <p className="leading-relaxed text-slate-700">
            <strong className="font-semibold text-slate-900">Need to make one instead?</strong>{" "}
            Build a {page.brandName}-style receipt for your own records with the{" "}
            <Link
              href={handoff.href}
              className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-2 hover:decoration-indigo-700"
            >
              {handoff.anchor}
            </Link>
            . Building it and downloading a watermarked copy are free; a clean download needs Pro, from {proWeeklyTerms()}.
          </p>
        </div>
      )}

      {/* Related. Always rendered: the brand-page chip is this guide's one
          link to the page that should own "{brand} receipt generator", and it
          used to vanish on brands with a single guide. */}
      {!guide && (
        <section className="mt-12">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            More {page.brandName} receipt help
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {siblings.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/receipt-help/${s.slug}`}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
                >
                  {intentContent(s).h1}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={`/brands/${page.brandSlug}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
              >
                {/* When the hand-off sends "receipt template" to another page
                    (Kroger's example), this chip must not compete for it. */}
                {page.brandName} receipt {handoff && handoff.href !== `/brands/${page.brandSlug}` ? "generator" : "template"}
              </Link>
            </li>
          </ul>
        </section>
      )}

      {/* What a researched store guide was written from. */}
      {c.sources && c.sources.length > 0 && (
        <section className="mt-12">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Sources</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {c.sources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener"
                  className="font-medium text-indigo-600 underline decoration-indigo-300 underline-offset-2 hover:decoration-indigo-600"
                >
                  {src.title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <span className="text-slate-500">
                  {" "}
                  — as of{" "}
                  {new Date(src.checked).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    // The date is a plain day, so it must not shift with the
                    // time zone of whatever machine renders the page.
                    timeZone: "UTC",
                  })}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-slate-500">
            Policies change, and {poss(page.brandName)} own pages are the only authoritative version.
          </p>
        </section>
      )}

      {/* Articles about this brand. Keyed off the brand hub so a guide and the
          brand's own template page surface the same reading, with a topical
          fallback for the ~337 brands that have no post named after them. */}
      <RelatedPosts
        hub={`/brands/${page.brandSlug}`}
        categories={RELATED_CATEGORIES[page.kind]}
      />
      <Reviewed date={intentReviewedAt(page.brandSlug)} />

      {!guide && (
        <OfferBar
          href={handoff?.href ?? `/brands/${page.brandSlug}`}
          text={`Need ${anBrand(page.brandName)} receipt for your own records?`}
          label="Make one"
          shortLabel={`Make ${anBrand(page.brandName)} receipt`}
          location="receipt_help"
          phoneShowAtPercent={0}
          phonesOnly
        />
      )}
      </div>

      {/* Desktop, 1280px and wider: the offer beside the article. Replaces
          the bottom bar there (phonesOnly above), which never showed: an
          offer box was on screen at every scroll depth. */}
      {!guide && (
        <SideOfferCard
          href={handoff?.href ?? `/brands/${page.brandSlug}`}
          heading="Make one for your own records"
          sub={`Edit this ${page.brandName} receipt`}
          label={(handoff?.anchor ?? `${page.brandName} receipt generator`).replace(/^./, (ch) => ch.toUpperCase())}
          previewSlug={brandTemplate ? page.brandSlug : null}
          passPrice={passPrice}
          location="receipt_help_side"
        />
      )}
    </div>
  );
}
