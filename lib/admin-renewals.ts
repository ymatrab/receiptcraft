import { createAdminClient } from "@/lib/supabase/admin";
import { paged } from "@/lib/metrics-api";
import { PLANS } from "@/lib/plans";

/**
 * Auto-renewing plans for /admin: which are still renewing, which the member
 * has cancelled, which are failing to charge, and how many times each has
 * renewed.
 *
 * Built only from what the site already records — the `sub_` rows the Stripe
 * webhook keeps in sync (lib/stripe-subscriptions.ts) and the events written
 * along the way (subscription_renewed, renewal_failed, renewal_cancelled,
 * renewal_resumed) — so the page makes no Stripe call.
 *
 * Server-only: reads with the service role.
 */

type Admin = ReturnType<typeof createAdminClient>;

/**
 * - renewing: Stripe will charge again at the period end
 * - cancelled: the member switched renewal off; Pro runs to the period end, then stops
 * - failing: the last renewal charge failed and Stripe is retrying
 * - ended: no longer active — ran out after a cancel, refunded, or disputed
 */
export type RenewalState = "renewing" | "cancelled" | "failing" | "ended";

export interface PlanRenewal {
  id: string;
  userId: string;
  plan: string | null;
  status: string;
  state: RenewalState;
  /** When the plan was bought. */
  startedAt: string;
  /** Next charge while renewing; the last day of Pro once cancelled or ended. */
  periodEnd: string | null;
  /** Paid renewals after the first charge. */
  renewals: number;
  /** What those renewals charged, in dollars. */
  renewalRevenue: number;
  lastRenewedAt: string | null;
  failedAttempts: number;
  /** When the member last cancelled from /account. Cancels made in the Stripe portal have no date. */
  cancelledAt: string | null;
  /** An admin's sandbox purchase in Stripe test mode. */
  test: boolean;
}

const FAILING = new Set(["past_due", "unpaid", "incomplete"]);
const RUNNING = new Set(["active", "trialing"]);

function stateOf(status: string, cancelling: boolean, periodEnd: string | null): RenewalState {
  if (FAILING.has(status)) return "failing";
  if (!RUNNING.has(status)) return "ended";
  // Stripe flips a cancelled plan to "canceled" when its period runs out; until
  // that event lands, a past end date already means it is over.
  if (periodEnd && Date.parse(periodEnd) <= Date.now()) return cancelling ? "ended" : "renewing";
  return cancelling ? "cancelled" : "renewing";
}

/** Monthly-normalized price of a plan, for a recurring-revenue estimate. */
export function monthlyValue(plan: string | null): number {
  switch (plan) {
    case "pro_weekly":
      return PLANS.pro_weekly.price * (52 / 12);
    case "pro_monthly":
      return PLANS.pro_monthly.price;
    case "pro_yearly":
      return PLANS.pro_yearly.price / 12;
    default:
      return 0;
  }
}

type EventRow = {
  created_at: string;
  subscription: string | null;
  amount: string | null;
  livemode: string | null;
};

async function eventsNamed(admin: Admin, name: string): Promise<EventRow[]> {
  return paged<EventRow>(name, (a, b) =>
    admin
      .from("events")
      .select("created_at, subscription:props->>subscription, amount:props->>amount, livemode:props->>livemode")
      .eq("name", name)
      .order("id", { ascending: true })
      .range(a, b)
  );
}

/**
 * Every auto-renewing plan, newest first. Never throws: an admin page must
 * still load if this read fails, so the failure is logged and the list is empty.
 */
export async function getPlanRenewals(admin: Admin = createAdminClient()): Promise<PlanRenewal[]> {
  try {
    return await readPlanRenewals(admin);
  } catch (err) {
    console.error("[admin] renewals not loaded", err);
    return [];
  }
}

