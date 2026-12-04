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
  "chick-fil-a": {
    slug: "chick-fil-a-receipt-copy",
    updated: "2026-12-04",
    title: "Chick-fil-A Receipt Copy: Transaction History and Refunds",
    description:
      "Where Chick-fil-A keeps a record of your order, how to open up to a year of transaction history, who handles refunds, and what to do if a receipt is lost.",
    h1: "Chick-fil-A receipts: transaction history, copies and refunds",
    lead: "Chick-fil-A shows up to one year of order history in your Chick-fil-A One transaction history, online and in the app. Its help pages do not describe a way to reprint a counter or drive-thru receipt.",
    sections: [
      {
        heading: "Where Chick-fil-A keeps your order record",
        body: "If you ordered with a Chick-fil-A One account, the purchase is in your transaction history, which Chick-fil-A says covers up to one year. Orders placed through third-party providers such as Uber Eats or DoorDash do not appear there, so check the app you ordered with. A counter or drive-thru purchase made without scanning your code is not tied to your account, so the paper receipt is your copy.",
      },
      {
        heading: "Open your Chick-fil-A One transaction history",
        steps: [
          "Online: sign in to your Chick-fil-A One profile and select “view transaction history”.",
          "In the Chick-fil-A App: tap the “For You” icon, then go to Account, then Transactions, then Transaction History.",
          "Select the order you need.",
        ],
      },
      {
        heading: "Asking Chick-fil-A for a receipt",
        body: "Chick-fil-A's contact page lists a “Receipt request” option under catering order problems. It points you to your transaction history first, then to a contact form. The form begins by asking whether you have your receipt (paper or digital), the card you used to pay, or neither. For a counter or drive-thru purchase, you can ask the restaurant you visited, or call Chick-fil-A CARES at 1-866-232-2040, Monday to Saturday, 9:00 AM to 10:00 PM ET.",
      },
      {
        heading: "Refunds go through the restaurant where you ordered",
        body: "For orders placed with your Chick-fil-A One account in the app or online, Chick-fil-A says refunds must be handled by the restaurant where you ordered, and that recovery options are at the discretion of each restaurant. If you ordered in the past 24 hours, you can sign in, open Transaction History, select the order and report the issue. For a DoorDash order placed through the Chick-fil-A App, Chick-fil-A says to contact DoorDash directly at 1-833-430-1315. How long a refund takes to reach you depends on your financial institution.",
      },
      {
        heading: "Forgot to scan? You need the receipt within 30 days",
        body: "If you did not scan your Chick-fil-A One QR code, you can request points for a missed transaction. On Chick-fil-A's website, sign in and go to Account, then Transactions, then “Submit missed transaction”. The form asks for the restaurant number, date of transaction, order number and order total. Chick-fil-A says it cannot give credit if you no longer have your receipt or cannot read it, or if 30 days or more have passed. It also limits how many missed transactions an account can claim.",
      },
      {
        heading: "If no copy turns up",
        body: "Your card or bank statement still shows the date, the merchant name and the amount charged. Ask whoever needs the receipt whether a statement line is acceptable.",
      },
    ],
    faqs: [
      {
        question: "How far back does Chick-fil-A transaction history go?",
        answer: "Chick-fil-A says you can access up to one year of order history online or in the Chick-fil-A App.",
      },
      {
        question: "Can I get Chick-fil-A One points without the receipt?",
        answer: "No. Chick-fil-A says it cannot provide credit for a missed transaction if you no longer have your receipt or are unable to read it.",
      },
    ],
    sources: [
      {
        title: "Chick-fil-A: Can I see my transaction history for my account?",
        url: "https://www.chick-fil-a.com/customer-support/chick-fil-a-one-membership-program/creating-and-managing-your-account/can-i-see-my-transaction-history-for-my-account",
        checked: "2026-12-04",
      },
      {
        title: "Chick-fil-A: How do I request a refund for a mobile or online order?",
        url: "https://www.chick-fil-a.com/customer-support/ordering-and-payment/digital-ordering-and-payment/how-do-i-request-a-refund-for-a-mobile-or-online-order",
        checked: "2026-12-04",
      },
      {
        title: "Chick-fil-A: How can I add a receipt to my account to receive points for my purchase if I forgot to scan?",
        url: "https://www.chick-fil-a.com/customer-support/ordering-and-payment/missed-transactions/can-i-receive-points-for-my-purchase-if-i-forgot-to-scan",
        checked: "2026-12-04",
      },
      {
        title: "Chick-fil-A: Contact Chick-fil-A, catering order problems and receipt request",
        url: "https://www.chick-fil-a.com/contact-cares?viewId=32&formTopic=order_problem",
        checked: "2026-12-04",
      },
    ],
  },
  subway: {
    slug: "subway-lost-receipt",
    updated: "2026-12-04",
    title: "Subway Receipt Copy: Order History and Receipt Requests",
    description:
      "Where Subway keeps your order record, how long Order History lasts, how to send a receipt request through Subway's feedback form, and who handles refunds.",
    h1: "Subway receipts: Order History, receipt requests and refunds",
    lead: "Subway says past orders in your account are saved under Order History for 3 months. For a restaurant purchase, its feedback form has a receipt request option, and the request is shared with the restaurant owner.",
    sections: [
      {
        heading: "Where a Subway receipt is kept",
        body: "For an order placed on Subway's website or app while signed in, Subway's Order Terms say the site gives you a transaction confirmation that serves as your receipt. Subway also says it sends order confirmations by email. At an in-restaurant kiosk, its Kiosk Terms list three receipt options: email, print at counter, or no receipt. For a purchase at the register, the paper receipt is the copy you have.",
      },
      {
        heading: "Check Order History and your Sub Club activity",
        body: "Subway describes the Sub Club page as reward history and does not call it a receipt.",
        steps: [
          "Sign in to your Subway account.",
          "Open “Order History”, where Subway says past orders are saved for 3 months.",
          "Open “Sub Club” to see points earned and rewards redeemed for up to 18 months.",
        ],
      },
      {
        heading: "Send a receipt request for a restaurant purchase",
        body: "Subway says its restaurants are owned and operated by independent franchisees, and its feedback form says your request and contact details are shared with the restaurant owner. Subway's pages do not say whether a restaurant can reprint a receipt.",
        steps: [
          "Open the feedback form in Subway's Guest Support Center and choose “In-Restaurant Order or Experience Issue”.",
          "Choose “Payment, refund, or receipt request”, then “Receipt request”.",
          "Pick the restaurant and enter the date of your visit.",
          "Add the optional “Term ID - Trans #” if you have it. Subway says it is printed on your receipt.",
          "Describe what you need and enter your name and email.",
        ],
      },
      {
        heading: "Refunds and disputes go to the restaurant",
        body: "Subway's Order Terms say each restaurant is responsible for issues with what it sold you. For a problem or dispute about an order or payment, they say to contact that restaurant directly or your payment card issuer. If a billing error entitles you to a refund on an online order, the terms say it comes as a credit to the payment method you used. They give no time limit. The terms say Guest Care is only responsible for issues with your Subway account. Orders placed directly in a third-party delivery app fall under that company's terms.",
      },
      {
        heading: "Missed Sub Club points: keep the receipt for 30 days",
        body: "If you did not use your Sub Club account when you paid, Subway says you have 30 days to claim a missing transaction. Log in, go to your Rewards history and click “Submit Missing Transaction”. Subway says to have your receipt handy because you need details from it, and that your account may take up to 48 hours to update.",
      },
      {
        heading: "If you cannot get a copy",
        body: "The card or bank statement for the purchase shows the date, the merchant and the amount. Whether that is accepted is up to the person or company asking.",
      },
    ],
    faqs: [
      {
        question: "How long does Subway keep my past orders?",
        answer: "Subway says past orders are saved under Order History for 3 months. Its Order Terms say keeping permanent records of your transactions is your responsibility.",
      },
      {
        question: "Who handles a Subway refund?",
        answer: "The restaurant. Subway's Order Terms say problems with any order you place with a Subway restaurant are the responsibility of that restaurant.",
      },
    ],
    sources: [
      { title: "Subway: Order Terms", url: "https://www.subway.com/en-us/legal/order-terms", checked: "2026-12-04" },
      { title: "Subway: Kiosk Terms of Use", url: "https://www.subway.com/en-us/legal/kiosk-terms", checked: "2026-12-04" },
      {
        title: "Subway: Sub Club FAQs in the Guest Support Center",
        url: "https://subway.service-now.com/guest_csp?id=faq_kb_category&kb_category=89310ce6fbc46a10ca0cff907befdc4e&country=US&lang=en",
        checked: "2026-12-04",
      },
      {
        title: "Subway: Guest Support Center feedback form",
        url: "https://subway.service-now.com/guest_csp?id=guest_support_intake&country=US&lang=en",
        checked: "2026-12-04",
      },
    ],
  },
};
