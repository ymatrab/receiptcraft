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
};
