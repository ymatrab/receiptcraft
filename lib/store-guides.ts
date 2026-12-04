/**
 * One researched receipt guide per store.
 *
 * Until December 2026 every store had three guides (lost receipt, receipt
 * copy, and returns or refunds), each built from a shared text with the
 * store's name filled in. Two guides of the same kind shared about 82% of
 * their wording, and the three for one store repeated the same few facts.
 * Those 219 pages were about half of what Google showed for the site, and
 * they are the largest match to Google's scaled-content and doorway rules in
 * the investigation of the 2026-12-03 demotion
 * (docs/google-drop-investigation-2026-12-04.md).
 *
 * A store listed here gets one guide instead, written from that store's own
 * help pages:
 *
 *  - `slug` is one of the store's three old addresses, the one Google showed
 *    most. The other two redirect to it (lib/intent-pages.ts guideRedirect).
 *  - Every factual sentence is backed by a page in `sources` that was opened
 *    and read on the `checked` date. Where a store does not publish something,
 *    the guide says so or leaves it out. Nothing is filled in from memory.
 *  - The text never mentions this site or its builder. The page adds one
 *    plainly worded offer after the guide, and nothing else.
 *  - A guide is indexable by Google; a store without one keeps its templated
 *    guides, which Google is told not to index.
 *
 * Adding a store is adding an entry. Removing the entry restores the store's
 * three templated guides and their addresses.
 */

export interface StoreGuideSection {
  heading: string;
  body?: string;
  /** An ordered list of short instructions. */
  steps?: string[];
}

export interface StoreGuideSource {
  title: string;
  url: string;
  /** The day the page was opened and read (ISO date). */
  checked: string;
}

export interface StoreGuide {
  /** The guide's address under /receipt-help/. */
  slug: string;
  /** Page title, without the site name. */
  title: string;
  /** Meta description, 140–160 characters. */
  description: string;
  h1: string;
  /** The store-specific short answer. */
  lead: string;
  sections: StoreGuideSection[];
  faqs: { question: string; answer: string }[];
  sources: StoreGuideSource[];
  /** The day this guide went live in this form: its sitemap and "Reviewed" date. */
  updated: string;
}

