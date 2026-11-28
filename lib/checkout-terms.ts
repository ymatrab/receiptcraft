/**
 * The wording of the consent a buyer gives at Stripe Checkout for a renewing
 * plan. Pure text, no imports, so it can be read and tested on its own.
 *
 * Two different things are being agreed to, and only one of them applies
 * everywhere:
 *
 *  1. The Terms and the automatic renewal. Every buyer in every country ticks
 *     this. It is the express consent US auto-renewal law asks for (ROSCA;
 *     California's Automatic Renewal Law), and Stripe records it.
 *
 *  2. Giving up the 14-day right of withdrawal. EU and UK law give online
 *     buyers that right, and it only ends early if the buyer asks, in so many
 *     words, for the service to start at once. Other countries have their own
 *     cooling-off rules.
 *
 * Until 2026-11-28 every buyer saw both. In the first three days of renewing
 * checkouts, 27 US visitors reached the paywall, 4 opened checkout and none
 * paid (11 of 84 before). The second sentence asks a US buyer to give up a
 * right US law does not give them, on a $3 purchase.
 *
 * So the withdrawal sentence is left off for ONE country, the United States,
 * and only when the request says so. Everywhere else, and whenever the country
 * is unknown, the full wording stays. Leaving the sentence off can never
 * remove a disclosure the law requires: it is a waiver in the seller's favour.
 * If it is missing for a buyer who did have the right (an EU resident
 * travelling in the US), the only consequence is that they keep it and could
 * ask for a refund within 14 days.
 *
 * Do not widen the list without checking that country's distance-selling
 * rules. This is an engineering reading of the rule, not legal advice.
 */

/** Countries where the withdrawal sentence is left off. Deliberately one. */
const NO_WITHDRAWAL_SENTENCE: ReadonlySet<string> = new Set(["US"]);

export const WITHDRAWAL_WAIVER =
  "I ask for Pro to start now, so I give up the 14-day right of withdrawal some countries (including the EU and UK) give for online purchases.";

/** Whether this buyer is shown the withdrawal sentence. Unknown country: yes. */
export function showsWithdrawalWaiver(country: string | null | undefined): boolean {
  return !(country && NO_WITHDRAWAL_SENTENCE.has(country.trim().toUpperCase()));
}

/** The label of Stripe's required Terms checkbox. */
export function termsAcceptanceMessage(termsUrl: string, country: string | null | undefined): string {
  const agree = `I agree to the [Terms of Service](${termsUrl}), including the automatic renewal above.`;
  return showsWithdrawalWaiver(country) ? `${agree} ${WITHDRAWAL_WAIVER}` : agree;
}

/**
 * The text under the pay button when Stripe cannot show the checkbox (no
 * Terms URL saved in the Dashboard). Same rule for the withdrawal sentence.
 */
export function submitMessageWithoutCheckbox(
  renewal: string,
  termsUrl: string,
  country: string | null | undefined,
): string {
  const agree = `${renewal} By subscribing you agree to the Terms of Service at ${termsUrl}.`;
  return showsWithdrawalWaiver(country) ? `${agree} ${WITHDRAWAL_WAIVER}` : agree;
}