async function readPlanRenewals(admin: Admin): Promise<PlanRenewal[]> {
  const [rows, renewed, failed, cancelled, resumed, purchased] = await Promise.all([
    paged<{
      id: string;
      user_id: string;
      plan: string | null;
      status: string;
      current_period_end: string | null;
      cancel_at_period_end: boolean;
      created_at: string;
    }>("subscriptions", (a, b) =>
      admin
        .from("subscriptions")
        .select("id, user_id, plan, status, current_period_end, cancel_at_period_end, created_at")
        .like("id", "sub_%")
        .order("created_at", { ascending: false })
        .range(a, b)
    ),
    eventsNamed(admin, "subscription_renewed"),
    eventsNamed(admin, "renewal_failed"),
    eventsNamed(admin, "renewal_cancelled"),
    eventsNamed(admin, "renewal_resumed"),
    // The purchase event is the only record of whether a plan was bought in
    // test mode: a `sub_` id looks the same in both.
    paged<{ session: string | null; livemode: string | null }>("pass_purchased", (a, b) =>
      admin
        .from("events")
        .select("session:props->>session, livemode:props->>livemode")
        .eq("name", "pass_purchased")
        .like("props->>session", "sub_%")
        .order("id", { ascending: true })
        .range(a, b)
    ),
  ]);

  const testIds = new Set(purchased.filter((p) => p.livemode === "false").map((p) => p.session));

  const renewalsBySub = new Map<string, { count: number; cents: number; last: string }>();
  for (const r of renewed) {
    if (!r.subscription || r.livemode === "false") continue;
    const entry = renewalsBySub.get(r.subscription) ?? { count: 0, cents: 0, last: r.created_at };
    entry.count++;
    const cents = Number(r.amount);
    if (r.amount !== null && Number.isFinite(cents)) entry.cents += cents;
    // Events arrive oldest first, so the last one seen is the latest renewal.
    entry.last = r.created_at;
    renewalsBySub.set(r.subscription, entry);
  }

  const failedBySub = new Map<string, number>();
  for (const f of failed) {
    if (f.subscription) failedBySub.set(f.subscription, (failedBySub.get(f.subscription) ?? 0) + 1);
  }

  // The latest cancel counts only if no resume came after it.
  const cancelledAt = new Map<string, string>();
  for (const c of cancelled) if (c.subscription) cancelledAt.set(c.subscription, c.created_at);
  for (const r of resumed) {
    const at = r.subscription ? cancelledAt.get(r.subscription) : undefined;
    if (r.subscription && at && Date.parse(r.created_at) > Date.parse(at)) cancelledAt.delete(r.subscription);
  }

  return rows.map((s) => {
    const state = stateOf(s.status, s.cancel_at_period_end, s.current_period_end);
    const renewals = renewalsBySub.get(s.id);
    return {
      id: s.id,
      userId: s.user_id,
      plan: s.plan,
      status: s.status,
      state,
      startedAt: s.created_at,
      periodEnd: s.current_period_end,
      renewals: renewals?.count ?? 0,
      renewalRevenue: (renewals?.cents ?? 0) / 100,
      lastRenewedAt: renewals?.last ?? null,
      failedAttempts: failedBySub.get(s.id) ?? 0,
      cancelledAt: state === "renewing" ? null : cancelledAt.get(s.id) ?? null,
      test: testIds.has(s.id),
    };
  });
}

/** Counts for the overview cards, over live plans only. */
export function summarizeRenewals(plans: PlanRenewal[]) {
  const live = plans.filter((p) => !p.test);
  const count = (state: RenewalState) => live.filter((p) => p.state === state).length;
  const renewing = live.filter((p) => p.state === "renewing");
  return {
    total: live.length,
    renewing: renewing.length,
    cancelled: count("cancelled"),
    failing: count("failing"),
    ended: count("ended"),
    testHidden: plans.length - live.length,
    renewalsCharged: live.reduce((n, p) => n + p.renewals, 0),
    renewalRevenue: live.reduce((n, p) => n + p.renewalRevenue, 0),
    /** Plans that have renewed at least once. */
    everRenewed: live.filter((p) => p.renewals > 0).length,
    recurringMrr: renewing.reduce((n, p) => n + monthlyValue(p.plan), 0),
  };
}

export const RENEWAL_LABEL: Record<RenewalState, string> = {
  renewing: "Renewing",
  cancelled: "Cancelled",
  failing: "Payment failing",
  ended: "Ended",
};

export const RENEWAL_STYLE: Record<RenewalState, string> = {
  renewing: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-amber-100 text-amber-700",
  failing: "bg-red-100 text-red-700",
  ended: "bg-slate-100 text-slate-500",
};