/** Keyed by brand slug (the same slugs as BRANDS in lib/intent-pages.ts). */
export const STORE_GUIDES: Readonly<Record<string, StoreGuide>> = {
  mcdonalds: {
    slug: "mcdonalds-receipt-copy",
    updated: "2026-12-04",
    title: "McDonald's Receipt: App Orders, Lost Receipts and Refunds",
    description:
      "Where a McDonald's receipt is kept: app orders under Recents, delivery receipts by email. Who handles refunds, and the 7-day rule for adding missed points.",
    h1: "McDonald's Receipt: Where to Find It, Lost Receipts and Refunds",
    lead: "Orders placed in the McDonald's app are listed under Recents. McDonald's help pages do not describe a way to look up or reprint a counter, kiosk or drive-thru receipt, and McDonald's sends refund requests to the restaurant where you made the purchase.",
    sections: [
      {
        heading: "Find an order you placed in the McDonald's app",
        body: "McDonald's App Help Center gives these steps. It describes a list of recent orders and does not mention downloading a receipt.",
        steps: [
          "Open the McDonald's app, log in to the account you ordered with, and check that your phone is online.",
          "Select Recents in the bottom navigation bar to view your most recent orders.",
        ],
      },
      {
        heading: "Delivery orders: check your email, then the delivery company",
        body: "For McDelivery orders placed in the McDonald's app, McDonald's FAQ refers to a receipt in your email. It says the bottom of that receipt names the delivery company, such as Uber Eats or DoorDash, and that problems go to that company. If you ordered directly in a delivery app, McDonald's says to contact that company.",
      },
      {
        heading: "Counter, kiosk and drive-thru: keep the paper receipt",
        body: "McDonald's FAQ and App Help Center have no page on reprinting a restaurant receipt or looking one up online, so keep the paper copy. McDonald's survey site asks for the 26-digit survey code printed in the middle of the receipt. It says completing the survey gives you a validation code to redeem the offer printed on the receipt, with up to five surveys per month per restaurant.",
      },
      {
        heading: "Refunds and order problems go to the restaurant",
        body: "For a Mobile Order & Pay order, McDonald's says you can cancel with the Cancel Order button in your order details, as long as the order has not started being prepared. After that, it says to return to or contact the restaurant where you made the purchase. If you already have the food, it says to visit the restaurant and speak with a crew member. McDonald's help pages give no time limit for asking.",
      },
      {
        heading: "Add missed rewards points from a receipt within 7 days",
        body: "McDonald's says a receipt must be submitted within 7 days of the transaction, and that you can submit one receipt every 30 days. Only physical receipts are accepted. Points can take 1 to 6 days to appear.",
        steps: [
          "In the McDonald's app, select More in the bottom navigation.",
          "Select Add Missing Points from Receipt, then Enter Receipt Details.",
          "Enter the restaurant number, the date and time of your visit, your order number and your order total, then select Submit.",
        ],
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase. For a charge that looks wrong, McDonald's says to contact your bank.",
      },
    ],
    faqs: [
      {
        question: "How do I find my receipt in the McDonald's app?",
        answer: "McDonald's App Help Center says to select Recents in the bottom navigation bar to view your most recent orders. You need to be logged in and online.",
      },
      {
        question: "Can I add McDonald's rewards points from an old receipt?",
        answer: "Only within 7 days of the transaction, and McDonald's accepts one receipt every 30 days. It must be a physical receipt.",
      },
      {
        question: "Who do I ask for a refund on a McDonald's app order?",
        answer: "McDonald's says to return to or contact the restaurant where you made the purchase. For delivery orders, it sends you to the delivery company.",
      },
    ],
    sources: [
      { title: "McDonald's: Mobile Ordering FAQs (App Help Center)", url: "https://www.mcdonalds.com/us/en-us/contact-us/help-center/mobile-ordering.html", checked: "2026-12-04" },
      { title: "McDonald's: MyMcDonald's Rewards FAQs", url: "https://www.mcdonalds.com/us/en-us/faq/mymcdonalds-rewards.html", checked: "2026-12-04" },
      { title: "McDonald's: McDelivery FAQs", url: "https://www.mcdonalds.com/us/en-us/faq/mcdelivery.html", checked: "2026-12-04" },
      { title: "McDonald's: Customer Satisfaction Survey (McDVoice)", url: "https://www.mcdvoice.com/", checked: "2026-12-04" },
    ],
  },
  chipotle: {
    slug: "chipotle-receipt-copy",
    updated: "2026-12-04",
    title: "Chipotle Receipt: Get a Copy, Refunds and Missing Points",
    description:
      "Chipotle says the order confirmation email is your receipt for online orders. How to ask for a copy of an in-store receipt, plus refunds and missing points.",
    h1: "Chipotle Receipt: How to Get a Copy, Refunds and Points",
    lead: "For an online order, Chipotle says the order confirmation email serves as your receipt. For a restaurant purchase, Chipotle says its Customer Care team can assist if you give the date and time, restaurant address, items and total.",
    sections: [
      {
        heading: "Online orders: the confirmation email is the receipt",
        body: "Chipotle says the order confirmation is emailed to the address you entered when placing the order, and that it serves as your receipt. If you cannot find it, Chipotle says to check your spam or junk folder. The Rewards terms add that members can view and track qualifying purchases by logging in on Chipotle's website or app.",
      },
      {
        heading: "Restaurant purchases: ask Customer Care for a copy",
        body: "Chipotle's FAQ says its Customer Care team can assist with a copy of an in-store receipt. It does not say how long this takes or how the copy is sent.",
        steps: [
          "Write down the date and time of the purchase and the restaurant address.",
          "List the items you ordered and the order total.",
          "Chat with Pepper, Chipotle's support chat, or submit the form on the Contact Us page with those details.",
        ],
      },
      {
        heading: "Orders placed through DoorDash, Uber Eats or Grubhub",
        body: "If you ordered directly through a delivery partner, Chipotle says to reach out to that partner for a receipt copy or for help with the order. For delivery orders placed on Chipotle's own website or app, Chipotle says DoorDash's delivery team delivers them but its own team handles issues.",
      },
      {
        heading: "Refunds and problems with an order",
        body: "For delivery payment issues, including refund requests, Chipotle says its Customer Care team handles orders placed through its website or app. You reach them with the Ask Pepper button on the Contact Us page. For delivery issues it also lists 1-800-CHIPOTLE. Chipotle says it is unable to cancel an online or mobile order once you submit it. Its FAQ gives no refund policy for restaurant purchases and no time limit for asking.",
      },
      {
        heading: "Missing Chipotle Rewards points: 30 days to use the receipt",
        body: "If you forgot to scan in the restaurant, Chipotle says to keep your receipt and submit a Points Request in the app or online within 30 days of the transaction. Its FAQ allows up to 2 Points Requests per day and 4 per month. The Rewards terms also limit it to two purchases in a calendar week, and say points are awarded at Chipotle's discretion and only with a valid receipt. Points Requests do not cover online orders placed as a guest, gift card purchases or third-party orders. Chipotle says points show up within 24 hours if it can verify the purchase.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "Does Chipotle email a receipt for online orders?",
        answer: "Chipotle says the order confirmation emailed to you serves as your receipt. Check your spam or junk folder if it is missing.",
      },
      {
        question: "Can I get a copy of a Chipotle receipt for an in-store purchase?",
        answer: "Chipotle says its Customer Care team can assist. Chat with Pepper or use the Contact Us form, and give the date and time, restaurant address, items and total.",
      },
      {
        question: "How long do I have to claim Chipotle Rewards points from a receipt?",
        answer: "Chipotle says to submit a Points Request within 30 days of the transaction.",
      },
    ],
    sources: [
      { title: "Chipotle: Contact Support, Common Questions", url: "https://www.chipotle.com/contact-us", checked: "2026-12-04" },
      { title: "Chipotle: Chipotle Rewards Terms and Conditions", url: "https://www.chipotle.com/rewards-terms", checked: "2026-12-04" },
    ],
  },
};
