import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_COUNT } from "@/lib/counts";
import {
  COMPETITORS,
  ALTERNATIVE_COUNT,
  OTHER_ALTERNATIVES,
  MAKECEPEIT,
  PRICING_AS_OF,
  LAST_UPDATED,
} from "@/lib/comparisons";
import { SITE, absoluteUrl } from "@/lib/site";
import RelatedPosts from "@/components/RelatedPosts";
import ComparisonTable from "@/components/comparison/ComparisonTable";

// Derived, not hardcoded: the title said "7 Best" while the page rendered 6,
// on a page whose whole promise is that every figure is checkable. Counting the
// same arrays the page renders means the headline can never drift from the body
// again — the same reason BRAND_COUNT is derived rather than typed.
// 2026-12-15: no "Best" and no ranking. A maker's own roundup that numbers
// itself #1 is the self-promotional listicle Google's review and spam updates
// target (see docs/seo-mistakes-never-again.md); the page now compares and
// says which tool fits which need, with ours last and labelled.
const TITLE = `${ALTERNATIVE_COUNT} Receipt Generators Compared (2026): Free & Paid`;
const DESCRIPTION =
  `${ALTERNATIVE_COUNT} receipt makers compared on price, watermarks, templates, AI generation and PDF/PNG export, from each tool's own pages, including MakeReceipt and ReceiptFaker.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/alternatives" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl("/alternatives"),
    siteName: SITE.name,
    type: "website",
    images: [absoluteUrl("/opengraph-image")],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [absoluteUrl("/opengraph-image")],
  },
};

const REVIEWED_LABEL = new Date(LAST_UPDATED).toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

/** Tools with an article of their own. */
const ARTICLES: Readonly<Record<string, string>> = {
  makereceipt: "/blog/makereceipt-alternative",
  receiptbaker: "/blog/receiptbaker-alternative",
};

/**
 * Which tool fits which need, and what you give up by leaving each one. Moved
 * here on 2026-12-24 from the comparison pages and alternative articles that
 * merged into this page. Facts are those of lib/comparisons.ts, read on each
 * tool's own site on 14 and 15 December 2026.
 */
const NEEDS: { need: string; pick: string }[] = [
  { need: "One plain receipt, free, with no watermark", pick: "MakeReceipt's free templates, or ReceiptBaker, which is free and gives you a PNG." },
  { need: "A phone app instead of a website", pick: "ExpressExpense. It has iOS and Android apps." },
  { need: "Your own fonts, and receipts emailed from the tool", pick: "Receiptmakerly. There is no free plan, but it has a 14-day refund policy." },
  { need: "The simplest form, with a store layout", pick: "ReceiptFaker. Its FAQ names PNG only, so look elsewhere if you need a PDF." },
  { need: "A first draft written from one sentence", pick: "Makecepeit or ReceiptBaker. We include three AI drafts a month with a free account." },
  { need: "A clean PDF for a few days, without a monthly plan", pick: "Makecepeit. Pro has a weekly plan at $3, which renews until you cancel it." },
];

const LEAVING: { name: string; body: string }[] = [
  {
    name: "Leaving ExpressExpense",
    body: "You lose the mobile apps and gain visible prices. It offers one receipt style free and does not publish what the membership costs, so check the price on your account before you decide.",
  },
  {
    name: "Leaving ReceiptFaker",
    body: "You lose a very short form. The usual reasons to go are its price without a watermark, $16 a month or $70 a year, no PDF listed in its FAQ, and no AI drafting.",
  },
  {
    name: "Leaving Receiptmakerly",
    body: "You lose custom fonts and sending by email. It is a fair deal at $8.90 a month or $47 a year if you use it every week. If you need two receipts a year, a tool with a free plan costs less.",
  },
];

export default function AlternativesPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Alternatives",
        item: absoluteUrl("/alternatives"),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-indigo-600">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-slate-900">Alternatives</li>
          </ol>
        </nav>

        {/* Header */}
        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            Receipt maker roundup
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Receipt generators compared (2026)
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            There are dozens of online receipt makers. We compared the most
            popular ones on the things that actually matter — price, template
            breadth, AI generation, export formats and how much you can do for
            free — so you can pick the right one fast.
          </p>
          <p className="mt-4 text-sm text-slate-500">
            Last reviewed {REVIEWED_LABEL}. Competitor data is from each tool&apos;s
            public website (as of {PRICING_AS_OF}). {SITE.name} is our own tool,
            so it is listed last and the tools are not ranked; instead we say
            which one fits which need.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/create"
              className="rounded-full bg-indigo-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-700"
            >
              Try {SITE.name} Free
            </Link>
          </div>
        </header>

        {/* At-a-glance matrix */}
        <section className="mt-16" aria-labelledby="matrix-heading">
          <h2 id="matrix-heading" className="text-2xl font-bold text-slate-900">
            At a glance
          </h2>
          <p className="mt-3 text-slate-600">
            {SITE.name} vs the three most-searched competitors. ✓ = yes, ~ =
            partial or limited, ✕ = not available.
          </p>
          <div className="mt-6">
            <ComparisonTable
              caption="Receipt generator feature comparison"
              columns={[
                ...COMPETITORS.map((c) => ({ name: c.name, cells: c.cells })),
                { name: `${MAKECEPEIT.name} (us)`, cells: MAKECEPEIT.cells },
              ]}
            />
          </div>
        </section>

        {/* Write-ups, not ranked */}
        <section className="mt-16" aria-labelledby="tools-heading">
          <h2 id="tools-heading" className="text-2xl font-bold text-slate-900">
            Each tool in brief
          </h2>

          {/* The three most-searched tools, from lib/comparisons.ts */}
          {COMPETITORS.map((c) => (
            <article
              key={c.slug}
              className="mt-6 rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-baseline gap-3">
                <h3 className="text-xl font-bold text-slate-900">{c.name}</h3>
              </div>
              <p className="mt-1 text-sm text-slate-500">{c.tagline}</p>
              <p className="mt-3 leading-relaxed text-slate-600">{c.overview}</p>
              <p className="mt-3 text-sm text-slate-500">
                <span className="font-medium text-slate-600">Pricing:</span>{" "}
                {c.pricing.free} {c.pricing.paid}{" "}
                {c.pricingUrl ? (
                  <>
                    Checked on{" "}
                    <a
                      href={c.pricingUrl}
                      target="_blank"
                      rel="nofollow noopener"
                      className="font-medium text-indigo-600 underline decoration-indigo-300 underline-offset-2 hover:decoration-indigo-600"
                    >
                      their pricing page
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>{" "}
                    on {REVIEWED_LABEL}.
                  </>
                ) : (
                  <>We found no public pricing page to link on {REVIEWED_LABEL}.</>
                )}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {ARTICLES[c.slug] && (
                  <Link
                    href={ARTICLES[c.slug]}
                    className="inline-block rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    {c.name} alternatives in detail
                  </Link>
                )}
                <a
                  href={c.url}
                  target="_blank"
                  rel="nofollow noopener"
                  className="inline-flex items-center px-2 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:text-indigo-600"
                >
                  Visit {c.domain} ↗
                </a>
              </div>
            </article>
          ))}

          {/* Other well-known alternatives (lighter cards) */}
          {OTHER_ALTERNATIVES.map((o) => (
            <article
              key={o.name}
              className="mt-6 rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-baseline gap-3">
                <h3 className="text-xl font-bold text-slate-900">{o.name}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-slate-600">{o.blurb}</p>
              <p className="mt-3 text-sm text-slate-500">
                <span className="font-medium text-slate-600">Pricing:</span>{" "}
                {o.pricing} · <span className="font-medium text-slate-600">Fits:</span>{" "}
                {o.bestFor}
              </p>
              <div className="mt-4">
                <a
                  href={o.url}
                  target="_blank"
                  rel="nofollow noopener"
                  className="inline-flex items-center text-sm font-medium text-slate-500 transition-colors hover:text-indigo-600"
                >
                  Visit website ↗
                </a>
              </div>
            </article>
          ))}
          {/* Makecepeit, last and labelled as ours; not ranked */}
          <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-baseline gap-3">
              <h3 className="text-xl font-bold text-slate-900">
                {SITE.name}{" "}
                <span className="text-sm font-medium text-slate-500">
                  (our tool)
                </span>
              </h3>
            </div>
            <p className="mt-3 leading-relaxed text-slate-600">
              A free, AI-powered{" "}
              <Link href="/create" className="font-medium text-indigo-600 hover:underline">
                receipt maker
              </Link>{" "}
              with {BRAND_COUNT} named-brand templates (a{" "}
              <Link href="/brands/walmart" className="font-medium text-indigo-600 hover:underline">
                Walmart receipt generator
              </Link>
              , Target, Starbucks and more), category templates such as a{" "}
              <Link href="/templates/restaurant" className="font-medium text-indigo-600 hover:underline">
                restaurant receipt
              </Link>
              , a{" "}
              <Link href="/templates/pharmacy" className="font-medium text-indigo-600 hover:underline">
                pharmacy receipt
              </Link>{" "}
              and{" "}
              <Link href="/templates/gas-station" className="font-medium text-indigo-600 hover:underline">
                gas receipts
              </Link>
              , live preview, and PDF plus high-resolution PNG export.
              You can build, preview and download with no signup; free
              downloads carry a watermark, and Pro removes it — with
              unlimited AI generation — from a weekly plan you can cancel in one click.
            </p>
            <p className="mt-3 text-sm font-medium text-slate-500">
              Pricing: Free (watermarked downloads) · Pro $3/wk, $7.99/mo or
              $49/yr, renewing until cancelled · Fits: AI drafting, PDF
              export or a store the others don&apos;t cover. For a free download with no
              watermark, MakeReceipt&apos;s free templates or ReceiptBaker fit
              better.
            </p>
            <div className="mt-4">
              <Link
                href="/create"
                className="inline-block rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                Start free
              </Link>
            </div>
          </article>
        </section>

        {/* Which one fits */}
        <section className="mt-16 max-w-3xl" aria-labelledby="fit-heading">
          <h2 id="fit-heading" className="text-2xl font-bold text-slate-900">
            Which one fits what you need
          </h2>
          <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {NEEDS.map((n) => (
              <div key={n.need} className="grid gap-1 py-4 sm:grid-cols-2 sm:gap-6">
                <dt className="font-semibold text-slate-900">{n.need}</dt>
                <dd className="leading-relaxed text-slate-600">{n.pick}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-10 text-lg font-bold text-slate-900">
            What you give up by switching
          </h3>
          {LEAVING.map((l) => (
            <p key={l.name} className="mt-4 leading-relaxed text-slate-600">
              <strong className="text-slate-900">{l.name}.</strong> {l.body}
            </p>
          ))}
          <p className="mt-4 leading-relaxed text-slate-600">
            Before you pay any of them, make one receipt all the way to the
            download. That shows you the watermark, the file type and whether the
            tool asks for an account at the last step.
          </p>
        </section>

        {/* How we compared */}
        <section className="mt-16 max-w-3xl" aria-labelledby="method-heading">
          <h2 id="method-heading" className="text-2xl font-bold text-slate-900">
            How we compared them
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            We check each tool&apos;s own public website — pricing page, feature
            pages and sign-up flow — for prices, template breadth, export
            formats, AI features and whether you can start without an account.
            Every figure on this page links to the page it came from and carries
            the date we last opened it, so you can check our work rather than
            take it on trust. This round was verified on {REVIEWED_LABEL}.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            Where a tool doesn&apos;t publish something, we say that instead of
            guessing. MakeReceipt, for example, sends both{" "}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-sm">/pricing</code>{" "}
            and{" "}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-sm">/membership</code>{" "}
            back to its homepage, so its prices can only be read on its sign-up
            page, and we link that page instead. Two competitors
            changed their pricing between our July and {PRICING_AS_OF} reviews,
            which is why we re-check rather than let a page age quietly.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            We are the makers of {SITE.name}, so treat our judgement as
            interested. We list it last, label it as ours and don&apos;t rank
            the tools against each other; we name the things
            competitors do better in the section above, and we
            don&apos;t claim a rival lacks a feature we couldn&apos;t confirm
            either way — those are marked as unconfirmed in the table above.
          </p>
        </section>

        <RelatedPosts hub="/alternatives" />

        {/* Final CTA */}
        <section className="mt-16 rounded-3xl bg-slate-900 px-6 py-12 text-center sm:px-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Make your receipt free in seconds
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            {BRAND_COUNT} brand templates, AI generation and PDF &amp; PNG export
            in one{" "}
            <Link href="/create" className="font-semibold text-white underline hover:text-indigo-200">
              online receipt maker
            </Link>{" "}
            — no signup to build or download.
          </p>
          <div className="mt-8">
            <Link
              href="/create"
              className="inline-block rounded-full bg-indigo-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-400"
            >
              Try {SITE.name} Free
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
