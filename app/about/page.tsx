import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Makecepeit is a free, privacy-first online receipt maker. Learn who builds it, how the builder works, and what it is for.",
  alternates: { canonical: "/about" },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: `About ${SITE.name}`,
  url: `${SITE.url}/about`,
  description:
    "About Makecepeit — a free, privacy-first online receipt maker built by a small team with small-business bookkeeping and expense-reporting experience.",
  publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">About {SITE.name}</h1>

      <div className="mt-8 space-y-6 leading-relaxed text-slate-600">
        <p>
          {SITE.name} is a free online receipt maker built around three ideas:
          it should be <strong className="text-slate-900">fast</strong> (a finished receipt in under a
          minute), <strong className="text-slate-900">honest</strong> (build and download with no
          sign-up — free downloads carry a small watermark, and an optional Pro plan removes
          it; no trial walls, no hidden fees, and cancelling takes one click), and{" "}
          <strong className="text-slate-900">private</strong> (the builder runs in your browser, so
          your receipt data stays on your device).
        </p>
        <p>
          Small businesses without a point-of-sale system still need to hand
          customers something clear and professional: a market stall, a
          freelancer, a tutor. {SITE.name} lets
          them issue a receipt for their own sale without installing software,
          and lets designers and filmmakers lay out a receipt for a mockup or a
          prop — build, preview and download with no account.
        </p>
        <h2 className="pt-4 text-2xl font-bold text-slate-900">How it works</h2>
        <p>
          The receipt builder runs in your browser. When you type a business
          name, add items or set a tax rate, nothing is transmitted to a
          server — the live preview and the PDF/PNG export are generated
          locally on your device. The only exceptions are features you opt
          into: the AI generator sends your short description to produce a
          receipt, and saving a receipt to your account stores it so you can
          reopen it later.
        </p>
        <h2 className="pt-4 text-2xl font-bold text-slate-900">Responsible use</h2>
        <p>
          {SITE.name} is for issuing receipts for your own business, keeping
          your own records, and design mockups or film and theatre props. A
          receipt made here is not issued by any store, so it is not proof of
          purchase for a return, refund, warranty or expense claim. Using one
          to claim money, evade taxes or deceive anyone is fraud and is
          illegal. You are responsible for how you use the documents you
          create.
        </p>
        <h2 className="pt-4 text-2xl font-bold text-slate-900">Who&apos;s behind {SITE.name}</h2>
        <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
          <span
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-lg font-bold text-white"
          >
            M
          </span>
          <div>
            <p className="font-semibold text-slate-900">The {SITE.name} team</p>
            <p className="text-sm text-slate-500">Product &amp; editorial</p>
            <p className="mt-2 text-sm leading-relaxed">
              {SITE.name} is built and maintained by YUMA TECHNOLOGIES LLC, an
              independent software business in New Mexico. We write the guides on our{" "}
              <Link href="/blog" className="font-medium text-indigo-600 hover:underline">
                blog
              </Link>
              , review every template for accurate fields, and answer support ourselves.
            </p>
            <p className="mt-2 text-sm">
              <Link
                href="/editorial-policy"
                className="font-medium text-indigo-600 hover:underline"
              >
                Read our editorial standards →
              </Link>
            </p>
          </div>
        </div>
        <p>
          We ship improvements weekly, and you can always reach us at{" "}
          <a href={`mailto:${SITE.email}`} className="font-medium text-indigo-600 hover:underline">
            {SITE.email}
          </a>
          . If something looks wrong or a template is missing, tell us — most
          template requests ship within days.
        </p>
      </div>

      <div className="mt-12">
        <Link
          href="/create"
          className="inline-block rounded-full bg-indigo-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-700"
        >
          Try the Receipt Builder
        </Link>
      </div>
    </div>
  );
}
