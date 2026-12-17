import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { COOKIES_UPDATED, formatReviewed } from "@/lib/content-dates";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Which cookies ${SITE.name} uses and why: essential cookies for login and drafts, plus analytics you can turn off anytime.`,
  alternates: { canonical: "/cookies" },
};

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="pt-4 text-2xl font-bold text-slate-900">{children}</h2>;
}

const ESSENTIAL = [
  {
    name: "sb-*-auth-token (Supabase)",
    purpose: "Keeps you signed in to your account.",
    duration: "Session / up to 1 year",
  },
  {
    name: "rc_cookie_consent (local storage)",
    purpose: "Remembers whether you accepted or declined analytics cookies.",
    duration: "Until you clear browser data",
  },
  {
    name: "rc_autosave_v1, rc_templates_v1 (local storage)",
    purpose: "Autosaves your receipt draft and saved templates in your own browser.",
    duration: "Until you clear browser data",
  },
  {
    name: "rc_pending_export (local storage)",
    purpose: "Remembers which download you asked for while you sign in or pay, so it can finish when you return.",
    duration: "Removed once the download resumes",
  },
  {
    name: "rc_ai_prompt (local storage), rc_ai_receipt (session storage)",
    purpose: "Keeps the AI prompt you typed while you sign up, and hands the generated receipt to the builder.",
    duration: "Removed once used",
  },
  {
    name: "rc_chat (cookie), rc_chat_started (local storage)",
    purpose: "Keeps your support chat conversation linked to this browser if you message us without an account.",
    duration: "Up to 180 days",
  },
  {
    name: "mkc_offer_bar_closed, mkc_review_asked (local storage)",
    purpose: "Remembers that you closed the offer bar or were already asked for a review, so we don't ask again.",
    duration: "Until you clear browser data",
  },
];

const ANALYTICS = [
  {
    name: "_ga, _ga_* (Google Analytics)",
    purpose: "Anonymous usage statistics: which pages and features are used.",
    duration: "Up to 2 years",
  },
  {
    name: "_clck, _clsk, CLID (Microsoft Clarity)",
    purpose: "Session recordings and heatmaps that show where the interface confuses people. Loaded only after you accept.",
    duration: "Up to 1 year",
  },
];

const ADVERTISING = [
  {
    name: "_uetsid, _uetvid, _uetmsclkid (Microsoft Advertising)",
    purpose:
      "Tells Microsoft Advertising that a visit which started from one of our Bing ads went on to buy, so we can see which ads are worth paying for. Not used to show you ads on other sites.",
    duration: "Up to 13 months",
  },
  {
    name: "rc_uet_purchase_* (local storage)",
    purpose: "Stops the same purchase being reported to Microsoft Advertising twice if you reload the thank-you page.",
    duration: "Until you clear browser data",
  },
];

const MEASUREMENT = [
  {
    name: "mkc_aid, mkc_sid (local storage)",
    purpose:
      "Two random ids — one for this browser, one for the current visit — so our own records count people rather than clicks. Nothing about you is in them.",
    duration: "Browser id until you clear browser data; visit id ends after 30 minutes idle",
  },
  {
    name: "mkc_src, mkc_last_src, mkc_visited (local storage)",
    purpose:
      "Which kind of site sent you (e.g. Google, Bing, direct) and whether this visit has been counted, so we can see where visitors come from and where they leave.",
    duration: "Source remembered for 7 days",
  },
  {
    name: "mkc_human, mkc_landing, mkc_sell, mkc_pricing_seen (local storage)",
    purpose:
      "Whether this browser has interacted with the page (so bots are not counted), the page a visit started on, and whether this visit has already been counted as reaching a template or the pricing page.",
    duration: "Until you clear browser data",
  },
  {
    name: "mkc_ai_source (session storage)",
    purpose: "Whether an AI assistant (ChatGPT, Perplexity…) sent you to us.",
    duration: "Until you close the tab",
  },
];

function CookieTable({ rows }: { rows: typeof ESSENTIAL }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3 font-semibold">Cookie</th>
            <th className="px-4 py-3 font-semibold">Purpose</th>
            <th className="px-4 py-3 font-semibold">Duration</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-slate-600">
          {rows.map((row) => (
            <tr key={row.name}>
              <td className="px-4 py-3 font-medium text-slate-900">{row.name}</td>
              <td className="px-4 py-3">{row.purpose}</td>
              <td className="px-4 py-3">{row.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CookiesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">Cookie Policy</h1>
      <p className="mt-3 text-sm text-slate-500">{`Last updated: ${formatReviewed(COOKIES_UPDATED)}`}</p>

      <div className="mt-8 space-y-5 leading-relaxed text-slate-600">
        <p>
          This page lists every cookie and browser-storage item {SITE.name} uses, what it does,
          and how long it lives: what&apos;s needed to run the product, analytics, and one
          advertising tag that tells us whether our Microsoft (Bing) ads lead to a purchase.
          In the EEA, the UK and Switzerland analytics and advertising cookies are set only if
          you accept them; elsewhere they are on by default and you can turn them off with
          Decline. You can change your
          choice at any time from Cookie settings in the footer.
        </p>

        <H2>Essential cookies &amp; storage (always on)</H2>
        <p>
          These are required for the site to function — signing in, keeping your draft receipts
          safe in your own browser, and finishing a download or chat you started. They can&apos;t be switched off.
        </p>
        <CookieTable rows={ESSENTIAL} />

        <H2>Analytics cookies</H2>
        <p>
          <strong>In the EEA, the UK and Switzerland</strong>, Google Analytics runs in{" "}
          <strong>consent mode</strong>: until you click Accept it sends only cookieless,
          anonymous pings — no cookies are set and you are not identified. Clicking{" "}
          <strong>Accept</strong> switches it to full measurement (setting the cookies below).
        </p>
        <p>
          <strong>Everywhere else</strong>, Google Analytics measures visits by default and sets
          the cookies below from your first page. Clicking <strong>Decline</strong> in the
          banner turns it back to cookieless pings and deletes the Google Analytics cookies
          already set.
        </p>
        <p>
          In every country, Microsoft Clarity loads only after you click Accept, and no
          advertising features of Google Analytics are ever enabled. We also use Vercel
          Analytics, which is{" "}
          <strong>cookieless</strong> — it counts page views in aggregate without storing
          anything on your device or identifying you.
        </p>
        <CookieTable rows={ANALYTICS} />

        <H2>Advertising cookies</H2>
        <p>
          We advertise on Bing. The Microsoft Advertising tag (UET) records visits and purchases
          so we can tell which ads lead to a sale. <strong>In the EEA, the UK and
          Switzerland</strong> it loads only after you click Accept. <strong>Everywhere
          else</strong> it loads by default, and <strong>Decline</strong> turns it off and
          deletes its cookies. It never sees what you type into a receipt.
        </p>
        <CookieTable rows={ADVERTISING} />

        <H2>Our own visit counter (no cookies)</H2>
        <p>
          To count visits and see which step of the site people leave at, we keep a small
          first-party record in our own database — never shared with a third party. It uses the
          browser-storage items below rather than cookies, and they hold random ids and a source
          label, not anything about who you are.
        </p>
        <CookieTable rows={MEASUREMENT} />

        <H2>Changing your choice</H2>
        <p>
          Your consent choice is stored in your browser. To change it, clear this site&apos;s
          browsing data (cookies and site data) in your browser settings — the banner will
          appear again on your next visit. Declining analytics never limits any feature, and
          once you decline, analytics cookies stay off wherever you are.
        </p>

        <H2>More information</H2>
        <p>
          How we handle personal data more broadly is covered in our{" "}
          <Link href="/privacy" className="text-indigo-600 underline">Privacy Policy</Link>.
          Questions? Contact{" "}
          <a href={`mailto:${SITE.email}`} className="text-indigo-600 underline">{SITE.email}</a>.
        </p>
      </div>
    </div>
  );
}
