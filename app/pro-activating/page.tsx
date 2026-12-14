import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { fulfilReturningBuyer, isGuestSession, retrieveCheckoutSession } from "@/lib/stripe-passes";
import ProActivating from "./ProActivating";

export const metadata: Metadata = {
  title: "Activating your Pro access",
  // A post-purchase page has nothing to offer search, and indexing it would put
  // a "thanks for your payment" page in front of people who have not paid.
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ProActivatingPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  // Stripe returns here with the session id. Grant before the page renders, so
  // the first poll below already finds Pro instead of waiting on the webhook.
  //
  // A guest checkout (paid without an account) is finished by the client
  // instead, through POST /pro-activating/claim: granting it may sign the
  // browser in, and only a Route Handler can set that cookie.
  const { session_id } = await searchParams;
  let guest = false;
  // Reported to Microsoft Advertising as a conversion only when Stripe says the
  // money is in: a delayed payment method lands here unpaid.
  let purchase: { value: number; currency: string } | undefined;
  if (session_id) {
    const session = await retrieveCheckoutSession(session_id);
    guest = session ? isGuestSession(session) : false;
    // Live sessions only, so the owner's test checkouts never count as ad sales.
    if (
      session_id.startsWith("cs_live_") &&
      session?.payment_status === "paid" &&
      session.amount_total != null
    ) {
      purchase = {
        value: session.amount_total / 100,
        currency: (session.currency ?? "usd").toUpperCase(),
      };
    }
    if (!guest) {
      const user = await getCurrentUser();
      if (user) await fulfilReturningBuyer(session_id, user.id);
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:px-6 sm:py-24">
      <ProActivating sessionId={session_id} guest={guest} purchase={purchase} />
    </div>
  );
}
