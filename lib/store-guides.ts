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
 *  - Every factual sentence is backed by a page in `sources`, and `checked` is
 *    the date of the copy that was read. Where a store does not publish
 *    something, the guide says so or leaves it out. Nothing is filled in from
 *    memory.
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
  /**
   * The date of the copy that was read (ISO date): the day itself for a page
   * opened live, or the capture date when the store's site refuses automated
   * reading and an archived copy of the same official address was read
   * instead. The page shows it as "as of".
   */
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
  "7-eleven": {
    slug: "7-eleven-receipt-copy",
    updated: "2026-12-04",
    title: "7-Eleven Receipts: App History, Fuel and 7NOW Refunds",
    description:
      "Where 7-Eleven keeps a receipt: app Transaction History for fuel paid in the app, paper for counter purchases, and the 7NOW refund deadlines in its terms.",
    h1: "7-Eleven receipts: where to find them and how refunds work",
    lead: "7-Eleven says fuel you pay for in its app gets a receipt in the app's Transaction History and by email. For a purchase at the counter, its help pages describe no way to get a copy later, so keep the paper receipt.",
    sections: [
      {
        heading: "Fuel paid in the 7-Eleven app",
        body: "7-Eleven says you will see your fuel receipt in the Transaction History in your 7-Eleven app. It also says the receipt is emailed to the email address on file.",
        steps: [
          "Open the 7-Eleven app and tap the account icon. The help page places it in the top right corner.",
          "Select Transaction History to view your latest transactions.",
          "Check the inbox for the email address on your account.",
        ],
      },
      {
        heading: "Fuel paid at the pump or inside the store",
        body: "7-Eleven's help pages do not describe a way to get this receipt later, so take the printed one. 7-Eleven's fuel loyalty terms say a pump purchase can start with a preauthorization hold that may exceed the final amount. You are charged the actual amount. The hold may take up to several business days to be refunded, depending on your bank.",
      },
      {
        heading: "Counter purchases and 7-Eleven Wallet",
        body: "If you scanned your 7REWARDS barcode or gave your phone number at the counter, 7-Eleven says the receipt will state Member Transaction. It also shows the last 4 digits of your member ID near the bottom. If you paid with 7-Eleven Wallet, the terms say you may request a receipt each time, and you can view your Wallet transaction history in the app. 7-Eleven does not mail Wallet statements. For questions, the terms list customer care at 1-800-255-0711.",
      },
      {
        heading: "Refunds on 7NOW delivery and pickup orders",
        body: "7-Eleven's terms say a defective or incorrect item may be eligible for a refund if you ask within 7 days of the original order and provide a photo. An item that never arrived must be reported to the call center within 24 hours of the expected delivery. Refunds go back to the payment method you used, never as cash.",
        steps: [
          "In the 7NOW app, find the order in your past order history.",
          "Tap the order and select the option that matches your request.",
          "Keep the confirmation email with its ticket number.",
          "For an order with items from a local restaurant or vendor, the terms say to call 1-855-711-7669.",
        ],
      },
      {
        heading: "7REWARDS points that did not post",
        body: "The 7REWARDS terms say you must identify yourself as a member at the time of purchase, by scanning your barcode or giving your phone number. They do not describe a way to add a purchase afterwards. Points may take longer than 24 hours to show. If the total still looks wrong, the terms give you 60 days from the discrepancy date to notify 7-Eleven.",
      },
      {
        heading: "If no copy exists",
        body: "Your card or bank statement still shows the date, the place and the amount charged. For a pump purchase, look for the final amount, not the hold.",
      },
    ],
    faqs: [
      {
        question: "Does 7-Eleven email receipts?",
        answer: "For fuel paid in the 7-Eleven app, yes. 7-Eleven says that receipt is emailed to the email address on file. Its help pages do not mention emailed receipts for counter purchases.",
      },
      {
        question: "Can a 7-Eleven store refund a 7NOW order?",
        answer: "No. 7-Eleven's terms say all refunds for 7NOW orders are processed through 7NOW support and are not available at any store location.",
      },
    ],
    sources: [
      {
        title: "7-Eleven Help Center: Will I get a receipt if I pay for fuel with the app?",
        url: "https://7eleven.zendesk.com/hc/en-us/articles/19204151586839-Will-I-get-a-receipt-if-I-pay-for-fuel-with-the-app",
        checked: "2026-12-04",
      },
      {
        title: "7-Eleven Help Center: Where can I find my transaction history?",
        url: "https://7eleven.zendesk.com/hc/en-us/articles/19125056053783-Where-can-I-find-my-transaction-history",
        checked: "2026-12-04",
      },
      { title: "7-Eleven: Terms & Conditions", url: "https://www.7-eleven.com/legal/terms", checked: "2026-12-04" },
      { title: "7-Eleven: 7REWARDS FAQ", url: "https://www.7-eleven.com/7rewards", checked: "2026-12-04" },
    ],
  },
  "panda-express": {
    slug: "panda-express-receipt-copy",
    updated: "2026-12-04",
    title: "Panda Express Receipts: Points Claim, Survey and Order Help",
    description:
      "What a Panda Express receipt is for: the 7-day window to claim Panda Points, the guest survey code, where online orders are listed, and who handles problems.",
    h1: "Panda Express receipts: points, survey codes and order problems",
    lead: "Panda Express puts two deadlines on a receipt: 7 days to claim missed Panda Points with it, and 2 days to take the guest survey. Its help pages describe no way to get a reprint, so keep the paper copy.",
    sections: [
      {
        heading: "Restaurant and drive-thru orders",
        body: "For a problem with a restaurant or drive-thru order, the company FAQ points you to the Panda Express contact form. For a complaint about a restaurant order, the form asks for the restaurant, the purchase date and time and the order number. A photo of the receipt is optional.",
      },
      {
        heading: "Online and app orders",
        body: "Panda Express's cancellation steps point to a My Orders section on its website and app. It says digital orders should no longer have a paper receipt. A slip that comes with one may be a grill ticket, which it says does not open the guest survey.",
      },
      {
        heading: "Claim missed Panda Points within 7 days",
        body: "If you forgot to scan your app or give your phone number, Panda Express says you can still earn the points by entering your receipt information in your account. Its rewards terms call this the unique rewards code found on your receipt. Every claim must be submitted within seven days of the purchase date. Orders placed through third-party delivery services do not earn points.",
        steps: [
          "Enter the rewards code from your receipt in your account, on the website or in the app.",
          "Allow a day. Panda Express says points may be delayed up to 24 hours.",
          "For an online order placed while logged out, contact Guest Care instead.",
        ],
      },
      {
        heading: "The guest survey code on your receipt",
        body: "Panda Express asks you to complete the guest survey within 2 days of your visit, using the code on your printed receipt. The offer for finishing is a free small a la carte entree with the purchase of a Plate. The coupon code has its own expiration date. Panda Express notes the survey may not be available at all locations or for some purchases.",
      },
      {
        heading: "Refunds and order problems",
        body: "Panda Express's rewards terms, rewards FAQ and contact page do not set out a refund policy or a time limit. The contact page says an online order placed for a later time can be canceled under My Orders or by contacting the restaurant. An order placed for immediate pickup or delivery cannot be canceled and must be requested as a refund instead. For a complaint about a website or app order, the contact form asks whether the order was placed within the last 48 hours. For an order placed through a third-party website or app, Panda Express recommends contacting that company directly.",
      },
      {
        heading: "Without the receipt",
        body: "Your card or bank statement still shows the date, the place and the amount charged. It does not carry the codes printed on the receipt, which the points claim and the survey both ask for.",
      },
    ],
    faqs: [
      {
        question: "Can I join Panda Rewards after paying and still get points for that meal?",
        answer: "Yes. Panda Express says you can sign up afterwards and earn points for the meal you already ordered by entering your receipt information in your account.",
      },
      {
        question: "Can I take the Panda Express survey without my receipt?",
        answer: "No. Panda Express says you will not be able to take the survey without your receipt. You can still send feedback through its contact page.",
      },
    ],
    sources: [
      { title: "Panda Express: Panda Rewards FAQ", url: "https://www.pandaexpress.com/rewards/faq", checked: "2026-12-04" },
      { title: "Panda Express: Panda Rewards Program Terms & Conditions", url: "https://www.pandaexpress.com/legal#panda-rewards", checked: "2026-12-04" },
      { title: "Panda Express: Contact Us", url: "https://www.pandaexpress.com/contact-us", checked: "2026-12-04" },
      { title: "Panda Restaurant Group: Frequently Asked Questions", url: "https://www.pandarg.com/frequently-asked-questions", checked: "2026-12-04" },
    ],
  },
  // Safeway's and Amazon's own sites refuse automated reading, so these two
  // guides were written from archived copies of the same official pages; each
  // source carries its copy's date. Amazon's "Print an Invoice" page has no
  // readable copy newer than July 2025.
  safeway: {
    slug: "safeway-lost-receipt",
    updated: "2026-12-04",
    title: "Safeway Receipts: App Purchase History and Refund Rules",
    description:
      "Where Safeway keeps your purchase history, what its FAQ says a receipt shows, and how refunds work with or without a receipt, in store and online.",
    h1: "How to Find a Safeway Receipt or Purchase Record",
    lead: "Safeway points to its Safeway Deals & Delivery app for your purchase history. Its public FAQ pages do not describe a way to reprint a lost paper receipt.",
    sections: [
      {
        heading: "Purchase history in the Safeway app and on the website",
        body: "Safeway's app page lists quick access to your online and in-store purchase history as an app feature. It also says that with the app's contactless payment you can scan to save, pay and access your receipts. On the Safeway website, the account menu has a Purchases page.",
      },
      {
        heading: "Use your Safeway for U number at checkout",
        body: "To receive Points on a purchase, Safeway's FAQ says to use your registered mobile number or scan the Member Card in the app at checkout. Safeway's FAQ pages do not describe a way to look up a purchase made without your account, so keep the paper receipt for those.",
      },
      {
        heading: "What a Safeway receipt shows",
        body: "Safeway says the Safeway for U offer price you received is shown on your receipt. Its FAQ points to the discounted price next to each item and the Safeway for U savings summary at the bottom. Your Points balance can also be viewed on the receipt, Safeway says. If an offer did not apply, the FAQ says to check with the store associate at the Customer Service desk.",
      },
      {
        heading: "Receipts for Safeway delivery and pickup orders",
        body: "The total at online checkout is an estimate. Safeway says the Estimated Total is pre-authorized on your card, and the actual order amount is finalized on the day of delivery or pickup. Safeway for U savings are reflected on the final receipt.",
      },
      {
        heading: "Safeway refunds with and without a receipt",
        body: "Safeway's Freshness Guarantee covers produce, meat, seafood, bakery, deli and floral items. If you are not satisfied with their freshness or quality, Safeway says you can request a full refund: bring the items back to the store with a receipt, if you have it, or contact Safeway by phone, web or mail. For delivery and pickup orders, Safeway says to tell the driver or store associate, or contact Customer Service within seven days. Those refunds go to the payment method you used or, if you choose, to a credit on your account. Baby formula, alcohol and tobacco from those orders cannot be returned or refunded once you accept them. Safeway's FAQ pages do not give a time limit or ID rule for in-store returns, or say how a refund without a receipt is paid.",
      },
      {
        heading: "If you cannot get a copy from Safeway",
        body: "If you have trouble with your online or in-store past purchase history, Safeway's FAQ says to contact Customer Service at (877) 505-4040. If no copy can be had, your card or bank statement still shows the date, the amount and the store.",
      },
    ],
    faqs: [
      {
        question: "What if my Safeway order came through Instacart, Uber Eats or DoorDash?",
        answer: "For items that are not fresh, Safeway says you may request a refund through that service. You will not need to return the item to the store, Safeway says, but may be asked for more details.",
      },
      {
        question: "Do Safeway fuel purchases earn Points?",
        answer: "No. Safeway's FAQ lists fuel and automotive services among the purchases that do not earn Points. Members can redeem Points as gas rewards. Safeway's FAQ pages do not say where a fuel receipt is stored, so keep the one from the pump.",
      },
    ],
    sources: [
      { title: "Safeway: Mobile Apps (Safeway Deals & Delivery)", url: "https://www.safeway.com/about-us/mobile-apps.html", checked: "2026-11-21" },
      { title: "Safeway: Safeway for U FAQ", url: "https://www.safeway.com/faq/foru.html", checked: "2026-10-08" },
      { title: "Safeway: Online Shopping FAQs", url: "https://www.safeway.com/faq/online-shopping.html", checked: "2026-10-06" },
      { title: "Safeway: Freshness Guarantee FAQs", url: "https://www.safeway.com/faq/fresh-guarantee.html", checked: "2026-08-15" },
    ],
  },
  amazon: {
    slug: "amazon-receipt-copy",
    updated: "2026-12-04",
    title: "Amazon Receipt: Print an Invoice From Your Orders",
    description:
      "Amazon keeps each purchase in Your Orders. How to print the invoice, find archived orders, share a gift receipt, and what Amazon says about returns.",
    h1: "How to Get an Amazon Receipt or Invoice",
    lead: "Amazon's record of a purchase is the order in Your Orders. Amazon says you can print an invoice for an order as soon as it has shipped.",
    sections: [
      {
        heading: "Where Amazon keeps your purchase record",
        body: "Your purchases are listed in Your Orders. If you archived an order in the past, Amazon says it can still be viewed there: search for the order, or filter for the date range in which it was bought. If family members want separate order histories, Amazon suggests linking accounts with Amazon Family.",
      },
      {
        heading: "Print an Amazon invoice",
        body: "Amazon says the invoice is available once the order has shipped, and that it cannot be modified after that.",
        steps: [
          "Go to Your Orders.",
          "Select Invoice underneath the order number.",
          "Select Print this page for your records at the top of the order summary.",
          "Select your browser's print button.",
        ],
      },
      {
        heading: "Whole Foods Market purchases in Your Orders",
        body: "Whole Foods Market says an in-store purchase is linked to your Amazon account if you pay with a card saved in that account, scan the designated QR code, enter the phone number on your Amazon account or pay with a linked Amazon One account. A digital receipt for the purchase is then shown on the Your Orders page.",
      },
      {
        heading: "Amazon returns start in Your Orders",
        body: "Amazon's return policy does not ask for a paper receipt for your own orders. It says to go to Your Orders and select the Return Items button next to the item. Amazon says most items can be returned within 30 days of delivery if they are in original or unused condition. Some categories have shorter or longer windows, and some items, such as perishables, cannot be returned. If a third-party seller shipped the order, the return goes back to that seller. Amazon says it may ask for more documentation, such as a government-issued photo ID, while it processes a return.",
      },
      {
        heading: "Gift receipts and gift returns",
        body: "The buyer can email a gift receipt from Your Orders by selecting Share Gift Receipt, Amazon says. To return a gift, the recipient enters the 17-digit order number from the packing slip or the digital gift receipt. If you cannot find that number, Amazon says to ask the gift giver. Amazon says refunds to gift recipients are given as an Amazon gift card.",
      },
      {
        heading: "If you cannot get a copy from Amazon",
        body: "If you cannot reach the order in Your Orders, your card or bank statement still shows the date, the amount and the seller. For warranty questions, Amazon says to contact the manufacturer directly.",
      },
    ],
    faqs: [
      {
        question: "Can Amazon change the details on an invoice after the order ships?",
        answer: "No. Amazon says invoices cannot be modified once the order has shipped. It lists adding a VAT number, changing the sender or delivery information, and adding serial numbers or vehicle identification numbers.",
      },
      {
        question: "Can I get a VAT invoice from Amazon?",
        answer: "Amazon says VAT invoices are only available when a business has given its VAT number on the Manage Tax Registrations page in Your Account and it was validated before the order was placed.",
      },
      {
        question: "How long does an Amazon refund take?",
        answer: "Amazon says it can take up to 30 days to receive and process a return. Once the refund is issued, Amazon lists 2-3 hours for an Amazon gift card, 3-5 business days for a credit card and up to 10 business days for a debit card.",
      },
    ],
    sources: [
      { title: "Amazon: Print an Invoice", url: "https://www.amazon.com/gp/help/customer/display.html?nodeId=GRPUHK7RCNVRBURD", checked: "2025-07-13" },
      { title: "Amazon: Archived Orders", url: "https://www.amazon.com/gp/help/customer/display.html?nodeId=G7882F7JTSV9N5BS", checked: "2026-11-30" },
      { title: "Amazon: Amazon Return Policy", url: "https://www.amazon.com/gp/help/customer/display.html?nodeId=GKM69DUUYKQWKWX7", checked: "2026-12-02" },
      { title: "Amazon: How to return a gift to Amazon", url: "https://www.aboutamazon.com/news/retail/amazon-gift-return", checked: "2026-12-04" },
      { title: "Whole Foods Market: Amazon at Whole Foods Market FAQ", url: "https://www.wholefoodsmarket.com/customer-service/topics/amazon", checked: "2026-09-05" },
    ],
  },
  bp: {
    slug: "bp-lost-receipt",
    updated: "2026-12-05",
    title: "BP Fuel Receipt: earnify App Receipts and Lost Receipts",
    description:
      "Where a BP fuel receipt is kept in the US: the earnify app for fuel paid in the app, paper for the rest. Pending charges, BP Visa statements and contacting BP.",
    h1: "BP Fuel Receipts: Where to Find One and What to Do If It Is Lost",
    lead: "At BP stations in the United States, fuel paid for in BP's earnify app gets a mobile receipt in the app. BP's US pages describe no way to look up or reprint a receipt for a purchase paid any other way, at the pump or inside the store.",
    sections: [
      {
        heading: "Fuel paid in the earnify app: the receipt is in the app",
        body: "This guide covers BP and Amoco stations in the United States. BP's app there is earnify, which BP says is not accepted at all sites. BP says every transaction completed through earnify has a mobile receipt in the app, and that it shows the savings applied to that fuel purchase. BP does not say how long receipts stay there or how to export one.",
        steps: [
          "When fueling is finished, return the nozzle to the pump. BP says you can then view your receipt in the app.",
          "Check the Rewards section of your earnify account. BP says it lists your transaction history with the amount saved on each fuel purchase.",
        ],
      },
      {
        heading: "Paid without the app: keep the paper receipt",
        body: "BP says the app cannot be used to pay in the convenience store at this time. BP's earnify FAQ and contact pages describe no way to look up or reprint a receipt for a purchase made outside the app. They do not say whether a station can reissue one.",
      },
      {
        heading: "Contacting BP about a station visit",
        body: "BP's US contact form for gas stations, rewards and offers has a Station experience topic. It asks for the station address and the date and time of the incident. BP does not say this form can supply a receipt copy.",
      },
      {
        heading: "Pending charges, the wrong pump and missing rewards",
        body: "BP says earnify checks with your bank before authorizing the pump, and the check can show up as a pending purchase. It says you are charged only for the fuel you bought, and the pending amount can take up to 7 days to clear, depending on your bank. For questions about a hold or a card transaction, BP sends you to your card issuer. If you selected the wrong pump in the app, BP says it is not responsible for the loss. For missing earnify rewards, BP's terms say to call (800) 333-3991 within 90 days of when they should have been credited. They say to provide any documents BP asks for to verify your purchase.",
      },
      {
        heading: "Paid with the BP rewards Visa: the statement is with FNBO",
        body: "BP says holders of its rewards Visa card can view transactions and download a statement in their online account with FNBO, the bank that issues the card.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase. For a pump purchase, look for the final amount, not the pending one.",
      },
    ],
    faqs: [
      {
        question: "Is there a BP receipt lookup?",
        answer: "Only in the earnify app, for fuel paid through it. BP's US pages describe no online lookup or reprint for purchases made without the app.",
      },
      {
        question: "What happened to BPme Rewards?",
        answer: "BP says earnify is its new loyalty rewards program, replacing BPme Rewards, and that BPme Rewards is no longer supported at participating earnify locations.",
      },
    ],
    sources: [
      { title: "BP: earnify FAQs", url: "https://www.bp.com/en-US/products-and-services/fuel-and-rewards/earnify/faqs", checked: "2026-12-05" },
      { title: "BP: earnify Terms and Conditions", url: "https://www.bp.com/en-US/products-and-services/fuel-and-rewards/earnify/terms", checked: "2026-12-05" },
      { title: "BP: Contact form for gas stations, rewards and offers (United States)", url: "https://www.bp.com/en/global/contact-form/united-states/gas-station-rewards-and-offers.html", checked: "2026-12-05" },
      { title: "BP: bp rewards Visa", url: "https://www.bp.com/en-US/products-and-services/fuel-and-rewards/bp-rewards-visa", checked: "2026-12-05" },
    ],
  },
  shell: {
    slug: "shell-receipt-copy",
    updated: "2026-12-05",
    title: "Shell Gas Receipt: App, Text Receipts and Station Copies",
    description:
      "How to get a Shell gas receipt in the US after you leave: Receipts in the Shell App, text receipts from the pump, or the station. Holds and wrong charges too.",
    h1: "Shell Gas Station Receipts: How to Get a Copy After Leaving",
    lead: "At Shell stations in the United States, a purchase paid in the Shell App gets a digital receipt under Receipts in the app. For any other purchase, Shell sends you to the station for a copy, and says you can ask for a manual receipt if it cannot retrieve your transaction.",
    sections: [
      {
        heading: "Paid in the Shell App: look under Receipts",
        body: "This guide covers Shell stations in the United States. Shell says you get a digital receipt in the app straight after paying for fuel with it. It says payment history is available after every transaction on convenience items, fuels or EV charging.",
        steps: [
          "Open the Shell App. If you used the Fuel Rewards app, Shell says to log in with the same email and password.",
          "Return to the home screen and tap Receipts, as Shell's app tutorials show.",
        ],
      },
      {
        heading: "Entered your phone number at the pump: check your texts",
        body: "Shell says it offers e-Receipts by SMS. At participating stations, Shell says entering your phone number on the dispenser screen gives consent to digital receipts by text. They cover each transaction made with the same payment method. To stop them, Shell says to send STOP to 26459.",
      },
      {
        heading: "No app and no text: ask the station",
        body: "Shell's Help Center says the station will help with a request for a copy of your receipt. If the station cannot retrieve your transaction, Shell says you can ask for a manual receipt. Shell points to its station locator for contact details. The Fuel Rewards terms say Shell-branded stations may be owned and run by independent third parties. Shell does not say what details the station needs.",
      },
      {
        heading: "Fuel Rewards purchases are listed in the Shell App",
        body: "Shell says the Shell App does not support manual entry of receipts or transactions. It says purchases where you entered a Fuel Rewards Alt ID or paid with a linked credit card show up in your transaction history in the app. For missing rewards, the program terms say to contact Shell within 90 days of when they should have been credited. They say to provide any documents Shell asks for to verify your purchase.",
      },
      {
        heading: "Pending holds and wrong charges go to your card issuer",
        body: "Shell says the card issuer requires a hold before a purchase is authorized, and that the correct amount should replace the hold when the purchase is complete. How long that takes depends on the issuer's hold policy. For a completed charge that looks incorrect, Shell says to file a dispute with your card issuer or bank, and that Shell is unable to assist.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase. For a pump purchase, look for the final amount, not the hold.",
      },
    ],
    faqs: [
      {
        question: "Can a Shell gas station print an old receipt?",
        answer: "Shell says the station will help with a request for a copy of your receipt. It does not say how far back a station can look.",
      },
      {
        question: "Is there a Shell gas receipt lookup?",
        answer: "Only in the Shell App, under Receipts. Shell's Help Center describes no website for looking up a pump or store receipt, and sends you to the station.",
      },
      {
        question: "Does Shell still have the Fuel Rewards app?",
        answer: "No. Shell says the Fuel Rewards app is no longer available to members, and that its features are now in the Shell App.",
      },
    ],
    sources: [
      { title: "Shell Help Center: Station Feedback (Where do I get copy of my receipt?)", url: "https://www.shell.us/help-and-support/help-center.html/help-centre/category/5c0c5edb-4e52-4c04-b85b-e90cb4ec3cbe/Station-Feedback", checked: "2026-12-05" },
      { title: "Shell: Shell App", url: "https://www.shell.us/rewards-and-savings/shell-app.html", checked: "2026-12-05" },
      { title: "Shell Help Center: Shell App - Rewards", url: "https://www.shell.us/help-and-support/help-center.html/help-centre/category/380a87e8-56d3-4912-b270-0e206d5bd60f/Shell-App---Rewards", checked: "2026-12-05" },
      { title: "Shell: Shell App Migration FAQs", url: "https://www.shell.us/rewards-and-savings/shell-app/shell-app-faq/shell-app-migration-faq.html", checked: "2026-12-05" },
      { title: "Shell: Shell Fuel Rewards Program Terms and Conditions", url: "https://www.shell.us/rewards-and-savings/fuel-rewards/terms.html", checked: "2026-12-05" },
    ],
  },
  "h-m": {
    slug: "h-m-receipt-copy",
    updated: "2026-12-05",
    title: "H&M Receipts: Member Digital Receipts and Return Rules",
    description:
      "Where H&M members find digital receipts, why an unscanned store purchase has only a paper one, and what H&M says about returns without a receipt.",
    h1: "How to Find an H&M Receipt or Digital Copy",
    lead: "H&M says members get digital receipts in My Account, on its website and in the app, but a store purchase only shows there if the member barcode was scanned at checkout. H&M's customer service pages do not describe a way to look up a store receipt by credit card.",
    sections: [
      {
        heading: "Where H&M keeps digital receipts",
        body: "H&M's membership terms say members receive digital receipts for all online and in-store purchases, which they can open in My Account on H&M's website and in the app. The loyalty program page says they are there within 45 minutes. Membership is free of charge, the terms say. H&M's contact page notes that its system only saves orders for up to 12 months.",
      },
      {
        heading: "Store purchases need your member barcode scanned",
        body: "H&M's contact page says store purchases only show in My Account if you logged into the app and had your Member barcode scanned when checking out. If it was not scanned, H&M's pages describe no digital copy of that purchase and no way to look up or reprint the receipt later, so keep the paper one.",
      },
      {
        heading: "Find the receipt for an H&M online order",
        steps: [
          "Sign in to My Account and look under My Purchases, where H&M says your online orders are listed.",
          "Check your email. H&M says it sends an order confirmation within 24 hours, and its returns page refers to the e-receipt attached to your shipping confirmation email.",
          "If you checked out as a guest and have no confirmation email, H&M says to contact customer service.",
        ],
      },
      {
        heading: "H&M returns with a receipt, and without one",
        body: "H&M's return policy gives you 30 days for most items and asks for a valid receipt with tags attached. For a store purchase, H&M says the refund goes to the original payment method, which must be present at the time of return. Without a receipt, the policy says merchandise cannot be exchanged or returned. Returns in a store are free, and H&M deducts $5.99 from mail-in returns of online purchases.",
      },
      {
        heading: "Gift receipts and online orders returned in a store",
        body: "H&M says you can ask for a gift receipt at the register in a store, and that it does not offer them for online orders. A return with an H&M gift receipt is refunded as a merchandise credit. To return an online order in a store, H&M says to bring the e-receipt from your shipping confirmation email, within 30 days of delivery.",
      },
      {
        heading: "If you cannot get a copy from H&M",
        body: "H&M's contact page lists a chat and a toll-free phone line, 855-466-7467. If no copy can be had, your card or bank statement still shows the date, the amount and the store.",
      },
    ],
    faqs: [
      {
        question: "Can H&M look up a receipt with my credit card?",
        answer: "H&M's customer service pages do not describe a receipt lookup by credit or debit card. The records they describe are the digital receipts in a member's My Account and the emails sent for online orders.",
      },
      {
        question: "Can I return something to H&M without a receipt?",
        answer: "H&M's return policy says merchandise cannot be exchanged or returned without a receipt. If you are a member and your barcode was scanned at checkout, look in My Account for the digital receipt.",
      },
    ],
    sources: [
      { title: "H&M: Returns & Refunds", url: "https://www2.hm.com/en_us/customer-service/returns.html", checked: "2026-12-05" },
      { title: "H&M: H&M Loyalty Program", url: "https://www2.hm.com/en_us/member/info.html", checked: "2026-12-05" },
      { title: "H&M: H&M Membership Terms & Conditions", url: "https://www2.hm.com/en_us/customer-service/h-m-club/h-m-club-terms-conditions.html", checked: "2026-12-05" },
      { title: "H&M: Contact us", url: "https://www2.hm.com/en_us/customer-service/contact.html", checked: "2026-12-05" },
      { title: "H&M: Customer service", url: "https://www2.hm.com/en_us/customer-service.html", checked: "2026-12-05" },
    ],
  },
  zara: {
    slug: "zara-return-policy",
    updated: "2026-12-05",
    title: "Zara Receipt Finder: Recover a Lost Store Receipt",
    description:
      "Zara has an official form to recover a lost store receipt. What it asks for, where e-receipts sit in My Purchases, and Zara's rules on returns without one.",
    h1: "How to Find or Recover a Zara Receipt",
    lead: "Zara has an official form for finding a misplaced store receipt, linked from its Recover My Store Receipt help page. If you showed your Zara QR when you paid, Zara says the receipt is already linked to your account.",
    sections: [
      {
        heading: "Recover a lost Zara store receipt",
        steps: [
          "Open Recover My Store Receipt in Zara's help center and follow the link to the form.",
          "Have ready what Zara lists: the reference number of some of the items purchased, the credit, debit or gift card number you paid with, and the date of purchase.",
          "Identify yourself on the form with the phone number or email you gave at purchase, or the last four digits of the payment card.",
          "If you paid with a phone wallet such as Apple Pay, the form says to check the wallet app for the correct last four digits.",
          "If you choose Cash or other, the form shows only a Contact customer service button.",
        ],
      },
      {
        heading: "Where Zara keeps e-receipts",
        body: "If you show your Zara QR when you pay in a store, Zara says the receipt links directly to your account, in the My Purchases > In-store section. Zara's US terms say you are not issued a paper receipt in that case, though you can request one from Customer Service. Zara says a paper receipt can be scanned into the app: log in to your profile, select In-store Purchases and click Add Receipt. For online orders, the terms say the receipt is electronic only and is stored in the app's My Purchases section.",
      },
      {
        heading: "Zara returns with a receipt, a Zara QR, or neither",
        body: "Zara gives 30 days to return: from the purchase date for a store purchase, and from the shipment date for an online order. Returns in a Zara store are free for both. Zara says to present the items and your Zara QR or the receipt. Its US terms state that Zara does not accept returns without a receipt, and that refunds are made in the form of original payment. Guests can request a return of an online order through the Manage Your Order link in their order or shipment confirmation emails.",
      },
      {
        heading: "For UK readers: receipts saved by phone number",
        body: "Zara's UK help page says that if you gave your phone number when you paid in a store, the receipt is saved online automatically: alongside your online purchases if you have a Zara account, or in the E-Ticket section if you have not registered. It also says you do not need to show your receipt for an in-store return or exchange if you gave your phone number at purchase. You give the same number at the till.",
      },
      {
        heading: "If you cannot get a copy from Zara",
        body: "If the form does not find your purchase, your card or bank statement still shows the date, the amount and the store.",
      },
    ],
    faqs: [
      {
        question: "Can Zara find my receipt with the card I paid with?",
        answer: "Zara's help page lists the card number you paid with among the details needed to find a store receipt, with an item reference number and the purchase date.",
      },
      {
        question: "Can I return something to Zara without a receipt?",
        answer: "Zara's US terms say it does not accept returns without a receipt. In the UK, Zara says you do not need to show one if you gave your phone number when you paid.",
      },
    ],
    sources: [
      { title: "Zara: Recover My Store Receipt", url: "https://www.zara.com/us/en/help-center/StoreReceiptFinder", checked: "2026-12-05" },
      { title: "Zara: Receipt Search form", url: "https://www.zara.com/ticket/ticket-search/finder?storeId=11719", checked: "2026-12-05" },
      { title: "Zara: My In-store Purchases", url: "https://www.zara.com/us/en/help-center/StorePurchases", checked: "2026-12-05" },
      { title: "Zara: How to Return", url: "https://www.zara.com/us/en/help-center/HowToReturn", checked: "2026-12-05" },
      { title: "Zara: Terms & Conditions (United States)", url: "https://static.zara.net/static//pdfs/US/terms-and-conditions/terms-and-conditions-en_US-20250829.pdf", checked: "2026-12-05" },
      { title: "Zara UK: Store Receipts", url: "https://www.zara.com/uk/en/help-center/StoreReceiptFinder", checked: "2026-12-05" },
    ],
  },
  "domino-s-pizza": {
    slug: "domino-s-pizza-lost-receipt",
    updated: "2026-12-05",
    title: "Domino's Receipt: Order Email, Store Copies, Points Claim",
    description:
      "Where a Domino's receipt is kept, who to ask about a copy, the 30-day limit for claiming Rewards points from a receipt, and what Domino's guarantee says.",
    h1: "Domino's Receipt: Where It Is Kept, Copies, Points and Refunds",
    lead: "For an online order, Domino's Customer Support page points to the order confirmation email. It does not describe a way to look up or reprint a receipt, and for help with an order Domino's contact page points you to your local store.",
    sections: [
      {
        heading: "Online orders: start with the order confirmation email",
        body: "Domino's Customer Support page refers to an order confirmation email for online orders and says it has a Claim Points button, so search your inbox first. It says your account history, when you are logged in to your Domino's Profile, shows pending points. It does not describe a page where you can open or download a receipt.",
      },
      {
        heading: "In-store, carryout and phone orders: ask the store",
        body: "Domino's says the receipt for an in-store or phone order shows an Order Number and a Rewards Code, and its Rewards terms say both are also on the box label. The Customer Support and contact pages do not say whether a store can reprint a receipt. For immediate help with an order placed with your local store, the contact page says to reach out to that store.",
      },
      {
        heading: "Claim Domino's Rewards points for a past order within 30 days",
        body: "Domino's says points must be claimed within 30 days of purchase, and only one order per 30 days can be claimed after purchase. The program is open only to US residents.",
        steps: [
          "Online order: click the Claim Points button in your order confirmation email.",
          "No confirmation email: Domino's says to contact its Customer Care team.",
          "In-store or phone order: open the claim rewards page on Domino's website and enter the Order Number and Rewards Code from your receipt.",
          "Points take about 48 hours to become available. If they do not arrive, Domino's says to call Customer Care at (734) 930-3030.",
        ],
      },
      {
        heading: "Order problems: the guarantee and the insurance offers",
        body: "Domino's site says that if you are not completely satisfied, it will make it right or refund your money. For a delivery problem, Domino's says to call your store. Rewards members can also use the make a claim button on the order confirmation and Domino's Tracker pages, within 16 hours. Carryout Insurance replaces a damaged carryout order if you return it uneaten to the same store, in its original packaging with the order label or receipt, within two hours of purchase. Domino's says it is a limited time offer and store participation may vary.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "Can I look up a Domino's receipt online?",
        answer: "Domino's Customer Support page does not describe a receipt lookup or a reprint. For an online order it points to the order confirmation email. For a store order, the contact page says to reach out to that store.",
      },
      {
        question: "How long do I have to claim Domino's Rewards points from a receipt?",
        answer: "Domino's says 30 days from purchase, and one order per 30 days. You need the Order Number and Rewards Code from the receipt.",
      },
      {
        question: "Does Domino's refund an order that went wrong?",
        answer: "Domino's site says that if you are not completely satisfied, it will make it right or refund your money. For help with an order, its contact page points you to your local store.",
      },
    ],
    sources: [
      { title: "Domino's: Customer Support", url: "https://www.dominos.com/content/customer-support", checked: "2026-10-26" },
      { title: "Domino's: My Deals & Rewards, Rewards FAQ and program terms", url: "https://www.dominos.com/my-deals-and-rewards", checked: "2026-11-30" },
      { title: "Domino's: Carryout Insurance", url: "https://www.dominos.com/content/carryout-insurance", checked: "2026-11-15" },
      { title: "Domino's: Contact Us", url: "https://contactus.dominos.com/", checked: "2026-12-05" },
    ],
  },
  kfc: {
    slug: "kfc-receipt-copy",
    updated: "2026-12-05",
    title: "KFC Receipt: Emailed Copy, Refunds and Rewards Points",
    description:
      "KFC's terms say website and app orders get an electronic receipt by email or in-app notice. Refund timing, how charges appear, Rewards points and UK help.",
    h1: "KFC Receipt: Where It Is Sent, Copies, Refunds and Points",
    lead: "For an order placed through KFC's website or app, KFC's Terms of Use say you get an electronic receipt, by email or as a notification. The terms do not describe a way to download a receipt later or to reprint a counter or drive-thru receipt.",
    sections: [
      {
        heading: "Website and app orders: the receipt is electronic",
        body: "KFC's Terms of Use apply to its websites and mobile apps, for guests and registered users. For purchases made there, they say KFC will provide an electronic transaction receipt, through a notification in the service, by email, or both. They describe a confirmation email with your order number and details of the items you ordered. So start with your email inbox.",
      },
      {
        heading: "Getting a copy, and counter or drive-thru purchases",
        body: "KFC's Terms of Use do not describe a download page or a reprint service, and they do not mention a lookup for a counter or drive-thru purchase, so keep the paper receipt. The terms say an online order is placed directly with a participating restaurant, and that many KFC restaurants are owned and operated by franchisees. For questions about your dealings with KFC, the terms give KFC's contact page.",
      },
      {
        heading: "Refunds are decided case by case",
        body: "KFC's terms say it will not accept returns of goods or services bought through its website or app. You may be entitled to a refund at the sole discretion of KFC or its agents, based on the circumstances of each request. Refunds go to the payment method used for the order. KFC asks you to allow at least four weeks.",
      },
      {
        heading: "KFC Rewards points come from logged-in orders",
        body: "KFC's Rewards terms say points accrue when a member is logged in to their account in the mobile app or on the website and makes an eligible purchase. Points typically post within 48 hours, which KFC calls an estimate. The terms do not describe a way to add points afterwards from a paper receipt. The program is open only to residents of the United States.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase. KFC's terms say its charges may appear on your statement with the prefix KFC before the store information.",
      },
      {
        heading: "In the UK",
        body: "KFC UK's help centre says that if you no longer have your receipt, a bank transaction, an order confirmation email or your app order history is often enough as proof of purchase. For help with a collect order it points you to its Care Squad. It says refunds are processed the next working day and may take up to 10 working days to appear in your bank account. KFC UK also says it cannot add previous visits that were not linked to your KFC Rewards account at the time of purchase.",
      },
    ],
    faqs: [
      {
        question: "Does KFC email a receipt?",
        answer: "For orders through its website or app, KFC's Terms of Use say it will provide an electronic transaction receipt, by email, by a notification in the service, or both.",
      },
      {
        question: "Can I download a KFC receipt or bill online?",
        answer: "KFC's Terms of Use do not describe a download page. They say the electronic receipt comes by email or as a notification. For questions about your dealings with KFC, the terms give KFC's contact page.",
      },
      {
        question: "Can I add KFC Rewards points from an old receipt?",
        answer: "KFC's US Rewards terms describe earning points only when you are logged in to your account in the app or on the website. KFC UK says it cannot add previous visits that were not linked to your Rewards account at the time of purchase.",
      },
    ],
    sources: [
      { title: "KFC: Terms of Use", url: "https://www.kfc.com/terms-of-use", checked: "2026-12-02" },
      { title: "KFC: KFC Rewards Terms and Conditions", url: "https://www.kfc.com/kfc-rewards-terms-of-use", checked: "2026-12-02" },
      { title: "KFC UK: Why we ask for a receipt or proof of purchase", url: "https://help.kfc.co.uk/hc/en-gb/articles/31943236493586-WHY-WE-ASK-FOR-A-RECEIPT-OR-PROOF-OF-PURCHASE", checked: "2026-12-05" },
      { title: "KFC UK: Refund for incorrect collect order", url: "https://help.kfc.co.uk/hc/en-gb/articles/7256689487378-REFUND-FOR-INCORRECT-COLLECT-ORDER", checked: "2026-12-05" },
      { title: "KFC UK: Adding previous visits to the app", url: "https://help.kfc.co.uk/hc/en-gb/articles/6866029037714-ADDING-PREVIOUS-VISITS-TO-THE-APP", checked: "2026-12-05" },
    ],
  },
  dunkin: {
    slug: "dunkin-lost-receipt",
    updated: "2026-12-05",
    title: "Dunkin' Receipt: Order History, Refunds and Missing Points",
    description:
      "Where a Dunkin' purchase is recorded: order history for Dunkin' Rewards members and Dunkin' card transactions. Who handles refunds and missing points.",
    h1: "Dunkin' Receipts: Order History, Refunds and Missing Points",
    lead: "Dunkin' says Dunkin' Rewards members can view their order history in the Dunkin' app or on its website under transaction history. Dunkin's FAQ and contact page do not describe a way to look up or reprint a counter or drive-thru receipt.",
    sections: [
      {
        heading: "Order history for Dunkin' Rewards members",
        body: "Dunkin's FAQ says your points and order history are available in the Dunkin' app and on your DunkinDonuts.com account when you are signed in. The FAQ does not say what each entry shows or how far back the history goes. If you delete your account, Dunkin' says your order history cannot be recovered.",
      },
      {
        heading: "Dunkin' card and gift card transactions",
        body: "For a Dunkin' card, Dunkin' says you need the card's PIN to check its balance and transaction history at DunkinDonuts.com. If the balance does not match your receipt, Dunkin' says you can refresh it: in the app, go to Add/Manage Cards, select the card and tap the refresh button.",
      },
      {
        heading: "Counter and drive-thru: keep the paper receipt",
        body: "Dunkin's FAQ and contact page have nothing on reprinting a restaurant receipt or looking one up online. The Customer Care form linked from that page has no option for requesting a copy, so keep the paper receipt. Dunkin's survey site asks for a survey code and says it is located on your receipt. Dunkin's FAQ says the survey ends with a coupon or offer code for a free classic donut with the purchase of a medium or larger beverage, and that the code expires 14 days from the date of issue.",
      },
      {
        heading: "Refunds and order problems",
        body: "Dunkin' says its restaurants are individually owned and operated. Under its Terms of Use, if an item in a mobile order is not available when you arrive, the franchisee gives you the chance to choose a substitute, or you may request a refund for that item. The terms also say that if a product is not satisfactory, your sole remedy is to return it unused for a refund. The Customer Care form has an Order Issue category, with options that include Charged Incorrectly and Incorrect/Missing Item(s). For in-store experience or product feedback, Dunkin' lists 1-800-859-5339, Monday to Friday, 7 a.m. to 7 p.m. Eastern time. None of these pages gives a time limit for asking.",
      },
      {
        heading: "Missing Dunkin' Rewards points",
        body: "Dunkin' says to scan your Dunkin' Rewards ID before paying in store to earn points. Its Rewards terms say points can take 24 hours or more to appear after a purchase. They also say that if a restaurant's system was unavailable and points were not recorded, members can contact Customer Care to ask for the points to be applied manually. The Customer Care form has a Rewards & Loyalty category with a Missing Order Transaction option, and Dunkin' lists 1-800-447-0013 for Rewards questions. The terms give no deadline for this request.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "Is there a Dunkin' receipt lookup?",
        answer: "Dunkin's FAQ and contact page do not describe one. Dunkin' Rewards members can view their order history in the Dunkin' app or on the website under transaction history.",
      },
      {
        question: "Where is the order number on a Dunkin' receipt?",
        answer: "Dunkin's pages do not show where it is printed. Its Customer Care form asks for the order number together with the order date, order method and total amount, and lets you attach a receipt.",
      },
      {
        question: "What does the Dunkin' receipt survey ask for?",
        answer: "Dunkin's survey site asks for a survey code and says it is located on your receipt.",
      },
    ],
    sources: [
      { title: "Dunkin': Frequently Asked Questions and Contact Us", url: "https://www.dunkindonuts.com/contact-us/", checked: "2026-11-17" },
      { title: "Dunkin': Terms of Use", url: "https://www.dunkindonuts.com/terms-of-use/", checked: "2026-11-18" },
      { title: "Dunkin': Dunkin' Rewards Terms and Conditions", url: "https://www.dunkindonuts.com/dunkin-rewards-terms-and-conditions/", checked: "2026-10-17" },
      { title: "Dunkin': Customer Care feedback form", url: "https://inspirecustomer.service-now.com/contact_us_dd?id=sc_cat_item_custom&sys_id=a675808d3bb762904d7372c5e4e45ae6&sysparm_variables=%7B%22brand%22:%22dd%22%7D", checked: "2026-12-05" },
      { title: "Dunkin': Guest satisfaction survey", url: "https://www.dunkinrunsonyou.com/", checked: "2026-12-05" },
    ],
  },
  marriott: {
    slug: "marriott-receipt-copy",
    updated: "2026-12-05",
    title: "Marriott Receipt Lookup: View Bill and Folio Request Form",
    description:
      "Marriott calls the hotel bill a folio. How members download it with View Bill, how anyone can request a copy by form, and who handles billing errors.",
    h1: "Marriott Receipts: View Your Bill or Request a Folio Copy",
    lead: "Marriott calls your hotel bill a folio. It says Marriott Bonvoy members can usually download one from their account for United States and Canada stays within the last year. For any other stay, you request a copy through Marriott's online contact form.",
    sections: [
      {
        heading: "Where Marriott keeps your folio",
        body: "Marriott says members can typically view and download these bills within 24 hours of checkout. If you check out in the Marriott Bonvoy app, the app asks you to confirm the email address your folio is sent to.",
        steps: [
          "Sign in to your account on Marriott.com.",
          "Click your name in the top-right corner and select Activity.",
          "Find the stay and click View Bill. Marriott says the bill downloads as a PDF.",
          "In the app, tap Trips, select the Past tab, find the stay and tap Hotel Bill to share or save it.",
        ],
      },
      {
        heading: "Request a copy with the Copy of Hotel Bill form",
        body: "Marriott says you must use its online contact form if the stay was outside the United States or Canada, falls outside the limits above, or you are not a member. You can fill it in without signing in, and it does not ask for a card number. Marriott says the folio is sent by email and asks you to allow up to seven days.",
        steps: [
          "Open Marriott's contact form and choose Copy of Hotel Bill in the Question/Issue Topic menu.",
          "Fill in Hotel/Property Name, Check-in Date, Check-out date and Comments. Confirmation Number is marked optional.",
          "Add your first name, last name and email address, then submit the form.",
        ],
      },
      {
        heading: "Sheraton, Westin, Courtyard and citizenM stays",
        body: "Sheraton, Westin and Courtyard are Marriott brands, and their hotels can be picked in the same form's hotel search. For a citizenM stay, Marriott sends you to citizenM's own service portal, where you enter your last name and confirmation number and select download invoice.",
      },
      {
        heading: "Billing errors, holds and refunds",
        body: "Before check-out, Marriott says to speak to the front desk, and to ask for an updated copy of your bill once a correction is made. After check-out, Marriott says you can call the hotel and ask for the Accounting Department. Or use the contact form: choose Compliment/Concerns About a Stay, select Concern, then the sub-topic Billing Accuracy. Marriott asks you to allow up to 5 business days for a response. It says holds placed on your card at check-in are released by the hotel at check-out, and that a deposit release or a refund may take 7 to 14 days, depending on your bank.",
      },
      {
        heading: "Missing points and bookings made through travel sites",
        body: "To claim points for a stay missing from your account, Marriott says a copy of your hotel bill is required. The request must be made no later than one year from the date of the stay. Marriott lists stays booked through third-party websites among stays that do not earn points. Its hotel bill pages do not say who issues the receipt for a stay booked that way.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the charge.",
      },
    ],
    faqs: [
      {
        question: "Can I look up a Marriott receipt by confirmation number?",
        answer: "Marriott's help pages describe that only for citizenM stays. For other hotels, the Copy of Hotel Bill form has a confirmation number field, and it is marked optional.",
      },
      {
        question: "How far back can I get a Marriott folio?",
        answer: "Marriott says members can download bills for stays within the last year. For a stay outside that, it says you must request a copy through the contact form, and its page gives no cut-off date.",
      },
    ],
    sources: [
      { title: "Marriott: How Do I Access My Marriott Hotel Bill?", url: "https://help.marriott.com/s/article/access-marriott-hotel-bill", checked: "2026-12-05" },
      { title: "Marriott: Contact Us form, Copy of Hotel Bill", url: "https://www.marriott.com/marriott/contact.mi?topic=FBR", checked: "2026-12-05" },
      { title: "Marriott: What Do I Do if I Have a Billing Issue?", url: "https://help.marriott.com/s/article/billing-issue-help", checked: "2026-12-05" },
      { title: "Marriott: How Do I Request Credit for a Completed Missing Stay?", url: "https://help.marriott.com/s/article/missing-marriott-stay-credit", checked: "2026-12-05" },
      { title: "Marriott: How Do I Check Out Using the Marriott Bonvoy Mobile App?", url: "https://help.marriott.com/s/article/check-out-mobile-app", checked: "2026-12-05" },
    ],
  },
  sephora: {
    slug: "sephora-lost-receipt",
    updated: "2026-12-05",
    title: "Sephora Receipts: Beauty Insider History and Returns",
    description:
      "Where Sephora keeps a record of your purchase, what Beauty Insider purchase history shows, and what Sephora's return policy asks for with or without a receipt.",
    h1: "How to Find a Sephora Receipt or Purchase Record",
    lead: "Sephora's record of a purchase is your Beauty Insider account: purchases made with it are listed in your purchase history. Sephora says items returned without a receipt can still be processed if they are found in its system.",
    sections: [
      {
        heading: "Your Beauty Insider purchase history",
        body: "Sephora says your purchase history lists the products, samples and gifts you received, with the date and location of each purchase. Only purchases made with your Beauty Insider account, or Sephora orders placed since you joined, are shown. A store purchase made without your Beauty Insider details is not. Sephora's terms say points are credited only when you give your registered email address, phone number or digital Beauty Insider card.",
      },
      {
        heading: "Sephora.com, pickup and delivery orders",
        body: "To return a sephora.com order at a store, Sephora accepts the original packing slip, the order or shipping confirmation email, the order on your phone or your Beauty Insider information. Bring the card you paid with too. Pickup orders go back to a store within 30 days after pickup, with your receipt. Sephora items bought on Instacart, DoorDash or Uber Eats are refunded by that marketplace.",
      },
      {
        heading: "Returning to Sephora with a receipt",
        body: "Sephora says new or gently used products returned within 30 days of purchase get a full refund to your original payment method in most cases, and that you must have a proof of purchase. Sephora may ask for a driver's license or government ID, and the Beauty Insider points and spend linked to the refund are removed.",
      },
      {
        heading: "Returning to Sephora without a receipt",
        body: "Sephora's policy says items returned without a receipt but found in its system are processed under its normal refund and exchange rules. Products it cannot verify are not eligible for a refund, exchange or merchandise credit.",
      },
      {
        heading: "Gift receipts and gift returns",
        body: "In-store, pickup and Same-Day Delivery purchases can be returned at a Sephora store within 30 days with a receipt or gift receipt. For a gift received by mail, Sephora says to visit a store for an exchange or merchandise credit, bringing the packing slip, the confirmation email or the Gift Receipt email, and not to return it by mail. Sephora store credit has no expiration date and works only in Sephora stores.",
      },
      {
        heading: "If you cannot get a copy from Sephora",
        body: "Sephora's help pages do not describe a way to reprint a paper store receipt. Customer Service is at 1-877-SEPHORA (1-877-737-4672), or by chat, from 5am to 9pm PT on weekdays and 6am to 9pm PT on weekends. If no copy can be had, your card or bank statement still shows the date, the amount and the store.",
      },
    ],
    faqs: [
      {
        question: "Can Sephora look up my purchase if I lost the receipt?",
        answer: "Only if Sephora can find it in its system. Purchases made with your Beauty Insider account appear in your purchase history; store purchases made without it do not.",
      },
      {
        question: "Can I return a Sephora at Kohl's purchase to a Sephora store?",
        answer: "No. Sephora says those items go back to a Kohl's store under Kohl's guidelines, and that non-receipted returns are not allowed for them.",
      },
    ],
    sources: [
      { title: "Sephora: Returns & Exchanges", url: "https://www.sephora.com/beauty/returns-exchanges", checked: "2026-12-05" },
      { title: "Sephora: Beauty Insider Account Information", url: "https://www.sephora.com/beauty/beauty-insider-account", checked: "2026-12-05" },
      { title: "Sephora: Beauty Insider Terms & Conditions", url: "https://www.sephora.com/beauty/terms-conditions-beauty-insider", checked: "2026-12-05" },
      { title: "Sephora: In-Store Pick Up FAQ", url: "https://www.sephora.com/beauty/in-store-pick-up-faq", checked: "2026-12-05" },
      { title: "Sephora: Contact Customer Service", url: "https://www.sephora.com/beauty/contact-us", checked: "2026-12-05" },
    ],
  },
  gamestop: {
    slug: "gamestop-lost-receipt",
    updated: "2026-12-05",
    title: "GameStop Receipts: Order History and Return Rules",
    description:
      "Where GameStop keeps online and app orders, why store purchases are not in order history, what proof GameStop asks for on returns, and its return windows.",
    h1: "How to Find a GameStop Receipt or Order Record",
    lead: "GameStop keeps online and app orders in your account's order history, but its help center says in-store purchases do not appear there. For a store purchase, the paper receipt is the record, though GameStop says a store may still be able to locate the purchase if you lose it.",
    sections: [
      {
        heading: "Online orders in your GameStop account",
        body: "Only orders placed while you were signed in to the same account appear, GameStop says. In the app, select Account, then My Orders and Orders.",
        steps: [
          "Sign in to your GameStop account.",
          "Select the Account icon.",
          "Choose Orders to see your past online purchases and their details.",
        ],
      },
      {
        heading: "If you checked out as a guest",
        body: "GameStop says you do not need an account to track an order: use the link in your shipping confirmation email, or select Track an Order on GameStop.com.",
      },
      {
        heading: "Store purchases and lost receipts",
        body: "In-store purchases do not appear in online order history. Items bought in a store must be returned to a GameStop store with your receipt. If you lost your receipt, GameStop says the store may still be able to locate your purchase. Its help center does not say what details the store uses to find it.",
      },
      {
        heading: "What GameStop asks for on a return",
        body: "GameStop says returns generally need a valid proof of purchase: a receipt, order number, email or packing slip. A government-issued ID may be required, and refunds go to the original form of payment. GameStop says it may limit or refuse returns, even with a receipt.",
      },
      {
        heading: "GameStop return windows",
        body: "Unopened new items can be returned within 15 days of purchase or delivery. Special and collector's editions have 7 days, as do PCs, laptops, monitors, TVs and components. Pre-owned items can be refunded within 7 days and exchanged as defective for up to 15 days. Pro members get 30 days for unopened new software and hardware. Digital products, gift cards, trading cards and items marked clearance or final sale cannot be returned.",
      },
      {
        heading: "Returning an online order, or if no copy can be had",
        body: "You can return an online order to a store with the packing slip if the total is under $500, with no fee. Returns through the online Returns Portal need your order number and email address and carry a $8.99 to $14.99 shipping fee. Same Day Delivery and pickup orders, and orders that include digital items, cannot use the portal and are returned in store. For order changes it cannot make online, GameStop gives care@gamestop.com. If no copy of a receipt can be had, your card or bank statement still shows the date, the amount and the store.",
      },
    ],
    faqs: [
      {
        question: "Can GameStop look up a receipt for a store purchase?",
        answer: "GameStop's help center says that if you lost your receipt, the store may still be able to locate your purchase. It does not say how, and in-store purchases do not show in your online order history.",
      },
      {
        question: "Can I return a new game I opened?",
        answer: "Generally not for a refund. GameStop lists opened new items among those that cannot be returned, except for defective exchanges.",
      },
    ],
    sources: [
      { title: "GameStop Help: Managing Your GameStop Account", url: "https://gamestop-cs.freshdesk.com/support/solutions/articles/156000190630-managing-your-gamestop-account", checked: "2026-12-05" },
      { title: "GameStop Help: How do I start a return?", url: "https://gamestop-cs.freshdesk.com/support/solutions/articles/156000192579-how-do-i-start-a-return-", checked: "2026-12-05" },
      { title: "GameStop Help: GameStop Return Policy — Quick Answers First", url: "https://gamestop-cs.freshdesk.com/support/solutions/articles/156000384025-gamestop-return-policy-quick-answers-first", checked: "2026-12-05" },
      { title: "GameStop Help: How Do I Track My Order?", url: "https://gamestop-cs.freshdesk.com/support/solutions/articles/156000190405-how-do-i-track-my-order-", checked: "2026-12-05" },
      { title: "GameStop Help: How Do I Make Changes to My Order?", url: "https://gamestop-cs.freshdesk.com/support/solutions/articles/156000382653-how-do-i-make-changes-to-my-order-", checked: "2026-12-05" },
    ],
  },
  "kroger": {
    slug: "kroger-receipt-copy",
    updated: "2026-12-05",
    title: "Kroger Receipts: My Purchases, Digital Receipts, Returns",
    description: "Where Kroger keeps your purchase history, how to request a refund for pickup, delivery or in-store items, and what the return policy says without a receipt.",
    h1: "How to Find a Kroger Receipt or Purchase Record",
    lead: "Kroger lists your pickup and delivery orders under My Purchases on its website and app, and its return policy accepts either a paper or a digital receipt. Kroger's help pages do not describe reprinting a lost paper receipt.",
    sections: [
      {
        heading: "Your Kroger purchase history and Shopper's Card",
        body: "Kroger's help pages send you to My Purchases, on the website or in the Kroger app, to open a past order. Kroger says your digital account, Shopper's Card and Alt ID are connected, and the Alt ID you choose is your card number online and in store. Most customers use their mobile phone number as their Alt ID, Kroger says. If you delete your digital account, Kroger says your purchase history stays with your Kroger Plus Card, and you can reach it by calling Customer Service or at the Customer Service desk in a store.",
      },
      {
        heading: "Digital receipts for Kroger Pay at the pump",
        body: "Kroger Pay works at checkout and self-checkout lanes in participating Kroger family stores and at Kroger Fuel Centers. For fuel paid with Kroger Pay, Kroger says you can view your digital receipt in the app.",
      },
      {
        heading: "Kroger returns with and without a receipt",
        body: "Kroger's return policy says any Kroger family store can accept returns of items bought at any Kroger family location within 30 days. Kroger counts a paper receipt or a digital receipt. With one, the refund goes to the payment method you used, and check purchases are refunded as cash. Without a receipt, a return over $10.00 is refunded on a Kroger Co. Family of Stores merchandise gift card and you sign a return slip; under $10.00 you get cash. Baby formula needs a receipt. Items bought with WIC can only be exchanged for the same item, and returns of tobacco, beer, wine and alcohol follow local law.",
      },
      {
        heading: "Refunds for Kroger pickup and delivery orders",
        steps: [
          "Go to My Purchases on the Kroger website or app.",
          "Select the order the item came from.",
          "Select Request a Refund and follow the options.",
        ],
        body: "Kroger says the refund goes back to the payment method used, except for EBT and gift card purchases, and takes 5 to 7 business days once confirmed. Gift cards, taxes and fees are not refundable. Purchases made inside a store can only be refunded in a store, Kroger says.",
      },
      {
        heading: "Kroger's freshness guarantee and price adjustments",
        body: "For a freshness or quality problem with an item bought in store, Kroger says to bring it back to your store for a replacement, or to ask for a refund by live chat or 1-800-KROGERS. Kroger says the app handles these refunds only for pickup and delivery orders. Kroger says price adjustment refunds cannot be processed online; request one by live chat or 1-800-KROGERS.",
      },
      {
        heading: "If you cannot get a copy from Kroger",
        body: "Kroger's customer service number is 1-800-KRO-GERS (1-800-576-4377). If no copy can be had, your card or bank statement still shows the date, the store and the amount.",
      },
    ],
    faqs: [
      {
        question: "Can I return a Kroger item at a different store in the Kroger family?",
        answer: "Yes, within the time limit. Kroger's return policy says all Kroger Co. Family of Stores can accept returns of items bought at any of its locations within 30 days of purchase.",
      },
      {
        question: "Why did my Kroger refund by phone come as store credit?",
        answer: "Kroger says monetary refunds for in-store purchases cannot be issued online. A refund started through 1-800-KROGERS or live chat is a credit on your Kroger Plus card for your next purchase. To get the money back on your payment method, Kroger says to go to the store.",
      },
    ],
    sources: [
      { title: "Kroger: Returns and Refunds", url: "https://www.kroger.com/hc/help/returns", checked: "2026-12-05" },
      { title: "Kroger: Return Policy", url: "https://www.kroger.com/i/terms/return-policy", checked: "2026-09-25" },
      { title: "Kroger: Our Fresh & Quality Guarantees", url: "https://www.kroger.com/i/guaranteed-fresh", checked: "2026-09-17" },
      { title: "Kroger: Digital Account FAQs", url: "https://www.kroger.com/hc/help/faqs/account/general", checked: "2026-12-05" },
      { title: "Kroger: Kroger Pay", url: "https://www.kroger.com/d/kroger-mobile-pay", checked: "2026-11-25" },
    ],
  },
  "trader-joe-s": {
    slug: "trader-joe-s-return-policy",
    updated: "2026-12-05",
    title: "Trader Joe's Receipts and Returns: What the Store Says",
    description: "Trader Joe's sells only in its stores and has no membership cards. What that means for a lost receipt, and what Trader Joe's says about refunds and recalls.",
    h1: "How to Find a Trader Joe's Receipt",
    lead: "Trader Joe's sells only in its own stores and says it has no membership cards, so the receipt from the register is the record of your purchase. Trader Joe's does not publish a way to look up or reprint a past receipt.",
    sections: [
      {
        heading: "Why Trader Joe's has no online order history",
        body: "Trader Joe's FAQ says it does not sell any products online, gift cards included, and does not offer curbside pickup or delivery. It also says it does not work with third-party delivery services such as Instacart. It lists no coupons and no membership cards, and says its only online channels with customers are its website and its e-newsletter. Its FAQ pages do not describe any account, app or purchase history where a past purchase is stored.",
      },
      {
        heading: "Asking about a lost Trader Joe's receipt",
        body: "Trader Joe's does not publish a way to reprint a receipt or to find a purchase by card, phone number or date. Its FAQ says the Crew Members at your store are the best place to start with feedback or questions, and that you can reach Trader Joe's through its Contact Us page if the store cannot help. That page offers a Store & Crew Feedback form.",
      },
      {
        heading: "Trader Joe's refunds and exchanges",
        body: "For its own-label products, Trader Joe's product FAQ says it tastes everything before putting its name on it, and if you don't like it, to bring it back for a refund or exchange. Trader Joe's does not publish a written return policy: its pages give no time limit, no receipt or ID rule, and no statement of how a refund is paid. Ask the store for those details.",
      },
      {
        heading: "Refunds for recalled Trader Joe's products",
        body: "Trader Joe's October 2026 recall notice tells customers to discard the product or return it to any Trader Joe's for a full refund. It gives Trader Joe's Customer Relations at (626) 599-3817, Monday through Friday, 6:00 am to 5:00 pm Pacific Time, for questions.",
      },
      {
        heading: "Payments and gift cards at Trader Joe's",
        body: "Trader Joe's accepts mobile payments (Apple Pay, Google Pay, Samsung Pay), credit and debit cards, cash, personal checks up to $150, EBT cards and Trader Joe's gift cards. It issues and accepts only physical gift cards, in its stores, and no printable or digital versions.",
      },
      {
        heading: "If you cannot get a copy",
        body: "If you paid by card or mobile payment, your card or bank statement still shows the date, the store and the amount.",
      },
    ],
    faqs: [
      {
        question: "Can I get a Trader Joe's receipt by email or in an app?",
        answer: "Trader Joe's FAQ pages do not mention emailed or digital receipts. Trader Joe's says it has no membership cards and does not sell online, so there is no online order to look up.",
      },
      {
        question: "Do I need a receipt to return something to Trader Joe's?",
        answer: "Trader Joe's does not say. Its product FAQ invites you to bring back an own-label product you don't like for a refund or exchange, and its October 2026 recall notice offers a full refund at any Trader Joe's. Neither mentions a receipt either way.",
      },
      {
        question: "Can I get a receipt from Trader Joe's for its products bought online?",
        answer: "No. Trader Joe's says there are no authorized online sales of its products and that it only sells them in its stores. If you see Trader Joe's products for sale online, Trader Joe's says you are not buying from Trader Joe's.",
      },
    ],
    sources: [
      { title: "Trader Joe's: General FAQs", url: "https://www.traderjoes.com/home/FAQ/general-faqs", checked: "2026-12-05" },
      { title: "Trader Joe's: Product FAQs", url: "https://www.traderjoes.com/home/FAQ/product-faqs", checked: "2026-12-05" },
      { title: "Trader Joe's: Recall notice, Organic Mixed Berry Blend (October 2, 2026)", url: "https://www.traderjoes.com/home/announcements?category=recalls&id=29125012", checked: "2026-12-05" },
      { title: "Trader Joe's: Contact Us", url: "https://www.traderjoes.com/home/contact-us", checked: "2026-12-05" },
    ],
  },
  "pizza-hut": {
    slug: "pizza-hut-receipt-copy",
    updated: "2026-12-05",
    title: "Pizza Hut Receipts: Order Emails, Account History, Refunds",
    description: "Where a Pizza Hut receipt is kept: the order confirmation email and 12 months of account order history. Who handles order problems and how refunds work.",
    h1: "How to Find a Pizza Hut Receipt or Order Confirmation",
    lead: "For an order placed on Pizza Hut's website or app, Pizza Hut emails an order confirmation that itemizes taxes and charges, and says orders are saved in your account for up to 12 consecutive months. For an order placed by phone or in a restaurant, Pizza Hut sends you to the store.",
    sections: [
      {
        heading: "Online and app orders: the confirmation email",
        body: "Pizza Hut says that once you submit an order, the Order Confirmation page shows the time it was received and an estimated ready time, and a confirmation email goes to the address you gave at registration. Pizza Hut's terms say taxes and charges are itemized in that order confirmation email or in-app notification, and that any service fee appears in your email receipt as a Service Fee.",
      },
      {
        heading: "Your Pizza Hut account keeps 12 months of orders",
        body: "Pizza Hut's FAQ says orders are saved in your account for up to 12 consecutive months. To manage your account, Pizza Hut says to click My Account at the top of the page. It does not describe a separate invoice download.",
      },
      {
        heading: "Phone and in-restaurant orders: ask the store",
        body: "Pizza Hut's FAQ does not describe a way to look up or reprint a receipt for an order placed by phone or in the restaurant. For an existing or completed order, it recommends reaching out to your store directly. At participating stores you can earn Hut Rewards points on these orders by giving the phone number on your account, but Pizza Hut does not say they appear in your order history.",
      },
      {
        heading: "Problems with an order",
        steps: [
          "Order still in progress: Pizza Hut says to call the restaurant listed in your confirmation email.",
          "Order not accurate or complete at pickup: Pizza Hut's terms say to tell the restaurant immediately.",
          "Existing or completed order: Pizza Hut recommends contacting the store first. If you cannot reach it, use the Contact Us form on Pizza Hut's website, or @PizzaHut on X or Instagram.",
          "Feedback about a restaurant visit: Pizza Hut lists its customer satisfaction hotline, 1-800-948-8488.",
        ],
      },
      {
        heading: "How Pizza Hut handles refunds",
        body: "Pizza Hut's terms say it does not accept returns of products bought through its website or app. A refund is at the sole discretion of Pizza Hut or its agents, based on the circumstances of each request. Refunds go back to the payment method used for the order, and Pizza Hut asks you to allow at least four weeks. The terms also say you may be buying from a franchise restaurant rather than from Pizza Hut.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "How far back does Pizza Hut order history go?",
        answer: "Pizza Hut says orders are saved for up to 12 consecutive months, and that order history from before its recent site changes is no longer available.",
      },
      {
        question: "Can I get Hut Rewards points for an order I already placed?",
        answer: "Only if you join within 24 hours of the order, Pizza Hut says. Points for transactions older than 24 hours cannot be applied retroactively.",
      },
      {
        question: "Who do I contact about a Pizza Hut order?",
        answer: "The restaurant first. Pizza Hut says to call the restaurant listed in your confirmation email for an order in progress, and to use its Contact Us form if you cannot reach the store.",
      },
    ],
    sources: [
      { title: "Pizza Hut: Frequently Asked Questions", url: "https://www.pizzahut.com/faq-help", checked: "2026-12-05" },
      { title: "Pizza Hut: Contact Us", url: "https://www.pizzahut.com/contact-us", checked: "2026-12-05" },
      { title: "Pizza Hut: Terms of Use (Returns and Refunds)", url: "https://www.pizzahut.com/terms-of-use", checked: "2026-11-15" },
    ],
  },
  "taco-bell": {
    slug: "taco-bell-receipt-copy",
    updated: "2026-12-05",
    title: "Taco Bell Receipts: My Orders, Email Receipts and Points",
    description: "Where Taco Bell keeps app and online order receipts, how to scan an in-store receipt for Rewards points within 5 days, and who handles refunds and problems.",
    h1: "How to Find a Taco Bell Receipt or Order History",
    lead: "For app and online orders, Taco Bell emails an order receipt, and the app lists your past orders under My Orders. Taco Bell's help centre describes no way to look up or reprint a receipt for an in-store or drive-thru purchase, so keep the paper one.",
    sections: [
      {
        heading: "App and online orders: My Orders and the order email",
        body: "Taco Bell says you cannot opt out of order email updates, such as your order receipt and order cancellation confirmations. To see past orders in the app, Taco Bell gives these steps.",
        steps: [
          "Open the Taco Bell app and tap the circular profile icon at the top of the screen to go to your Profile.",
          "Select My Orders. Taco Bell says you can see your order history there and get help on an order.",
        ],
      },
      {
        heading: "In-store and drive-thru purchases",
        body: "Taco Bell's help centre does not describe a way to look up, email or reprint a receipt for a counter, kiosk or drive-thru purchase. If you checked in with the app at the drive-thru or entered your Rewards email at the kiosk, Taco Bell says your points are added automatically.",
      },
      {
        heading: "Add an in-store receipt to Taco Bell Rewards within 5 days",
        steps: [
          "Open the Taco Bell app and go to Rewards.",
          "Scroll to the bottom of My Rewards and tap Redeem in the Don't miss out on points section. You will need to allow camera access.",
          "Scan the barcode or enter the numeric code manually within 5 days of purchase.",
          "Taco Bell says points should appear within 48 hours. If your receipt printed no barcode and you did not use your account, it says to fill out its Contact Us form.",
        ],
      },
      {
        heading: "Refunds and problems with an order",
        body: "For an order placed in the Taco Bell app, Taco Bell says to select Need Help on the order in My Orders. For all other orders, it says to send a request through the Contact Us form on its website. Taco Bell also lists 1-800-TACOBELL, Monday to Friday, 8 AM to 4 PM Pacific. Its help pages do not state a time limit for asking.",
      },
      {
        heading: "Delivery orders",
        body: "For delivery ordered in the Taco Bell app, Taco Bell says to call or text your driver before the order arrives, and to use Need Help in My Orders afterwards. If you ordered as a guest, use the Contact Us form. If you ordered through a third-party app, Taco Bell says to contact that delivery provider directly.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "Is there a Taco Bell receipt lookup?",
        answer: "Only for app and online orders, through My Orders and the emailed order receipt. Taco Bell describes none for in-store purchases.",
      },
      {
        question: "Can I get points for an online order if I forgot to sign in?",
        answer: "No. Taco Bell says it cannot retroactively apply points to online orders. For in-store qualifying orders, you can scan the receipt in the Rewards tab of the app.",
      },
      {
        question: "Does Taco Bell's help centre explain the survey on a receipt?",
        answer: "No. Taco Bell's help centre has no article about a receipt survey. The receipt barcode it does describe is for adding Rewards points.",
      },
    ],
    sources: [
      { title: "Taco Bell Help: How do I check my order history?", url: "https://help.tacobell.com/s/faq/how-do-i-check-my-order-history", checked: "2026-12-05" },
      { title: "Taco Bell Help: Can I still earn points if I didn't order in the app?", url: "https://help.tacobell.com/s/faq/can-i-still-earn-points-if-i-didnt-order-in-the-app", checked: "2026-12-05" },
      { title: "Taco Bell Help: How do I request a refund for a mobile or online order?", url: "https://help.tacobell.com/s/faq/how-do-i-request-a-refund-for-a-mobile-or-online-order", checked: "2026-12-05" },
      { title: "Taco Bell Help: Who do I contact for help with my delivery?", url: "https://help.tacobell.com/s/faq/who-do-i-contact-for-help-with-my-delivery", checked: "2026-12-05" },
      { title: "Taco Bell Help: How can I stop receiving notifications or marketing emails?", url: "https://help.tacobell.com/s/faq/how-can-i-stop-receiving-notifications-or-marketing-emails", checked: "2026-12-05" },
    ],
  },
  "walgreens": {
    slug: "walgreens-receipt-copy",
    updated: "2026-12-05",
    title: "Walgreens Receipts: Purchase History and Digital Receipts",
    description: "Where Walgreens keeps receipts: online Purchase History, myWalgreens digital receipts and prescription records, and its return rules with or without a receipt.",
    h1: "How to Find a Walgreens Receipt or Purchase Record",
    lead: "Walgreens keeps Walgreens.com orders in Purchase History in your online account, where you can print the receipt. For in-store purchases, it offers myWalgreens digital receipts, which you enroll in.",
    sections: [
      { heading: "Print a receipt for a Walgreens.com order", body: "Walgreens says orders placed through your Walgreens.com account can be found on your Account Home page, where you can view and print a copy of the receipt or invoice.", steps: ["Sign in to your account on the Walgreens website.", "Hover over Purchases and select Purchase History.", "Click the order number of the receipt you want.", "On the order details page, click the Print icon, or the PDF icon to save a copy."] },
      { heading: "Receipts for Walgreens pickup orders", body: "Walgreens says paper receipts may not print automatically for pickup orders. The receipt is in your Walgreens.com account or in the email sent once you pick up. For a paper copy, ask the team member before they process your order." },
      { heading: "myWalgreens digital receipts for in-store purchases", body: "Walgreens says enrolling in myWalgreens digital receipts lets you view your transaction history online or in the Walgreens app right after a purchase. You can sign up in the app, through your Walgreens.com account, or at checkout in a store, and each receipt then arrives by email or in the app. Walgreens' scam warning page adds that an in-store purchase receipt email only comes if you are opted into digital receipts. Its help pages do not describe looking up an in-store purchase made without them, so keep the paper receipt. Walgreens also says its genuine customer survey invitations are printed at the bottom of in-store receipts." },
      { heading: "Prescription records and FSA items on a receipt", body: "With an online pharmacy registration, Walgreens says you can print your prescription history: on the Account Home page select Prescriptions, then Records, choose a date range and click Print. Walgreens marks products most likely to be eligible for flexible spending reimbursement with an F on your receipt, and says only your account administrator can tell you which are eligible. If you pay full price for a prescription, Walgreens says you get a detailed receipt to send to your insurer." },
      { heading: "Walgreens returns with a receipt", body: "Walgreens says eligible items bought in a store or online can be returned or exchanged at any Walgreens store within 30 days of purchase, with the original receipt or the order number. Refunds go to the original form of payment. Walgreens brand products carry a satisfaction guarantee: return the unused portion for a full refund. Walgreens says that by law it cannot accept returns of prescriptions. If you think one was filled in error, contact the store that filled it." },
      { heading: "If you cannot get a copy from Walgreens", body: "For Walgreens.com questions, Walgreens lists its toll-free number, 1-877-250-5823. If no copy can be had, your card or bank statement still shows the date, the amount and the store." },
    ],
    faqs: [
      { question: "Can I return something to Walgreens without a receipt?", answer: "Walgreens says in-store returns without a receipt are handled at the store manager's discretion and may be refunded as in-store credit on a Walgreens gift card. For an online order, it says to look up the order number under Product Purchase History in your account first." },
      { question: "How far back can I see my Walgreens prescription history?", answer: "Walgreens says prescriptions are viewable online for 18 months from the last fill date. For older records, it says to complete and sign its Request to Access, Inspect or Obtain Protected Health Information form and mail or fax it to the Custodian of Records, allowing up to 15 business days." },
    ],
    sources: [
      { title: "Walgreens: Returns Help", url: "https://www.walgreens.com/topic/help/shophelp/returns_help_main.jsp", checked: "2026-12-05" },
      { title: "Walgreens: myWalgreens", url: "https://www.walgreens.com/topic/promotion/mywalgreens.jsp", checked: "2026-12-05" },
      { title: "Walgreens: Pharmacy Help", url: "https://www.walgreens.com/topic/help/pharmacyhelp/pharmacy_help_main.jsp", checked: "2026-12-05" },
      { title: "Walgreens: Store Pickup Help", url: "https://www.walgreens.com/topic/help/pickup.jsp", checked: "2026-12-05" },
      { title: "Walgreens: Scam and Fraud Awareness", url: "https://www.walgreens.com/topic/fraud_information.jsp", checked: "2026-12-05" },
    ],
  },
  "whole-foods": {
    slug: "whole-foods-lost-receipt",
    updated: "2026-12-05",
    title: "Whole Foods Receipt: Find It in Amazon Your Orders",
    description: "When a Whole Foods in-store receipt shows in Amazon Your Orders, where Dash Cart and delivery receipts are kept, and what the Whole Foods return policy asks.",
    h1: "How to Find a Whole Foods Market Receipt",
    lead: "Whole Foods Market says an in-store purchase linked to your Amazon account gets a digital receipt on the Amazon Your Orders page. Its help pages do not describe another online copy for a purchase that was not linked.",
    sections: [
      { heading: "When a Whole Foods receipt appears in Your Orders", body: "Whole Foods Market says a store purchase is linked to your Amazon account if you pay with a card saved in that account, scan the designated QR code, enter the phone number on your Amazon account at checkout, or pay with an Amazon One account linked to Amazon.com. A linked purchase gets any Prime savings and a digital receipt on the Amazon Your Orders page. The QR code is the In-Store Code in the Whole Foods Market app or the Amazon shopping app." },
      { heading: "Purchases that were not linked", body: "Whole Foods Market says you can keep a purchase out of your Amazon account by not scanning the code or entering your phone number, not paying with a linked Amazon One account, and opting out on the checkout screen or paying with a card not saved on Amazon. The checkout opt-out covers only that one transaction, and Prime savings are not applied. For a purchase made this way, keep the paper receipt." },
      { heading: "Dash Cart receipts", body: "For a Dash Cart trip, Whole Foods Market says you get an email receipt shortly after checkout. Receipts are also in the account section of the Whole Foods Market app, and in Amazon's Your Orders when you filter on Local Store Orders. To return an item, show the barcode on your digital receipt at the Customer Service desk." },
      { heading: "Delivery, pickup and shipped orders go through Amazon", body: "Whole Foods Market says all online grocery orders are fulfilled by Amazon, and that problems with an order go to Amazon customer service. Replaced items are shown on the order details page in your Amazon account. For shipped orders, Whole Foods says confirmation, tracking and support are managed by Amazon: open the Orders page in your Whole Foods account and choose View or manage on Amazon." },
      { heading: "Whole Foods Market return policy", body: "Whole Foods Market guarantees satisfaction on every product it sells and offers a full refund or exchange, with exceptions. Its policy says all returns require proof of purchase, no returns are accepted after 30 days, and refunds go to the original form of payment. Returns made with a gift receipt are refunded on a Merchandise Return Card. Apparel and shoes must be unworn with tags attached, and gift cards cannot be returned. The policy does not say what counts as proof of purchase. For questions, it says to ask the shift manager on duty." },
      { heading: "If you cannot find a copy", body: "Whole Foods lists its Customer Care Team at 1-844-WFM-TALK. If no copy can be had, your card or bank statement still shows the date, the amount and the store." },
    ],
    faqs: [
      { question: "Why is there a Whole Foods receipt in my Amazon account for a purchase I did not make?", answer: "Whole Foods Market says someone has likely linked their purchase to your account, either by paying with a card saved in your Amazon account or by entering your account's phone number at checkout." },
      { question: "How do I stop my phone number being used at Whole Foods checkout?", answer: "In the Whole Foods Market app, Whole Foods says to tap the Account icon in the top right corner, select Use my mobile number, and switch off Use my mobile number at checkout. You will then no longer get Prime savings by entering that number." },
    ],
    sources: [
      { title: "Whole Foods Market: FAQ: Amazon at Whole Foods Market", url: "https://www.wholefoodsmarket.com/customer-service/topics/amazon", checked: "2026-12-05" },
      { title: "Whole Foods Market: Dash Carts FAQ", url: "https://www.wholefoodsmarket.com/customer-service/topics/dash-carts", checked: "2026-12-05" },
      { title: "Whole Foods Market: Grocery Delivery and Pickup FAQ", url: "https://www.wholefoodsmarket.com/customer-service/topics/grocery-delivery-and-pickup", checked: "2026-12-05" },
      { title: "Whole Foods Market: Return Policy", url: "https://www.wholefoodsmarket.com/company-info/whole-foods-market-return-policy", checked: "2026-12-05" },
      { title: "Amazon: In-Store Code", url: "https://www.amazon.com/gp/help/customer/display.html?nodeId=GQFQB7U5E75HM3EE", checked: "2026-12-05" },
    ],
  },
  "burger-king": {
    slug: "burger-king-receipt-copy",
    updated: "2026-12-05",
    title: "Burger King Receipt: Recent Orders, Survey Code, Refunds",
    description: "Where Burger King app and bk.com orders are listed, what the MyBKExperience survey code on a restaurant receipt gives you, and who handles each kind of refund.",
    h1: "Burger King Receipt: Find an Order and Get a Refund",
    lead: "Orders placed in the BK app or on bk.com are listed under the Recent Orders tab. Burger King's help pages describe no way to reprint a restaurant receipt, and refunds for restaurant and drive-thru orders are handled by the restaurant where you paid.",
    sections: [
      {
        heading: "App and bk.com orders are under Recent Orders",
        body: "Burger King's Help Center describes a Recent Orders tab in the BK app and on bk.com. Selecting an order opens its order details, which include any donation you made to the Burger King Foundation. The help pages do not mention downloading or emailing a receipt.",
        steps: [
          "Sign in to the BK app or bk.com with the account you ordered with.",
          "Go to the Recent Orders tab.",
          "Select the order to see its details.",
        ],
      },
      {
        heading: "Restaurant and drive-thru purchases: the paper receipt is the record",
        body: "Burger King's Help Center does not describe a way to reprint a receipt or look up a restaurant purchase. Keep the paper receipt: Burger King says the MyBKExperience survey is printed on in-restaurant receipts.",
      },
      {
        heading: "Refunds: Guest Care, the restaurant or the delivery app",
        body: "Burger King says its Guest Care team handles refund requests for BK app and bk.com orders; you reach it through Contact Us in the app or on bk.com. For a restaurant or drive-thru order, it says to go back to that restaurant, whose staff must approve in-restaurant refunds. For Uber Eats, DoorDash and other delivery platforms, it says it cannot see the order details and you should contact the platform. Burger King gives no time limit for asking.",
      },
      {
        heading: "The MyBKExperience survey code on your receipt",
        body: "Burger King says the MyBKExperience survey is found on in-restaurant receipts, and completing it gives you a validation code to redeem at the restaurant. You can get one code every 30 days, each code is valid for 14 days, and it works only at the restaurant you visited. Burger King adds that franchisees decide whether to activate survey codes, and not every receipt has one.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "Can Burger King reprint a lost receipt?",
        answer: "Its help pages describe no reprint or lookup for restaurant receipts. App and bk.com orders are under Recent Orders.",
      },
      {
        question: "Who do I ask for a refund on a Burger King order?",
        answer: "Guest Care for BK app and bk.com orders, the restaurant for restaurant and drive-thru orders, and the delivery platform for Uber Eats or DoorDash orders.",
      },
    ],
    sources: [
      { title: "Burger King: How can I request a refund for my order? (Help Center)", url: "https://help.bk.com/hc/en-us/articles/36917526187927-How-can-I-request-a-refund-for-my-Burger-King-order", checked: "2026-12-05" },
      { title: "Burger King: Delivery orders from Uber Eats, DoorDash and others (Help Center)", url: "https://help.bk.com/hc/en-us/articles/36916992818455-I-had-an-issue-with-my-delivery-order-from-Uber-Eats-DoorDash-SkipTheDishes-etc-How-can-I-get-a-refund", checked: "2026-12-05" },
      { title: "Burger King: How much was donated with my order? (Help Center)", url: "https://help.bk.com/hc/en-us/articles/36913309862935-How-much-was-donated-with-my-order", checked: "2026-12-05" },
      { title: "Burger King: How do I complete the MyBKExperience survey on my receipt? (Help Center)", url: "https://help.bk.com/hc/en-us/articles/36913129792535-How-do-I-complete-the-MyBKExperience-survey-on-my-receipt", checked: "2026-12-05" },
    ],
  },
  "best-buy": {
    slug: "best-buy-receipt-copy",
    updated: "2026-12-05",
    title: "Best Buy Receipt Lookup: Store Copies and Online Orders",
    description: "How to print a Best Buy receipt for an online order, get a store receipt copy by card or My Best Buy membership, and Best Buy's return rules without one.",
    h1: "How to Look Up or Reprint a Best Buy Receipt",
    lead: "Best Buy reprints store receipts at the customer service counter of any store: it looks up card purchases with the credit card you paid with, and My Best Buy members by phone number, email address or member ID. Receipts for online orders print from your BestBuy.com account.",
    sections: [
      {
        heading: "How Best Buy links purchases to your account",
        body: "Best Buy says your purchases are tracked when you sign in to your BestBuy.com account to buy, or give your My Best Buy member ID when you buy in a store. A basic My Best Buy membership is free. Once you sign in, the Orders link at the top of the site lists your recent orders, which you can view by date.",
      },
      {
        heading: "Print a receipt for a BestBuy.com order",
        steps: [
          "Sign in to your BestBuy.com account and open Orders.",
          "Find your order and select See details & receipt.",
          "Choose Print receipt or Print gift receipt.",
          "If you checked out as a guest, use Check Order Status instead. Best Buy asks for the order number from your confirmation email, your last name and your phone number.",
        ],
      },
      {
        heading: "Get a copy of a Best Buy store receipt",
        steps: [
          "Go to the customer service counter at any Best Buy store.",
          "If you paid by credit card, bring that card. Best Buy says it looks up the receipt with it.",
          "If you are a My Best Buy member, Best Buy can look up the receipt by your phone number, email address or member ID.",
          "Or call 1-888-BEST BUY (1-888-237-8289) and ask for a copy of your store receipt.",
        ],
      },
      {
        heading: "What Best Buy cannot look up",
        body: "Best Buy says it cannot retrieve receipt copies for purchases paid in cash or by check if you are not a My Best Buy member. It also cannot retrieve copies for purchases made more than ten years ago.",
      },
      {
        heading: "Best Buy returns with and without a receipt",
        body: "Best Buy's standard return window is 15 days for most products, or 60 days for My Best Buy Plus and My Best Buy Total members (not for Marketplace products). Activatable devices such as cell phones have 14 days. The period starts the day you receive the product. You can return an in-store or online purchase at any Best Buy store; Best Buy asks you to bring the packing slip or receipt and the credit card you paid with. Refunds normally go back the way you paid. Cash over $800, and check or some debit card payments over $250, are refunded by check. Without proof of purchase, Best Buy says a refund may require an email address, will be store credit, may be denied or limited, and does not include state sales taxes and fees. For a gift bought at Best Buy and returned in a store, you get store credit for the purchase price.",
      },
      {
        heading: "If Best Buy cannot find the purchase",
        body: "Your card or bank statement still shows the date, the store and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "Can Best Buy look up a receipt without the card I paid with?",
        answer: "Yes, if you are a My Best Buy member: Best Buy says it can find the receipt by your phone number, email address or member ID. Cash and check purchases by non-members cannot be retrieved.",
      },
      {
        question: "Can I return something to Best Buy without a receipt?",
        answer: "Best Buy's policy says returns lacking proof of purchase may require an email address, are refunded as store credit, may be denied or limited, and do not get state sales taxes and fees back.",
      },
    ],
    sources: [
      { title: "Best Buy: Receipts for Best Buy Purchases", url: "https://www.bestbuy.com/site/help-topics/getting-receipt-copies/pcmcat204400050026.c?id=pcmcat204400050026", checked: "2026-10-14" },
      { title: "Best Buy: Return & Exchange Policy", url: "https://www.bestbuy.com/site/help-topics/return-exchange-policy/pcmcat260800050014.c?id=pcmcat260800050014", checked: "2026-12-03" },
      { title: "Best Buy: View Your Order History", url: "https://www.bestbuy.com/site/help-topics/view-order-history/pcmcat204400050029.c?id=pcmcat204400050029", checked: "2026-07-26" },
      { title: "Best Buy: My Best Buy Memberships FAQs", url: "https://www.bestbuy.com/site/best-buy-membership-faqs/my-best-buy-faqs/pcmcat312400050004.c?id=pcmcat312400050004", checked: "2026-07-16" },
    ],
  },
  "apple-store": {
    slug: "apple-store-receipt-copy",
    updated: "2026-12-05",
    title: "Apple Receipts: Order Invoices, App Store and Returns",
    description: "Where to find an Apple invoice for an apple.com or pickup order, how to see App Store purchase history and receipts, and Apple's 14-day US return rule.",
    h1: "How to Find an Apple Receipt or Invoice",
    lead: "Apple keeps two separate records. Devices and accessories ordered from Apple have an invoice in your online Order Status, while apps, subscriptions and other media purchases are listed at reportaproblem.apple.com and in the App Store.",
    sections: [
      {
        heading: "Print an invoice for an apple.com or pickup order",
        steps: [
          "Go to your Order Listing page and sign in with your Apple Account. Without an account, Apple lets you sign in with the order number and the post code or email address.",
          "Select an item to open the order details.",
          "Select View Invoice at the top of the order details page.",
          "Apple creates the invoice once an item is shipped or picked up. For help viewing or printing it, Apple lists 1-800-MY-APPLE.",
        ],
      },
      {
        heading: "Emails Apple sends for an order",
        body: "For a shipped order, Apple sends a shipment notification email, and for a pickup order a Pickup Notification email once the item is at the store. If you did not get an order acknowledgment, pickup or shipment email, Apple says it may have an incorrect email address or the emails may be in your spam or junk mail folder. You can update the email address for an order from its order details.",
      },
      {
        heading: "App Store, subscriptions and other media purchases",
        steps: [
          "Go to reportaproblem.apple.com and sign in to see a list of your purchases. If you know the amount but not the item, search for the amount.",
          "On an iPhone or iPad, open the App Store, tap your photo or initials, tap Apps & Purchase History, then Purchase History. Tap Last 90 days to choose another range.",
          "If a purchase is missing, you may have used a different Apple Account. Apple suggests searching your email for the words receipt from Apple or invoice from Apple; the receipt shows what was bought and which Apple Account was used.",
          "To ask for a refund, choose I'd like to, then Request a refund, on reportaproblem.apple.com. Apple says to wait 24 to 48 hours for an update.",
        ],
      },
      {
        heading: "Apple's US return rules and the receipt",
        body: "Apple's US sales policy says you can return or exchange a product with a receipt within 14 days of the date you receive it from Apple, in original condition with all its parts, accessories and packaging. Only items bought directly from Apple, online or in an Apple Store, can be returned to Apple, and only in the country of purchase. You can start an online return with Start a Return in your Order Listing, or take the item to any US Apple Store. Card refunds go to the card-issuing bank within five business days of Apple receiving the item. Returns with a gift receipt get an Apple Gift Card. Apple's policy does not say what happens if you have no receipt.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement still shows the date, the merchant and the amount of the charge.",
      },
    ],
    faqs: [
      {
        question: "What if I lost my receipt for an Apple return?",
        answer: "Apple's US policy allows returns and exchanges with a receipt within 14 days and does not publish a rule for returns without one. For an order placed with Apple online, the invoice is in your Order Listing, and you can start the return there.",
      },
      {
        question: "Can I get an Apple invoice without an Apple Account?",
        answer: "Yes. Apple says you can view your orders by signing in with your order number along with the post code or email address, then select View Invoice in the order details.",
      },
    ],
    sources: [
      { title: "Apple: Viewing & Changing Orders", url: "https://www.apple.com/shop/help/viewing_changing_orders", checked: "2026-12-05" },
      { title: "Apple: Returns & Refunds", url: "https://www.apple.com/shop/help/returns_refund", checked: "2026-12-05" },
      { title: "Apple: Sales and Refund Policy (U.S. Retail)", url: "https://www.apple.com/legal/sales-support/sales-policies/retail_us.html", checked: "2026-12-05" },
      { title: "Apple Support: View your purchase history for the App Store and other Apple media services", url: "https://support.apple.com/en-us/118212", checked: "2026-12-05" },
      { title: "Apple Support: Request a refund for apps or content that you bought from Apple", url: "https://support.apple.com/en-us/118223", checked: "2026-12-05" },
    ],
  },
  "ulta-beauty": {
    slug: "ulta-beauty-receipt-copy",
    updated: "2026-12-05",
    title: "Ulta Receipt Lookup: Lost Receipts and Returns",
    description: "Ulta can look up a lost receipt if you used your Rewards Member ID. Where Ulta orders are kept, and Ulta's return rules with a receipt, a gift receipt or none.",
    h1: "How to Find a Lost Ulta Beauty Receipt",
    lead: "Ulta Beauty says that if you lost your receipt and used your Ulta Beauty Rewards Member ID for the purchase, the store can look it up for you. Online orders are kept in your Ulta.com account under My Orders.",
    sections: [
      {
        heading: "Where Ulta Beauty keeps your purchases",
        body: "For Ulta.com orders, Ulta says Rewards members can check their orders by logging in at ulta.com or in the app and going to My Orders. Without signing in, you can track an order on the Order Status page with your email address and order number. For store purchases, the paper receipt is the record, and Ulta prints your points balance at the bottom of it. To link a store purchase to your Rewards account, Ulta says to give the associate your phone number or show your Member ID barcode in the Ulta Beauty app at checkout.",
      },
      {
        heading: "Find a lost Ulta Beauty receipt",
        steps: [
          "For an online order, sign in at ulta.com or in the app and open My Orders, or find the original order confirmation email.",
          "For a store purchase made with your Member ID, ask the store to look it up. Ulta says the store can do this if you used your Member ID.",
          "For other help, Ulta lists Guest Services at 1-866-983-8582, 7am to 11pm CT, seven days a week.",
        ],
      },
      {
        heading: "Ulta returns with and without a receipt",
        body: "Ulta's policy gives 30 days from the purchase date for a refund to the original form of payment, and 31 to 60 days for a merchandise credit. It says proof of purchase is required for any return unless Ulta can verify the original purchase in its system, and that it requires a government-issued physical ID and either a phone number or email for any return. With a gift receipt, a return within 60 days can only be exchanged for a product of equal or lesser value or returned for a merchandise credit. For an Ulta.com order returned in a store, Ulta asks for the original order confirmation email and all original packaging.",
      },
      {
        heading: "Delivery app and TikTok Shop purchases",
        body: "Ulta says DoorDash and Instacart purchases can be returned at an Ulta Beauty store within 60 days with the DoorDash or Instacart receipt, for a merchandise credit. Uber Eats purchases go back to a store with the Uber Eats receipt, and the refund goes to your Uber Eats account. Ulta Beauty on TikTok Shop orders can only be returned in the TikTok app, and their purchase history is only in the TikTok app.",
      },
      {
        heading: "If you cannot get a copy",
        body: "If Ulta cannot find the purchase, your card or bank statement still shows the date, the store and the amount.",
      },
    ],
    faqs: [
      {
        question: "Can Ulta look up my receipt?",
        answer: "Ulta says that if you lost your receipt and used your Member ID for the purchase, the store can look it up for you.",
      },
      {
        question: "Can I return to Ulta without a receipt?",
        answer: "Only if Ulta can verify the original purchase in its system. Its policy says proof of purchase is required unless it can, and it asks for a government-issued physical ID and a phone number or email for any return.",
      },
      {
        question: "Can I add a store purchase to my Rewards account afterwards?",
        answer: "Ulta says to log in to your Ulta Beauty Rewards account and complete its missing transaction form within 30 days of the purchase, with your receipt handy.",
      },
    ],
    sources: [
      { title: "Ulta Beauty: Guest Services (Returns, Tracking, Missing Transactions)", url: "https://www.ulta.com/guestservices/all", checked: "2026-12-05" },
      { title: "Ulta Beauty: Ulta Beauty Rewards FAQs", url: "https://www.ulta.com/rewards/faq", checked: "2026-12-05" },
      { title: "Ulta Beauty: Order Status", url: "https://www.ulta.com/account/order-status", checked: "2026-12-05" },
    ],
  },
  nordstrom: {
    slug: "nordstrom-return-policy",
    updated: "2026-12-05",
    title: "Nordstrom Receipt Lookup and Returns Without a Receipt",
    description: "Where Nordstrom keeps your purchase history, how to find a past purchase, and what Nordstrom says about returns with a receipt, a gift receipt or no receipt.",
    h1: "How to Find a Nordstrom Receipt or Return Without One",
    lead: "Nordstrom says a receipt or order number finds your purchase fastest, but without one it should be able to find the purchase in other ways. If you are a Nordy Club member, Nordstrom says your in-store and online purchases show up in your purchase history.",
    sections: [
      {
        heading: "Where Nordstrom keeps your purchase record",
        body: "Signed in to your Nordstrom.com account, Purchase History shows the status, order dates and order numbers of past orders. Nordstrom says that if you are a Nordy Club member, your in-store and online purchase information shows up under your purchase history. To be recognized as a member at checkout in a store, Nordstrom says to use your Nordstrom card or tell the salesperson you are a Nordy Club member.",
      },
      {
        heading: "Find a past Nordstrom purchase",
        steps: [
          "Sign in to your Nordstrom.com account and open your purchase history.",
          "Without an account, use the order number from your confirmation email on the order information page.",
          "If an older order is no longer in your purchase history, Nordstrom says to check your order confirmation emails or call customer care at 1.888.282.6060.",
        ],
      },
      {
        heading: "Nordstrom returns with a receipt or gift receipt",
        body: "Nordstrom says it handles returns on a case-by-case basis and that there are no time limits for returns or exchanges. For a store return, it asks you to bring the item with your receipt and original form of payment. Refunds with a sales receipt go to the original form of payment, including gift cards, so Nordstrom says to keep your gift cards even with a zero balance. With a gift receipt, the refund may go to the original form of payment or a Nordstrom gift card.",
      },
      {
        heading: "Returning to Nordstrom without a receipt",
        body: "Nordstrom says that without a receipt it should be able to find the purchase in other ways, but may ask for more information. If it chooses to give a refund and no record of sale is available, it asks for personal identification and gives the refund at the current price on a Nordstrom gift card. For a mail return without an account or order information, Nordstrom has a separate guest return form.",
      },
      {
        heading: "Nordstrom Rack and fine jewelry",
        body: "Nordstrom accepts eligible returns of Nordstrom and Nordstrom.com items at Nordstrom Rack stores, but not fine jewelry or designer items. Nordstrom Rack has its own return policy, published on the Nordstrom Rack site. Fine jewelry bought online cannot be returned by mail: take it to a Nordstrom store with a Fine Jewelry department, with your order confirmation (email or digital receipt) and/or the card you paid with.",
      },
      {
        heading: "If you cannot get a copy",
        body: "If Nordstrom cannot find the purchase, your card or bank statement still shows the date, the store and the amount.",
      },
    ],
    faqs: [
      {
        question: "Can I return to Nordstrom without a receipt?",
        answer: "Nordstrom says it should be able to find the purchase in other ways. If no record of sale is available and it chooses to refund, it asks for ID and refunds the current price on a Nordstrom gift card.",
      },
      {
        question: "Does Nordstrom have a time limit for returns?",
        answer: "Nordstrom says there are no time limits for returns or exchanges and that it handles returns case by case. Nordstrom Rack publishes its own policy.",
      },
      {
        question: "Where is my Nordstrom purchase history?",
        answer: "In your Nordstrom.com account. Nordstrom says Nordy Club members see in-store and online purchases there.",
      },
    ],
    sources: [
      { title: "Nordstrom: Returns & Exchanges", url: "https://www.nordstrom.com/browse/customer-service/return-policy", checked: "2026-12-05" },
      { title: "Nordstrom: Frequently Asked Questions", url: "https://www.nordstrom.com/browse/customer-service/frequently-asked-questions", checked: "2026-12-05" },
      { title: "Nordstrom: The Nordy Club FAQs", url: "https://www.nordstrom.com/browse/nordy-club/faq", checked: "2026-12-05" },
    ],
  },
  aldi: {
    slug: "aldi-lost-receipt",
    updated: "2026-12-05",
    title: "ALDI Receipts: Store Copies, Online Orders and Returns",
    description: "How to get a copy of an ALDI receipt in store or for an aldi.us order, and what ALDI's return policy and Twice as Nice Guarantee say with or without a receipt.",
    h1: "How to Get a Copy of an ALDI Receipt",
    lead: "ALDI says to get a copy of an in-store receipt by going back to the store where you shopped, with the card you paid with, and asking for a manager. Receipts for aldi.us pickup and delivery orders are emailed to you and kept in your online account.",
    sections: [
      {
        heading: "Getting a copy of an in-store ALDI receipt",
        body: "ALDI's help centre describes these steps for a copy of a receipt for products bought in a store. Its help pages do not describe an app or account that stores in-store receipts, or a lookup by phone number.",
        steps: [
          "Go back to the ALDI store where you made the purchase.",
          "Take the card you used to pay.",
          "Ask to speak with a manager.",
        ],
      },
      {
        heading: "Receipts for aldi.us pickup and delivery orders",
        body: "ALDI says a final copy of your receipt is emailed to the address linked to your online account once the order is complete. You can also open the original order in your account: click your name in the upper right corner, select Order history, then choose the order. For more help, ALDI points to the Instacart Help Center, help@instacart.com or (888) 246-7822.",
      },
      {
        heading: "ALDI returns with and without a receipt",
        body: "ALDI asks you to bring the item, and your receipt if you have it, to the store where you bought it. ALDI says a receipt is required for a refund to your original form of payment. Without one, you receive an ALDI Merchandise Credit gift card equal to the item's current retail price. Alcohol returns depend on local regulations and may not be accepted at every store. ALDI's return page does not give a time limit or mention ID.",
      },
      {
        heading: "How the Twice as Nice Guarantee works",
        body: "If you are not fully satisfied with the quality of a product, ALDI says it will replace the product and refund your money. Return the packaging and any unused product to your local ALDI store manager. The same receipt rule applies. The guarantee covers in-store purchases only. ALDI says the guarantee does not apply to non-food ALDI Finds items, replacement products from an earlier claim, what it lists as alcohol national brands, or issues not related to quality.",
      },
      {
        heading: "Refunds for online orders: three days, no returns",
        body: "For aldi.us orders, ALDI says to report missing, damaged or spoiled items within 3 days of pickup or delivery. You can request a refund or a credit toward a future order, up to what you paid for the item. Instacart's customer experience team handles these refunds. ALDI says it does not accept returns or exchanges for items bought online. Online credits work only on aldi.us, not in stores.",
      },
      {
        heading: "If you cannot get a copy",
        body: "If no copy can be had, your card or bank statement still shows the date, the store and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "Can I return something to ALDI without a receipt?",
        answer: "Yes, but ALDI's policy says you receive an ALDI Merchandise Credit gift card at the item's current retail price rather than a refund to your original payment.",
      },
      {
        question: "Can I return an aldi.us order to an ALDI store?",
        answer: "ALDI says it does not accept returns or exchanges for items purchased online, and the Twice as Nice Guarantee covers in-store purchases only. Report a missing or damaged item within 3 days instead.",
      },
    ],
    sources: [
      { title: "ALDI: Copy Of Receipt", url: "https://help.aldi.us/faqs/article/Copy-Of-Receipt", checked: "2026-12-05" },
      { title: "ALDI: Obtaining A Copy Of My Online Order Receipt", url: "https://help.aldi.us/faqs/article/Obtaining-A-Copy-Of-My-Online-Order-Receipt", checked: "2026-12-05" },
      { title: "ALDI: In-Store Refunds and Returns", url: "https://help.aldi.us/faqs/article/ALDI-Return-Policy", checked: "2026-12-05" },
      { title: "ALDI: Twice As Nice Guarantee", url: "https://help.aldi.us/faqs/article/Twice-As-Nice-Guarantee", checked: "2026-12-05" },
      { title: "ALDI: Online Orders - Refunds and Returns", url: "https://help.aldi.us/faqs/article/Online-Orders---Refunds-and-Returns", checked: "2026-12-05" },
    ],
  },
  publix: {
    slug: "publix-receipt-copy",
    updated: "2026-12-05",
    title: "Publix Receipts: Purchase History, Lookups and Refunds",
    description: "Where Publix keeps your purchase history, how long it is stored, when a store can look up a lost receipt, and how Publix refunds work with or without one.",
    h1: "How to Find a Publix Receipt or Purchase History",
    lead: "Publix saves a purchase to your Club Publix account when you enter your phone number at checkout, and keeps it for up to 180 days. If you lose the paper receipt, Publix says a store may be able to look it up if you paid by card or entered your phone number.",
    sections: [
      {
        heading: "Purchases in your Club Publix account",
        body: "Publix says e-receipts are now called Purchases, and only Club Publix members can track purchase history. Publix keeps it for up to six months (180 days) from the purchase date. Online orders appear there like any other Publix purchase.",
        steps: [
          "Log in to your Club Publix account.",
          "Select Account, then Purchases.",
          "Switch between online orders and in-store purchase history.",
        ],
      },
      {
        heading: "Enter your phone number before you pay",
        body: "A purchase is saved only if you enter your phone number on the PIN pad at checkout. Publix says to look for the message Customer ID Accepted on the screen. If you forget, Publix says it cannot add the purchase to your account after payment, and the register defaults to a paper receipt. Under Settings, Receipt Preferences lets you choose a printed copy, an emailed copy or neither.",
      },
      {
        heading: "When a store can look up a lost receipt",
        body: "Publix's refund policy says that if you paid with a card or entered your phone number at checkout, the store may be able to look up your receipt. Your saved purchase history also works like a paper receipt for a refund: show it to a Customer Service associate on your phone or as a printed copy.",
      },
      {
        heading: "Publix refunds with and without a receipt",
        body: "Under the Publix Guarantee, the full purchase price is refunded if a purchase does not give you complete satisfaction. To return or exchange an item, Publix says to bring it to the store with a receipt, and it will replace the item or refund you in your original form of payment. The same applies if the store finds your receipt in its system. If it cannot, you may need to identify yourself as a Club Publix member or show government-issued photo ID, and the credit comes as a Publix gift card. Publix says it may limit refunds based on misuse. Its refund policy does not give a time limit.",
      },
      {
        heading: "Delivery and curbside orders run through Instacart",
        body: "Publix says Instacart shoppers handle questions about these orders, including payment processing and refunds. Contact Instacart's Care Team at help@instacart.com, 1-888-246-7822 or through the Publix Delivery and Curbside app. Publix says you can also return the item at the customer service counter in the store.",
      },
      {
        heading: "If you still cannot find a copy",
        body: "Publix Customer Care can be reached through the contact form on its website or at 1-800-242-1227. If no copy can be had, your card or bank statement still shows the date, the store and the amount.",
      },
    ],
    faqs: [
      {
        question: "Can I add a purchase to my Club Publix account after paying?",
        answer: "No. Publix says that if your phone number was not entered on the PIN pad at checkout, it cannot add that purchase to your purchase history afterwards.",
      },
      {
        question: "How do I link my Club Publix account to delivery orders?",
        answer: "On the Publix delivery website, Publix says to click the profile icon, then Loyalty cards, and add the phone number on your Club Publix account.",
      },
    ],
    sources: [
      { title: "Publix: Refund Policy", url: "https://www.publix.com/pages/policies/refund-policy", checked: "2026-11-11" },
      { title: "Publix: Purchase History FAQ", url: "https://www.publix.com/faq/e-receipts", checked: "2026-07-19" },
      { title: "Publix: Delivery & Curbside Pickup FAQ", url: "https://www.publix.com/faq/instacart", checked: "2026-08-07" },
      { title: "Publix: Customer Service FAQ", url: "https://www.publix.com/faq/customer-service", checked: "2026-11-11" },
      { title: "Publix: Publix Guarantee", url: "https://www.publix.com/pages/policies/publix-guarantee", checked: "2026-06-15" },
    ],
  },
  "cvs-pharmacy": {
    slug: "cvs-pharmacy-return-policy",
    updated: "2026-12-05",
    title: "CVS Receipts: Email Receipts, Rx History and Returns",
    description: "How CVS emails in-store receipts, where CVS.com order and prescription records are kept, the free FSA report, and CVS return rules with or without a receipt.",
    h1: "How to Get a CVS Receipt or Purchase Record",
    lead: "CVS lets you choose to have in-store receipts emailed, printed or both, set in the CVS Health app or on CVS.com. Prescription records can be viewed and printed on CVS.com once Prescription Management is added to your account.",
    sections: [
      {
        heading: "Have CVS email your in-store receipts",
        body: "CVS says you can set your receipt preference to always email, always email and print, or decide at checkout. On CVS.com the same setting is under My Account, Profile and preferences, then Communications preferences. If you cannot find the In-store receipts section, CVS says to call 1-800-746-7287 (TTY 711) or ask a store colleague. CVS's help pages do not describe a way to reprint an old paper receipt, so keep the email or the paper copy.",
        steps: [
          "Open the CVS Health app and sign in.",
          "Select the Account icon in the upper left corner.",
          "Scroll down to Settings and select Communication preferences.",
          "In the In-store receipts section, choose your preference.",
        ],
      },
      {
        heading: "Receipts for CVS.com orders",
        body: "After you submit an order, CVS shows a confirmation page with your confirmation number, and says you can print that page for your records. CVS says it will also email your order confirmation number and receipt. To check an order later, CVS points to the Orders Status & History section of My Account.",
      },
      {
        heading: "Print your CVS prescription history",
        body: "Once Prescription Management is added to your CVS.com account, CVS says you can view and print your prescription records at any time. Sign in, go to Pharmacy, open Prescription Center and select the Prescription History tab. CVS says the history includes refills, date of last fill and amount paid, and you can narrow it by patient, month and year before you print.",
      },
      {
        heading: "The free CVS FSA report",
        body: "For a report of the FSA-eligible purchases made with your ExtraCare card, in store and online, CVS says to call 1-800-SHOP-CVS and press extension 2 for an ExtraCare representative. The report is free and can be sent by mail or email. CVS says it can be used to substantiate FSA-eligible purchases made with your ExtraCare card going back 14 months.",
      },
      {
        heading: "CVS returns with and without a receipt",
        body: "CVS says most new, unopened items bought at CVS Pharmacy or on CVS.com can be returned to any CVS Pharmacy store within 60 days of purchase. With the original receipt, you may get a refund or store credit for the original price, and a card purchase is refunded to that card. Without a receipt, CVS says the item may be exchanged for the same item or refunded as store credit, possibly limited to the lowest advertised price in the 60 days before the return, and the return may be limited or denied. Except where prohibited, CVS requires a valid photo ID for all returns. To return a CVS.com order by mail, CVS says to call Customer Care at 1-888-607-4287 first.",
      },
      {
        heading: "If you cannot get a copy from CVS",
        body: "If the receipt is gone and was not emailed, your card or bank statement still shows the date, the amount and the store.",
      },
    ],
    faqs: [
      {
        question: "Do CVS brand products and beauty products need a receipt to return?",
        answer: "CVS's Our CVS Brands guarantee covers opened or unopened packages with no time limit, and its beauty guarantee covers opened or unopened beauty products. For both, CVS says to bring the product with your receipt or invoice to any CVS Pharmacy store, subject to a third-party return authorization.",
      },
      {
        question: "Can I see my own CVS return history?",
        answer: "CVS says you can request a copy of your Return Activity Report by calling 1-855-837-3424.",
      },
    ],
    sources: [
      { title: "CVS: Return Policy", url: "https://www.cvs.com/retail/help/return_policy", checked: "2026-11-15" },
      { title: "CVS: Digital Receipts", url: "https://www.cvs.com/content/digital-receipt", checked: "2026-10-11" },
      { title: "CVS: Checkout help", url: "https://www.cvs.com/retail/help/help-subtopic-checkout", checked: "2026-11-25" },
      { title: "CVS: View Prescription History", url: "https://www.cvs.com/retail/help/help-subtopic-view-print-prescription-history", checked: "2026-09-29" },
      { title: "CVS: HSA & FSA Benefits", url: "https://www.cvs.com/content/fsa", checked: "2026-08-11" },
    ],
  },
  autozone: {
    slug: "autozone-lost-receipt",
    updated: "2026-12-05",
    title: "AutoZone Receipts: Lost Receipts, Returns and Warranty",
    description: "Where AutoZone Rewards tracks purchases, what AutoZone says to do if a receipt is lost, and its return, warranty and core return rules in store and online.",
    h1: "How to Find an AutoZone Receipt or Purchase Record",
    lead: "AutoZone says its Rewards program lets you track your purchases and warranties. If you need to return an item and no longer have the receipt, AutoZone's return policy says to call Customer Support at 800-288-6966 for the transaction information.",
    sections: [
      {
        heading: "Track purchases with AutoZone Rewards",
        body: "AutoZone lists tracking all of your purchases and warranties, and managing your vehicles and service history, among the benefits of AutoZone Rewards. To earn in a store, AutoZone says to give your Rewards ID, phone number or digital card at checkout. On AutoZone.com or in the app, sign in or enter your Rewards ID at checkout. AutoZone's pages do not say a store can reprint a past receipt from your phone number.",
      },
      {
        heading: "If you lose an AutoZone receipt",
        body: "AutoZone's return policy says that if you are returning items and no longer have the receipt, contact AutoZone Customer Support at 800-288-6966 to request the transaction information for your order. The representative will also explain how to return the items to your nearest store, AutoZone says. Its privacy policy says stores sometimes require government ID for a return without a receipt. AutoZone also reserves the right to limit returns and exchanges regardless of receipt. If no record can be found, your card or bank statement still shows the date, the amount and the store.",
      },
      {
        heading: "AutoZone store returns",
        body: "AutoZone says to bring the item back in its original condition and packaging, with the receipt, within 90 days of the purchase date to request a refund. Refunds may be denied if the item has been used or installed. AutoZone may require a valid government-issued photo ID for any return, and records it. Refunds normally go back to your original payment method; AutoZone estimates 3 to 5 business days for a credit or debit card. Gift cards and customized items cannot be returned.",
      },
      {
        heading: "Returning an AutoZone.com order",
        body: "You can take an online order to any AutoZone store with your receipt, in its original packaging, after draining any fluids. AutoZone recommends bringing the credit card you paid with so the store can credit it. If you paid with PayPal or another digital method, AutoZone says to present your receipt and the product, and the store will reimburse your account. To return by mail, fill out the Return Form in Section B of your Shipping Invoice and pack it with the product.",
      },
      {
        heading: "Warranty claims and core returns",
        body: "When you buy a part covered by an AutoZone warranty, in a store or online, AutoZone says the warranty information is automatically entered into its national warranty database. If the part fails during the warranty period shown on your receipt, AutoZone says to bring it to an AutoZone store for a replacement or refund. Warranties expire when you sell your vehicle. To return a core, take it to a store in the original packaging with your receipt; AutoZone credits you for it only if it passes inspection.",
      },
    ],
    faqs: [
      {
        question: "Can AutoZone look up my receipt?",
        answer: "AutoZone's return policy says to call Customer Support at 800-288-6966 to request the transaction information for a purchase whose receipt you no longer have. Its public pages do not describe a receipt reprint at the store counter.",
      },
      {
        question: "I forgot to use my Rewards ID. Can I add the purchase later?",
        answer: "AutoZone's terms say you can request credit for a qualifying purchase shown on an AutoZone receipt. The purchase must be after you enrolled and no more than 90 days old, you cannot ask within 3 days of buying, and you are limited to two requests a month.",
      },
    ],
    sources: [
      { title: "AutoZone: Terms and Conditions (Return Policy, Warranties, Rewards Program Rules)", url: "https://www.autozone.com/lp/termsAndConditions", checked: "2026-11-26" },
      { title: "AutoZone: AutoZone Rewards", url: "https://www.autozone.com/rewards", checked: "2026-07-02" },
    ],
  },
  "wendy-s": {
    slug: "wendy-s-refund-policy",
    updated: "2026-12-05",
    title: "Wendy's Receipt: Refunds, Restaurant Number and Points",
    description: "Who handles a Wendy's refund, how to find the restaurant number with or without a receipt, and the 24-hour limit for claiming Rewards points from a receipt.",
    h1: "Wendy's Receipts: Refunds, Restaurant Number and Rewards Points",
    lead: "Wendy's sends refund requests for in-store orders to the restaurant where you paid, and problems with app or online orders to its Customer Care team. Its help pages do not describe a way to reprint a receipt or look one up online.",
    sections: [
      {
        heading: "App and online orders",
        body: "Wendy's help pages do not describe an order history screen or a way to download a receipt. For help with an order, Wendy's says to contact its Customer Care team by chat, email or phone at 888-624-8140. If you ordered as a guest, Wendy's terms say your details are kept for 45 days and then anonymized. After that, Customer Care may ask for the order ID, order total, restaurant number, order details or order date, which Wendy's says may be found on your receipt.",
      },
      {
        heading: "Restaurant and drive-thru: keep the paper receipt",
        body: "Wendy's publishes no way to reprint or look up a restaurant receipt, so keep the paper copy. A sample receipt on Wendy's Customer Care form shows the restaurant number at the top, after the words Wendy's Restaurant, and crosses out a different number printed below the address.",
      },
      {
        heading: "Find the restaurant without the receipt",
        body: "You do not need the restaurant number to contact Wendy's. The restaurant search on its Customer Care form accepts a street, city, state, ZIP code, country or restaurant number, so you can pick the location by its address.",
      },
      {
        heading: "Refunds and problems with an order",
        body: "Wendy's terms say an online order cannot be cancelled once you submit it, and that refunds are at Wendy's sole discretion. If an order that earned Rewards points is cancelled or refunded, the points are taken back off your account. Wendy's pages give no time limit for asking.",
        steps: [
          "In-store order, not placed in the app: Wendy's says to contact the restaurant where you made the purchase.",
          "App or online order: use the Contact Customer Care form on Wendy's site, or call 888-624-8140.",
          "Delivery order: Wendy's terms say the delivery provider handles customer support, refunds and complaints for delivery orders.",
        ],
      },
      {
        heading: "Claim Rewards points from a receipt within 24 hours",
        body: "If you forgot to scan your Rewards QR code, Wendy's Rewards terms say the claim must be made within 24 hours of the purchase and late claims are not accepted. They allow one claim every 24 hours and four per calendar month, up to 100 points each, and say to allow up to 14 days for review. On a computer, go to the Offer section, select Claim Receipt Rewards and enter the code. Delivery orders do not earn points.",
        steps: [
          "Open the Wendy's app and tap Earn at the bottom.",
          "Select Claim Receipt Rewards, above Need Help.",
          "Scan the barcode on the receipt or enter the code.",
        ],
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "How do I get a refund from Wendy's?",
        answer: "For an in-store order that was not placed in the app, Wendy's says to contact the restaurant where you made the purchase. For an app or online order, contact Wendy's Customer Care.",
      },
      {
        question: "Can I add a Wendy's receipt to my Rewards account later?",
        answer: "Only within 24 hours of the purchase, according to Wendy's Rewards terms. In the Wendy's app, tap Earn, select Claim Receipt Rewards, then scan the barcode or enter the code.",
      },
      {
        question: "Where is the store number on a Wendy's receipt?",
        answer: "Wendy's Customer Care form shows it at the top of the receipt, after the words Wendy's Restaurant. Without a receipt, the same form lets you search for the restaurant by street, city, state or ZIP code.",
      },
    ],
    sources: [
      { title: "Wendy's: How do I get a refund? (Customer Care)", url: "https://customer-care.wendys.com/csp_us?id=kb_article_view&sysparm_article=KB8000081", checked: "2026-12-05" },
      { title: "Wendy's: Contact Customer Care form", url: "https://customer-care.wendys.com/csp_us?id=sc_cat_item_w&sys_id=f7e3fb32c309f21061ede815990131a2", checked: "2026-12-05" },
      { title: "Wendy's: Rewards Terms and Conditions", url: "https://www.wendys.com/rewards-terms-and-conditions", checked: "2026-12-05" },
      { title: "Wendy's: Rewards and Rewards FAQs", url: "https://www.wendys.com/rewards", checked: "2026-12-05" },
      { title: "Wendy's: Terms and Conditions", url: "https://www.wendys.com/terms-and-conditions", checked: "2026-12-05" },
    ],
  },
  starbucks: {
    slug: "starbucks-receipt-copy",
    updated: "2026-12-05",
    title: "Starbucks Receipt: Account History, Store Copies and Returns",
    description: "How to view and print a Starbucks receipt from your account History, get a mobile order receipt in store within 7 days, and what Starbucks' return policy says.",
    h1: "Starbucks Receipts: Account History, Store Copies and Returns",
    lead: "Starbucks says you can view and print purchase receipts under History in your Starbucks Rewards account, on Starbucks.com or in the app. For a mobile order, a barista at that store can provide a receipt from the register up to seven days after the order.",
    sections: [
      {
        heading: "Print a receipt from your account History",
        body: "Starbucks says History lists your purchase transactions, reloads and Star reward redemptions, and lets you add a tip to a purchase. It says the same options are in the Starbucks app.",
        steps: [
          "Sign in to your Starbucks Rewards account on Starbucks.com.",
          "Click Account in the top right of the screen and select History.",
          "Click the transaction you want. When the receipt appears, print it as you would any other document.",
        ],
      },
      {
        heading: "Starbucks Card reload receipts come by email",
        body: "Starbucks says receipts for reloads are not shown in History. They are emailed to the address on file with your Starbucks Rewards account, so search your inbox for them.",
      },
      {
        heading: "Ask the store for a mobile order or Scan & Pay receipt",
        body: "For Scan & Pay, Starbucks says your barista can provide a receipt after you pay. For a mobile order, a barista at the store you ordered from can provide a receipt from the register up to seven days after the order. Starbucks' help pages say nothing about reprinting a receipt for other counter purchases.",
      },
      {
        heading: "Guest checkout and delivery orders",
        body: "If you ordered as a guest and need help, Starbucks says to chat with an agent and be prepared to provide a copy of your receipt. Guest orders do not earn Stars, even if you have a Starbucks Rewards account. The Starbucks app has no delivery order history. Starbucks says order information for delivery orders placed in the app is emailed and texted to the email address and phone number you gave at checkout.",
      },
      {
        heading: "Returns, refunds and getting help",
        body: "Starbucks says that if you are dissatisfied with a food or drink item, it will remake it. Merchandise, packaged coffee and packaged tea can be returned within 60 days with the original receipt. Refunds go to your original payment, except purchases made with PayPal or a Starbucks Card, which are refunded as Starbucks Store Credit. Store Credit works in participating stores but cannot be loaded onto the app. An unused Starbucks Card can be returned with the original receipt by calling 1-800-STARBUC (782-7282); used or partly used cards cannot be returned. Customer care chat is open 4 a.m. to 10 p.m. Pacific and phone 5 a.m. to 8 p.m. Pacific, seven days a week.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "Can I download a Starbucks receipt as a PDF?",
        answer: "Starbucks does not describe a download button. It says to click the transaction under History in your account and print the receipt as you would any other document.",
      },
      {
        question: "Where is my Starbucks Card transaction history?",
        answer: "Under History in your Starbucks Rewards account, on Starbucks.com or in the app. Starbucks says it shows purchases and reloads, and that reload receipts are emailed to you rather than shown there.",
      },
      {
        question: "How long can I get a receipt for a Starbucks mobile order?",
        answer: "Starbucks says a barista at the store where you ordered can provide a receipt from the register up to seven days after your order.",
      },
    ],
    sources: [
      { title: "Starbucks: View Transaction History", url: "https://customerservice.starbucks.com/sbux?id=topics&article=KB0013184", checked: "2026-12-05" },
      { title: "Starbucks: Receipts for Scan & Pay and mobile orders", url: "https://customerservice.starbucks.com/sbux?id=topics&article=KB0011478", checked: "2026-12-05" },
      { title: "Starbucks: What is Starbucks' return policy?", url: "https://customerservice.starbucks.com/sbux?id=topics&article=KB0011489", checked: "2026-12-05" },
      { title: "Starbucks: Starbucks Guest Checkout", url: "https://customerservice.starbucks.com/sbux?id=topics&article=KB0013256", checked: "2026-12-05" },
      { title: "Starbucks: Delivery order history", url: "https://customerservice.starbucks.com/sbux?id=topics&article=KB0013320", checked: "2026-12-05" },
    ],
  },
  "barnes-noble": {
    slug: "barnes-noble-lost-receipt",
    updated: "2026-12-05",
    title: "Barnes & Noble Receipts: Order History and Returns",
    description:
      "Where Barnes & Noble keeps bn.com orders, why in-store purchases are not in Order History, how gift receipts work, and its return rules with and without one.",
    h1: "How to Find a Barnes & Noble Receipt or Order Record",
    lead: "Barnes & Noble keeps bn.com orders, including Buy Online, Pick Up in Store orders, in your account's Order History for 14 months. It says in-store purchases do not appear there, so for those the store sales receipt is your record.",
    sections: [
      {
        heading: "What bn.com Order History covers",
        body: "Barnes & Noble says Order History lists all orders placed on bn.com and papersource.com in the past 14 months. Store Reservation orders and in-store purchases do not appear in it. In the Barnes & Noble App, tap the circle icon at the top right of the home page to reach it.",
      },
      {
        heading: "See what you paid for a bn.com order",
        steps: [
          "Go to the My Account page and sign in to bn.com.",
          "Click My Order History in the left column.",
          "Find the order and click View Order Details.",
          "The page shows the card brand, the last four digits of the card and the charges applied.",
        ],
      },
      {
        heading: "In-store purchases and your Membership",
        body: "For the Member discount in a store, Barnes & Noble says to show your Member Card at the register or the virtual card in the Barnes & Noble App. Stamps from a store purchase appear on your account immediately. Its help pages do not say that a store can look up or reprint a receipt by Member number, card or phone number.",
      },
      {
        heading: "Returning a store purchase: receipt, gift receipt or none",
        body: "Barnes & Noble gives a full refund in store for new and unread or unopened items returned within 30 days of purchase with a store sales receipt. Refunds generally go to your original form of payment, or to an electronic gift card if that is not available. A return with a gift receipt gets store credit on an electronic gift card within 60 days of purchase. Textbook returns also get store credit. Barnes & Noble says returns and exchanges are not permitted after 30 days or without a receipt. Any Barnes & Noble store can take the return.",
      },
      {
        heading: "Returning a bn.com order",
        body: "Barnes & Noble refunds bn.com items returned within 30 days after delivery to your original form of payment. In a store, bring the item with your packing slip, Order Confirmation email or Billing Summary email, and your original form of payment. To mail a return without a packing slip, print the Shipping Confirmation email; Barnes & Noble says it cannot process the return without one. A gifted bn.com item is refunded on a Barnes & Noble Gift Card within 60 days of purchase.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Barnes & Noble says its B&N Chat is available 24 hours a day. If no copy can be had, your card or bank statement still shows the date, the amount and the store.",
      },
    ],
    faqs: [
      {
        question: "Does Barnes & Noble do gift receipts?",
        answer: "Yes. On bn.com, click Make it a gift under the item at checkout and tick the box to include a gift receipt. A gift receipt return in a store gets store credit on an electronic gift card within 60 days of purchase.",
      },
      {
        question: "Can Barnes & Noble look up my receipt?",
        answer: "Only bn.com orders are kept in Order History, for 14 months. Barnes & Noble says in-store purchases do not appear there, and its help pages do not describe a way to reprint a store receipt.",
      },
      {
        question: "What can't be returned to Barnes & Noble?",
        answer: "Barnes & Noble says magazines, newspapers, used books, opened shrink-wrapped items and digital content such as eBooks cannot be returned.",
      },
    ],
    sources: [
      { title: "Barnes & Noble: Refund and Return Policies", url: "https://help.barnesandnoble.com/hc/en-us/articles/5324602017691-Refund-and-Return-Policies", checked: "2026-12-05" },
      { title: "Barnes & Noble: bn.com Account Order History", url: "https://help.barnesandnoble.com/hc/en-us/articles/54683140970395-bn-com-Account-Order-History", checked: "2026-12-05" },
      { title: "Barnes & Noble: Order Payment Details", url: "https://help.barnesandnoble.com/hc/en-us/articles/5329933731227-Order-Payment-Details", checked: "2026-12-05" },
      { title: "Barnes & Noble: Gift Options for Physical Items", url: "https://help.barnesandnoble.com/hc/en-us/articles/5337036079899-Gift-Options-for-Physical-Items", checked: "2026-12-05" },
      { title: "Barnes & Noble: Applying Membership to In-Store Purchases", url: "https://help.barnesandnoble.com/hc/en-us/articles/5232453467419-Applying-Membership-to-In-Store-Purchases", checked: "2026-12-05" },
    ],
  },
  "tim-hortons": {
    slug: "tim-hortons-lost-receipt",
    updated: "2026-12-05",
    title: "Tim Hortons Receipt: Tims App Orders, History and Refunds",
    description: "Where Tim Hortons keeps receipts: the emailed receipt and Recent orders for mobile orders, Scan & Pay and Tims Rewards history, and who handles refunds.",
    h1: "Tim Hortons Receipts: Mobile Orders, Tims Rewards History and Refunds",
    lead: "Tim Hortons says it emails you a receipt with a breakdown of every mobile order, and the Tim Hortons app keeps past mobile orders under Recent orders. Its Help Centre does not describe a way to reprint a counter or drive-thru receipt.",
    sections: [
      {
        heading: "Mobile orders: the emailed receipt and Recent orders",
        body: "Tim Hortons says it emails you a receipt with a breakdown of each mobile order. To find a past mobile order in the app:",
        steps: [
          "Open the Tim Hortons app.",
          "Select the Account icon in the top-right of the screen.",
          "Select Recent orders and find the order.",
          "Select View details for a full breakdown of the items you ordered and the cost.",
        ],
      },
      {
        heading: "Scan & Pay purchases and Tims Rewards history",
        body: "If you paid at the counter with Scan & Pay, Tim Hortons says you can review those purchases in the app: select the Rewards tile on the Home page, open the History tab and select Transaction history. It lists purchases and the points you earned and redeemed. If you only scanned for points, Transaction history shows your earning history; it is also on timhortons.ca under History when you sign in.",
      },
      {
        heading: "Paper receipts: points and the Tell Tims survey",
        body: "Tim Hortons says it cannot add points, offers or rewards to an order after you have paid, so scan before you pay; a small beep means the scan worked. If you fill out the Tell Tims survey from a paper receipt, Tim Hortons says you get an offer code to give to the team member at the front counter when you order an eligible item.",
      },
      {
        heading: "Refunds for mobile and delivery orders",
        body: "Tim Hortons says its restaurants are individually owned, and a refund for an in-store or drive-thru transaction is at the manager or owner's discretion. For a mobile order, take your phone to the restaurant where you placed it, ask for the manager and show the emailed receipt or the order under Recent orders; the manager can refund it through Scan & Pay. If that does not resolve it, contact Guest Care through the support page on timhortons.ca under Mobile, Delivery & Tims Catering Orders. Guest Care can only refund delivery orders placed in the Tim Hortons app, not pickup orders. For Uber Eats, DoorDash or Skip the Dishes orders, contact that delivery service. None of these pages gives a time limit.",
      },
      {
        heading: "Problems during a restaurant visit",
        body: "For an issue at a restaurant, Tim Hortons recommends speaking with the staff or manager at that location, or sending Guest Care the restaurant location, the date and time of your visit and a description of the issue. Its support page also lists Guest Services toll free at 1-888-601-1616.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "Can I get a Tim Hortons receipt for an expense claim?",
        answer: "For a mobile order, use the emailed receipt or View details under Recent orders, which shows the items and the cost. The Help Centre does not describe a separate expense or tax receipt.",
      },
      {
        question: "Is it the same at Tim Hortons in the US?",
        answer: "These steps come from Tim Hortons' Canadian Help Centre. Its US FAQ says to speak with the restaurant manager about a wrong order or use its Contact Us form, and its US support page lists the same Guest Services number.",
      },
    ],
    sources: [
      { title: "Tim Hortons: Where can I view my previous mobile orders and receipts in the Tim Hortons app?", url: "https://help.timhortons.ca/hc/en-ca/articles/35659185399835-Where-can-I-view-my-previous-mobile-orders-and-receipts-in-the-Tim-Hortons-app", checked: "2026-12-05" },
      { title: "Tim Hortons: How do I view my previous Scan & Pay orders?", url: "https://help.timhortons.ca/hc/en-ca/articles/35258960881947-How-do-I-view-my-previous-Scan-Pay-orders", checked: "2026-12-05" },
      { title: "Tim Hortons: How do I request a refund on a Tim Hortons mobile order?", url: "https://help.timhortons.ca/hc/en-ca/articles/35508390832027-How-do-I-request-a-refund-on-a-Tim-Hortons-mobile-order", checked: "2026-12-05" },
      { title: "Tim Hortons: What happens if I forgot to scan my Tims Rewards card before paying for my order?", url: "https://help.timhortons.ca/hc/en-ca/articles/33043978262427-What-happens-if-I-forgot-to-scan-my-Tims-Rewards-card-before-paying-for-my-order", checked: "2026-12-05" },
      { title: "Tim Hortons: Support, In-Restaurant issues", url: "https://www.timhortons.ca/support/categories/c673bd7e-0596-44ba-bc66-3faae676b8ed", checked: "2026-12-05" },
    ],
  },
  "peet-s-coffee": {
    slug: "peet-s-coffee-refund-policy",
    updated: "2026-12-05",
    title: "Peet's Coffee Receipt: App Order History and Refunds",
    description: "Where Peet's keeps receipts: Order History in the Peet's app and your Peets.com account, Peetnik Rewards activity, the 30-day online return policy and refunds.",
    h1: "Peet's Coffee Receipts: App Order History, Online Orders and Refunds",
    lead: "Peet's says Order History in the Peet's app shows past Mobile Order Ahead purchases and receipts, and a Peets.com account keeps current and past online orders. Peet's help centre does not describe a way to reprint a Coffeebar receipt.",
    sections: [
      {
        heading: "App orders: Order History and Account Activity",
        body: "Peet's says Order History in the Peet's app displays past Mobile Order Ahead purchases and receipts, while Account Activity displays your Rewards transactions. After you place a pickup or delivery order in the app, Peet's sends a confirmation email. If you tip your barista in the app, Peet's sends a confirmation receipt to the email address on your account.",
      },
      {
        heading: "Coffeebar purchases and Peetnik Rewards",
        body: "Peet's Rewards terms say that to earn points in a Coffeebar you must be logged in and either scan the QR code in the app or give the phone number on your account before you pay. Points are posted within 24 hours. If points are missing, Peet's says to check that you scanned or gave your phone number, then contact Customer Experience. Points are not earned on Peets.com or order.peets.com purchases, at licensed partner locations such as many grocery stores, airports and universities, on DoorDash orders or on guest orders in the app. For the complete transaction history of your Rewards account, the terms say to contact customerservice@peets.com or 1-800-999-2132.",
      },
      {
        heading: "Peets.com orders: Order History and emails",
        body: "Peet's says customers with a Peet's account can view current and past online orders in the Order History section of their account. Orders placed with Guest Checkout do not appear there. Every order gets a confirmation email, and a second email when it ships. If the confirmation email is missing, Peet's suggests checking whether a confirmation number appeared after checkout, whether there is a charge on your payment method, and whether the order is in Order History.",
      },
      {
        heading: "Returns and refunds",
        body: "Peet's return policy says you may return any online order within 30 days for a full refund, minus shipping and handling, by emailing customerservice@peets.com or using the live chat on Peets.com. For coffee bought in a Coffeebar, Peet's says to visit the Coffeebar where you bought it for an exchange or refund. Coffee bought at a grocery store or Costco goes back to that retailer, and Amazon purchases are handled through Amazon. Mobile orders cannot be canceled once submitted; for a problem with a pickup or delivery order, contact Customer Experience with your order details. Orders placed in the DoorDash app are supported by DoorDash first.",
      },
      {
        heading: "Contacting Peet's Customer Experience",
        body: "Peet's lists customerservice@peets.com and 1-800-999-2132, Monday to Friday, 6 a.m. to 6 p.m. Pacific time, plus chat on Peets.com.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "Can I see a Peet's in-store purchase in the app?",
        answer: "Peet's describes Order History as showing Mobile Order Ahead purchases and receipts. Account Activity shows your Rewards transactions. Its help centre does not say that Coffeebar purchases appear as receipts in the app.",
      },
      {
        question: "How long do I have to return a Peets.com order?",
        answer: "Peet's says you may return any order within 30 days for a full refund, minus shipping and handling.",
      },
    ],
    sources: [
      { title: "Peet's: Managing Your Peetnik Rewards Account", url: "https://faq.peets.com/hc/en-us/articles/53932266971668-Managing-Your-Peetnik-Rewards-Account", checked: "2026-12-05" },
      { title: "Peet's: Placing & Managing Online Orders", url: "https://faq.peets.com/hc/en-us/articles/53891051233940-Placing-Managing-Online-Orders", checked: "2026-12-05" },
      { title: "Peet's: Return Policy", url: "https://faq.peets.com/hc/en-us/articles/115002768323-Return-Policy", checked: "2026-12-05" },
      { title: "Peet's: Coffee Recommendations & Troubleshooting", url: "https://faq.peets.com/hc/en-us/articles/52969338996372-Coffee-Recommendations-Troubleshooting", checked: "2026-12-05" },
      { title: "Peet's: Peetnik Rewards Terms and Conditions", url: "https://www.peets.com/pages/peetnik-rewards-terms-and-conditions", checked: "2026-12-05" },
    ],
  },
  "united-airlines": {
    slug: "united-airlines-receipt-copy",
    updated: "2026-12-05",
    title: "United Airlines Receipts: Lookup, MileagePlus, Refunds",
    description: "How to find a United Airlines receipt by confirmation or eTicket number, why it lasts 12 months, travel agency tickets, and how United handles refunds.",
    h1: "How to Get a United Airlines Receipt or Refund",
    lead: "United's Search receipt page finds a receipt by confirmation or eTicket number and the traveler's name, or you can sign in to MileagePlus to see your travel receipts. United says receipts are available for up to 12 months after your flight date.",
    sections: [
      {
        heading: "Look up a United receipt without signing in",
        body: "United's Search receipt page has a lookup by confirmation code that needs no account.",
        steps: [
          "Find your confirmation number or eTicket number. United says the 6-character confirmation number and the 13-digit eTicket number are both on your boarding pass or receipt.",
          "On the Search receipt page, enter that number with your first and last name. United says your name must be entered as it is on your reservation.",
          "Select Find receipt.",
        ],
      },
      {
        heading: "Signed up for MileagePlus? Your receipts are in the account",
        body: "United says that to view your receipts and request a copy, you can log in to your MileagePlus account, and that the account is where you find all your travel receipts. United says signing up keeps all your purchase receipts in one place.",
      },
      {
        heading: "The 12-month limit and travel agency tickets",
        body: "United says receipts are available for up to 12 months after your flight date. It also says electronic receipts can only be reproduced for purchases issued by United. If you bought through a travel agent or any other outside source, United says to ask that agency or source for the receipt.",
      },
      {
        heading: "Bags, Wi-Fi and other extras",
        body: "United's refund form says most purchases are linked to your reservation, and you can also add receipt details for a purchase by hand. At the airport, United says to get a claim check from the kiosk for each checked bag, and that a claim check is like a receipt. For inflight Wi-Fi, United says your Wi-Fi receipt shows who provided the service. United's pages do not say whether the receipt lookup lists each extra separately.",
      },
      {
        heading: "Refunds: where to ask and the time limits",
        body: "United says you can cancel in My Trips within 24 hours of booking directly with United for a full refund. For other refunds it uses a refund request form, which takes up to 15 items, including your ticket, Wi-Fi, food and drinks. United says a qualifying refund goes back to the original form of payment, within 7 business days for credit cards and 20 business days for other payments. For a checked bag fee that is not refunded automatically, United says to apply within 90 days of the later of the payment date or the flight date. Tickets from a travel agency go back to the agency, and tickets from a partner airline to that airline. Expenses or compensation for a disrupted flight go through United's Customer Care form instead.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the merchant and the amount of each charge.",
      },
    ],
    faqs: [
      {
        question: "How long does United keep receipts?",
        answer: "United says receipts are available for up to 12 months after your flight date.",
      },
      {
        question: "Can United give me a receipt for a ticket bought on a travel site?",
        answer: "No. United says it can only reproduce electronic receipts for purchases issued by United, and asks you to contact your travel agency or other source for the receipt.",
      },
      {
        question: "How do I get a refund for Wi-Fi on a United flight?",
        answer: "United says to check your Wi-Fi receipt for the provider. If it was Panasonic, Thales or Viasat, you can ask through United's refund form. If it was Intelstat or Gogo, United says to contact them directly.",
      },
    ],
    sources: [
      { title: "United Airlines: Search receipt", url: "https://www.united.com/en/us/receipts", checked: "2026-12-05" },
      { title: "United Airlines: Refund policies", url: "https://www.united.com/en/us/fly/travel/refund-policy.html", checked: "2026-12-05" },
      { title: "United Airlines: Refund form", url: "https://www.united.com/en/us/refunds", checked: "2026-12-05" },
      { title: "United Airlines: Checked bags", url: "https://www.united.com/en/us/fly/baggage/checked-bags.html", checked: "2026-12-05" },
    ],
  },
  "american-airlines": {
    slug: "american-airlines-receipt-copy",
    updated: "2026-12-05",
    title: "American Airlines Receipts: Tickets, Fees, Wi-Fi, Refunds",
    description: "How to get an American Airlines receipt with your 13-digit ticket number, where seat, bag and Wi-Fi receipts are, how long they last, and how refunds work.",
    h1: "How to Find an American Airlines Receipt",
    lead: "American's Your receipts page finds a receipt for tickets and fees with the 13-digit ticket number and the passenger's last name. American says these receipts are available from 24 hours after a purchase or change for up to 18 months.",
    sections: [
      {
        heading: "Tickets, seats and other fees: use Your receipts",
        body: "American says this page covers tickets, fees and extras like seats. Its customer service FAQ still says most tickets booked in the past 9 months, so it is safer not to wait.",
        steps: [
          "Find your ticket number. American says it is in the email sent when you booked, your cancellation email or your credit card statement. It has 13 digits and starts with 001.",
          "On aa.com, open Your receipts under Tickets and fees, and enter the ticket number and the passenger's last name.",
          "Select Find your receipt.",
        ],
      },
      {
        heading: "Seats and bags have their own ticket numbers",
        body: "American's refund request page says extras like seats and bags have unique ticket numbers. It lists three places to find a ticket number: the confirmation email, toward the bottom under Receipts; the receipt from an airport or city ticket office; and your credit card statement.",
      },
      {
        heading: "Inflight food, drinks and Wi-Fi",
        body: "American says receipts for inflight purchases like food, drinks and Wi-Fi are available from 72 hours after your flight for up to 6 months. The Wi-Fi receipts page asks for your last name, the last 4 digits of the card used, and a start and end date. If a receipt does not show yet, American's FAQ says a transaction may take up to 72 hours or more to appear, and to check the purchase date, card digits and last name you entered.",
      },
      {
        heading: "Booked through a travel agency or another website",
        body: "American says receipts are not available on Your receipts for tickets booked through a travel agency or other third party, and to contact the travel agent or booking source. Refunds for those tickets also go through whoever sold them, American says.",
      },
      {
        heading: "Refunds: what American says",
        body: "If you bought directly from American, you can request a refund online, with a separate request for each ticket number. American says you have 24 hours from first buying a ticket to cancel for a refund if you booked at least 7 days before departure. Refunds go to the original card within 7 business days, and to other payment methods within 20 days of a complete request. Requests must be made while the ticket is valid, which is 1 year from the issue date. Bag fees paid online are non-refundable. If American does not provide a seat, Wi-Fi or other optional service you paid for, it says you may be eligible for a refund. For Wi-Fi questions, American says to contact the Wi-Fi provider; for food bought with miles, AAdvantage customer service.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the merchant and the amount of each charge.",
      },
    ],
    faqs: [
      {
        question: "How far back can American Airlines find a receipt?",
        answer: "For tickets and fees, American's receipts page says up to 18 months after the purchase or change, though its FAQ still mentions 9 months. Receipts for inflight purchases are available for up to 6 months.",
      },
      {
        question: "Can I look up an American Airlines receipt without the ticket number?",
        answer: "Not for tickets and fees: that lookup asks for the 13-digit ticket number and last name. American says the number is in your booking email, your cancellation email or your credit card statement. Wi-Fi receipts use your last name, the last 4 digits of the card and a date range instead.",
      },
    ],
    sources: [
      { title: "American Airlines: Receipts and refunds", url: "https://www.aa.com/web/i18n/customer-service/contact-american/receipts-and-refunds.html", checked: "2026-12-05" },
      { title: "American Airlines: Your receipts", url: "https://www.aa.com/your-receipts/", checked: "2026-12-05" },
      { title: "American Airlines: Customer service FAQs", url: "https://www.aa.com/web/i18n/customer-service/faqs/customer-service-faqs.html", checked: "2026-12-05" },
      { title: "American Airlines: Reservations and tickets FAQs", url: "https://www.aa.com/web/i18n/customer-service/faqs/reservations-tickets-faqs.html", checked: "2026-12-05" },
      { title: "American Airlines: Request a refund", url: "https://www.aa.com/refunds/", checked: "2026-12-05" },
    ],
  },
  lyft: {
    slug: "lyft-receipt-copy",
    updated: "2026-12-05",
    title: "Lyft Receipt: Ride History, Emails and Ride Reports",
    description: "Where Lyft keeps ride receipts: the email after each ride and Ride history in the app. How to export a Ride Report, dispute a charge and use business profiles.",
    h1: "How to Get a Lyft Ride Receipt",
    lead: "Lyft emails you a receipt after each ride and keeps it in the Ride history tab of the app, back to October 2014. To get receipts again, you export rides from Ride history and Lyft emails you a Ride Report.",
    sections: [
      {
        heading: "The receipt Lyft emails after each ride",
        body: "Lyft says it emails you the ride receipt after you pay for a ride. Its Ride history page says this happens after the payment is processed or within 24 hours after the ride. Receipts go to the email address in your app settings. If one is missing, Lyft says to search your inbox for Lyft and check your spam or junk folder. Lyft emails come from addresses ending in @lyftmail.com, @lyft.com or @lyft.zendesk.com.",
      },
      {
        heading: "View a receipt in Ride history",
        body: "Lyft says Ride history goes back to October 2014, and that a ride only shows there once its payment has been processed. For a receipt from before October 2014, Lyft says to contact its support.",
        steps: [
          "Open the app menu and tap Ride history.",
          "Tap a ride to view its receipt.",
        ],
      },
      {
        heading: "Get receipts emailed again with a Ride Report",
        body: "Lyft says you will then receive a Ride Report email with a receipt for each ride you selected. Its help pages do not say whether the report includes a PDF file.",
        steps: [
          "In Ride history, tap Export in the top right corner on an iPhone, or the download icon on Android.",
          "Select the rides you want receipts for.",
          "Tap Send report at the bottom of the screen.",
        ],
      },
      {
        heading: "Rides on a Lyft business profile",
        body: "Lyft says rides taken in a business profile can send receipts directly to your company's administrator email if expense integration is enabled. If you set up auto-expensing, Lyft forwards your ride receipts to the expense management system you choose, such as SAP Concur or Expensify. If you charged a work ride to your personal account, Lyft says you can still switch profile and payment method on the payment screen after the ride ends. Once you have submitted payment, the payment method cannot be changed.",
      },
      {
        heading: "Disputing a charge or asking for a price review",
        body: "Lyft handles charge problems in the app. To dispute a charge, Lyft says to select your profile, select Ride history under Account, select the ride and tap Dispute ride charge at the bottom of the screen. For a ride issue, Ride history also has Request review for a price review. Lyft says a pending transaction is a temporary authorization, not a charge, and that it disappears or shows as a refund within 5-7 business days once your bank processes it.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date and the amount of each Lyft charge. Lyft says that if you choose to pay once daily, all rides from one day are combined into a single charge, while the receipt still shows each ride's cost.",
      },
    ],
    faqs: [
      {
        question: "Can I download a Lyft receipt as a PDF?",
        answer: "Lyft's help pages do not describe a PDF download. They describe the receipt Lyft emails after each ride, viewing it in Ride history, and exporting rides from Ride history, which sends you a Ride Report email.",
      },
      {
        question: "Why is my ride not in Ride history?",
        answer: "Lyft says Ride history only shows a ride once its payment has been processed. Lyft also says cancellation fees do not appear in Ride history.",
      },
      {
        question: "Why does my Lyft receipt show $0.00?",
        answer: "Lyft says a ride paid entirely with credits shows a total of $0.00. Any tip is still charged to your payment method.",
      },
    ],
    sources: [
      { title: "Lyft Help: Lyft emails and receipts", url: "https://help.lyft.com/hc/en-us/all/articles/115012925627-Lyft-emails-and-receipts", checked: "2026-12-05" },
      { title: "Lyft Help: In-app ride history tool", url: "https://help.lyft.com/hc/en-us/all/articles/115012927927-In-app-ride-history-tool", checked: "2026-12-05" },
      { title: "Lyft Help: Business Profiles & Lyft Business", url: "https://help.lyft.com/hc/en-us/all/articles/115013081308-Business-Profiles-&-Lyft-Business", checked: "2026-12-05" },
      { title: "Lyft Help: Ride pricing and charges", url: "https://help.lyft.com/hc/en-us/all/articles/115012925707-Ride-pricing-and-charges", checked: "2026-12-05" },
    ],
  },
  uber: {
    slug: "uber-receipt-copy",
    updated: "2026-12-05",
    title: "Uber Ride Receipt: Download a PDF or Resend the Email",
    description: "Where Uber keeps ride receipts: Activity in the app and the riders website. How to download a PDF, resend the email, fix a fare and change a trip's payment.",
    h1: "How to Get an Uber Ride Receipt",
    lead: "Uber keeps a receipt for every completed trip in your account. Uber says you can open it from Activity in the app, then download it as a PDF or have it emailed to you again.",
    sections: [
      {
        heading: "Find the receipt under Activity in the Uber app",
        body: "This guide covers Uber rides, not Uber Eats orders. Uber says your account holds a history of all the trips you have taken and their receipts.",
        steps: [
          "Select Activity from the app menu.",
          "Select the completed trip. Uber says this shows the route, the pickup location and the destination.",
          "Tap Receipt to see the full price breakdown.",
          "Scroll to the bottom and select Download PDF to save a file, or Resend email to have it sent to the email address on your account.",
        ],
      },
      {
        heading: "On a computer: Uber's riders website",
        body: "Uber says trip receipts are also available on its website. Sign in to the trips page of Uber's riders website, select the trip, and click View Receipt or Resend Receipt.",
      },
      {
        heading: "If the emailed receipt does not arrive",
        body: "Uber says to check your spam or junk folders, and to mark Uber emails as not junk so later ones reach your inbox. To check which address receipts go to, Uber says to select Account on the main screen and then Settings, tap your name at the top of the screen, select your email address to change it if needed, and tap Save.",
      },
      {
        heading: "Business rides: receipts at your work email",
        body: "Uber says a business ride profile lets you charge rides to a business credit card and receive receipts at your work email address. You create one in the app under Account, then Wallet, then Ride Profiles. Uber says you can select your company's expense provider to turn on automatic receipt forwarding. You must select the business profile before or during any ride you want charged to the business card.",
      },
      {
        heading: "Fare problems go through Uber's in-app help",
        body: "Uber says you may be charged a different amount than the upfront fare if the pickup point or destination changes, if the driver takes a detour, or if heavy traffic makes the trip longer. A wait time charge may be added if the driver waits more than 5 minutes at the pickup. If you believe a fare change was unfair, Uber says to go to I would like a refund, then My driver took a poor route, and select the reason.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date and the amount of each Uber charge.",
      },
    ],
    faqs: [
      {
        question: "Can I download an Uber receipt as a PDF?",
        answer: "Yes. Uber says that when you view a trip's receipt in the app, you can scroll to the bottom and select Download PDF to generate a file of the receipt.",
      },
      {
        question: "How do I get Uber to resend a receipt?",
        answer: "In the app, open the trip under Activity, tap Receipt and select Resend email. On Uber's riders website, select the trip and click Resend Receipt. Uber says the receipt goes to your registered email address.",
      },
      {
        question: "Can I change how a finished Uber trip was paid?",
        answer: "Uber says you can change the payment method for a trip within 30 days, or within 60 days for valid business trips that fall under your company's ride policy. In the app, go to Account, select Help, choose the trip, then select Help with a trip and Other Payment support.",
      },
    ],
    sources: [
      { title: "Uber Help: How to get a trip receipt", url: "https://help.uber.com/riders/article/getting-a-trip-receipt?nodeId=846f6cad-6f27-492a-9e0b-d2f056e1298e", checked: "2026-12-05" },
      { title: "Uber Help: I'm not receiving any emails or receipts", url: "https://help.uber.com/riders/article/im-not-receiving-any-emails-or-receipts?nodeId=318d9393-23c6-4db2-bf34-f48cf4a169c5", checked: "2026-12-05" },
      { title: "Uber Help: Creating a business ride profile", url: "https://help.uber.com/riders/article/creating-a-business-ride-profile?nodeId=ca5a9884-4e4f-4649-82dd-1561c3db7e70", checked: "2026-12-05" },
      { title: "Uber Help: My upfront fare was not honored", url: "https://help.uber.com/riders/article/my-upfront-fare-was-not-honored?nodeId=ff65490e-2ffb-41cf-a709-4611521c7b24", checked: "2026-12-05" },
      { title: "Uber Help: Change payment method for this trip", url: "https://help.uber.com/riders/article/change-payment-method-for-this-trip?nodeId=54408a07-87f7-4bed-af44-76cd39835e81", checked: "2026-12-05" },
    ],
  },
  "southwest-airlines": {
    slug: "southwest-airlines-receipt-copy",
    updated: "2026-12-05",
    title: "Southwest Receipts: View Receipt, Resend or Request a Copy",
    description: "How to get a Southwest Airlines receipt: View Receipt in My Account for trips in the last 18 months, Resend Receipt without logging in, and the request form.",
    h1: "How to Get a Southwest Airlines Receipt",
    lead: "Southwest says you can print a past flight receipt by logging in on Southwest.com and opening My Account, Trips, Past, for trips within 18 months of the travel date. For an upcoming flight, you can have a receipt emailed with just your name and confirmation number.",
    sections: [
      {
        heading: "Past flights in your Southwest account",
        body: "Southwest says receipts for past trips are not available in the Southwest app, so use the website. It says Rapid Rewards members who associated their account with the reservation can get receipts this way.",
        steps: [
          "Log in to your account on Southwest.com.",
          "Select My Account, click Trips, then click Past.",
          "Scroll to the trip and select View Receipt to review or print it.",
        ],
      },
      {
        heading: "Upcoming flights without logging in",
        steps: [
          "Open the Manage Reservations page on Southwest.com.",
          "Enter your name and confirmation number to find the trip.",
          "Select Resend Receipt. Southwest says the copy is emailed to the purchaser.",
        ],
      },
      {
        heading: "Trips older than 18 months, and extras",
        body: "Southwest says to use its Receipt Request form for travel more than 18 months ago and for optional charges such as Priority Boarding, Extra Legroom seats, upgrades or checked bags. The form asks for the flight date, airport, flight number, confirmation number, origin and destination cities, and your name, email, phone and mailing address. The Rapid Rewards account number field is not marked as required.",
      },
      {
        heading: "Onboard drinks and travel agent bookings",
        body: "Southwest says onboard drink purchases appear on your billing statement as SOUTHWESTAIR*INFLIGHT. If a travel agent sold your ticket, Southwest says it can provide receipts for extras linked to that ticket, but the receipt for the air portion comes from your travel agent.",
      },
      {
        heading: "Refunds and cancellations",
        body: "Southwest says that if it cancels your flight, or it is significantly delayed or changed (generally three or more hours domestically, six internationally), and you choose not to travel, you can get a refund to your original payment even on a non-refundable ticket, plus any bag fee and unused extras. Otherwise, Choice Extra and Choice Preferred tickets are refundable, while Choice and Basic tickets become flight credit. Within 24 hours of booking you can choose a refund or credit. Southwest says you must cancel at least 10 minutes before scheduled departure. For card payments, it says it aims to process refunds within seven business days, and your card company may take up to 10 business days to post the credit. For a partner airline itinerary, Southwest refers you to the partner airline.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the merchant and the amount of the charge.",
      },
    ],
    faqs: [
      {
        question: "Can I get a Southwest receipt without an account?",
        answer: "For an upcoming flight, yes. Southwest says to enter your name and confirmation number on the Manage Reservations page and select Resend Receipt, which emails a copy to the purchaser.",
      },
      {
        question: "How far back can I find a Southwest receipt?",
        answer: "Southwest says receipts can be retrieved in your account only for trips within 18 months of the travel date. For older travel, it says to submit its Receipt Request form.",
      },
      {
        question: "Can I get a past flight receipt in the Southwest app?",
        answer: "No. Southwest says receipts for past trips are not available in the app. Log in on Southwest.com instead.",
      },
    ],
    sources: [
      { title: "Southwest: I need a receipt (Flight Receipts)", url: "https://support.southwest.com/helpcenter/article/past-flight-receipt", checked: "2026-12-05" },
      { title: "Southwest: Receipt Request", url: "https://support.southwest.com/helpcenter/receipt-request", checked: "2026-12-05" },
      { title: "Southwest: What is Southwest's refund policy?", url: "https://support.southwest.com/helpcenter/article/refund-policy", checked: "2026-12-05" },
      { title: "Southwest: How will I receive a method-of-payment refund?", url: "https://support.southwest.com/helpcenter/article/How-will-I-receive-a-method-of-payment-refund", checked: "2026-12-05" },
    ],
  },
  "lowe-s": {
    slug: "lowe-s-receipt-copy",
    updated: "2026-12-05",
    title: "Lowe's Receipt Lookup: Purchase History and Returns",
    description: "How to find a Lowe's receipt in MyLowe's purchase history, how Lowe's looks up a lost receipt by phone number or card, and its return rules without one.",
    h1: "How to Find a Lowe's Receipt or Look Up a Purchase",
    lead: "Lowe's says it can look up a receipt electronically with your phone number, credit card, MyLowe's card or checking account number. Purchases tracked to a MyLowe's account appear in your online and in-store purchase history.",
    sections: [
      {
        heading: "Where Lowe's keeps your purchase history",
        body: "Lowe's says you need a personal Lowe's account and MyLowe's Tracked Purchases to see your online and in-store purchase history. A purchase is tracked when you buy on Lowes.com while signed in, or in a store when you scan your Member ID, use Wallet Scan to Pay or give the phone number on your account. Tracked purchases may not appear right away. Lowe's does not publish how many years of history it keeps and says it may limit them.",
      },
      {
        heading: "Claim a store purchase you forgot to link to MyLowe's",
        steps: [
          "Go to Purchase History on Lowes.com or in the Lowe's app.",
          "Select Add Existing Receipt and enter the details from your printed store receipt.",
          "Do it within 45 days of the purchase. Lowe's offers this for claiming points, allows three receipt uploads a day, and accepts only purchases made after you joined MyLowe's Rewards.",
        ],
      },
      {
        heading: "Lowe's online and pickup orders",
        body: "Check an online order by entering the order number or by signing in to your MyLowe's account and selecting Orders & Purchases. You can start a return for a Lowes.com order in your Order History. For a store return, the return barcode on your Order Details page works as proof of purchase. To collect a pickup order, Lowe's asks for the order confirmation email or order number and a photo ID.",
      },
      {
        heading: "Lowe's returns with a receipt or proof of purchase",
        body: "Lowe's says most new, unused products can be refunded or exchanged with proof of purchase within 90 days, at any Lowe's store in the US. Purchases made with a Lowe's Commercial Account, a MyLowe's Rewards or Pro Rewards credit card, or Lowe's Business Rewards get 365 days. Some items, such as major appliances, have 48 hours, and others 30 days. Refunds go back to your original payment method, with exceptions for checks, cash over $1,000 and gift cards. A gift can be returned with the original receipt within the return window.",
      },
      {
        heading: "Returning to Lowe's without a receipt",
        body: "Lowe's does not accept returns or exchanges without valid proof of purchase. It can try to validate a purchase with a physical or electronic receipt, an order number, the payment card or digital wallet, your phone number, or your MyLowe's Rewards or Pro Rewards account. Lowe's says an approved refund without a receipt is given on an In-Store Credit card, and it needs a driver's license, state ID, military ID, Alien Registration Card or Border Crossing Card to process it.",
      },
      {
        heading: "If Lowe's cannot find the purchase",
        body: "Your card or bank statement still shows the date, the store and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "Can Lowe's find my receipt if I lost it?",
        answer: "Lowe's says it can look up receipts electronically with a phone number, credit card, MyLowe's card or checking account number. Once it finds the original receipt that way, it can convert some sales to an In-Store Credit card without asking for ID.",
      },
      {
        question: "How long does Lowe's keep my purchase history?",
        answer: "Lowe's does not say. Its terms state that it may limit purchase history, including the number of years available, and has no obligation to give you a copy of your purchase history unless the law requires it.",
      },
      {
        question: "Can I replace a lost Lowe's gift card?",
        answer: "Lowe's says a lost or stolen Lowe's gift card can only be replaced for the remaining balance if you present the original receipt.",
      },
    ],
    sources: [
      { title: "Lowe's: Returns, Refunds & Exchanges", url: "https://www.lowes.com/l/help/returns-policy", checked: "2026-12-05" },
      { title: "Lowe's: In-Store Credit Card FAQ", url: "https://www.lowes.com/l/help/storecredit", checked: "2026-12-05" },
      { title: "Lowe's: MyLowe's Rewards", url: "https://www.lowes.com/l/about/mylowes-rewards", checked: "2026-12-05" },
      { title: "Lowe's: Terms & Conditions of Use", url: "https://www.lowes.com/l/about/terms-and-conditions-of-use", checked: "2026-12-05" },
      { title: "Lowe's: Help & Customer Service", url: "https://www.lowes.com/l/help", checked: "2026-12-05" },
    ],
  },
  doordash: {
    slug: "doordash-receipt-copy",
    updated: "2026-12-05",
    title: "DoorDash Receipt: View and Download It From Orders",
    description: "Where DoorDash keeps each order's receipt, how to download it on the website or open it in the app, business PDF receipts, and how DoorDash handles refunds.",
    h1: "How to Get a DoorDash Receipt",
    lead: "DoorDash keeps the receipt for each order in your Orders list. On the DoorDash website you can download it; in the app it sits in the order's details.",
    sections: [
      {
        heading: "Download a DoorDash receipt on the website",
        body: "DoorDash's help gives these steps for desktop users. DoorDash mentions the Download Receipt button only in these website steps.",
        steps: [
          "Select Orders from the menu in the bottom left-hand corner of the DoorDash website.",
          "Select the order.",
          "Click View Receipt.",
          "Click Download Receipt.",
        ],
      },
      {
        heading: "Open the receipt in the DoorDash app",
        steps: [
          "Go to the Orders tab.",
          "Select the order.",
          "In the Order Details section, press Receipt.",
        ],
      },
      {
        heading: "Business receipts for work meals",
        body: "DoorDash offers a Business Profile for meals you expense. Every order is set to your Personal profile by default, so you switch to Business under Payment Details at checkout. After a business order is delivered, DoorDash sends an email with Business receipt in the subject and the receipt attached as a PDF. It goes to the email you set for the profile, and DoorDash says you still get an email receipt at your DoorDash account email. On the Orders page you can filter to Business orders. If you link an expense provider, DoorDash says the receipts are listed under the restaurant or store's name, not DoorDash.",
      },
      {
        heading: "Missing or wrong items: report them in the order",
        body: "DoorDash handles these itself. In the app, select the order from Orders, tap Help, and under Order Issues select Missing or incorrect items. DoorDash says the options can include a credit, a refund or a redelivery. It asks for clear photos of what you received, and a photo of the receipt if available: a screenshot from the app or a photo of the printed receipt. If the whole order was wrong, DoorDash says to report it as Order never arrived. DoorDash lists chat in the app and phone support at 855-431-0459, available 24/7.",
      },
      {
        heading: "Refunds and retail returns",
        body: "DoorDash says a credit goes to the account used for the order and is applied automatically to your next order. For a refund, a pending charge can take up to 3 business days to drop off and a posted charge 3–10 business days to be refunded, depending on your bank. For retail items, DoorDash says a return follows the store's own return policy. To get a refund to your original payment method, you start the return in the DoorDash app, return the item in store, and upload the store's return receipt in the app.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the merchant and the amount of the charge.",
      },
    ],
    faqs: [
      {
        question: "Can I get a DoorDash receipt as a PDF?",
        answer: "Orders placed with a Business Profile get a PDF receipt attached to the Business receipt email, DoorDash says. For other orders, DoorDash's website steps end with a Download Receipt button; DoorDash does not say what file format it produces.",
      },
      {
        question: "Can I move a past DoorDash order to my Business Profile?",
        answer: "No. DoorDash says that if the wrong profile was selected at checkout, this cannot be reversed, and the business receipt cannot be altered after checkout.",
      },
      {
        question: "How do I know DoorDash issued my refund?",
        answer: "DoorDash says you receive an email with the refund issue date and amount. The order in your order history also shows the receipt, the refunded amount and the refund issue date. If more than 10 business days have passed since that date, DoorDash says to contact support.",
      },
    ],
    sources: [
      { title: "DoorDash: How do I receive a receipt for my order?", url: "https://help.doordash.com/en-us/consumers/article/how-do-i-receive-a-receipt-for-my-order", checked: "2026-12-05" },
      { title: "DoorDash: Setting Your Business Profile for Easier Expensing", url: "https://help.doordash.com/en-us/consumers/article/setting-your-business-profile-for-easier-expensing", checked: "2026-12-05" },
      { title: "DoorDash: How can I report a missing or incorrect item from my order?", url: "https://help.doordash.com/en-us/consumers/article/my-order-was-missing-an-item-incorrect-order", checked: "2026-12-05" },
      { title: "DoorDash: How can I check the status of my Credit or Refund?", url: "https://help.doordash.com/en-us/consumers/article/how-can-i-check-the-status-of-my-credit-or-refund", checked: "2026-12-05" },
      { title: "DoorDash: Retail Returns Policy", url: "https://help.doordash.com/en-us/consumers/article/retail-returns-policy", checked: "2026-12-05" },
    ],
  },
  "uber-eats": {
    slug: "uber-eats-receipt-copy",
    updated: "2026-12-05",
    title: "Uber Eats Receipt: Email Copy and Order History",
    description: "Uber Eats emails a receipt when an order is completed and keeps it with your past orders. How to view or download it, fix a missing email, and ask for a refund.",
    h1: "How to Get an Uber Eats Receipt",
    lead: "Uber says a receipt is emailed to the address on your account when an order is completed. The same receipt is kept with the order in the app and on the web.",
    sections: [
      {
        heading: "The receipt Uber Eats emails you",
        body: "Uber says receipts are sent as soon as the order is completed, to the email address registered to your account, and are available in the app or on the web at the same time. If the email does not arrive, Uber says to check your spam or junk folder and make sure your email settings allow emails from Uber. If they do and it still has not arrived, Uber points you to updating your email address.",
      },
      {
        heading: "View or download it in the Uber Eats app",
        body: "Uber's help pages name the menu slightly differently from one version to another, so look for whichever label your app shows.",
        steps: [
          "Tap the profile or Account icon at the bottom of the main screen.",
          "Select Orders (one Uber page calls it Order History).",
          "Select the order you want the receipt for.",
          "Tap View receipt. One Uber help page says to tap Download PDF if you need a file.",
        ],
      },
      {
        heading: "Download it on the Uber Eats website",
        steps: [
          "Click the menu (three horizontal lines) at the top left.",
          "Select Your Orders.",
          "Click View Receipt for the order.",
          "Click Download Receipt if you need a copy to keep.",
        ],
      },
      {
        heading: "Wrong items, missing items and refunds",
        body: "Uber's US terms say charges are final and non-refundable unless Uber and the third-party provider that assessed the charge decide otherwise. Requests for cancellations, refunds, returns or corrections go through the Help tab in your account, within the timeframe the app shows, or within 30 days after the charge if no timeframe is given. For wrong or missing items, Uber's help asks you to name the exact items and include an image of the order you received.",
      },
      {
        heading: "Returning a retail item bought on Uber Eats",
        body: "In the US, Uber says you can start a return from your order history by tapping Return an item, then choosing the item and a reason. You can send it back with a courier for a return fee, or return it to the store yourself at no cost. Courier returns are for retail items of $20 or more and follow the store's return policy shown in the app. Uber says an approved refund includes the item price, taxes and the Service Fee, but the Delivery Fee and tips are non-refundable. Uber starts the refund when the courier picks up the item.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the merchant and the amount of the charge.",
      },
    ],
    faqs: [
      {
        question: "Can I change the name on an Uber Eats receipt?",
        answer: "Uber says your account name is used as the name on the receipt, so update your account information to change it.",
      },
      {
        question: "How long do I have to ask Uber Eats for a refund?",
        answer: "Uber's US terms say to use the Help tab within the timeframe specified in the app. If the app gives none, the terms allow 30 days after the charge, subject to applicable law.",
      },
    ],
    sources: [
      { title: "Uber Help: How do I review and download a receipt?", url: "https://help.uber.com/en/ubereats/stores/article/how-do-i-review-and-download-a-receipt?nodeId=a683b199-2e7a-46a0-a525-6ca21dfb9c3f", checked: "2026-12-05" },
      { title: "Uber Help: How to check and download receipts", url: "https://help.uber.com/en/ubereats/restaurants/article/how-to-check-and-download-receipts?nodeId=8a0ddeab-b2f0-44f3-af77-bf2ecf0afb99", checked: "2026-12-05" },
      { title: "Uber Help: Wrong or missing items", url: "https://help.uber.com/ubereats/restaurants/article/wrong-or-missing-items?nodeId=598f96f1-2d4f-4143-90de-dc2fdbf505cf", checked: "2026-12-05" },
      { title: "Uber: U.S. Terms of Use", url: "https://www.uber.com/us/en/legal/general-terms-of-use/", checked: "2026-12-05" },
      { title: "Uber Newsroom: Uber Eats launches Returns", url: "https://www.uber.com/us/en/newsroom/uber-eats-launches-returns/", checked: "2026-12-05" },
    ],
  },
  "target": {
    slug: "target-receipt-copy",
    updated: "2026-12-05",
    title: "Target Receipts: Purchase History, Reprints and Returns",
    description: "Where Target keeps receipts for online and in-store purchases, how to print one, what Guest Services can look up, and Target's rules for returns without one.",
    h1: "How to Get a Copy of a Target Receipt",
    lead: "Target keeps receipts for Target.com orders, and for store purchases linked to your account, in the Target app and on Target.com. For other card purchases, Target says Guest Services can attempt a receipt lookup.",
    sections: [
      {
        heading: "Which Target purchases are saved to your account",
        body: "Target says a store purchase is saved to your account when your Wallet barcode is scanned, a card saved in your account is swiped, or you enter your Target Circle phone number at checkout. It appears within a few hours and stays for up to approximately one year. Purchases paid with cash, a check or an unlinked Target GiftCard are not saved unless you scanned your Wallet or entered that phone number. Target.com orders stay for up to approximately two years.",
      },
      {
        heading: "Print a receipt or invoice for a Target.com order",
        body: "In the Target app, the order's Receipts option shows a barcode for returns and lets you share a gift receipt. On Target.com:",
        steps: [
          "Sign in to your Target account.",
          "Select Purchase History and find the order.",
          "Select View order, then Receipts and invoices.",
          "Choose Print receipts, Print gift receipt or View detailed invoices.",
        ],
      },
      {
        heading: "A copy of an in-store Target receipt",
        body: "For a linked store purchase, Target's help describes a return barcode and a gift receipt you can print. If a purchase is missing, Target says to add the card you paid with to your account. For problems, Target lists Guest Relations at 1-800-440-0680.",
        steps: [
          "Sign in on Target.com and select Orders.",
          "Toggle to In-store and select View orders.",
          "Select Print return barcode or Print gift receipt.",
        ],
      },
      {
        heading: "Target returns with a receipt",
        body: "Target says most unopened items in new condition returned within 90 days get a refund or exchange. Target Owned Brand items have one year with a receipt, electronics and entertainment items 30 days, and Apple and Beats products 14 days. Target Circle Card holders and Target Circle 360 members get an extra 30 days on nearly all items bought with a Target Circle Card. In most cases the refund goes back to the original form of payment.",
      },
      {
        heading: "Target returns without a paper receipt",
        body: "Target says the Wallet barcode in the Target app can complete an in-store return without a paper receipt. Otherwise, bring the item and the card you paid with to Guest Services within the return window, and the store can attempt a receipt lookup for Target Circle Cards and Visa, Mastercard, American Express and Discover credit cards. Without proof of purchase you may get a merchandise return card. Target requires a government-issued ID to issue one, and it can only be used in Target stores.",
      },
      {
        heading: "If you cannot get a copy",
        body: "If no copy can be had, your card or bank statement still shows the date, the amount and the store.",
      },
    ],
    faqs: [
      {
        question: "Can Target reprint an old receipt?",
        answer: "Target's help does not describe reprinting an old paper receipt. Linked store purchases stay in your account for up to approximately one year, and Target.com orders for up to approximately two years. For other card purchases, Guest Services can attempt a lookup when you return the item.",
      },
      {
        question: "How do Target gift receipts work?",
        answer: "Target says gift receipts do not show prices. A gift returned in store with a gift receipt or packing slip is refunded as a Target GiftCard, and a gift receipt return cannot be processed on the day the gift was bought.",
      },
      {
        question: "Can I return a Shipt, DoorDash or Instacart order to Target?",
        answer: "No. Target says it cannot return items bought through a third-party delivery service and asks you to contact the service provider for a refund.",
      },
    ],
    sources: [
      { title: "Target: Print a receipt", url: "https://www.target.com/help/articles/orders-purchases/print-a-receipt", checked: "2026-12-05" },
      { title: "Target: How do in-store purchases show up in my Target.com account and Target app?", url: "https://www.target.com/help/article/000062471", checked: "2026-12-05" },
      { title: "Target: Returns & Exchanges: Returns", url: "https://www.target.com/help/articles/returns-exchanges/returns", checked: "2026-12-05" },
      { title: "Target: What's the return policy?", url: "https://www.target.com/help/article/000061980", checked: "2026-12-05" },
      { title: "Target: Target Return Policy", url: "https://www.target.com/returns", checked: "2026-12-05" },
    ],
  },
  "walmart": {
    slug: "walmart-return-policy",
    updated: "2026-12-05",
    title: "Walmart Receipt Lookup, Purchase History and Returns",
    description: "How Walmart adds store purchases to Purchase History, how its receipt lookup tool finds a lost receipt, and what Walmart says about returns without one.",
    h1: "How to Find a Lost Walmart Receipt",
    lead: "Walmart's receipt lookup tool can find a store receipt paid by debit or credit card if you know the store, the date, the total and the card's last four digits. Store purchases made with a card saved in your Walmart.com account appear in Purchase History.",
    sections: [
      {
        heading: "Store purchases in your Walmart Purchase History",
        body: "Walmart says that when you pay in store with a card saved in your Walmart.com account, the purchase is added to your Purchase History automatically, along with other store purchases made with saved cards in the last 12 months. The name on your credit card must match the name on your account. Purchases made with Walmart Pay and receipts you have scanned with the Walmart app also appear there.",
      },
      {
        heading: "Scan a paper receipt into the Walmart app",
        body: "Walmart says a scanned receipt makes an in-store return easier.",
        steps: [
          "Open the Walmart app.",
          "In the search bar, select the barcode icon.",
          "Scan the barcode on your receipt.",
        ],
      },
      {
        heading: "Find a lost store receipt with Walmart's lookup tool",
        body: "If a store purchase is not in your Purchase History and you have no receipt, Walmart points to its receipt lookup tool. You need the store's ZIP code or city and state, the purchase date, the receipt total, and the card type and last four digits. Walmart suggests checking your financial statement for the date and amount. For other payment types, Walmart says to use its Chat with us button.",
        steps: [
          "Enter the store location and select the purchase date.",
          "Enter your card type and the last four digits of the card.",
          "Enter the receipt total.",
          "Confirm the Captcha and select Lookup receipt.",
          "Download your receipt.",
        ],
      },
      {
        heading: "Receipts for pickup, delivery and shipped orders",
        body: "Walmart says the barcode at the bottom of an order in Purchase History serves as your proof of purchase. To print a receipt, go to Purchase History on Walmart.com, find the order, select View details, then select the Print icon at the top left.",
      },
      {
        heading: "Walmart returns with and without a receipt",
        body: "Walmart gives 90 days after purchase or upon receipt for most items, 30 days for most consumer electronics and for most items sold and shipped by Marketplace sellers, and 14 days for most wireless phones. With a store receipt or order number, it refunds to the original form of payment whenever possible. Without one, Walmart can attempt to look up store purchases by debit or credit card, and online orders by phone number or email. A return with no receipt needs a valid government-issued photo ID and goes through Walmart's refund verification process. If accepted, it is refunded on a Walmart gift card. Walmart limits the number and frequency of these returns.",
      },
      {
        heading: "If you cannot get a copy",
        body: "If no copy can be had, your card or bank statement still shows the date, the amount and the store.",
      },
    ],
    faqs: [
      {
        question: "I lost my Walmart receipt. Can I still return the item?",
        answer: "Walmart's policy allows it, with conditions: a valid government-issued photo ID and Walmart's refund verification process. An accepted return is refunded on a Walmart gift card.",
      },
      {
        question: "How do Walmart gift receipts work?",
        answer: "Walmart says items on a gift receipt can be exchanged, refunded to a Walmart Gift Card or credited to the sender's original method of payment. Items without a gift receipt can be exchanged or refunded to a Walmart Gift Card.",
      },
      {
        question: "Can I stop store purchases appearing in my Walmart account?",
        answer: "Yes. Walmart says to select Account, then Communications & privacy, then Store purchases, and switch the toggle to Off. Walmart Pay purchases and receipts you scanned will still show.",
      },
    ],
    sources: [
      { title: "Walmart: View Store Purchases and Find Receipts", url: "https://www.walmart.com/help/article/view-store-purchases-and-find-receipts/f56a1afbf3b5428bb69f0124daa49108", checked: "2026-12-05" },
      { title: "Walmart: Return Policy", url: "https://corporate.walmart.com/policies", checked: "2026-12-05" },
      { title: "Walmart: Walmart Standard Return Policy", url: "https://www.walmart.com/help/article/walmart-standard-return-policy/adc0dfb692954e67a4de206fb8d9e03a", checked: "2026-12-05" },
      { title: "Walmart: Returns", url: "https://www.walmart.com/cp/returns/1231920", checked: "2026-12-05" },
    ],
  },
  "costco": {
    slug: "costco-lost-receipt",
    updated: "2026-12-05",
    title: "Costco Receipts: Print Online or at the Membership Counter",
    description: "How to view and print a Costco warehouse receipt in your Costco.com account, get an older copy at the membership counter, and what Costco says about returns.",
    h1: "How to Get a Copy of a Costco Receipt",
    lead: "Costco says you can view and print receipts for in-warehouse purchases from the last two years in your Costco.com account. For an older purchase, the membership counter at your local warehouse can print a copy.",
    sections: [
      {
        heading: "Print a warehouse receipt from your Costco.com account",
        body: "Costco says your membership must be verified before you can view in-warehouse receipts online, and you can only see the purchase history of the membership linked to the account you are signed in to.",
        steps: [
          "Sign in to your Costco.com account.",
          "Select Orders & Returns, then the In-Warehouse tab under Orders & Purchases.",
          "To go further back, pick another six-month period in the Showing dropdown. Receipts go back up to two years.",
          "Find the purchase and select View Receipt.",
          "Select Print Receipt.",
        ],
      },
      {
        heading: "Costco receipts older than two years",
        body: "For a warehouse purchase more than two years old, Costco says to visit the membership counter of your local warehouse with your picture ID, your Costco membership number and the date of the purchase. Costco says it can print a copy for you there.",
      },
      {
        heading: "What your Costco purchase history does not show",
        body: "Costco says new warehouse purchases can take up to 24 hours to appear. Instacart orders, Food Court, Optical and Travel purchases are not in your online warehouse history, and gasoline is shown only for purchases on or after September 30, 2024. For those, Costco says to contact your local warehouse or Customer Service. Pharmacy purchases show as Universal on your transaction receipt, Costco says.",
      },
      {
        heading: "Receipts for Costco.com orders",
        body: "Costco says receipts for Costco.com orders placed in the last two years are online and ready to print. Select Orders & Returns, choose the date range, select View Order Details next to the order and then Print Invoice. If you cannot print it, or the order is more than two years old, Costco says to contact it and it can email a copy to the Bill To email address you used when placing the order.",
      },
      {
        heading: "Costco returns with or without a receipt",
        body: "Costco's return policy guarantees your satisfaction on every product it sells and refunds the purchase price, with exceptions. Warehouse purchases go back to the returns counter at any Costco warehouse. Costco.com orders can be returned at any warehouse or started through Costco.com. Costco says it helps to have the receipt or the original packaging, but it may not be necessary to process your return. Electronics such as televisions, major appliances, computers, tablets, cameras and cell phones must be returned within 90 days of the date you received them. Shop Cards, gift cards, tickets, precious metals and airline and live event items are non-refundable. Costco notes that limitations apply.",
      },
      {
        heading: "If you cannot get a copy from Costco",
        body: "If a purchase is missing from your history, Costco says to reach out to your local warehouse or contact Customer Service. If no copy can be had, your card or bank statement still shows the date, the amount and the warehouse.",
      },
    ],
    faqs: [
      {
        question: "Can I print a Costco receipt from the Costco app?",
        answer: "No. Costco's app FAQ says there are currently no receipt printing capabilities in the mobile app. You can see your purchases in the app under Orders & Purchases in the Membership section, and print receipts from your Costco.com account instead.",
      },
      {
        question: "How far back can I get a Costco receipt online?",
        answer: "Two years, for both in-warehouse receipts and Costco.com order receipts. For an older warehouse purchase, go to the membership counter. For an older Costco.com order, Costco says to contact it for an emailed copy.",
      },
    ],
    sources: [
      { title: "Costco: Can I get a duplicate receipt for my warehouse purchase?", url: "https://customerservice.costco.com/app/answers/answer_view/a_id/696/~/can-i-get-a-duplicate-receipt-for-my-warehouse-purchase", checked: "2026-12-05" },
      { title: "Costco: How do I view my receipts for in-warehouse purchases?", url: "https://customerservice.costco.com/app/answers/answer_view/a_id/10306/~/how-do-i-view-my-receipts-for-in-warehouse-purchases", checked: "2026-12-05" },
      { title: "Costco: How can I get a receipt for a Costco.com order?", url: "https://customerservice.costco.com/app/answers/answer_view/a_id/758/~/how-can-i-get-a-receipt-for-a-costco.com-order", checked: "2026-12-05" },
      { title: "Costco: What is Costco's return policy?", url: "https://customerservice.costco.com/app/answers/answer_view/a_id/1191/~/what-is-costcos-return-policy", checked: "2026-12-05" },
      { title: "Costco: How can I return an item purchased in a Costco Warehouse?", url: "https://customerservice.costco.com/app/answers/answer_view/a_id/712/~/how-can-i-return-an-item-purchased-in-a-costco-warehouse", checked: "2026-12-05" },
      { title: "Costco: Costco Mobile App - Shopping FAQs", url: "https://customerservice.costco.com/app/answers/answer_view/a_id/10298/~/costco-mobile-app---shopping-faqs", checked: "2026-12-05" },
    ],
  },
  "nike": {
    slug: "nike-return-policy",
    updated: "2026-12-05",
    title: "Nike Receipts: Order History, Member Pass and Returns",
    description: "Where Nike keeps your receipts in the Nike App and on nike.com, what Nike accepts as proof of purchase for a return, and how guests and gift recipients return.",
    h1: "Do Nike Members Need a Receipt to Make a Return?",
    lead: "Usually not. Nike tells members not to worry about saving a receipt: online orders, and store purchases made after scanning your Member Pass from the Nike App, sit in your order history, which Nike accepts as proof of purchase.",
    sections: [
      {
        heading: "Where your Nike receipts are kept",
        body: "Sign in on nike.com or open the Nike App and go to your order history. Nike says that if you scanned your Member Pass when you shopped in a Nike store, the store purchase should show there too, and that each order's barcode is in the same place. For online orders, Nike emails an Order Confirmation, then a second email when the products ship. Nike's US Terms of Sale cover nike.com, the Nike App and SNKRS.",
      },
      {
        heading: "Getting a copy of a Nike receipt",
        steps: [
          "Online or app order: keep the Order Confirmation email. Nike's terms say the final price with actual tax is recorded there and recommend you print or download it.",
          "Store purchase with your Member Pass scanned: open the order in your order history.",
          "Store purchase without the pass: the printed receipt is the record, and Nike's terms recommend you save it.",
          "Nike's help pages do not say whether a store can reprint a lost receipt, so ask the store where you paid or Nike's customer service.",
        ],
      },
      {
        heading: "What Nike accepts as proof of purchase",
        body: "Nike's return policy says proof of purchase is required. In a Nike store, Nike says that can be your order number, the order barcode from your order history, or the original store receipt. To return an online order at a store, bring the items, your original form of payment, and the order barcode or order number. Nike Clearance stores do not accept returns of any kind.",
      },
      {
        heading: "Nike's return window, ID and refunds",
        body: "Nike gives 60 days from an online order's delivery or a store purchase, with exceptions: SNKRS Reserve orders, gift cards and Custom Jersey By You soccer jerseys cannot be returned, and Apple Watch accessories have 14 days. Nike says it may require and electronically capture information from a valid state or government ID for all returns and exchanges, and may limit returns with or without receipts. Refunds go to the original form of payment. Returns are free for Nike Members; guests who ship a return print a label and pay the shipping.",
      },
      {
        heading: "Gifts and Nike items bought elsewhere",
        body: "For a gift, Nike says to take the item and the proof of purchase to a Nike store, other than a Clearance store, within 60 days, for a refund on a Nike gift card. Nike items bought at another retailer go back to that retailer.",
      },
      {
        heading: "If no record turns up",
        body: "If the purchase is not in your order history and the receipt is gone, your card or bank statement still shows the date, the amount and where you paid.",
      },
    ],
    faqs: [
      {
        question: "Can I ship back something I bought in a Nike store?",
        answer: "Yes, if it is in your order history because you scanned your Member Pass. Nike says to open the order, select Start a Return or Exchange and follow the prompts, though a refund comes faster if you return at a Nike store.",
      },
      {
        question: "Does Nike ask for ID on returns?",
        answer: "It can. Nike's return policy reserves the right to require and electronically capture information from a valid state or government ID for all returns and exchanges.",
      },
    ],
    sources: [
      { title: "Nike: What Is Nike's Return Policy?", url: "https://www.nike.com/help/a/returns-policy", checked: "2026-12-05" },
      { title: "Nike: How Do I Return or Exchange My Nike Order?", url: "https://www.nike.com/help/a/how-to-return", checked: "2026-12-05" },
      { title: "Nike: How Do I Return My Online Order to a Nike Store?", url: "https://www.nike.com/help/a/store-return", checked: "2026-12-05" },
      { title: "Nike: What Is Nike Membership?", url: "https://www.nike.com/help/a/member-benefits", checked: "2026-12-05" },
      { title: "Nike: Terms of Sale (United States)", url: "https://agreementservice.svs.nike.com/us/en_us/rest/agreement?agreementType=termsOfSale&country=US&language=en&requestType=redirect&uxId=com.nike.commerce.nikedotcom.web", checked: "2026-12-05" },
    ],
  },
  "gucci": {
    slug: "gucci-lost-receipt",
    updated: "2026-12-05",
    title: "Gucci Receipts: Online Invoices, Store Proof and Returns",
    description: "Where a Gucci purchase record is kept: My Orders and the digital invoice for online orders, proof of purchase for store buys, and Gucci's US return rules.",
    h1: "Gucci Receipts and Proof of Purchase: What Gucci Says",
    lead: "For a Gucci.com order, the record is in your MY GUCCI account and the digital invoice in your shipment confirmation email. For a store purchase, Gucci asks for a valid proof of purchase, and its FAQ does not describe a way to reissue a lost store receipt.",
    sections: [
      {
        heading: "Gucci.com orders: My Orders and the digital invoice",
        body: "Gucci says that with a Gucci.com account you can see all order information within your account, under My Orders. The digital invoice comes in your shipment confirmation email. Keep that email: Gucci asks for a printed copy of the digital invoice when you return an online order in a store. If you paid with Amazon Pay, Gucci says the order does not appear under Your Orders on your Amazon account.",
      },
      {
        heading: "Store purchases: keep the proof of purchase",
        body: "Gucci's FAQ says merchandise bought in a store must come back with a valid proof of purchase, and that items bought at a Gucci store, a Gucci outlet or another retailer can only be returned to the store where they were bought. The FAQ does not say whether a boutique can look up or reissue a lost receipt, so ask the store where you paid or a Gucci Client Advisor, by phone at 1.877.482.2430 or by live chat.",
      },
      {
        heading: "Returning a Gucci.com order",
        body: "Gucci gives 30 days from delivery. Items must be in original condition with original tags attached, and beauty products only unopened within 10 days. Made to Order, DIY, personalized and lingerie items are final sale.",
        steps: [
          "Select Return Item(s) under My Orders in your MY GUCCI account, or select Return in your delivery confirmation email.",
          "Choose the items. Gucci emails a confirmation with a prepaid shipping label and a QR code.",
          "Pack the items in the original packaging and send them with the label. Gucci says returns sent this way are complimentary.",
          "To return in a store instead, go to a Gucci store in the United States, not an outlet or a department store such as Nordstrom or Saks Fifth Avenue, and bring the printed digital invoice.",
        ],
      },
      {
        heading: "Refunds and in-store purchases",
        body: "For store purchases, Gucci says merchandise must be unworn, in its original packaging with tags attached, and come with a valid proof of purchase. Refunds are issued in the same form as the original payment, and outlet locations only accept exchanges. Personalized, made to measure and made to order products, and fragrance and beauty products, are not accepted for refund or exchange. For online returns, Gucci says it processes them within 10 business days of reaching the warehouse, that funds can take up to 10 to 15 business days to appear, and that original shipping charges are not refunded.",
      },
      {
        heading: "Bought abroad, or a watch to repair",
        body: "Gucci says purchases made in another country cannot be returned or refunded, but can be exchanged with proof of purchase. For a timepiece repair, Gucci asks for the warranty card and the original sales receipt.",
      },
      {
        heading: "If you cannot find the receipt",
        body: "Your card or bank statement still shows the date, the store and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "Can I return a Gucci item bought at Nordstrom or Saks to a Gucci store?",
        answer: "Gucci's FAQ says items bought at another retailer or distributor may only be returned to the store of the original purchase, so the return goes back to the store where you bought it.",
      },
      {
        question: "What do I bring to return a Gucci.com order in a store?",
        answer: "The item in its original packaging and a printed copy of the digital invoice from your shipment confirmation email. Gucci outlet stores do not take these returns.",
      },
    ],
    sources: [
      { title: "Gucci: Frequently Asked Questions (United States)", url: "https://www.gucci.com/us/en/st/faq", checked: "2026-12-05" },
    ],
  },
  "instacart": {
    slug: "instacart-receipt-copy",
    updated: "2026-12-05",
    title: "Instacart Receipt: Where to Find It in Your Orders",
    description: "Where Instacart keeps your receipt in the app and on the website, why it differs from checkout, PDF exports for Business accounts and how to report a problem.",
    h1: "How to Find and Read an Instacart Receipt",
    lead: "Instacart keeps the receipt for each order in your account under Orders, and says it emails you a delivery receipt when the order is complete. The final receipt can differ from the estimated total at checkout.",
    sections: [
      {
        heading: "Open the receipt in the app or on the website",
        body: "Instacart says taxes are included in the order total on the delivery receipt it emails you when your order is complete.",
        steps: [
          "In the app, tap the Account icon, then Orders, then the order you want.",
          "Tap your delivery address and payment information, then tap Receipt.",
          "On the website, click Your orders, click the order, then click Receipt on the left of the screen.",
        ],
      },
      {
        heading: "Why the receipt total differs from checkout",
        body: "Instacart says your final receipt may differ from the estimated total. Not Charged next to an item means the shopper refunded it before checkout, so you were never billed. The Charges section at the bottom lists the Original Charge, any Additional Charge for items you added, any Adjustment Charge when an item cost more than estimated (such as a heavier weighted item), any Refund for order issue, and the Total Charged. Tips added or changed after delivery may appear as a separate charge on your card statement.",
      },
      {
        heading: "PDF receipts for Instacart Business accounts",
        body: "For Instacart Business accounts, Instacart says you can export your order receipt history to a PDF and CSVs. Admins can export their team's receipts from the Dashboard and download them from a link sent by email. Instacart's receipt article for personal accounts does not mention a download or print option.",
      },
      {
        heading: "Report a problem or ask for a refund",
        body: "Instacart says you can report missing, incorrect, damaged or late items within three days of pickup or delivery. It may refund or credit up to the amount you paid for an item. Refunds for PayPal and Klarna go back to those accounts, and only Instacart, not the retailer, can refund EBT SNAP purchases.",
        steps: [
          "In the app, tap the Account icon, then Orders, then Get help on the order.",
          "On the website, go to Your orders and click Report a problem on the order.",
          "Choose the issue and the items, then select your preferred resolution. Instacart says it emails a confirmation of any credit or refund.",
        ],
      },
      {
        heading: "Returning an item to the store",
        body: "Instacart says returns follow each store's own policy, and some retailers do not accept Instacart returns. For an in-store return, show your digital Instacart receipt from Your orders, return within the store's window, pay with the same card as the original order, and bring government-issued ID if the store requires it. Instacart says fresh produce, deli items and beverages cannot be returned in store; for those, contact Instacart Customer Experience. Service fees are generally not refundable.",
      },
      {
        heading: "If you cannot get a copy",
        body: "If you cannot open the order in your account, your card or bank statement still shows the date, the amount and that the charge came from Instacart.",
      },
    ],
    faqs: [
      {
        question: "Why is my Instacart refund not on my bank statement?",
        answer: "Instacart says a refund requested within 24 hours of receiving your order may be a same-day refund, which changes the original charge instead of appearing as a separate line. It says most refunds appear within 5 to 10 business days, depending on your bank.",
      },
      {
        question: "Can I download or print an Instacart receipt as a PDF?",
        answer: "Instacart's help describes PDF and CSV exports of receipt history for Instacart Business accounts. For a personal account, its receipt article says to open the receipt from the order and does not describe a download or print button.",
      },
    ],
    sources: [
      { title: "Instacart: View receipts and charges", url: "https://www.instacart.com/help/section/866017999/3572973670", checked: "2026-12-05" },
      { title: "Instacart: Report a problem with your order", url: "https://www.instacart.com/help/section/3252458959/3279632311", checked: "2026-12-05" },
      { title: "Instacart: Retailer return policies", url: "https://www.instacart.com/help/section/3252458959/4243249874", checked: "2026-12-05" },
      { title: "Instacart: Manage business orders", url: "https://www.instacart.com/help/section/3375565582/3216676979", checked: "2026-12-05" },
      { title: "Instacart: Instacart fees and taxes", url: "https://www.instacart.com/help/section/866017999/1008673002", checked: "2026-12-05" },
    ],
  },
  "popeyes": {
    slug: "popeyes-refund-policy",
    updated: "2026-12-05",
    title: "Popeyes Receipt: Rewards Points, Refunds and DoorDash Orders",
    description: "What Popeyes' own terms say about receipts and refunds: claiming Rewards points with a restaurant receipt, app order refunds, and DoorDash order receipts.",
    h1: "Popeyes Receipts and Refunds: What Popeyes Says",
    lead: "Popeyes' published pages describe no way to look up or reprint a receipt. Its Rewards terms say a restaurant receipt is needed to claim points you did not scan for, and that lost receipts cannot be replaced.",
    sections: [
      {
        heading: "Keep the paper receipt from a restaurant visit",
        body: "Popeyes' Rewards terms say you earn points in a restaurant by scanning the QR code in the Popeyes app or by paying with a credit card linked to your account. If you forget to scan, Popeyes says you can claim the points on the Claim Points page of its website within 48 hours of the purchase. You need an account and a valid receipt, only one receipt per day is eligible, and Popeyes says lost, stolen or misplaced receipts cannot be replaced.",
      },
      {
        heading: "Points that did not post",
        body: "Popeyes says points are added to your account within 48 hours of an eligible purchase. If they have not appeared after 48 hours, the terms say to go to the Popeyes support page, and that requests for missing points must be received within 60 days of the transaction.",
      },
      {
        heading: "App and website orders: what the terms say about refunds",
        body: "Popeyes app and website orders are covered by its Mobile Order and Payment Terms, a contract with Restaurant Brands International and its companies, including Popeyes. The terms say an order cannot be canceled once confirmed, and an order that is not picked up at the selected time is discarded without a refund. If an order cannot be delivered to your address, the terms say it is cancelled and refunded. Otherwise, any refund is decided case by case at the company's sole discretion. If you are unhappy with the food or service, the terms say to contact the Popeyes restaurant that fulfilled your order directly.",
      },
      {
        heading: "Delivery ordered in the Popeyes app",
        body: "Popeyes says delivery through its app and website is powered by third-party delivery providers and that prices are higher than in the restaurant. Its delivery terms list a delivery fee, a service fee based on distance and, in some places, a geographical fee.",
      },
      {
        heading: "Popeyes ordered through DoorDash",
        body: "For Popeyes ordered in the DoorDash app or website, DoorDash keeps the receipt with the order and handles problem reports.",
        steps: [
          "In the DoorDash app, go to the Orders tab, select the order and press Receipt in the Order Details section.",
          "On the DoorDash website, select Orders, select the order, click View Receipt, then Download Receipt.",
          "For a missing or incorrect item, select the order, tap Help and choose Missing or incorrect items. DoorDash says it may offer a credit, refund or redelivery.",
        ],
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase. For an app order, Popeyes' terms say the total may be charged in more than one transaction, so look for every charge from that order.",
      },
    ],
    faqs: [
      {
        question: "What is the Popeyes refund policy?",
        answer: "For app and website orders, Popeyes' Mobile Order and Payment Terms say charges for completed orders may not be cancelled, returned or refunded, and that refund requests are decided case by case at the company's sole discretion.",
      },
      {
        question: "Can I get Popeyes Rewards points without the receipt?",
        answer: "Points post automatically when you scan the app's QR code or pay with a card linked to your account. If you did neither, Popeyes says a valid receipt is required to claim the points, and lost receipts cannot be replaced.",
      },
      {
        question: "Do Uber Eats orders earn Popeyes Rewards points?",
        answer: "Yes. Popeyes' Rewards terms list orders placed through Uber Eats, for signed-in members, as eligible for points.",
      },
    ],
    sources: [
      { title: "Popeyes: Rewards Terms", url: "https://www.popeyes.com/rewards-terms/", checked: "2026-12-05" },
      { title: "Popeyes: Mobile Order and Payment Terms", url: "https://www.popeyes.com/mobile-order-and-payment-terms/", checked: "2026-12-05" },
      { title: "Popeyes: Delivery Terms", url: "https://www.popeyes.com/delivery-terms/", checked: "2026-12-05" },
      { title: "DoorDash: How do I receive a receipt for my order?", url: "https://help.doordash.com/en-us/consumers/article/how-do-i-receive-a-receipt-for-my-order", checked: "2026-12-05" },
      { title: "DoorDash: How can I report a missing or incorrect item from my order?", url: "https://help.doordash.com/en-us/consumers/article/my-order-was-missing-an-item-incorrect-order", checked: "2026-12-05" },
    ],
  },
  "ikea": {
    slug: "ikea-receipt-copy",
    updated: "2026-12-05",
    title: "IKEA Receipts: Family Purchase History and Lost Receipts",
    description: "Where IKEA keeps receipts: IKEA Family purchase history, the app and online orders. How IKEA finds a lost receipt by card, and its receipt and ID return rules.",
    h1: "How to Find a Lost IKEA Receipt",
    lead: "IKEA says that if you used your IKEA Family card at checkout, a copy of your receipt is in your Family account under your purchase history. If you are not a member and paid by card, IKEA says to contact its US Customer Support Center for help locating a copy.",
    sections: [
      {
        heading: "IKEA Family members: look in your purchase history",
        body: "IKEA's FAQ says a copy of your receipt and previous purchases can be found in your Family account under your purchase history, if an IKEA Family card was used at checkout. IKEA's Family page says you can use your Family card in the IKEA app to make purchases and check your receipt history.",
      },
      {
        heading: "Paid by card without IKEA Family: call the Customer Support Center",
        body: "In its answer on warranty claims, IKEA's FAQ says it may be able to locate a copy of a receipt from four details, usually found on a bank statement. Its FAQ does not describe a lookup for purchases paid in cash.",
        steps: [
          "Find the last 4 digits of the card you used.",
          "Note the store location and the approximate date of purchase.",
          "Find the exact amount of the transaction on your bank or card statement.",
          "Call the IKEA US Customer Support Center at 1-888-888-4532.",
        ],
      },
      {
        heading: "Online orders: My orders and the order confirmation",
        body: "IKEA says you can check an order online with your order number and the email or phone number you used. If you were logged in to IKEA Family when you ordered, you can also see all your previous orders. IKEA says its order tools show order details and let you download the receipt for store orders. IKEA's exchange and warranty rules accept the online order confirmation in place of a receipt.",
      },
      {
        heading: "IKEA returns need a receipt and photo ID",
        body: "IKEA's return policy gives 365 days for new and unopened products and 180 days for opened products, each with proof of purchase. It says you must have your receipt and a valid government-issued photo ID to return or exchange. Refunds go to the form of payment you used, and only the net price shown on the receipt is refunded. For an exchange, IKEA says to bring the item, photo ID, the receipt or online order confirmation, and the card you used. Returns are not accepted at IKEA Planning Studio or Pick Up Point locations.",
      },
      {
        heading: "Other times IKEA asks for the receipt",
        body: "IKEA says warranty claims must come with a proof of purchase, either the receipt or the order confirmation. A receipt is also required to claim an item you left behind at checkout. IKEA's FAQ notes that its full return policy is printed on the back of its receipts.",
      },
      {
        heading: "If you cannot get a copy",
        body: "If IKEA cannot find the purchase, your card or bank statement still shows the date, the store and the amount.",
      },
    ],
    faqs: [
      {
        question: "Can IKEA look up a receipt with my credit card?",
        answer: "IKEA's FAQ says it may be able to locate a copy using the last 4 digits of the card, the store location, an approximate date and the exact amount. It says to contact the US Customer Support Center at 1-888-888-4532 with those details.",
      },
      {
        question: "Can I return something to IKEA without a receipt?",
        answer: "IKEA's return policy says you must have your receipt and a valid government-issued photo ID to return or exchange a product. It says situations outside the policy are handled case by case, with an inspection of the item at your local store.",
      },
    ],
    sources: [
      { title: "IKEA: Customer service FAQ", url: "https://www.ikea.com/us/en/customer-service/faq/", checked: "2026-12-05" },
      { title: "IKEA: Return policy", url: "https://www.ikea.com/us/en/customer-service/returns-claims/", checked: "2026-12-05" },
      { title: "IKEA: How to return or exchange", url: "https://www.ikea.com/us/en/customer-service/returns-claims/return-policy/", checked: "2026-12-05" },
      { title: "IKEA: Track and manage your order", url: "https://www.ikea.com/us/en/customer-service/track-manage-order/", checked: "2026-12-05" },
      { title: "IKEA: IKEA Family", url: "https://www.ikea.com/us/en/ikea-family/", checked: "2026-12-05" },
    ],
  },
  "macy-s": {
    slug: "macy-s-lost-receipt",
    updated: "2026-12-05",
    title: "Macy's Receipts: eReceipts, Purchase History and Lookups",
    description: "Where Macy's keeps receipts: eReceipts, Purchase History for store purchases on a saved card, and online orders. How lookups and no-receipt returns work.",
    h1: "How to Get a Copy of a Macy's Receipt",
    lead: "Macy's says receipt information can usually be retrieved for up to two years after purchase, and that a store colleague or Customer Care may be able to locate it. If your card is saved to your Macy's Wallet, eligible store purchases also appear in your Purchase History online.",
    sections: [
      {
        heading: "eReceipts by email",
        body: "Macy's offers receipts by email, on paper, or both, and says eReceipts are available for most in-store purchases. Some transactions or payment types may not qualify. Only one email address can be linked to eReceipts at a time.",
        steps: [
          "On a computer, select the menu in the top-right corner and choose Profile.",
          "Select Preferences, then Notifications.",
          "Under In Store Receipts, select Edit and choose email, paper or both.",
        ],
      },
      {
        heading: "Store purchases in your Purchase History",
        body: "Macy's says you can view eligible in-store purchases online by saving your credit card to your Macy's Wallet. Purchases made with that card show back to October 12, 2018. Macy's notes that Purchase History is a summary, and the store receipt shows the full transaction details. Most furniture and mattress purchases, and orders placed in store for shipment by a colleague, do not appear.",
        steps: [
          "Sign in and save the card you paid with to your Macy's Wallet.",
          "Open the menu and choose Order History. On a phone, go to My Account, then Order History.",
          "Select See Store Purchases.",
        ],
      },
      {
        heading: "Ask Macy's to find a lost receipt",
        body: "Macy's says a store colleague or Customer Care may be able to locate a purchase using your account number, a return label or a gift registry number. For returns without a receipt, Macy's also lists the credit card used, your order number or email confirmation, and the packing slip or shipping label. For missing or replacement eReceipts, Macy's Customer Care number is 1-866-593-2543 (TTY: 711).",
      },
      {
        heading: "Online orders and orders placed in a store",
        body: "Macy's says you can view an online order by signing in, or with your order number and the email or phone number you used. A shipping confirmation email is sent when the order ships. For an order placed in a store, Macy's says to have your receipt ready and contact that store, or call 1-800-289-6229 (TTY: 711).",
      },
      {
        heading: "Macy's returns with and without a receipt",
        body: "Macy's says most items can be returned within 30 days of delivery or purchase, and that an eReceipt or a paper receipt can be used. Store purchases go back to a Macy's store. Online orders can be returned in store or by mail, and mail returns cost non-members of Star Rewards $9.99 plus tax. With proof of purchase, the refund goes to your original form of payment. For registry gifts, a gift receipt or registry number gets you store credit. If your receipt cannot be found, Macy's says a store credit may be issued for the item's lowest selling price within the last 180 days.",
      },
      {
        heading: "If no copy can be found",
        body: "Your card or bank statement still shows the date, the store and the amount of the purchase.",
      },
    ],
    faqs: [
      {
        question: "Can Macy's look up a receipt with my credit card?",
        answer: "Macy's return page lists the credit card used among the details a store may use to look up a purchase without a receipt. If you save that card to your Macy's Wallet, Macy's says eligible store purchases made with it appear in your Purchase History.",
      },
      {
        question: "How far back can Macy's find a purchase?",
        answer: "Macy's says receipt information can usually be retrieved for up to two years after purchase. Purchase History shows store purchases on a saved card back to October 12, 2018.",
      },
    ],
    sources: [
      { title: "Macy's: Does Macy's offer eReceipts?", url: "https://www.macys.com/customer-service/articles/does-macys-have-ereceipts", checked: "2026-12-05" },
      { title: "Macy's: How can I view my in-store purchases online?", url: "https://www.macys.com/customer-service/articles/how-can-i-view-my-in-store-purchases-online", checked: "2026-12-05" },
      { title: "Macy's: How do I return an item?", url: "https://www.macys.com/customer-service/articles/need-to-make-a-return-its-easy", checked: "2026-12-05" },
      { title: "Macy's: Return Policy", url: "https://www.macys.com/customer-service/articles/what-is-macys-return-policy/", checked: "2026-12-05" },
      { title: "Macy's: How can I view and track my order?", url: "https://www.macys.com/customer-service/articles/how-can-i-track-my-order", checked: "2026-12-05" },
    ],
  },
  "netflix": {
    slug: "netflix-receipt-copy",
    updated: "2026-12-05",
    title: "Netflix Receipt: Payment History and Printable Invoices",
    description: "Where Netflix keeps receipts in the US: Payment History in your account, a printable invoice for each charge, the one-year limit, sales tax and odd charges.",
    h1: "Netflix Receipts and Invoices: Where to Find and Print Them",
    lead: "If you pay Netflix directly, your charges from the last year are on the Payment History page of your Netflix account, and each one opens a printable invoice. Netflix shows only one year of billing history.",
    sections: [
      {
        heading: "Paid Netflix directly: open Payment History",
        body: "This guide covers Netflix accounts in the United States. Netflix says that if you pay it directly, you can view your billing history and print an invoice from your Payment History page.",
        steps: [
          "Sign in to Netflix and go to Payment History in your account.",
          "Find the charge in the list of past charges.",
          "Select View next to the payment. Netflix says this opens a printable invoice page that includes any applicable taxes.",
        ],
      },
      {
        heading: "Print one invoice or a full year of charges",
        body: "The invoice page that opens from View is printable. Netflix says you can also print the Payment History page itself to print all charges from the last year.",
      },
      {
        heading: "Older than a year, or billed by another company",
        body: "Netflix says it only shows 1 year of billing history. For billing information older than that, it says to contact your financial institution. If you pay for Netflix through a third party, such as your phone, TV or internet provider, or Netflix comes in a package, Netflix says to sign in to your account with that provider to view your billing history.",
      },
      {
        heading: "Sales tax, tax IDs and business expenses",
        body: "Netflix says its advertised price does not include sales tax, and that any sales tax is listed separately on your monthly invoice. It says tax is determined by your billing zip code. Netflix says it does not collect a personal tax ID at sign-up, so none appears on the invoice. It also says Netflix is for personal use and cannot be claimed as a business expense, as stated in its Terms of Use. To submit tax exemption information, Netflix says US residents should contact it.",
      },
      {
        heading: "A Netflix charge you did not expect",
        body: "If you never signed up, or think someone is using your payment details for a Netflix account, Netflix says to contact it immediately. If an expired card is still charged, Netflix says your bank may have updated the card number, and you can update payment information from your Account page. Netflix says a higher-priced plan or an extra member slot can cause two charges in one month. If you are charged after canceling, Netflix says you or someone using your account may have restarted it, and suggests canceling again and changing your password. The Netflix billing pages used for this guide do not set out a refund policy.",
      },
      {
        heading: "If you cannot get a copy",
        body: "For charges older than a year, Netflix itself points you to your financial institution. Your card or bank statement shows the date, the merchant and the amount of each charge.",
      },
    ],
    faqs: [
      {
        question: "How far back does Netflix billing history go?",
        answer: "One year. Netflix says it only shows 1 year of billing history, and that for anything older you should contact your financial institution.",
      },
      {
        question: "Why can't I find Payment History for my Netflix plan?",
        answer: "If Netflix is billed by your phone, TV or internet provider, or is part of a package, Netflix says you need to sign in to your account with that provider to see your billing history.",
      },
      {
        question: "Can I claim a Netflix invoice as a business expense?",
        answer: "Netflix says Netflix is for personal use and cannot be claimed as a business expense, as stated in its Terms of Use. It also says no personal tax ID is listed on the invoice.",
      },
    ],
    sources: [
      { title: "Netflix Help Center: How to see Netflix payment history and invoices", url: "https://help.netflix.com/en/node/23551/us", checked: "2026-12-05" },
      { title: "Netflix Help Center: Taxes on your Netflix membership", url: "https://help.netflix.com/en/node/50068/us", checked: "2026-12-05" },
      { title: "Netflix Help Center: Unrecognized or unauthorized charges from Netflix", url: "https://help.netflix.com/en/node/1019/us", checked: "2026-12-05" },
      { title: "Netflix Help Center: Charged twice by Netflix", url: "https://help.netflix.com/en/node/124410/us", checked: "2026-12-05" },
      { title: "Netflix Help Center: Charged after canceling Netflix", url: "https://help.netflix.com/en/node/124418/us", checked: "2026-12-05" },
    ],
  },
  "hilton": {
    slug: "hilton-lost-receipt",
    updated: "2026-12-05",
    title: "Hilton Receipt Copy: Folios in Your Honors Account",
    description: "How to get a copy of a Hilton, Hampton or Hilton Garden Inn receipt or folio: Your Stays online, Stay history in the app, the 12-month limit, and the hotel.",
    h1: "Hilton Stay Receipts: How to Get a Copy of Your Folio",
    lead: "Hilton says the receipt or folio for a past stay of up to 12 months is in your Hilton Honors account, on the website or in the Hilton Honors app. If it is not there, or you are not a Hilton Honors member, Hilton says to contact the hotel directly.",
    sections: [
      {
        heading: "On the Hilton website: Your Stays, then View Receipt",
        body: "Hilton's Help Center gives these steps for a past stay of up to 12 months.",
        steps: [
          "Log in to your Hilton Honors account.",
          "Select Your Stays in the top right corner.",
          "In the filters on the left, check Previous stays and select Apply Filters.",
          "Select View Receipt for the stay.",
        ],
      },
      {
        heading: "In the Hilton Honors app: Stay history",
        steps: [
          "Select Account from the bottom menu bar.",
          "Select Account from the top menu bar.",
          "Select Stay history.",
          "Select View receipt for the stay.",
        ],
      },
      {
        heading: "Receipt not online, or changed after check-out: ask the hotel",
        body: "Hilton says online receipts are available from most hotels in North America, and where available they can be accessed for 12 months from the check-out date. For a receipt that is not in your account, or if you are not a Hilton Honors member, Hilton says to contact the hotel. If the hotel adjusts a charge after you check out, Hilton says the change does not appear on the online receipt, and to call the hotel. Hampton by Hilton and Hilton Garden Inn are Hilton brands; Hilton's receipt help gives no separate process for them.",
      },
      {
        heading: "Stay missing from your account, or booked on another site",
        body: "Hilton says a past stay can take up to 5 business days after check-out to appear for hotels in North America, and up to 2 weeks for hotels elsewhere. After that, you can submit a Missing Stay Request once logged in, within 6 months of the stay. Hilton says only reservations made through its own channels, including the hotel directly, can be linked. If you booked through a third-party website such as Expedia, Priceline or Booking.com, Hilton says to contact that site to confirm, modify or cancel and says these bookings earn no Hilton Honors points or stay credit.",
      },
      {
        heading: "Cancellations and refunds go through the hotel",
        body: "Hilton says cancellation policies vary by rate, dates and hotel, and that a cancellation confirmation is sent to your email. If you paid a deposit in advance, Hilton says the hotel that collected it processes the refund, that refunds can take up to 30 days, and that timing varies by hotel. For the most accurate refund information, Hilton says to contact the hotel directly.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the hotel and the amount charged.",
      },
    ],
    faqs: [
      {
        question: "Can I get a Hilton receipt without a Hilton Honors account?",
        answer: "Hilton's receipt help says that if you are not a Hilton Honors member, you should contact the hotel directly. It does not describe an online receipt lookup for non-members.",
      },
      {
        question: "How long are Hilton receipts available online?",
        answer: "Hilton says online receipts, where available, can be accessed for 12 months from the check-out date. For anything older or missing, it says to contact the hotel.",
      },
      {
        question: "Why does my Hilton folio show a daily food and beverage credit?",
        answer: "Hilton offers a Daily F&B Credit to Gold, Diamond and Diamond Reserve members at participating hotels, including Hilton Garden Inn in the United States. Hilton says it is applied automatically and appears as one line item per day on the hotel bill or folio, deducted from the total stay cost.",
      },
    ],
    sources: [
      { title: "Hilton Help Center: How to get a copy of your stay receipt", url: "https://www.hilton.com/en/help-center/reservations/how-to-get-a-copy-of-your-stay-receipt/", checked: "2026-12-05" },
      { title: "Hilton Honors: Support FAQ", url: "https://www.hilton.com/en/hilton-honors/support-faq/", checked: "2026-12-05" },
      { title: "Hilton Help Center: How to add a Hilton Honors number to a stay", url: "https://www.hilton.com/en/help-center/reservations/add-account-number-to-reservation/", checked: "2026-12-05" },
      { title: "Hilton Help Center: Booking a Hilton property through a third-party website", url: "https://www.hilton.com/en/help-center/reservations/can-i-book-through-a-third-party-site/", checked: "2026-12-05" },
      { title: "Hilton Help Center: How to cancel your reservation", url: "https://www.hilton.com/en/help-center/reservations/how-to-cancel-your-reservation/", checked: "2026-12-05" },
    ],
  },
  airbnb: {
    slug: "airbnb-lost-receipt",
    updated: "2026-12-05",
    title: "Airbnb Receipts: Find, Print or Email a Trip Receipt",
    description: "Where Airbnb keeps guest receipts, how to get one from Trips or the Payments page, what a receipt can't change, VAT invoices, and how cancellation refunds work.",
    h1: "Airbnb Receipts: Where Guests Find Them and How Refunds Work",
    lead: "Airbnb keeps the receipt for each reservation in your Trips. Airbnb says you can download, print or email it from a computer, a mobile browser or the Airbnb app.",
    sections: [
      {
        heading: "Get a receipt from Trips",
        body: "Airbnb gives these steps for a completed reservation. The app and mobile browser use the same path: Trips, then Your stay, then Get receipt.",
        steps: [
          "Click Menu, then click Trips.",
          "Select the reservation you want a receipt for.",
          "Click Your stay.",
          "Under Payment info, click Get receipt.",
        ],
      },
      {
        heading: "Find a past payment on the Payments page",
        body: "Airbnb says this page shows payments you have made for reservations since 2018. For payments made before 2018, Airbnb says to contact Airbnb Community Support.",
        steps: [
          "Click Menu, then Account settings, then Payments.",
          "Under Your payments, click Manage payments.",
          "Under Completed, click a payment to open its receipt.",
        ],
      },
      {
        heading: "What an Airbnb receipt can't change",
        body: "Airbnb says the receipt created when you pay is final and can't be changed. Adding guest names or business travel information after payment does not update it. The currency is the one you paid in, and the language is the one set in your account when the receipt was created. Airbnb issues a new receipt whenever a payment or refund is made, for example when a date change raises or lowers the price. A change that does not affect the price does not create a new receipt.",
      },
      {
        heading: "VAT invoices",
        body: "Airbnb says it provides a VAT invoice whenever VAT is charged on its service fees, and that VAT invoices may not be available in every country. Where there is no invoice, it points you to your reservation receipt, which shows the VAT charged. As a guest, you will find the VAT invoice link in your email receipt, under the Airbnb service fee, or through Get receipt in Trips. Airbnb says it can't change a VAT invoice once it has been issued.",
      },
      {
        heading: "Cancellations and refunds",
        body: "Airbnb says the host sets the cancellation policy for a home. You can see it on the listing page, when you confirm and pay, and in your confirmation email. Stays of fewer than 28 nights include a 24-hour cancellation period: you can cancel for a full refund, including taxes, within 24 hours of the reservation being confirmed, as long as it was confirmed at least 7 days before check-in. If you start the cancellation from Trips, Airbnb shows what you will be refunded before you confirm. Airbnb says it processes refunds right away and your bank controls how soon the money posts. If the host cancels, Airbnb says you get a full refund whatever the policy.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date and amount of each Airbnb charge.",
      },
    ],
    faqs: [
      {
        question: "Can I add my company name to an Airbnb receipt after booking?",
        answer: "Airbnb says a receipt that has already been generated won't update with information you add after paying, and it lists adding business travel information as one such change.",
      },
      {
        question: "How far back can I find Airbnb receipts?",
        answer: "Airbnb says the Payments page shows payments for reservations since 2018. For anything older, it says to contact Airbnb Community Support.",
      },
      {
        question: "Will I get a new receipt if I change my dates?",
        answer: "Only if the price changes. Airbnb says a new receipt is issued when you pay the extra cost or receive a refund for a lower one, and not when the change leaves the price the same.",
      },
    ],
    sources: [
      { title: "Airbnb: Finding receipts from past trips", url: "https://www.airbnb.com/help/article/2491", checked: "2026-12-05" },
      { title: "Airbnb: Where guests can find their payments", url: "https://www.airbnb.com/help/article/3159", checked: "2026-12-05" },
      { title: "Airbnb: Managing your reservation receipt", url: "https://www.airbnb.com/help/article/3799", checked: "2026-12-05" },
      { title: "Airbnb: Locating your VAT invoice", url: "https://www.airbnb.com/help/article/438", checked: "2026-12-05" },
      { title: "Airbnb: Understanding home cancellation policies as a guest", url: "https://www.airbnb.com/help/article/4052", checked: "2026-12-05" },
    ],
  },
  "hyatt": {
    slug: "hyatt-receipt-copy",
    updated: "2026-12-05",
    title: "Hyatt Hotel Bill: Retrieve a Folio From a Past Stay",
    description: "How to get a copy of a Hyatt hotel bill: the Retrieve Hotel Bill form, folios in the World of Hyatt app, and what Hyatt says about deposits and cancellations.",
    h1: "How to Get a Copy of Your Hyatt Hotel Bill",
    lead: "Hyatt has a Retrieve Hotel Bill form on hyatt.com that finds the bill for a past stay from your name, the hotel, your dates and how you paid. Hyatt's World of Hyatt app also lists viewing and downloading the folio from previous stays among its features.",
    sections: [
      {
        heading: "Use Hyatt's Retrieve Hotel Bill form",
        body: "The form is on hyatt.com under Contact Hyatt. Hyatt says you can sign in to review past hotel bills more easily, but the form also takes your details without signing in.",
        steps: [
          "Enter your first name and last name as they were on the stay.",
          "Find your hotel, then enter the check-in and checkout dates.",
          "Under Payment Method, choose Credit Card and enter the last 4 digits of the card, or choose Cash Or Check.",
          "Confirm that you are the registered guest or someone authorized by whoever is responsible for the charges, then select Retrieve Hotel Bill.",
        ],
      },
      {
        heading: "Your folio in the World of Hyatt app",
        body: "Hyatt Corporation's app listings on the App Store and Google Play name View and download folio from previous stays as a feature. The listings also say you can see your room charges in real time and use express checkout, so you can check the bill before you leave. The listings do not say how far back previous stays go.",
      },
      {
        heading: "Deposits and charges before you arrive",
        body: "Hyatt says that in some cases a deposit is charged before you arrive, and that guarantee policies vary by hotel. The cancellation and deposit policy for your rate is shown when you book. Keep the confirmation: Hyatt says the policies for your reservation are also given in online, email, written and faxed confirmations.",
      },
      {
        heading: "Cancellations and refunds",
        body: "Hyatt says you can cancel or change a reservation online with your first name, last name and the confirmation number or credit card number, though some reservations may not be retrievable online. Whether you get a refund or pay a fee depends on the hotel and the rate you confirmed, since Hyatt says cancellation and deposit policies vary by both. If you do not arrive on your scheduled date, Hyatt says the cancellation policy applies. For anything else about a reservation, Hyatt asks you to contact it.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the hotel and the amount of the charge.",
      },
    ],
    faqs: [
      {
        question: "Do I need a World of Hyatt account to get my hotel bill?",
        answer: "Signing in makes it easier, Hyatt says, but its Retrieve Hotel Bill form asks for your name, hotel, stay dates and payment details, so it can be filled in without signing in.",
      },
      {
        question: "Can I get a Hyatt bill if I paid cash?",
        answer: "The Retrieve Hotel Bill form has a Cash Or Check option under Payment Method, alongside Credit Card.",
      },
      {
        question: "Can I download a Hyatt folio in the app?",
        answer: "Yes. Hyatt's App Store and Google Play listings for the World of Hyatt app list View and download folio from previous stays.",
      },
    ],
    sources: [
      { title: "Hyatt: Retrieve Hotel Bill", url: "https://www.hyatt.com/en-US/contact-hyatt/retrieve-hotel-bill", checked: "2026-12-05" },
      { title: "Hyatt: Cancelling or Changing Existing Reservations FAQs", url: "https://www.hyatt.com/help/faqs/canceling-changing-an-online-reservation", checked: "2026-12-05" },
      { title: "Hyatt: Payment and Cancellation FAQs", url: "https://www.hyatt.com/help/faqs/payment-and-cancellation", checked: "2026-12-05" },
      { title: "Hyatt: World of Hyatt app on the App Store", url: "https://apps.apple.com/us/app/world-of-hyatt-book-hotels/id476639005", checked: "2026-12-05" },
      { title: "Hyatt: World of Hyatt app on Google Play", url: "https://play.google.com/store/apps/details?id=com.Hyatt.hyt&hl=en_US&gl=US", checked: "2026-12-05" },
    ],
  },
  "exxon": {
    slug: "exxon-receipt-copy",
    updated: "2026-12-05",
    title: "Exxon and Mobil Gas Receipts: App E-Receipts and Help",
    description: "Where Exxon and Mobil receipts live in the Exxon Mobil Rewards+ app, how to turn on email receipts, who to contact about a station visit, and pump card holds.",
    h1: "How to Get a Receipt From an Exxon or Mobil Station",
    lead: "ExxonMobil says a store purchase paid with the Exxon Mobil Rewards+ app comes with an e-receipt on the app, and you can turn on email receipts in the app's settings. ExxonMobil's pages describe no online lookup for a pump or store purchase paid by card outside the app.",
    sections: [
      {
        heading: "Paid in the Exxon Mobil Rewards+ app: e-receipts",
        body: "This guide covers Exxon and Mobil stations in the United States, which share one app. ExxonMobil says you can use it to pay for fuel, store items and car washes at most Exxon and Mobil locations. After you pay inside with the app's QR code, ExxonMobil says you will get an e-receipt on the app. For fuel paid with Pay at Pump, it reminds you to sign up for e-receipts when you finish.",
        steps: [
          "Open the app and tap Account.",
          "Go to Settings, then Notifications.",
          "Turn the email receipt toggle on, so it shows blue.",
        ],
      },
      {
        heading: "Check your rewards activity in the app",
        body: "ExxonMobil says the app keeps a history of your loyalty transactions made through the app. Open the Rewards section on the lower main menu and pick the activity tab. ExxonMobil says your points balance can take up to 48 hours to update. Not every Exxon or Mobil station takes part in the rewards program, and ExxonMobil says purchases at those stations earn no points.",
      },
      {
        heading: "Paid by card outside the app: contact about the station",
        body: "ExxonMobil's pages do not describe a way to look up or reprint a receipt for a card purchase made outside the app. Its rewards terms describe participating stations as operated by ExxonMobil branded wholesalers and certain retail companies. For a question about a visit, ExxonMobil's contact page has a station experience form. It asks for the station address and the date and time of your visit, and lets you ask to speak to a Station Operator.",
      },
      {
        heading: "Returns, points and account errors",
        body: "ExxonMobil's rewards terms say whether an item can be returned depends on the policies of the business that sold it and on applicable law, and that ExxonMobil bears no responsibility for it. If you used points and return the item, the points are generally credited back, though you may get store credit instead. If your points balance looks wrong, ExxonMobil says to call 1-888-739-2730. It says it will review the claim and decide whether to adjust your balance. The line is open 9 a.m. to 7 p.m. EST, Monday to Friday.",
      },
      {
        heading: "Pump holds on your card",
        body: "ExxonMobil says your bank may place a hold on your account for several days when you pay at the pump with a credit or debit card, and the hold may be in addition to the purchase amount. It says your bank decides the amount and length of the hold, so call the number on the back of your card with questions.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase. For a pump purchase, look for the final charge, not the hold.",
      },
    ],
    faqs: [
      {
        question: "Is there an Exxon receipt lookup?",
        answer: "ExxonMobil's pages describe none for card purchases made outside the app. For app purchases, it says you get e-receipts, and the app keeps a history of loyalty transactions made through it.",
      },
      {
        question: "Do Mobil stations use the same app and receipts?",
        answer: "Yes. ExxonMobil says the Exxon Mobil Rewards+ app pays for fuel, store items and car washes at most Exxon and Mobil locations.",
      },
      {
        question: "Who do I contact about an app or contactless payment problem?",
        answer: "ExxonMobil directs questions about contactless payments or the app to customer service at 1-888-739-2730.",
      },
    ],
    sources: [
      { title: "ExxonMobil: Exxon Mobil Rewards+ App FAQs", url: "https://www.exxonmobilfuels.com/en/rewards/faqs/app-faqs", checked: "2026-12-05" },
      { title: "ExxonMobil: Exxon Mobil Rewards+ Terms and Conditions", url: "https://www.exxonmobilfuels.com/en/rewards/faqs/terms-conditions", checked: "2026-12-05" },
      { title: "ExxonMobil: Exxon Gas Station and Fuels FAQs", url: "https://www.exxonmobilfuels.com/en/exxon/exxongas/station-and-fuel-faqs", checked: "2026-12-05" },
      { title: "ExxonMobil: Contact Exxon Support", url: "https://www.exxonmobilfuels.com/en/exxon/exxongas/contact-us", checked: "2026-12-05" },
      { title: "ExxonMobil: Exxon Mobil Rewards+ Program FAQs", url: "https://www.exxonmobilfuels.com/en/rewards/faqs", checked: "2026-12-05" },
    ],
  },
  "chevron": {
    slug: "chevron-lost-receipt",
    updated: "2026-12-05",
    title: "Chevron and Texaco Receipts: App History and Email",
    description: "Where Chevron and Texaco app receipts are kept, how to get email or printed pump receipts, the time limits for missing points, and who handles station refunds.",
    h1: "How to Get a Chevron or Texaco Gas Receipt",
    lead: "Chevron says purchases made in the Chevron, Texaco or ExtraMile app come with a mobile receipt you can reopen under Wallet, then History. For purchases made outside the app, Chevron points to the printed receipt.",
    sections: [
      {
        heading: "Paid in the app: Wallet, then History",
        body: "This guide covers Chevron and Texaco stations in the United States. Chevron says its Chevron, Texaco and ExtraMile apps have the same features and share the same points and rewards balances. After an app purchase, Chevron says you get a mobile receipt in the app. If you select them in the app settings, you also get a printed receipt at the pump and an email receipt.",
        steps: [
          "Open the app and go to the Home screen.",
          "Tap Wallet in the bottom right corner, then tap History.",
          "Tap the transaction to view its receipt.",
        ],
      },
      {
        heading: "Keep your app receipts",
        body: "Chevron's program terms tell you to save receipts from any transaction made with the app to compare against your records. Chevron says it will not send periodic statements of app transactions; they appear on statements from your bank, card issuer or other financial institution. The terms also say that deleting your account deletes all transaction receipts, and you can no longer access them.",
      },
      {
        heading: "Paid at the pump or register without the app",
        body: "Chevron says that for purchases made outside the app, the printed receipt shows your savings. It also says you can see your account transaction history through Wallet in the app or on the website. Chevron's pages do not describe a way to look up or reprint a receipt for a card purchase. For a question about a station, Chevron's contact page has a feedback form for any of its service stations, with fields for the date of the transaction and the amount purchased.",
      },
      {
        heading: "Missing points: receipts and time limits",
        body: "Chevron says points can take up to 72 hours to appear. Its program terms give you 15 days to report an inaccuracy in your account, through the app or website or by calling 855-285-9595 from 8:00 a.m. to 5:00 p.m. Central time. Chevron may ask for the receipt showing the purchase. It says inquiries or receipts sent more than 30 days after the purchase may be considered ineligible.",
      },
      {
        heading: "Refunds and station pricing",
        body: "Chevron's program terms say refunds, exchanges and other issues with in-store purchases are governed by the store's policies and are not Chevron's responsibility. Chevron's app FAQ says independent Chevron or Texaco retailers or marketers may offer a discounted cash or Chevron card price. If you did not get that price with the app, Chevron says to tell the station manager or call 1-855-285-9595. For app, payment or rewards problems, Chevron says to tap Help and then Contact Us in the app or on the website.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the place and the amount of the purchase. For a pump purchase, look for the final charge, not a pre-authorization.",
      },
    ],
    faqs: [
      {
        question: "Can I get an email receipt from Chevron?",
        answer: "Yes, for app purchases. Chevron says you can choose email receipts, and printed receipts at the pump, in the app settings.",
      },
      {
        question: "Do Texaco stations use the same app and receipts as Chevron?",
        answer: "Chevron says the Chevron, Texaco and ExtraMile apps have the same features and access the same points and rewards balances.",
      },
      {
        question: "Why do I see a $150 hold after a canceled app purchase?",
        answer: "Chevron says that if you pay with a debit card in Apple Wallet and the transaction is canceled or times out, you will see a $150 pre-authorization that your bank reverses. Chevron says it does not control this, so contact your bank.",
      },
    ],
    sources: [
      { title: "Chevron Texaco Rewards: App and Rewards Program FAQs", url: "https://www.chevrontexacorewards.com/en_us/home/mobile-app-faqs.html", checked: "2026-12-05" },
      { title: "Chevron Texaco Rewards: Policy documentation (program terms)", url: "https://www.chevrontexacorewards.com/en_us/home/policy-documentation.html", checked: "2026-12-05" },
      { title: "Chevron: Contact Us", url: "https://www.chevronwithtechron.com/en_us/home/contact-us.html", checked: "2026-12-05" },
    ],
  },
  "delta-airlines": {
    slug: "delta-airlines-receipt-copy",
    updated: "2026-12-05",
    title: "Delta Air Lines Receipts: Tickets, Bags, Wi-Fi, Refunds",
    description: "How to get a Delta Air Lines receipt from My Trips, My Receipts or by email, where bag and Wi-Fi receipts come from, and how Delta handles refunds.",
    h1: "How to Get a Delta Air Lines Receipt",
    lead: "Within 24 hours of your last flight, Delta says you can email yourself a receipt from My Trips with your name and confirmation number. After that, receipts from the past 24 months are in My Receipts if you have a delta.com account, or you can ask Delta by email.",
    sections: [
      {
        heading: "Within 24 hours of your last flight: email it from My Trips",
        steps: [
          "Go to delta.com and select My Trips at the top of the page.",
          "Enter your first name, last name and confirmation number, then select Search.",
          "Scroll down to Payment Details and select Email Receipt.",
          "Enter an email address and submit.",
        ],
      },
      {
        heading: "Older receipts: My Receipts in your delta.com account",
        body: "Delta says ticket receipts, baggage receipts and receipts for other purchases made through delta.com from the past 24 months can be found with the My Receipts feature, if you have a delta.com account.",
      },
      {
        heading: "No delta.com login: ask Delta by email",
        body: "If your last flight was more than 24 hours ago and you have no delta.com login, Delta says to email ticketreceipt@delta.com. The ticketed passenger or the card holder must send it. For tickets from a travel agency or online site, Delta says to ask them for a copy.",
        steps: [
          "Give the passenger name.",
          "Give the 13-digit ticket number, which starts with 006 and is on your emailed purchase receipt. Bag receipt numbers start with 00682.",
          "Give the type of card used, but not the card number.",
          "Without the ticket number, give the date of travel and origin airport instead.",
        ],
      },
      {
        heading: "Wi-Fi receipts and checked bag fees",
        body: "Delta emails a Wi-Fi Flight Pass receipt to the address you give when you buy it. For a refund if you were not satisfied, Delta says to check the sender on that receipt: contact Wi-Fi Onboard Customer Care if it is Wi-Fi Onboard, or message Delta if it is Delta Air Lines. If your checked bag is delayed, Delta says the bag fee may be refunded, for example on domestic trips when the bag is not delivered within 12 hours of arriving at the gate. Ask at the Baggage Service Office.",
      },
      {
        heading: "Refunds: what Delta says",
        body: "Delta says Classic and Basic tickets are non-refundable; if you cancel one before departure, you get an eCredit minus any cancellation fee. Extra and refundable tickets cancelled before the flight are refunded to your original form of payment. If you booked directly with Delta, you can cancel within 24 hours of booking for a full refund; this does not apply to travel agency tickets. If Delta cancels your flight or changes it significantly and you do not want the new flight, you can cancel it for a refund of the unflown part of the ticket, plus prepaid seat and checked bag fees. Card refunds are typically processed within 7 business days; checks, cash and other payments within 20 calendar days. For questions about a refunded amount, Delta lists 800-847-0578.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the merchant and the amount of each charge.",
      },
    ],
    faqs: [
      {
        question: "How far back can I get a Delta receipt?",
        answer: "Delta says receipts for purchases made through delta.com from the past 24 months are in My Receipts if you have a delta.com account. Without an account, use My Trips within 24 hours of your last flight, or email Delta after that.",
      },
      {
        question: "Can Delta find my receipt with my credit card number?",
        answer: "Delta's help does not describe a lookup by card number. For an email request it asks for the card type only, and says not to include the card number.",
      },
    ],
    sources: [
      { title: "Delta Air Lines: Other Helpful Information (receipts)", url: "https://www.delta.com/us/en/need-help/support-other-information", checked: "2026-12-05" },
      { title: "Delta Air Lines: Cancel or Refund Your Flight", url: "https://www.delta.com/us/en/change-cancel/cancel-flight", checked: "2026-12-05" },
      { title: "Delta Air Lines: Damaged, Delayed or Lost Baggage", url: "https://www.delta.com/us/en/baggage/delayed-lost-damaged-baggage", checked: "2026-12-05" },
      { title: "Delta Air Lines: Onboard Wi-Fi", url: "https://www.delta.com/us/en/onboard/inflight-entertainment/onboard-wifi", checked: "2026-12-05" },
      { title: "Delta Air Lines: Travel Planning FAQs", url: "https://www.delta.com/us/en/travel-planning-center/travel-planning-faqs", checked: "2026-12-05" },
    ],
  },
  hertz: {
    slug: "hertz-lost-receipt",
    updated: "2026-12-05",
    title: "Hertz Rental Receipts: Lookup, Tolls, Holds, Refunds",
    description: "How to find a Hertz rental receipt by reservation, rental agreement or driver's license, when it appears, why tolls are billed apart, and how refunds work.",
    h1: "How to Find a Hertz Rental Receipt",
    lead: "Hertz's Find Your Receipt page looks up a rental receipt by reservation or rental agreement number and your last name, or by your driver's license. Hertz says a receipt can take up to 7 days after you return the car to appear there, and stays online for 6 months.",
    sections: [
      {
        heading: "Look up a Hertz receipt online",
        steps: [
          "On the Hertz website, select Receipts at the top of the page.",
          "Choose to search by reservation or rental agreement number, or by driver's license.",
          "For a number search, enter the number and your last name. Hertz says the confirmation number is in your reservation confirmation email and the rental record number is on your paper rental agreement.",
          "For a license search, enter the issuing country or region, the license number and your last name.",
        ],
      },
      {
        heading: "When the receipt is ready, and how long it lasts",
        body: "Hertz says the final receipt is only available once the car is returned and the rental is closed. It is then emailed to the address you gave when you booked. If the link in your email has expired, Hertz says to use the receipt lookup.",
      },
      {
        heading: "Prepaid rentals, vouchers and Dollar or Thrifty charges",
        body: "Hertz gives one rental receipt showing the whole rental, including the prepayment and the final charge, though your card may show two transactions. A voucher on the receipt is the amount you prepaid. Fuel and other charges added at return, such as Fuel and Service, can be reviewed on the final receipt. Hertz is the parent company of Dollar and Thrifty, so a charge from one of those rentals may appear as Hertz.",
      },
      {
        heading: "Tolls are billed separately through PlatePass",
        body: "Hertz says PlatePass toll charges do not appear on your Hertz rental receipt. They show on your card statement as Hertz Toll followed by your rental agreement number, usually 1 to 3 weeks after the rental closes. For a toll receipt, PlatePass lets you search by rental agreement number and last name. PlatePass customer service is at 877-411-4300.",
      },
      {
        heading: "Cancellations, refunds and who to contact",
        body: "Pay Later reservations can be cancelled free before pickup. Prepaid reservations can be cancelled free within 24 hours of booking. After that, Hertz charges $100 if you cancel more than 24 hours before pickup, or $200 within 24 hours of pickup, or the time and mileage charge if lower, never more than the prepaid amount. Hertz says refunds take about 5 to 7 business days. Unused days on an early-returned pay now rental, and unused prepaid fuel, are not refunded. Hertz's support pages offer chat, an online form for non-urgent questions and Customer Support at (877) 599-8916.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the merchant and the amount of each charge.",
      },
    ],
    faqs: [
      {
        question: "Can I get a Hertz receipt before I return the car?",
        answer: "No. Hertz says a final rental receipt is available only after the car has been returned and the rental is closed. It is then sent to you automatically by email.",
      },
      {
        question: "How long are Hertz receipts available online?",
        answer: "Hertz says receipts are available online for 6 months from the date the car was returned, and can take up to 7 days to appear after the return.",
      },
      {
        question: "Why is there still a hold on my card after I returned the car?",
        answer: "Hertz says it releases the deposit hold within 72 hours of the return. Banks or card companies may take up to 10 business days to release the funds; after that, Hertz suggests contacting your bank or card provider.",
      },
    ],
    sources: [
      { title: "Hertz: Find Your Receipt", url: "https://www.hertz.com/rentacar/reservation/receipt/search.do", checked: "2026-12-05" },
      { title: "Hertz: Fees and Surcharges (Support Hub)", url: "https://www.hertz.com/supporthub/topic/fees-and-surcharges", checked: "2026-12-05" },
      { title: "Hertz: Return Process (Support Hub)", url: "https://www.hertz.com/supporthub/topic/return-process", checked: "2026-12-05" },
      { title: "Hertz: Support Hub answers about receipts", url: "https://www.hertz.com/supporthub/knowledgearticlesearchresults?searchTerm=receipt", checked: "2026-12-05" },
      { title: "Hertz: Support Hub answers about refunds", url: "https://www.hertz.com/supporthub/knowledgearticlesearchresults?searchTerm=refund", checked: "2026-12-05" },
    ],
  },
  "panera-bread": {
    slug: "panera-bread-receipt-copy",
    updated: "2026-12-05",
    title: "Panera Bread Receipts: Online Orders, Missed Points, Refunds",
    description:
      "Where Panera sends receipts for pickup, delivery and catering orders, how the 22-digit code on a cafe receipt adds missed MyPanera points, and refund rules.",
    h1: "Panera Bread receipts: online orders, missed points and refunds",
    lead: "Panera emails a confirmation for each Rapid Pick-Up, Delivery or Catering order you place while signed in to MyPanera. A paper receipt from a cafe cashier carries a 22-digit code that can add missed points to your account.",
    sections: [
      {
        heading: "Receipts for Rapid Pick-Up and Delivery orders",
        body: "Panera says the best way to get a receipt for an online order is to log in to MyPanera before ordering. You then receive a confirmation email for each order. Without an account, Panera says to enter your email in the field labeled Email Address for Receipt at checkout. Its Guest Care pages also point to the Recent Orders section of the mobile app for order details.",
      },
      {
        heading: "Finding a Panera Catering receipt",
        body: "Panera keeps catering receipts on its catering website for signed-in orders. Guest Care can also reply with a copy if you send the email or phone number on the order, the cafe, the fulfillment date and the amount. It says it cannot locate receipts for orders fulfilled more than one calendar year ago.",
        steps: [
          "If you were signed in when you ordered, log in on the Panera Catering website.",
          "Go to Past Orders and select the order number, or select See Older Orders.",
          "If you ordered as a guest, search your email for Final Order Confirmation from an @panerabread.com address, including spam folders.",
        ],
      },
      {
        heading: "The missed visit code on an in-cafe receipt",
        body: "In a cafe you earn points by giving the cashier your MyPanera account information. If you forgot, Panera says a 22-digit missed visit code runs across the bottom of your receipt. Its terms say Panera may, but is not obligated to, add points for cashier purchases from the prior 30 days, only with your dated receipt.",
        steps: [
          "Sign in to MyPanera and select the Rewards button next to your name.",
          "Scroll to the Missed a Visit? section.",
          "Enter the full 22-digit code and select Redeem Code.",
        ],
      },
      {
        heading: "Refunds and problems with an order",
        body: "Panera's Terms of Use say charges for completed orders are final and non-refundable, though Panera may grant refunds or credits at its discretion. The cafe named on your order, which may be a franchisee, is responsible for it and for questions about it. Delivery may be handled by a third-party service, and complaints about that service go to the third party. To email Guest Care about an order, have the order number, the date and the cafe. Replies take about 1 to 3 business days; phone support at 855-372-6372 runs Monday to Saturday, 7 AM to 7 PM Central. Panera's help pages give no time limit for reporting a problem.",
      },
      {
        heading: "If you have no receipt",
        body: "Your card or bank statement still shows the date, the place and the amount. It does not show the missed visit code, and Panera asks for the dated receipt before adding missed points.",
      },
    ],
    faqs: [
      {
        question: "Can I get points for an app order placed without signing in?",
        answer: "No. Panera says points are not added afterwards for kiosk, web or app orders placed without logging in, or for purchases made before you enrolled.",
      },
      {
        question: "Does a missed visit code add bonus points too?",
        answer: "No. Panera says it only adds the points from the amount spent, 10 per dollar. Bonus offers and promotions are not applied.",
      },
      {
        question: "How do I get missed credit for a catering order?",
        answer: "Contact Guest Care by phone or email, Panera says. Its terms allow catering credit for orders from the previous 30 days, with your dated receipt.",
      },
    ],
    sources: [
      { title: "Panera: How can I get a receipt for an online order?", url: "https://panerabread.my.site.com/custhelp/s/article/How-can-I-get-a-receipt-for-an-online-order", checked: "2026-12-05" },
      { title: "Panera: How can I get a receipt for my catering order?", url: "https://panerabread.my.site.com/custhelp/s/article/How-can-I-get-a-receipt-for-my-catering-order", checked: "2026-12-05" },
      { title: "Panera: I forgot to use my MyPanera account for my order", url: "https://panerabread.my.site.com/custhelp/s/article/I-forgot-to-use-my-MyPanera-account-for-my-order---how-can-I-get-points", checked: "2026-12-05" },
      { title: "Panera: How can I locate order details on my receipt?", url: "https://panerabread.my.site.com/custhelp/s/article/How-can-I-locate-order-details-on-my-receipt", checked: "2026-12-05" },
      { title: "Panera: Terms of Use", url: "https://www.panerabread.com/en-us/legal/terms-of-use.html", checked: "2026-12-05" },
    ],
  },
  "ebay": {
    slug: "ebay-receipt-copy",
    updated: "2026-12-05",
    title: "eBay Receipt: Order Details, Purchase History and Returns",
    description:
      "Where eBay keeps a purchase record: order details in Purchase History, or the Order Confirmed email for guests, plus returns and the Money Back Guarantee.",
    h1: "How to Find an eBay Receipt and Return an eBay Purchase",
    lead: "eBay keeps each purchase in your order details, reached from Purchase History, and in the order confirmation email. eBay says purchase history holds your orders from the past 7 years.",
    sections: [
      {
        heading: "Order details in Purchase History",
        body: "eBay says your order details hold all the information about a purchase, including the shipping address, the 12-digit order number and tracking details. Purchase history first shows items bought in the last 60 days. For older orders, eBay says to use See orders from at the top of your purchase history and choose the year.",
        steps: [
          "Go to Purchase History in My eBay.",
          "Find your item in the list.",
          "Select View order details.",
        ],
      },
      {
        heading: "The order confirmation email",
        body: "eBay sends an order confirmation email for every purchase, with the estimated delivery date, tracking information if available, and the order number. If you cannot find it, eBay says to check your junk folder. eBay says you need your order number if you contact eBay or the seller about a purchase.",
      },
      {
        heading: "Bought as a guest: use the Order Confirmed email",
        body: "A guest order does not appear in purchase history. eBay sends a guest order confirmation email with the subject line Order Confirmed, and you open your order details from it. If you have lost it, eBay's Retrieve guest order confirmation email option asks for the email address you used or the order number, then sends you a link to your order details.",
      },
      {
        heading: "Returns start with the seller's return policy",
        body: "eBay says many sellers accept returns if you have changed your mind, and the listing shows the seller's full return policy. To ask, find the item in Purchases, select Return this item, choose a reason and add a comment. The seller has 3 business days to respond. eBay says refunds typically arrive within 3-5 business days of the seller receiving your return, back to your original or selected payment method.",
      },
      {
        heading: "When the eBay Money Back Guarantee applies",
        body: "eBay says its Money Back Guarantee covers most transactions when an item does not arrive or does not match the listing, for example when it arrives broken, damaged or faulty. In that case you may be able to return it even if the seller's policy says they don't accept returns. If the seller has not responded within 3 business days, you can ask eBay to step in from the return details.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card, bank or PayPal statement shows the date, the amount and the merchant for the payment.",
      },
    ],
    faqs: [
      {
        question: "How long do I have to report a problem under the Money Back Guarantee?",
        answer: "eBay's policy gives 30 calendar days after the estimated or actual delivery date to report an item that has not arrived. For an item that does not match the listing, the limit is 30 calendar days after delivery or the seller's own return window, whichever is longer.",
      },
      {
        question: "Where does an eBay refund go?",
        answer: "eBay says most buyers are refunded to their original payment method. If that is not possible, it may refund another way, such as PayPal or coupons redeemable on eBay.",
      },
      {
        question: "Does eBay give a separate receipt?",
        answer: "eBay's buyer help describes the order details page and the order confirmation email as the record of a purchase. It does not describe a separate receipt document for buyers. To ask the seller, use Contact seller in the More actions menu in your purchase history.",
      },
    ],
    sources: [
      { title: "eBay: Your purchase history", url: "https://www.ebay.com/help/buying/search-tips/purchase-history?id=4047", checked: "2026-12-05" },
      { title: "eBay: Your eBay order number", url: "https://www.ebay.com/help/buying/search-tips/purchase-history/ebay-item-id?id=4058", checked: "2026-12-05" },
      { title: "eBay: Buying as a guest", url: "https://www.ebay.com/help/buying/paying-items/buying-guest?id=4035", checked: "2026-12-05" },
      { title: "eBay: Return an item for a refund", url: "https://www.ebay.com/help/buying/returns-items-not-received-refunds-buyers/return-item-refund?id=4041", checked: "2026-12-05" },
      { title: "eBay: eBay Money Back Guarantee policy", url: "https://www.ebay.com/help/policies/ebay-money-back-guarantee-policy/ebay-money-back-guarantee-policy?id=4210", checked: "2026-12-05" },
    ],
  },
  "spotify": {
    slug: "spotify-refund-policy",
    updated: "2026-12-05",
    title: "Spotify Receipts: Payment History, Refunds and Tickets",
    description:
      "Where Spotify keeps Premium and audiobook receipts, how to download one, who to ask if Google Play or a partner bills you, refunds, and concert ticket orders.",
    h1: "How to Find Spotify Receipts and Ask for a Refund",
    lead: "Spotify keeps receipts for plan and audiobook payments in Payment history on your account page, for transactions from the last 2 years. If Google Play or a partner company bills you for Premium, Spotify sends payment and refund questions to that company.",
    sections: [
      {
        heading: "Find and download a receipt in Payment history",
        body: "Spotify says you can view your plan and audiobook receipts by logging into your account page, and that receipts are available for transactions from the last 2 years. If no payments show up, Spotify says to clear any active filters. Spotify also sends an email receipt when you start a trial offer or make the first payment of a new subscription.",
        steps: [
          "Log in to your Spotify account page and go to Payment history.",
          "Under Your payments, select the payment you want to view.",
          "Select Manage, then View receipts.",
          "To keep a copy, select Download at the bottom of the receipt.",
        ],
      },
      {
        heading: "Paying through Google Play or a partner company",
        body: "You can pay for Spotify with Google Play billing. Spotify says Payment history shows those receipts only while your Google Play Billing subscription is active. If you no longer use Google Play Billing, Spotify says to contact Google to view or download past receipts, and that Google manages your payments, so payment questions go to Google. If you have Premium through a partner company, Spotify says it cannot refund those payments: contact the partner, whose details are on your account page under Your plan.",
      },
      {
        heading: "Premium refunds: cancel and keep what you paid for",
        body: "Spotify says you can cancel Premium any time and keep what you paid for: the account stays on Premium until the end of the billing period, then switches to free. If you cancel during a free trial, Spotify says you go back to free immediately. Spotify says it cannot refund gift cards bought from a store, which it suggests returning to the store.",
      },
      {
        heading: "Audiobook and podcast refunds",
        body: "Spotify lists cases in which you may be eligible for an audiobook refund, including a payment made within the last 7 days and a top-up whose listening hours you have not used. For paid podcast subscriptions, Spotify says you may be eligible for a refund if you have experienced fraud.",
      },
      {
        heading: "Concert tickets and merch offered through Spotify",
        body: "Spotify says it does not handle purchasing for presale ticket or merch offers. The offer email links to the company that sells the item, which Spotify says can help with cancellations, refunds and returns. Reserved by Spotify tickets are offered through Spotify, but Spotify says the purchase is made on the Ticketmaster website or app, and it says to contact Ticketmaster for help managing your tickets after purchase, including refunds. Spotify's help does not describe a ticket receipt issued by Spotify, so the order record is with the ticketing company.",
      },
      {
        heading: "If you cannot get a copy",
        body: "Your card or bank statement shows the date, the merchant and the amount of each Spotify charge.",
      },
    ],
    faqs: [
      {
        question: "How far back do Spotify receipts go?",
        answer: "Spotify says receipts are available for transactions from the last 2 years. Its help does not describe a way to get older ones.",
      },
      {
        question: "Who refunds a concert ticket I found through a Spotify presale email?",
        answer: "The ticketing company. Spotify says it does not handle purchasing for presale ticket offers, that the email links to the correct ticketing company, and that the company can help with cancellations and refunds.",
      },
    ],
    sources: [
      { title: "Spotify: Check your receipts", url: "https://support.spotify.com/us/article/check-receipts/", checked: "2026-12-05" },
      { title: "Spotify: Refund policy", url: "https://support.spotify.com/us/article/refund-policy/", checked: "2026-12-05" },
      { title: "Spotify: Paying for Spotify with Google Play Billing", url: "https://support.spotify.com/us/article/google-play-help/", checked: "2026-12-05" },
      { title: "Spotify: Presale and merch emails", url: "https://support.spotify.com/us/article/presale-and-merch-emails/", checked: "2026-12-05" },
      { title: "Spotify: Reserved by Spotify", url: "https://support.spotify.com/us/article/reserved-by-spotify/", checked: "2026-12-05" },
    ],
  },
};
