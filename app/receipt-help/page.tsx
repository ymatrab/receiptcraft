import type { Metadata } from "next";
import Link from "next/link";
import { LIVE_INTENT_PAGES, intentContent } from "@/lib/intent-pages";
import { absoluteUrl } from "@/lib/site";
import { STUDY_COUNTS } from "@/lib/lost-receipt-study";

export const metadata: Metadata = {
  // 2026-12-04: "Find & Replace Lost Receipts" and "how to make one … when the
  // original is gone" pitched replacing a store's receipt. The hub now says what
  // the guides do: show where each store keeps receipts and who to ask.
  title: "Receipt Help: How to Get a Copy of a Store Receipt",
  description:
    "Lost a receipt or need a copy? Guides for Walmart, Amazon, Uber, McDonald's, airlines, hotels and more: where each one keeps receipts and how to ask for a copy.",
  alternates: { canonical: "/receipt-help" },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Receipt Help", item: absoluteUrl("/receipt-help") },
  ],
};

export default function ReceiptHelpHub() {
  // Group guides by brand for a clean index.
  // LIVE_INTENT_PAGES leaves out the old addresses of stores that now have one
  // researched guide, so the hub never links to a redirect.
  const byBrand = new Map<string, { name: string; pages: typeof LIVE_INTENT_PAGES }>();
  for (const p of LIVE_INTENT_PAGES) {
    const entry = byBrand.get(p.brandSlug) ?? { name: p.brandName, pages: [] };
    entry.pages.push(p);
    byBrand.set(p.brandSlug, entry);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <header className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">Receipt help</h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Lost a receipt, need a duplicate, or returning an item? These guides show where each
          store keeps its receipts, how to ask for a copy, and what the store says about returns
          and refunds without one.
        </p>
        <p className="mt-3 leading-relaxed text-slate-600">
          We also counted the answers: {STUDY_COUNTS.route} of {STUDY_COUNTS.stores} chains publish a
          way to get a copy of a lost paper receipt. See the{" "}
          <Link href="/guides/lost-receipt-statistics" className="font-medium text-indigo-600 underline underline-offset-2 hover:text-indigo-700">
            lost receipt statistics
          </Link>
          .
        </p>
      </header>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[...byBrand.entries()].map(([slug, { name, pages }]) => (
          <div key={slug} className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-bold text-slate-900">{name}</h2>
            <ul className="mt-2 space-y-1.5">
              {pages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/receipt-help/${p.slug}`} className="text-sm text-indigo-600 hover:text-indigo-700">
                    {intentContent(p).h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
