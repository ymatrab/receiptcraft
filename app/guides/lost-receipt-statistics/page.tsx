import type { Metadata } from "next";
import Link from "next/link";
import { SITE, absoluteUrl } from "@/lib/site";
import { LOST_RECEIPT_STUDY_PUBLISHED, LOST_RECEIPT_STUDY_UPDATED, formatReviewed } from "@/lib/content-dates";
import {
  CLAIMS,
  LOOKBACK,
  STUDY,
  STUDY_COUNTS as N,
  STUDY_GROUPS,
  groupCount,
  type NoReceiptReturn,
} from "@/lib/lost-receipt-study";

const PATH = "/guides/lost-receipt-statistics";
const TITLE = `Lost Receipt Statistics: ${N.stores} Store Chains (2026)`;
const DESCRIPTION = `Only ${N.route} of ${N.stores} large store chains publish a way to copy a lost paper receipt. Counts by store on receipt lookups, look-back periods and no-receipt returns.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: absoluteUrl(PATH), type: "article" },
};

const pct = (n: number, of: number) => Math.round((n / of) * 100);

const RETURN_LABEL: Record<NoReceiptReturn, string> = {
  possible: "Refund or credit possible",
  "if found": "Only if the purchase is found",
  required: "Receipt or proof required",
  "not stated": "Not stated",
};

const months = (m: number) => (m < 24 ? `${m} months` : `${m / 12} years`);
const days = (d: number) => (d === 1 ? "24 hours" : d === 2 ? "48 hours" : `${d} days`);

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  url: absoluteUrl(PATH),
  datePublished: LOST_RECEIPT_STUDY_PUBLISHED,
  dateModified: LOST_RECEIPT_STUDY_UPDATED,
  author: { "@type": "Organization", name: SITE.name, url: SITE.url },
  publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Receipt Help", item: absoluteUrl("/receipt-help") },
    { "@type": "ListItem", position: 3, name: "Lost Receipt Statistics", item: absoluteUrl(PATH) },
  ],
};

const link = "font-medium text-indigo-600 underline underline-offset-2 hover:text-indigo-700";
const h2 = "text-2xl font-bold text-slate-900";
const p = "mt-4 leading-relaxed text-slate-600";
const th = "px-3 py-2 text-left font-semibold text-slate-900";
const td = "px-3 py-2 align-top text-slate-600";

function Bar({ value, max }: { value: number; max: number }) {
  return (
    <div aria-hidden="true" className="h-2 w-full rounded-full bg-slate-100">
      <div className="h-2 rounded-full bg-indigo-600" style={{ width: `${Math.max(2, (value / max) * 100)}%` }} />
    </div>
  );
}

export default function LostReceiptStatisticsPage() {
  const restaurants = groupCount("Restaurants and coffee");
  const headline = [
    { big: `${N.route} of ${N.stores}`, text: "chains publish a way to get a copy, or the details, of a store purchase after the paper receipt is lost" },
    { big: `${N.record} of ${N.stores}`, text: "list at least some past orders or purchases in an account or app" },
    { big: `${restaurants.route} of ${restaurants.stores}`, text: "restaurant and coffee chains publish a way to ask for a lost counter receipt" },
    { big: `${N.possible} of ${N.retail}`, text: "retailers and grocers say a refund or credit is possible with no receipt" },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-indigo-600">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/receipt-help" className="hover:text-indigo-600">Receipt Help</Link></li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-slate-900">Lost Receipt Statistics</li>
        </ol>
      </nav>

      <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Lost receipt statistics: what {N.stores} store chains do
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        By the {SITE.name} team · Updated {formatReviewed(LOST_RECEIPT_STUDY_UPDATED)}
      </p>
      <p className="mt-5 text-lg leading-relaxed text-slate-700">
        If you lose a paper receipt and did not use an app or loyalty number, {N.noRoute} of{" "}
        {N.stores} large store chains describe no way to get a copy. We read the
        help pages, terms and return policies of each one and counted what they say.
      </p>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2">
        {headline.map((h) => (
          <div key={h.big + h.text} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <dt className="text-3xl font-bold text-slate-900">{h.big}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-slate-600">{h.text}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-12" aria-labelledby="copy">
        <h2 id="copy" className={h2}>Can a store find a lost paper receipt?</h2>
        <p className={p}>
          {N.route} of the {N.stores} chains ({pct(N.route, N.stores)}%) say they can look up a
          purchase, may be able to, or will take a request. Restaurants almost never offer it.
        </p>
        <div className="mt-5 space-y-4">
          {STUDY_GROUPS.map((g) => {
            const c = groupCount(g);
            return (
              <div key={g}>
                <p className="mb-1 flex justify-between gap-4 text-sm text-slate-700">
                  <span>{g}</span>
                  <span className="font-semibold text-slate-900">{c.route} of {c.stores}</span>
                </p>
                <Bar value={c.route} max={c.stores} />
              </div>
            );
          })}
        </div>
        <p className={p}>
          The card is the key. {N.byCard} of the {N.route} ask for the card you paid with, or its
          number, so a cash purchase is the hardest to trace.{" "}
          <Link href="/receipt-help/best-buy-receipt-copy" className={link}>Best Buy</Link> says so
          directly: it cannot retrieve a cash or check purchase unless you are a member. Costco is
          counted as a yes because its receipts are tied to your membership.
        </p>
      </section>

      <section className="mt-12" aria-labelledby="lookback">
        <h2 id="lookback" className={h2}>How far back do records go?</h2>
        <p className={p}>
          Most companies do not say. {LOOKBACK.length} of the {N.guides} we studied, this time
          including hotels, airlines and online services, publish a limit. Twelve months is the most
          common.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-sm">
            <caption className="sr-only">Published limits on past receipts and orders</caption>
            <thead className="border-b border-slate-200">
              <tr><th scope="col" className={th}>Company</th><th scope="col" className={th}>Limit</th><th scope="col" className={th}>What it covers</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {LOOKBACK.map((r) => (
                <tr key={r.slug}>
                  <td className={td}><Link href={`/receipt-help/${r.slug}`} className={link}>{r.name}</Link></td>
                  <td className={`${td} whitespace-nowrap`}>{months(r.months)}</td>
                  <td className={td}>{r.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="returns">
        <h2 id="returns" className={h2}>Can you return something without a receipt?</h2>
        <p className={p}>
          We looked at the {N.retail} retailers and grocers. {N.possible} say a refund or credit is
          possible with no receipt, usually as store credit or a gift card. {N.ifFound} allow it only
          if the purchase can be found or proved another way. {N.required} ask for a receipt or other
          proof of purchase, and {N.notStated} do not state a rule on the pages we read.
        </p>
        <p className={p}>
          Bring photo ID. Chains on both sides of that line, including Walmart, Target, Lowe&apos;s
          and Ulta Beauty, ask for it before they give anything back.
        </p>
      </section>

      <section className="mt-12" aria-labelledby="points">
        <h2 id="points" className={h2}>How long is a paper receipt good for loyalty points?</h2>
        <p className={p}>
          If you forgot to scan your app, the receipt can often add the points later. {CLAIMS.length}{" "}
          of the chains publish a deadline, and it runs from one day to three months.
        </p>
        <ul className="mt-5 space-y-3">
          {CLAIMS.map((c) => (
            <li key={c.slug}>
              <p className="mb-1 flex justify-between gap-4 text-sm text-slate-700">
                <Link href={`/receipt-help/${c.slug}`} className={link}>{c.name}</Link>
                <span className="font-semibold text-slate-900">{days(c.claimDays!)}</span>
              </p>
              <Bar value={c.claimDays!} max={90} />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="table">
        <h2 id="table" className={h2}>All {N.stores} chains</h2>
        <p className={p}>
          Each name opens the store&apos;s guide, with the official pages behind these entries and
          the date each was read.
        </p>
        {STUDY_GROUPS.map((g) => {
          const rows = STUDY.filter((r) => r.group === g);
          const hasReturns = rows.some((r) => r.returns);
          return (
            <div key={g} className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[34rem] text-sm">
                <caption className="pb-2 text-left font-bold text-slate-900">{g}</caption>
                <thead className="border-b border-slate-200">
                  <tr>
                    <th scope="col" className={th}>Chain</th>
                    <th scope="col" className={th}>Lost paper receipt, no account used</th>
                    <th scope="col" className={th}>Past orders in account or app</th>
                    {hasReturns ? <th scope="col" className={th}>Return without a receipt</th> : null}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((r) => (
                    <tr key={r.slug}>
                      <td className={td}><Link href={`/receipt-help/${r.slug}`} className={link}>{r.name}</Link></td>
                      <td className={td}>{r.route ?? "No way described"}</td>
                      <td className={td}>{r.record ? "Yes" : "Not described"}</td>
                      {hasReturns ? <td className={td}>{r.returns ? RETURN_LABEL[r.returns] : ""}</td> : null}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </section>

      <section className="mt-12" aria-labelledby="method">
        <h2 id="method" className={h2}>How we counted</h2>
        <p className={p}>
          The figures come from our {N.guides} <Link href="/receipt-help" className={link}>store guides</Link>.
          Each is written from the company&apos;s own help center, terms and return policy, most of
          them read in early December 2026. The rules are those for customers in the United States,
          except Tim Hortons, where the pages are mostly Canadian. We chose large, well-known chains, so
          this is not a random sample of all stores. {N.guides - N.stores} of the guides cover hotels,
          airlines, delivery apps and online services. They are left out of every count except the
          look-back table.
        </p>
        <p className={p}>
          We counted what each company publishes. We did not visit stores or test the lookups, and a
          store may help you even when its website says nothing. &quot;No way described&quot; means we
          found none on the pages listed in that guide. Policies change, so check with the store
          before you rely on one.
        </p>
        <p className={p}>
          You are welcome to quote these numbers with a link to this page. If a company&apos;s policy
          has changed, tell us at{" "}
          <a href={`mailto:${SITE.email}`} className={link}>{SITE.email}</a> and we will correct it.
        </p>
      </section>
    </div>
  );
}
