export const SITE = {
  name: "Makecepeit",
  // 2026-10-22: the homepage names the topic again. Every competitor's home
  // title and H1 say "receipt maker", and our external links (launch sites,
  // directories) all point here, so a homepage that never mentioned it wasted
  // them. GSC (Sep 22 – Oct 21) showed the home never ranking for the head
  // terms at all, so this does not undo the Aug split. /create keeps the
  // exact-match H1 and gets the "free receipt maker" anchor from the hero; the
  // Nov 2 review decides which of the two becomes the single owner.
  // 2026-11-03: decided — /create owns "receipt maker" (GSC Oct 19–31: /create
  // 937 impressions at p41–84 on the maker terms, home 147 at p71–94 on the
  // same ones). The home moves to "receipt templates" (~12,100/mo, nobody owns
  // it; /templates sits at p75) plus the store-generator catalogue, and passes
  // "receipt maker" to /create as anchor text from the hero.
  // 2026-12-28: the store-generator framing is what the December 2026 core
  // update demoted (2 Dec: 19,316 impressions; 20–26 Dec: about 72 a day). The
  // home now leads with receipts for small businesses and freelancers; /create
  // keeps "receipt maker" through the hero link, and store pages stay linked
  // lower on the page.
  tagline: "Makecepeit — Receipts for Small Businesses & Freelancers",
  // The default meta description lives in lib/counts.ts as SITE_DESCRIPTION,
  // because it quotes the real brand count and this module is imported by client
  // components — importing the catalogue here would ship it to the browser.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.makecepeit.com",
  twitter: "@makecepeit",
  email: "hello@makecepeit.com",
  /**
   * The business that sells the product. Terms, Privacy and the footer all
   * name it, because a buyer (and a payment processor) must be able to see who
   * they are dealing with. Never add the EIN or the owner's personal name here.
   */
  legal: {
    entity: "YUMA TECHNOLOGIES LLC",
    jurisdiction: "New Mexico",
    address: ["8206 Louisiana Blvd NE, Ste A 10605", "Albuquerque, NM 87113", "United States"],
  },
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "G-LD43YK0L5B",
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID ?? "xd2t5uav4n",
  /** Microsoft Advertising UET tag (Bing ads conversion tracking). */
  uetId: process.env.NEXT_PUBLIC_UET_ID ?? "343293001",
  /**
   * Where the post-download review prompt sends people. Empty means the prompt
   * never renders, which is the state this ships in — nothing is visible until
   * a real destination is set here.
   *
   * For Trustpilot, use the deep link to the review form rather than the
   * profile page, so the user lands on the thing we are asking them to do:
   *
   *   https://www.trustpilot.com/evaluate/makecepeit.com
   *
   * That URL works whether or not the profile has been claimed, so reviews can
   * start accumulating before the business account exists. Claiming it later
   * adopts whatever has already been left.
   *
   * Whatever goes here must be a public review destination open to everyone we
   * show it to. Routing only satisfied users to it — asking for a rating first
   * and forwarding just the happy ones — is review gating: against Trustpilot's
   * guidelines and, in the US, the FTC's consumer-review rule. See
   * components/builder/ReviewPrompt.tsx.
   */
  reviewUrl: process.env.NEXT_PUBLIC_REVIEW_URL ?? "",
} as const;

export function absoluteUrl(path: string): string {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}
