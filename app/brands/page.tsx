import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_LIST } from "@/lib/brands";
import { BRAND_COUNT } from "@/lib/counts";
import { PLANS, formatPlanPrice } from "@/lib/plans";
import BrandExplorer from "@/components/BrandExplorer";
import { absoluteUrl } from "@/lib/site";

const PRO_FROM = formatPlanPrice(PLANS.pro_weekly);

const POPULAR_BRAND_LINKS = [
  { href: "/brands/walmart", anchor: "Walmart receipt template" },
  { href: "/brands/starbucks", anchor: "Starbucks receipt template" },
  { href: "/brands/mcdonalds", anchor: "McDonald's receipt generator" },
  { href: "/brands/chipotle", anchor: "Chipotle receipt generator" },
  { href: "/brands/costco", anchor: "Costco receipt generator" },
  { href: "/brands/cvs-pharmacy", anchor: "CVS receipt generator" },
  { href: "/brands/uber", anchor: "Uber receipt generator" },
  { href: "/brands/lyft", anchor: "Lyft receipt generator" },
];

const BRAND_FAQS = [
  {
    question: "What are brand receipt templates?",
    answer:
      "Brand receipt templates are editable starting points inspired by common receipt formats from popular stores, restaurants, delivery apps, hotels, airlines, fuel stations and digital services. You can change the business details, items, tax, payment method and footer before downloading.",
  },
  {
    question: "Can I customize every receipt template?",
    answer:
      "Yes. Each brand template opens in the receipt builder with editable store details, receipt number, date, time, line items, quantities, prices, tax, discount, tip, payment method, barcode and footer message.",
  },
  {
    question: "Do the brand templates include true-to-life items?",
    answer:
      "Yes. Templates include brand-appropriate sample items, prices, addresses, tax labels and receipt styles so the first preview looks true to life before you make changes.",
  },
  {
    question: "Can I upload or remove a logo?",
    answer:
      "Yes. The builder lets you upload your own logo, replace the default logo URL, or remove the logo completely before exporting the receipt.",
  },
  {
    question: "Are brand receipts downloaded with a watermark?",
    answer:
      `Free downloads include a small Makecepeit watermark and need no account. Pro removes it, from ${PRO_FROM} a week, paid at checkout with no account needed. It renews until you cancel, which takes one click.`,
  },
  {
    question: "Is my receipt data stored?",
    answer:
      "No. Receipt editing and export happen in your browser, and Makecepeit does not store the receipt information you type into the builder. Building, previewing and downloading need no sign-up.",
  },
  {
    question: "Can I use these templates for reimbursements?",
    answer:
      "No. A receipt made from a brand-styled template is not issued by that store, so it is not proof of purchase for a reimbursement, return, refund or warranty claim. Use them for mockups, design work and your own records. Creating receipts to misrepresent purchases or defraud a person, employer, business or tax authority is fraud.",
  },
  {
    question: "What file formats can I download?",
    answer:
      "You can download each customized brand receipt as a print-ready PDF or a high-resolution PNG image.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: BRAND_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Brand Receipt Templates", item: absoluteUrl("/brands") },
  ],
};

export const metadata: Metadata = {
  title: `Brand Receipt Templates — ${BRAND_COUNT} Stores`,
  description: `Browse ${BRAND_COUNT} brand receipt templates — Walmart, Starbucks, Uber, McDonald's and more. All free to build and download with no account; Pro removes the watermark.`,
  alternates: { canonical: "/brands" },
};

export default function BrandsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-16 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([faqJsonLd, breadcrumbLd]) }}
      />
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          Brand Receipt Templates
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          {BRAND_COUNT} receipt templates inspired by popular brands across restaurants,
          grocery, retail, travel, gas and more. Search for a brand or filter by category, then
          customize the items, dates and prices. Building, previewing and a watermarked
          download are free with no sign-up; a watermark-free download is Pro, from{" "}
          {PRO_FROM} a week, renewing until you cancel.
        </p>
        {/* Named links to the brand pages that own their own queries, so the
            hub hands "[brand] receipt template/generator" on rather than
            competing for it. The hub's own title and H1 stay as they are. */}
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Most used:{" "}
          {POPULAR_BRAND_LINKS.map((l, i) => (
            <Fragment key={l.href}>
              {i > 0 && " · "}
              <Link href={l.href} className="font-medium text-indigo-600 hover:text-indigo-700">
                {l.anchor}
              </Link>
            </Fragment>
          ))}
        </p>
      </div>

      <BrandExplorer brands={BRAND_LIST} />

      <section id="faq" className="mt-20" aria-labelledby="brand-faq-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="brand-faq-heading" className="text-center text-3xl font-bold tracking-tight text-slate-900">
            Brand receipt template FAQ
          </h2>
          <p className="mt-3 text-center text-lg text-slate-600">
            Details about editing, logos, downloads, privacy and proper use.
          </p>
          <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6">
            {BRAND_FAQS.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-slate-900 [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <svg
                    className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-16 rounded-3xl bg-slate-50 p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold text-slate-900">
          Need a general template?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-600">
          Check out our category templates for generic retail, grocery, hotel, and restaurant receipts.
        </p>
        <Link
          href="/templates"
          className="mt-6 inline-block rounded-full bg-indigo-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-700"
        >
          Browse All Templates
        </Link>
      </div>
    </div>
  );
}
