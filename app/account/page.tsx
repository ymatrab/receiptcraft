import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/supabase/config";
import {
  isProEntitled,
  canEntitle,
  PLANS,
  FREE_LIMITS,
  formatPlanPrice,
  type PaidPlanId,
} from "@/lib/plans";
import { getAccountUsage } from "@/lib/usage";
import { fulfilReturningBuyer } from "@/lib/stripe-passes";
import { SITE } from "@/lib/site";
import { BRAND_TEMPLATES } from "@/lib/brands";
import LocalDate from "@/components/LocalDate";
import { createAdminClient } from "@/lib/supabase/admin";
import BillingNotice from "./BillingNotice";
import DeleteAccount from "./DeleteAccount";
import {
  cancelRenewalAction,
  deleteReceiptAction,
  resumeRenewalAction,
  setNewsletterAction,
  switchPlanAction,
} from "./actions";

const PAID_PLANS: PaidPlanId[] = ["pro_weekly", "pro_monthly", "pro_yearly"];

export const metadata: Metadata = {
  title: "Your Account",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

/** How many saved receipts to show inline before sending people to the full list. */
const RECENT_LIMIT = 5;

/**
 * A usage figure, sized so the number is the thing you read first.
 *
 * `tabular-nums` because these sit in a row and change between renders — a
 * proportional "1" is narrower than a "3" and makes the row twitch.
 */
function Stat({
  label,
  value,
  hint,
  tone = "neutral",
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "neutral" | "good" | "spent";
}) {
  const valueTone =
    tone === "good" ? "text-emerald-700" : tone === "spent" ? "text-amber-700" : "text-slate-900";
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`mt-1 text-3xl font-bold tabular-nums ${valueTone}`}>{value}</p>
      {hint && <p className="mt-1 text-xs leading-relaxed text-slate-500">{hint}</p>}
    </div>
  );
}

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  if (!supabaseConfigured) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Accounts coming soon</h1>
        <p className="mt-3 text-slate-600">
          The backend isn&apos;t connected yet. Add your Supabase keys to enable accounts.
        </p>
      </div>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/account");

  await fulfilReturningBuyer((await searchParams).session_id, user.id);

  // The subscription decides what the rest of the page says, but nothing here
  // depends on anything else here — so pay for one round trip, not four.
  const [{ data: sub }, usage, { data: recentReceipts }, { data: newsletter }] = await Promise.all([
    supabase
      .from("subscriptions")
      .select("id, status, plan, current_period_end, cancel_at_period_end, stripe_customer_id")
      .eq("user_id", user.id)
      .order("current_period_end", { ascending: false })
      .limit(1)
      .maybeSingle(),
    getAccountUsage(supabase, user.id),
    supabase
      .from("receipts")
      .select("id, title, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(RECENT_LIMIT),
    // Service role: the list has no RLS policy for members. Keyed by email,
    // because that is what the list is keyed by.
    user.email
      ? createAdminClient()
          .from("newsletter_subscribers")
          .select("unsubscribed_at")
          .eq("email", user.email.trim().toLowerCase())
          .maybeSingle()
      : Promise.resolve({ data: null }),
  ]);
  const onNewsletter = Boolean(newsletter && !newsletter.unsubscribed_at);

  const isPro = isProEntitled(sub?.status, sub?.current_period_end);
  // A pass that has run out — whether it was still marked active or had been
  // cancelled so no charge could recur. Worth naming on the page rather than
  // silently showing "Free": canEntitle rather than isProStatus, because a
  // cancelled pass now runs to its end date, so its expiry is the same event
  // and deserves the same sentence.
  const hasLapsed = !isPro && canEntitle(sub?.status) && Boolean(sub?.current_period_end);
  const plan = isPro && sub?.plan ? PLANS[sub.plan as keyof typeof PLANS] : null;
  const planName = plan?.name ?? (isPro ? sub?.plan ?? "Pro" : "Free");

  // Passes — Stripe, Shopify or an admin grant — are one-off purchases that
  // simply end. Only an auto-renewing plan (a `sub_` row, sold to new buyers
  // since 2026-11-24) renews, and only that can be cancelled, resumed, switched
  // and given a billing portal.
  const isSelfServeBilling = Boolean(
    sub?.id?.startsWith("sub_") &&
      sub.stripe_customer_id &&
      sub.stripe_customer_id !== "manual"
  );
  const renewing =
    isSelfServeBilling && isPro && !sub?.cancel_at_period_end && sub?.status !== "canceled";
  const endingSoon = isSelfServeBilling && isPro && !renewing;
  // A renewal the card refused: Stripe retries for a while, and Pro is paused
  // until a payment goes through.
  const paymentProblem =
    isSelfServeBilling && ["past_due", "unpaid", "incomplete"].includes(sub?.status ?? "");

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Your account</h1>
      <p className="mt-1 text-slate-600">
        {user.email}
        {user.created_at && (
          <>
            {" · "}
            <span className="text-slate-500">
              member since <LocalDate iso={user.created_at} />
            </span>
          </>
        )}
      </p>

      {/* Renders nothing unless the billing portal bounced someone back here. */}
      <BillingNotice />

      {/* ---------------------------------------------------------------- plan */}
      <section id="plan" aria-labelledby="plan-heading" className="mt-8 scroll-mt-24">
        <h2 id="plan-heading" className="sr-only">
          Your plan
        </h2>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">Current plan</p>
              <p className="mt-0.5 text-2xl font-bold text-slate-900">{planName}</p>
              {plan && (
                <p className="mt-1 text-sm text-slate-500">
                  ${plan.price}
                  {plan.interval ? ` per ${plan.interval}` : ""}
                </p>
              )}
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                isPro
                  ? "bg-emerald-100 text-emerald-800"
                  : paymentProblem
                    ? "bg-amber-100 text-amber-900"
                    : "bg-slate-100 text-slate-700"
              }`}
            >
              {isPro ? "Pro · active" : paymentProblem ? "Payment due" : hasLapsed ? "Pro · ended" : "Free"}
            </span>
          </div>

          {isPro && sub?.current_period_end && (
            <p className="mt-4 text-sm text-slate-600">
              {/* Never "Renews" for a cancelled row: the whole reason a pass is
                  marked cancelled here is that nothing will be charged again,
                  and telling that buyer their plan renews would say the exact
                  opposite of the thing the cancellation was meant to reassure
                  them about. */}
              {renewing ? "Renews on " : endingSoon ? "Pro until " : "Pro access until "}
              <LocalDate iso={sub.current_period_end} className="font-medium text-slate-900" />
              {renewing && plan && <> at {formatPlanPrice(plan)}. Cancel anytime — you keep Pro until then.</>}
              {endingSoon && <>. Your plan won&apos;t renew and you won&apos;t be charged again.</>}
            </p>
          )}

          {paymentProblem && (
            <div role="alert" className="mt-4 rounded-2xl bg-amber-50 px-5 py-4 text-sm text-amber-900">
              <p>
                <strong className="font-semibold">Your last payment didn&apos;t go through.</strong>{" "}
                Pro is paused until it does. Update your card and we&apos;ll retry, or cancel the
                renewal if you&apos;d rather stop.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <form action="/api/stripe/portal" method="post">
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-amber-900 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
                  >
                    Update card
                  </button>
                </form>
                <form action={cancelRenewalAction}>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-amber-900 underline hover:bg-amber-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                  >
                    Cancel renewal
                  </button>
                </form>
              </div>
            </div>
          )}

          {isPro && !isSelfServeBilling && (
            <p className="mt-2 text-sm text-slate-500">
              Nothing renews automatically. Moving to a longer plan starts it today and keeps
              every day you have left; extending adds time after this pass ends.
            </p>
          )}

          {hasLapsed && sub?.current_period_end && (
            <p className="mt-4 text-sm text-slate-600">
              Your Pro access ended on{" "}
              <LocalDate iso={sub.current_period_end} className="font-medium text-slate-900" />.
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            {/* The portal only exists for real Stripe customers; a manual grant
                has no subscription to manage, and posting one used to 500. */}
            {endingSoon && (
              <form action={resumeRenewalAction}>
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                  Resume renewal
                </button>
              </form>
            )}
            {isPro && isSelfServeBilling && (
              <form action="/api/stripe/portal" method="post">
                <button
                  type="submit"
                  className="cursor-pointer rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  Card &amp; invoices
                </button>
              </form>
            )}
            {isPro && !isSelfServeBilling && (
              <Link
                href="/pricing"
                className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                Extend or change plan
              </Link>
            )}
            {!isPro && !paymentProblem && (
              <Link
                href="/pricing"
                className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                {hasLapsed ? "Renew Pro" : "Upgrade to Pro"}
              </Link>
            )}
            <Link
              href="/create"
              className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              Make a receipt
            </Link>
          </div>

          {renewing && (
            <div className="mt-6 space-y-5 border-t border-slate-100 pt-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Change plan</h3>
                <p className="mt-1 text-sm text-slate-600">
                  The new plan starts today. The unused part of your current plan is credited, so
                  you only pay the difference — or nothing, if the credit covers it.
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                  {PAID_PLANS.map((id) => {
                    const option = PLANS[id];
                    const current = sub?.plan === id;
                    return (
                      <li key={id}>
                        <form action={switchPlanAction} className="h-full">
                          <input type="hidden" name="plan" value={id} />
                          <button
                            type="submit"
                            disabled={current}
                            aria-current={current ? "true" : undefined}
                            className={`flex h-full w-full cursor-pointer flex-col items-start rounded-2xl border px-4 py-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-default ${
                              current
                                ? "border-indigo-600 bg-indigo-50"
                                : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50"
                            }`}
                          >
                            <span className="text-sm font-semibold text-slate-900">{option.name}</span>
                            <span className="text-sm text-slate-600">
                              {formatPlanPrice(option)} / {option.interval}
                            </span>
                            <span className="mt-1 text-xs font-medium text-indigo-700">
                              {current ? "Your plan" : "Switch to this"}
                            </span>
                          </button>
                        </form>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Cancel renewal</h3>
                <p className="mt-1 text-sm text-slate-600">
                  You keep Pro until{" "}
                  {sub?.current_period_end ? <LocalDate iso={sub.current_period_end} /> : "the end of this period"}{" "}
                  and won&apos;t be charged again. You can resume any time before then.
                </p>
                <form action={cancelRenewalAction} className="mt-3">
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    Cancel renewal
                  </button>
                </form>
              </div>
              <p className="text-sm text-slate-500">
                Charged for a renewal you didn&apos;t mean to keep? Email{" "}
                <a href={`mailto:${SITE.email}`} className="font-medium text-indigo-600 hover:underline">
                  {SITE.email}
                </a>{" "}
                within 48 hours and, if you haven&apos;t downloaded since, we&apos;ll refund it.
              </p>
            </div>
          )}

          {isPro && !isSelfServeBilling && (
            <p className="mt-6 border-t border-slate-100 pt-5 text-sm text-slate-600">
              Need to cancel or get a refund? Email{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="font-medium text-indigo-600 hover:underline"
              >
                {SITE.email}
              </a>{" "}
              and we&apos;ll sort it within one business day.
            </p>
          )}
        </div>
      </section>

      {/* --------------------------------------------------------------- usage */}
      {/* These numbers were already being counted to enforce the limits — they
          were simply never shown to the person they were about. A free user's
          whole relationship with this product is "how much have I got left". */}
      <section aria-labelledby="usage-heading" className="mt-10">
        <h2 id="usage-heading" className="text-lg font-semibold text-slate-900">
          {isPro ? "Your usage" : "What's left"}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* The AI and saved-receipt reads can come back null, meaning the count
              failed rather than that it was zero — see lib/usage.ts. "—" is the
              honest answer there. The previous version printed `null ?? 0`
              dressed up as a real figure, which is how an account page went on
              telling free users their allowance was untouched for months while
              the table behind it did not exist. */}
          <Stat
            label="Watermark-free downloads"
            value={isPro ? "Unlimited" : "With Pro"}
            tone={isPro ? "good" : "neutral"}
            hint={
              isPro
                ? "Every download exports clean"
                : `Free downloads carry a watermark · Pro from ${formatPlanPrice(PLANS.pro_weekly)} a week`
            }
          />
          <Stat
            label="AI generations this month"
            value={
              isPro
                ? "Unlimited"
                : usage.aiLeftThisMonth === null
                  ? "—"
                  : `${usage.aiLeftThisMonth} of ${FREE_LIMITS.aiGenerationsPerMonth}`
            }
            tone={isPro ? "good" : usage.aiLeftThisMonth === 0 ? "spent" : "neutral"}
            hint={
              isPro
                ? "No monthly cap"
                : usage.aiLeftThisMonth === null
                  ? "We couldn't load this just now — refresh to try again"
                  : usage.aiLeftThisMonth === 0
                    ? "Resets on the 1st"
                    : `Used ${usage.aiUsedThisMonth} this month`
            }
          />
          <Stat
            label="Brand templates"
            value={`All ${BRAND_TEMPLATES.length}`}
            tone="good"
            hint="Every brand template, on every plan"
          />
          <Stat
            label="Saved receipts"
            value={usage.receiptCount === null ? "—" : String(usage.receiptCount)}
            hint={
              usage.receiptCount === null
                ? "We couldn't load this just now — refresh to try again"
                : usage.receiptCount === 0
                  ? "Nothing saved yet"
                  : "Stored on your account"
            }
          />
        </div>

        {/* Free users saw an "Upgrade to Pro" button and no statement anywhere
            of what Pro actually gives them. */}
        {!isPro && (
          <div className="mt-4 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5">
            <h3 className="text-sm font-semibold text-indigo-950">Pro removes all three limits</h3>
            <ul className="mt-3 grid gap-2 text-sm text-indigo-900 sm:grid-cols-2">
              {[`All ${BRAND_TEMPLATES.length} brand templates`, "All 32 fonts and paper styles"]
                .concat(PLANS.pro_monthly.features.filter((f) => f !== "Everything in Free"))
                .map((f) => (
                  <li key={f} className="flex gap-2">
                    <span aria-hidden className="font-bold text-indigo-500">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
            </ul>
            <p className="mt-4 text-sm text-indigo-900">
              From <strong>${PLANS.pro_weekly.price} a week</strong>, or $
              {PLANS.pro_yearly.price} a year. Plans renew until you cancel.{" "}
              <Link href="/pricing" className="font-semibold underline hover:no-underline">
                See the plans
              </Link>
            </p>
          </div>
        )}
      </section>

      {/* ------------------------------------------------------------ receipts */}
      <section aria-labelledby="receipts-heading" className="mt-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="receipts-heading" className="text-lg font-semibold text-slate-900">
            Recent receipts
          </h2>
          {usage.receiptCount !== null && usage.receiptCount > RECENT_LIMIT && (
            <Link
              href="/account/receipts"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              See all {usage.receiptCount}
            </Link>
          )}
        </div>

        {!recentReceipts || recentReceipts.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-slate-300 p-10 text-center">
            <p className="text-slate-600">Nothing saved yet.</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
              Receipts you save from the builder appear here, so you can reopen or re-download them
              later.
            </p>
            <Link
              href="/create"
              className="mt-5 inline-block rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              Make your first receipt
            </Link>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {recentReceipts.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 px-5 py-3">
                <div className="min-w-0">
                  <p className="truncate font-medium text-slate-800">
                    {r.title ?? "Untitled receipt"}
                  </p>
                  <LocalDate iso={r.created_at} withTime className="text-xs text-slate-500" />
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <Link
                    href={`/create?receipt=${r.id}`}
                    className="flex h-11 items-center rounded-full px-4 text-sm font-semibold text-indigo-600 transition-colors hover:bg-indigo-50"
                  >
                    Open
                  </Link>
                  <form action={deleteReceiptAction}>
                    <input type="hidden" name="id" value={r.id} />
                    <button
                      type="submit"
                      className="flex h-11 cursor-pointer items-center rounded-full px-4 text-sm font-medium text-slate-500 transition-colors hover:bg-red-50 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                    >
                      Delete
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ------------------------------------------------------------- emails */}
      {/* Account emails (password resets, purchase receipts) are not optional;
          the newsletter is, and turning it off here does what the link in every
          newsletter does. */}
      <section aria-labelledby="emails-heading" className="mt-10">
        <h2 id="emails-heading" className="text-lg font-semibold text-slate-900">
          Emails
        </h2>
        <div className="mt-3 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-900">
              Newsletter: {onNewsletter ? "subscribed" : "not subscribed"}
            </p>
            <p className="mt-0.5 text-sm text-slate-600">
              Occasional tips and new templates. Password and purchase emails always arrive.
            </p>
          </div>
          <form action={setNewsletterAction}>
            <input type="hidden" name="subscribe" value={onNewsletter ? "0" : "1"} />
            <button
              type="submit"
              className="flex h-11 cursor-pointer items-center whitespace-nowrap rounded-full border border-slate-300 px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              {onNewsletter ? "Unsubscribe" : "Subscribe"}
            </button>
          </form>
        </div>
      </section>

      {/* -------------------------------------------------------------- signout */}
      {/* Separated from everything above, and given a real tap target — it was a
          ~60x20px text link, well under the 44x44 minimum. */}
      <div className="mt-12 border-t border-slate-200 pt-6">
        <form action="/auth/signout" method="post">
          <button
            type="submit"
            className="flex h-11 cursor-pointer items-center rounded-full px-4 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Sign out
          </button>
        </form>
        <div className="mt-2">
          <DeleteAccount hasPro={isPro} />
        </div>
      </div>
    </div>
  );
}
