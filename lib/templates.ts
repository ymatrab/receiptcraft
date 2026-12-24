import { BUILDER_TEMPLATE_CHIPS } from "./builder-templates";
import type { ReceiptTemplate } from "./types";
import type { SourceId } from "./sources";
import { BRAND_TEMPLATES, BARE_HEAD_TERM } from "./brands";
import { BLOCKED_LAYOUTS, REMOVED_TEMPLATES } from "./retired-pages";
import { PLANS, formatPlanPrice, proWeeklyTerms } from "./plans";

/** The cheapest way to a watermark-free download, as the page writes it ("$3"). */
const PRO_FROM = formatPlanPrice(PLANS.pro_weekly);
/** "$3 a week, renewing until you cancel" — for every sentence a visitor reads. */
const PRO_TERMS = proWeeklyTerms();

let n = 0;
const id = () => `tpl-${++n}`;

/* -------------------------------------------------------------------------- */
/*  Worked examples                                                           */
/* -------------------------------------------------------------------------- */
// A worked example in the page copy and the template's own line items read the
// same numbers below, so the maths a reader sees can never drift from the
// receipt preview beside it. Totals are computed here, never typed.

type Line = { name: string; quantity: number; price: number };
const sumLines = (lines: readonly Line[]) => lines.reduce((s, l) => s + l.quantity * l.price, 0);
const usd = (x: number) =>
  `$${x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const inr = (x: number) =>
  `₹${x.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** Gas station: one fill-up, priced to a tenth of a cent as US pumps print it. */
const GAS_FILL = { grade: "Unleaded 87", pump: "04", gallons: 12.418, pricePerGallon: 3.459 };
const GAS_TOTAL = Math.round(GAS_FILL.gallons * GAS_FILL.pricePerGallon * 100) / 100;
const GAS_PREPAY = 40;

/** Estimate: an interior painting job. */
const ESTIMATE_LINES: readonly Line[] = [
  { name: "Wall painting, 2 coats (sq ft)", quantity: 850, price: 1.85 },
  { name: "Ceiling painting (sq ft)", quantity: 420, price: 1.4 },
  { name: "Trim and doors (linear ft)", quantity: 160, price: 2.5 },
  { name: "Paint and primer (gal)", quantity: 9, price: 48.0 },
  { name: "Surface prep and patching", quantity: 1, price: 225.0 },
];
const ESTIMATE_TOTAL = sumLines(ESTIMATE_LINES);
const ESTIMATE_DEPOSIT_PCT = 25;

/** GST bill: a computer shop in Bengaluru billing a local business customer. */
const GST_BILL_LINES: readonly Line[] = [
  { name: "Laptop servicing (SAC 998713)", quantity: 1, price: 1500.0 },
  { name: "SSD 512 GB (HSN 8523)", quantity: 1, price: 3800.0 },
  { name: "USB keyboard (HSN 8471)", quantity: 2, price: 650.0 },
];
const GST_RATE = 18;
const GST_TAXABLE = sumLines(GST_BILL_LINES);
const GST_HALF = GST_TAXABLE * (GST_RATE / 2 / 100);

/** Payment receipt: the balance of a freelancer's invoice, after a deposit. */
const PAYMENT = { invoice: "INV-0217", invoiceTotal: 1200, deposit: 400 };
const PAYMENT_AMOUNT = PAYMENT.invoiceTotal - PAYMENT.deposit;

const ALL_TEMPLATES: ReceiptTemplate[] = [
  {
    slug: "grocery-store",
    name: "Grocery Store Receipt",
    shortName: "Grocery",
    icon: "🛒",
    // 2026-11-18: "grocery receipt" first — the page ranks ~12 for it.
    seoTitle: "Grocery Receipt Template — Grocery Store Receipt Generator",
    seoDescription:
      `Grocery receipt generator: list items, weighed produce, coupons and sales tax, then download a PDF or PNG. Free with a watermark; Pro from ${PRO_FROM} a week removes it.`,
    heading: "Grocery Receipt Template & Generator",
    intro:
      `Use this grocery receipt generator to build an itemized supermarket or grocery store receipt with products, weighed produce, coupons, sales tax and payment details. Use it to issue receipts for a small food store, keep your own record of a shop, or track a household budget. Fill it in on the editor; the PDF or PNG download is free with a watermark, and Pro removes it from ${PRO_TERMS}.`,
    // 2026-11-03: deepened (Notion "Get the 7 templates closest to page 1 into
    // the top 10"): field list, weighed-item maths, taxable vs exempt lines.
    leadAnswer:
      "A grocery receipt shows the store's name and address, the date, time and lane, then one line per product with its price. Items sold by weight print the weight and the price per pound. Below come any coupons or savings, the subtotal, sales tax, the total, the payment and, on most tills, a count of items sold. Many states tax food at a lower rate or not at all, so the tax is often smaller than the rate times the subtotal.",
    fields: [
      {
        name: "Store, lane and cashier",
        description:
          "The store's name, address and phone, then the lane and the cashier. Enter the lane in the Register ID field, for example Lane 4.",
      },
      {
        name: "Product lines",
        description:
          "One line per product in short till abbreviations, such as WHL MILK 1GAL. Add a SKU or UPC to an item and turn on the option to print it before the name, as many supermarkets do.",
      },
      {
        name: "Weighed items",
        description:
          "Produce and meat sold by weight print the weight and the price per pound. Enter the weight as the quantity, for example 1.5, and the price per pound as the price.",
      },
      {
        name: "Coupons and savings",
        description:
          "A coupon or loyalty price prints as a minus line under the item. Use the item discount, and turn on the 'You saved' line to total them after the total.",
      },
      {
        name: "Tax flags",
        description:
          "A letter after the price, such as T or F, marks how each line was taxed. Set it in the item's Tax flag field.",
      },
      {
        name: "Subtotal, tax and total",
        description:
          "Tax is charged on the taxable lines only. Tick 'Not taxed' on exempt items and the tax is worked out on the rest.",
      },
      {
        name: "Items sold",
        description:
          "Most supermarket receipts print the number of items under the total. A weighed line counts as one item, whatever it weighs.",
      },
      {
        name: "Payment",
        description:
          "Cash with the change given, or the card type with the last four digits only.",
      },
    ],
    howToSteps: [
      "Open the Grocery Store template: it loads with a supermarket, five food lines (two of them sold by weight) and one taxable household item.",
      "Enter the store's name, address and phone, set the date and time, and put the lane in the Register ID field.",
      "Add each product with its quantity and price. For produce or meat sold by weight, enter the weight as the quantity and the price per pound as the price.",
      "Tick 'Not taxed' on the lines your state exempts, set the sales tax rate, and add any coupons as item discounts.",
      `Choose the payment method, then download a PDF or PNG with no account — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "Weighed items: the quantity is the weight",
        body:
          "A line sold by weight is weight × price per pound, rounded to the cent. The chicken on this template's sample is 1.5 lb at $5.99 a pound: 1.5 × $5.99 = $8.985, which rounds to $8.99. The bananas are 2 lb at $0.59 a pound, or $1.18.\n\n" +
          "When you copy a line from a till slip, check it the other way round: the line total divided by the weight should give back the price per pound. If it does not quite, the slip rounded the weight, and the line total is the figure to keep.",
      },
      {
        heading: "Why the tax is smaller than the rate times the subtotal",
        body:
          "Most US states exempt groceries from sales tax or tax them at a reduced rate, while household goods, alcohol and prepared food are taxed at the full rate. A supermarket receipt therefore charges tax on some lines only, and marks each line with a tax flag.\n\n" +
          "This template follows that. The food lines are set to 'Not taxed' and the paper towels are taxed at 6.25%, so the tax is 6.25% of $7.99, or $0.50, not 6.25% of the whole subtotal. If your state taxes food, untick 'Not taxed' and the rate applies to every line. Check the rate your state and city charge before you rely on the total.",
      },
      {
        heading: "Make an itemized grocery receipt",
        body:
          "1. Weighed produce: put the weight in the quantity and the price per pound in the price, so the line reads weight × price per pound. A weighed line still counts as one item if you turn on the items-sold count.\n\n" +
          "2. Coupons and loyalty savings: enter each saving in the item's discount field, or add an order discount under the totals, then turn on 'Show “You saved” after the total' to print the saving.\n\n" +
          "3. Untaxed food: tick 'Not taxed' on the exempt lines, and the sales tax is worked out on the taxable lines only.",
      },
    ],
    useCases: [
      "Receipts for a small grocery or market stall",
      "Your own record of a grocery shop",
      "Bookkeeping and budget tracking records",
      "Props for film, theatre and UI design mockups",
    ],
    faqs: [
      {
        question: "How do I make a grocery store receipt?",
        answer:
          "Choose the grocery template, enter your store name and address, add each product with its quantity and price, set your local sales tax rate, then download the receipt as a PDF or PNG image. Building takes under a minute, and downloading needs no account.",
      },
      {
        question: "Can I add as many grocery items as I want?",
        answer:
          "Yes. You can add unlimited line items to your receipt, each with its own name, quantity and unit price. Subtotal, tax and total are recalculated automatically as you type.",
      },
      {
        question: "How do I show weight and price per pound on a grocery receipt?",
        answer:
          "Enter the weight as the quantity (decimals such as 1.5 work) and the price per pound as the price, and name the line with the unit, for example Chicken Breast (lb). The line total is weight × price, rounded to the cent.",
      },
      {
        question: "Why do some lines on a grocery receipt have no tax?",
        answer:
          "Most states exempt food from sales tax or tax it at a lower rate, while non-food items are taxed in full. Tick 'Not taxed' on the exempt lines and the tax is calculated on the taxable lines only.",
      },
    ],
    defaults: {
      businessName: "FreshMart Supermarket",
      addressLine1: "1247 Maple Avenue",
      addressLine2: "Springfield, IL 62704",
      phone: "(217) 555-0148",
      taxLabel: "Sales Tax",
      taxRate: 6.25,
      register: "Lane 4",
      footerMessage: "Thank you for shopping with us!",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Whole Milk 1 Gal", quantity: 1, price: 3.49, notTaxed: true },
        { id: id(), name: "Bananas (lb)", quantity: 2, price: 0.59, notTaxed: true },
        { id: id(), name: "Wheat Bread", quantity: 1, price: 2.79, notTaxed: true },
        { id: id(), name: "Eggs Large 12ct", quantity: 1, price: 4.29, notTaxed: true },
        { id: id(), name: "Chicken Breast (lb)", quantity: 1.5, price: 5.99, notTaxed: true },
        { id: id(), name: "Paper Towels 6 Roll", quantity: 1, price: 7.99 },
      ],
    },
  },
  {
    slug: "restaurant",
    name: "Restaurant Receipt",
    shortName: "Restaurant",
    icon: "🍽️",
    // 2026-11-03: "restaurant receipt template" ranked p44 against p29 for
    // "restaurant receipt"; the title and H1 now name the template.
    seoTitle: "Restaurant Receipt Template & Generator — Itemized Bill with Tip",
    seoDescription:
      `Make an itemized restaurant receipt with dishes, drinks, tax, tip, server and table. Watermarked PDF or PNG is free; Pro from ${PRO_FROM} a week removes it.`,
    heading: "Restaurant Receipt Template & Generator",
    intro:
      `Build an itemized restaurant bill with dishes, drinks, sales tax, tip and payment method. Use it to issue bills if you run a restaurant, or to keep your own record of a meal out. Fill it in on the editor; the PDF or PNG download is free with a watermark, and Pro removes it from ${PRO_TERMS}.`,
    leadAnswer:
      "A restaurant receipt shows the restaurant's name and location, the server and table or check number, each dish and drink with its price, the food subtotal, sales tax, an optional tip or service charge, and the final total with the payment method. Large parties often see an automatic gratuity added as its own line.",
    useCases: [
      "Bills for a restaurant's own tables",
      "Keep your own record of a meal out",
      "Dining budget and spending records",
      "Restaurant POS mockups and menu pricing tests",
    ],
    fields: [
      {
        name: "Server & table",
        description:
          "The server's name and the table or check number identify who took the order — printed at the top of most sit-down tickets.",
      },
      {
        name: "Itemized food & drink",
        description:
          "Every dish and beverage on its own line with quantity and price, so the bill can be verified item by item.",
      },
      {
        name: "Subtotal",
        description:
          "The total of all food and drink before tax and tip — the figure sales tax is calculated on.",
      },
      {
        name: "Sales tax",
        description:
          "State and local tax on prepared food, often at a higher 'meals' rate than groceries. Charged on the subtotal, not on the tip.",
      },
      {
        name: "Tip / gratuity",
        description:
          "A voluntary amount added after tax. On the merchant copy the tip and final total are usually left blank for the guest to write in.",
      },
      {
        name: "Service charge",
        description:
          "A mandatory percentage the restaurant adds itself (commonly 18–20% for large parties), printed as its own line before the total.",
      },
      {
        name: "Total & payment",
        description:
          "The grand total including tax and tip, plus how it was paid — cash, or a card with the last four digits.",
      },
    ],
    howToSteps: [
      "Open the Restaurant template — it loads with dishes, an 8.25% sales tax and a sample tip already filled in.",
      "Set the restaurant name, address and phone; put the server's name in the cashier field and the table number in the register field.",
      "Add each dish and drink as its own line with quantity and price — the subtotal updates as you type.",
      "Set your local sales-tax rate, then enter the tip (or an auto-gratuity amount for a large party).",
      `Download a print-ready PDF or high-resolution PNG with no account — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}.`,
    ],
    guidance: [
      // 2026-11-18: "restaurant receipt format" and "sample restaurant receipt"
      // are this page's; the sample below is the template's own defaults, with
      // the totals worked from them (72.20 × 8.25% = 5.96).
      {
        heading: "Restaurant receipt format, with a filled sample",
        body:
          "A restaurant receipt follows the same order on almost every till: the header, the check details, one line per item, the totals and the payment. This is the sample the template opens with.\n\n" +
          "Header: Congress Avenue Bistro, 88 Congress Avenue, Austin, TX 78701, (512) 555-0192. Check details: the date and time, Server: Sarah M., Table 12.\n\n" +
          "Items: Grilled Salmon $24.95 · Caesar Salad $11.50 · Pasta Carbonara $18.75 · House Red Wine (Glass) 2 × $8.50 = $17.00.\n\n" +
          "Totals: Subtotal $72.20 · Sales Tax (8.25%) $5.96 · Tip $9.50 · Total $87.66. The payment line follows: cash with the change given, or the card type and its last four digits.\n\n" +
          "Tax is worked out on the food-and-drink subtotal and the tip comes after it, so the order never changes: subtotal, tax, tip, total. Change any line in the editor above and the totals recalculate.",
      },
      {
        heading: "Tip vs. service charge — keep them separate",
        body:
          "A tip is voluntary and usually written in by the guest after tax, which is why the printed merchant copy leaves the 'Tip' and 'Total' lines blank while the customer copy shows suggested totals.\n\nA service charge (or 'auto-gratuity') is a mandatory percentage the restaurant adds itself — commonly 18–20% for parties of six or more — and prints as its own line before the total. The two are taxed and reported differently, so if the real receipt itemized a service charge, don't fold it into the tip field; add it as its own line labelled 'Service Charge (18%)'.\n\nThe IRS draws the same line. Under {cite:irs-rr-2012-18|Revenue Ruling 2012-18} an automatic gratuity the restaurant sets is a service charge rather than a tip, and {cite:irs-pub-531|Publication 531} treats tips separately from employer-set service charges. That is the reason the two get their own lines on a real check instead of being merged into one figure.",
      },
      {
        heading: "How tax is applied to a restaurant bill",
        body:
          "Sales tax on prepared food is charged on the food-and-drink subtotal, before the tip — the math reads subtotal → tax → tip → total. Tax is never charged on the tip itself.\n\nMany states tax restaurant meals at a higher 'prepared food' rate than groceries, and some cities add a separate meals tax on top. If you're recreating a real bill, match the tax to the subtotal shown on your card statement rather than guessing a round number.",
      },
      {
        heading: "Splitting the check",
        body:
          "When a table splits the bill, each guest's receipt shows only their share of the items plus a proportional share of tax and tip. To reconcile a bill paid across several cards or cash, the Split-payment checker adds every tender back to the grand total so nothing is double-counted.",
      },
      {
        heading: "Alcohol and separate bar tabs",
        body:
          "Bars and many restaurants ring alcohol on a separate tab or under a different tax line, and expense policies often exclude alcohol from reimbursement. Itemize drinks as their own lines so an approver can see — and, if needed, subtract — them. A total-only receipt usually fails an itemization requirement: {cite:irs-pub-463|Publication 463} sets out what a receipt has to show to substantiate a business expense — the amount, the date, the place and what the expense was for.",
      },
    ],
    faqs: [
      {
        question: "Can I add a tip to my restaurant receipt?",
        answer:
          "Yes. The restaurant template includes a dedicated tip field. Enter any tip amount and it is added after tax, exactly like a real restaurant bill. The grand total updates instantly in the live preview.",
      },
      {
        question: "Does the restaurant receipt show a server name and table?",
        answer:
          "Yes. You can set a server name in the cashier field and use the register field for the table number, so the receipt mirrors a genuine restaurant ticket.",
      },
      {
        question: "Is the tip calculated before or after tax?",
        answer:
          "Custom is to base the tip on the pre-tax subtotal, though many guests tip on the post-tax total — both are common. On the receipt itself the tip is added after tax, so the totals read subtotal → tax → tip → grand total. Our builder adds the tip amount after tax automatically.",
      },
      {
        question: "What is an automatic gratuity or service charge?",
        answer:
          "It's a mandatory percentage the restaurant adds for large parties — often 18–20% for six or more guests — printed as its own line before the total. Enter it in the tip field, or add a separate line item labelled 'Service Charge (18%)' if the original receipt itemized it that way.",
      },
      {
        question: "Can I use a recreated restaurant receipt for a business-meal expense claim?",
        answer:
          "Not as a substitute for the original. For a business-meal claim, submit the restaurant's own receipt, or your card-statement line with your company's missing-receipt form. A recreated receipt handed in as if it were the original misrepresents the document. This template is for your own records, or for issuing receipts if you run the restaurant.",
      },
    ],
    sources: ["irs-rr-2012-18", "irs-pub-531", "irs-pub-463"],
    defaults: {
      // 2026-11-18: was Portland, OR at 8% — Oregon has no sales tax. Austin's
      // combined rate (6.25% state + 2% local) applies to restaurant meals.
      businessName: "Congress Avenue Bistro",
      addressLine1: "88 Congress Avenue",
      addressLine2: "Austin, TX 78701",
      phone: "(512) 555-0192",
      taxLabel: "Sales Tax",
      taxRate: 8.25,
      tip: 9.5,
      cashier: "Sarah M.",
      register: "Table 12",
      footerMessage: "We hope to see you again soon!",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Grilled Salmon", quantity: 1, price: 24.95 },
        { id: id(), name: "Caesar Salad", quantity: 1, price: 11.5 },
        { id: id(), name: "Pasta Carbonara", quantity: 1, price: 18.75 },
        { id: id(), name: "House Red Wine (Glass)", quantity: 2, price: 8.5 },
      ],
    },
  },
  {
    slug: "coffee-shop",
    name: "Coffee Shop Receipt",
    shortName: "Coffee",
    icon: "☕",
    seoTitle: "Free Coffee Shop Receipt Generator — Cafe Receipt Maker",
    seoDescription:
      "Create a cafe or coffee shop receipt online for free. Lattes, pastries, tax — live preview and instant PDF/PNG download, no sign-up.",
    heading: "Coffee Shop Receipt Generator",
    intro:
      "Make a coffee shop receipt with drinks, pastries and snacks in seconds. Use it to issue receipts for a café, or to keep your own record of what you spent.",
    useCases: [
      "Daily coffee expense and petty cash records",
      "Receipts for a café's counter sales",
      "Receipts for a coffee cart or pop-up",
      "Cafe POS and loyalty app design mockups",
    ],
    faqs: [
      {
        question: "Why do thermal coffee receipts fade?",
        answer:
          "Thermal paper uses a heat-sensitive coating that degrades with light and heat, often becoming unreadable within months. A café that gives customers a PDF receipt avoids the problem; for your own records, photograph or scan a paper receipt soon after you get it.",
      },
    ],
    defaults: {
      businessName: "Daily Grind Coffee Co.",
      addressLine1: "412 Oak Street",
      addressLine2: "Austin, TX 78701",
      phone: "(512) 555-0177",
      taxLabel: "Sales Tax",
      taxRate: 8.25,
      footerMessage: "Fuel your day. See you tomorrow!",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Caffe Latte (Grande)", quantity: 1, price: 5.25 },
        { id: id(), name: "Cappuccino (Tall)", quantity: 1, price: 4.5 },
        { id: id(), name: "Butter Croissant", quantity: 2, price: 3.75 },
        { id: id(), name: "Blueberry Muffin", quantity: 1, price: 3.95 },
      ],
    },
  },
  {
    slug: "gas-station",
    name: "Gas Station Receipt",
    shortName: "Gas",
    icon: "⛽",
    // 2026-11-19: "Gas Station Receipt Template" first — the page sits at ~10.8
    // with 1,090 impressions and 7 clicks in 28 days.
    seoTitle: "Gas Station Receipt Template — Fuel & Gas Receipt Generator",
    seoDescription:
      `Make a gas station receipt with gallons, price per gallon and pump number. Watermarked PDF or PNG is free; Pro from ${PRO_FROM} a week removes it.`,
    heading: "Gas Station Receipt Template & Fuel Receipt Generator",
    intro:
      `Create a gas station receipt that shows the station, the pump number, the fuel grade, the gallons pumped, the price per gallon and the fuel total, worked out as gallons times price. Use it for mileage and fuel expense records, fleet logs and company-card reconciliation. Fill it in on the editor; the PDF or PNG download is free with a watermark, and Pro removes it from ${PRO_TERMS}.`,
    // 2026-10-19: deepened against makereceipt and makemyreceipt (SEO.md §6):
    // field list, the gallons × price maths, a how-to and a uses list. The
    // "pump didn't print my receipt" FAQ was retrieval intent and is gone.
    leadAnswer:
      "A gas station receipt shows the station's name and address, the date and time, the pump number, the fuel grade, the gallons pumped, the price per gallon and the fuel total, which is gallons × price per gallon. Below that come the payment method and the card's last four digits. Pumps price fuel to a tenth of a cent, so the price per gallon has three decimals.",
    useCases: [
      "Your own record of a fill-up",
      "Fleet and company-car fuel logs",
      "Fuel records for rideshare and delivery drivers",
      "Gas station POS and app mockups",
    ],
    fields: [
      {
        name: "Station name and address",
        description:
          "The station's brand or name, street address and phone, so the fill-up can be placed on a route or a mileage log.",
      },
      {
        name: "Date and time",
        description:
          "When the tank was filled. Expense reviewers compare it with the trip dates and the card statement.",
      },
      {
        name: "Pump number",
        description:
          "The pump (or dispenser) used, printed as 'Pump 04' or 'PUMP# 4'. In the builder it goes in the register field.",
      },
      {
        name: "Fuel grade",
        description:
          "Regular 87, Plus 89, Premium 91–93 or Diesel, named on the fuel line so the grade matches the vehicle.",
      },
      {
        name: "Gallons",
        description:
          "The volume pumped, to three decimals, for example 12.418 gal. It is the quantity on the fuel line.",
      },
      {
        name: "Price per gallon",
        description:
          "The posted price to a tenth of a cent, for example $3.459. It is the price on the fuel line.",
      },
      {
        name: "Fuel total",
        description:
          "Gallons × price per gallon, rounded to the cent. The receipt works it out for you as you type.",
      },
      {
        name: "Payment",
        description:
          "Cash, or the card type with the last four digits only. Pay-at-the-pump receipts also print an authorization code.",
      },
    ],
    howToSteps: [
      `To make a gas station receipt, open the Gas Station template: it loads with a station, pump ${GAS_FILL.pump} and one fuel line of ${GAS_FILL.gallons} gallons of ${GAS_FILL.grade} at $${GAS_FILL.pricePerGallon} a gallon.`,
      "Enter the station's name, address and phone, then set the date and time of the fill-up.",
      "Put the pump number in the register field, for example Pump 04.",
      "Name the fuel line with the grade, enter the gallons as the quantity and the price per gallon as the price. The fuel total is gallons × price and updates as you type.",
      `Set the payment method and the card's last four digits, then download a PDF or PNG with no account — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "How the fuel total is worked out",
        body:
          `A pump receipt has one sum on it: gallons × price per gallon. Here is the fill-up this template loads with:\n\n` +
          `• Fuel grade: ${GAS_FILL.grade}, pump ${GAS_FILL.pump}\n\n` +
          `• Gallons: ${GAS_FILL.gallons}\n\n` +
          `• Price per gallon: $${GAS_FILL.pricePerGallon}\n\n` +
          `• Fuel total: ${GAS_FILL.gallons} × $${GAS_FILL.pricePerGallon} = $${(GAS_FILL.gallons * GAS_FILL.pricePerGallon).toFixed(4)}, which rounds to ${usd(GAS_TOTAL)}\n\n` +
          `Two checks catch most mistakes. Divide the total by the gallons and you should get the price back: ${usd(GAS_TOTAL)} ÷ ${GAS_FILL.gallons} = $${(GAS_TOTAL / GAS_FILL.gallons).toFixed(3)}. And the price should carry three decimals, because pumps price fuel to a tenth of a cent. Round the price to ${usd(GAS_FILL.pricePerGallon)} and the same ${GAS_FILL.gallons} gallons come to ${usd(GAS_FILL.gallons * Math.round(GAS_FILL.pricePerGallon * 100) / 100)}, which no longer matches the card charge.`,
      },
      {
        heading: "Prepaid at the counter",
        body:
          `When the driver prepays a round amount, the pump stops at that amount and the gallons are what it bought. Work backwards: ${usd(GAS_PREPAY)} ÷ $${GAS_FILL.pricePerGallon} = ${(GAS_PREPAY / GAS_FILL.pricePerGallon).toFixed(3)} gallons. Enter those gallons as the quantity and the same price per gallon, and the fuel total comes back to ${usd(GAS_PREPAY)}, give or take a cent of rounding.`,
      },
      {
        heading: "Why the tax line reads 'Fuel Tax (incl.)'",
        body:
          "A pump receipt usually shows no tax added on top of the fuel line, because the price per gallon on the receipt is the price the driver paid. The template's tax line is set to 'Fuel Tax (incl.)' at 0% for that reason, so nothing is added to the total. If the receipt you are recording printed a separate tax line, or a car wash or shop item with its own tax, add it as its own line and set the rate to match.",
      },
    ],
    faqs: [
      {
        question: "How do I make a gas station receipt?",
        answer:
          "Open the Gas Station template, enter the station's name and address, the date and the pump number, then add the fuel line with the grade, the gallons and the price per gallon. The fuel total calculates itself. Set the payment method and download the PDF or PNG.",
      },
      {
        question: "How do I show gallons and price per gallon on the receipt?",
        answer:
          `Use the quantity field for gallons (decimals like ${GAS_FILL.gallons} are supported) and the price field for the price per gallon. The receipt multiplies them, so ${GAS_FILL.gallons} × $${GAS_FILL.pricePerGallon} shows a fuel total of ${usd(GAS_TOTAL)}.`,
      },
      {
        question: "What is the pump number on a gas receipt?",
        answer:
          "The number of the pump the vehicle was filled at, printed as 'Pump 04' or similar. Enter it in the register field and it prints near the top of the receipt.",
      },
      {
        question: "Does a gas station receipt show tax?",
        answer:
          "Most show no tax added to the fuel line, because the price per gallon is the price paid. The template's tax line is 'Fuel Tax (incl.)' at 0%. If your receipt printed a separate tax line, set the rate to match it.",
      },
    ],
    defaults: {
      businessName: "Route 66 Fuel Stop",
      addressLine1: "3401 Highway 66",
      addressLine2: "Flagstaff, AZ 86001",
      phone: "(928) 555-0134",
      taxLabel: "Fuel Tax (incl.)",
      taxRate: 0,
      register: `Pump ${GAS_FILL.pump}`,
      footerMessage: "Drive safe. Thank you!",
      paperStyle: "thermal",
      items: [
        {
          id: id(),
          name: `${GAS_FILL.grade} (Gal)`,
          quantity: GAS_FILL.gallons,
          price: GAS_FILL.pricePerGallon,
        },
      ],
    },
  },
  {
    slug: "taxi",
    name: "Taxi & Rideshare Receipt",
    shortName: "Taxi",
    icon: "🚕",
    // 2026-11-16: "uber receipt generator" is /brands/uber's; this page keeps
    // the taxi and cab variant and links there (lib/sell-links.ts).
    seoTitle: "Free Taxi Receipt Generator — Cab Receipt Template",
    seoDescription:
      "Make a taxi or rideshare trip receipt with fare, distance and tip. Free cab receipt maker with a watermarked PDF & PNG. No sign-up to start.",
    heading: "Taxi, Cab & Rideshare Receipt Generator",
    intro:
      "Generate a taxi or private ride receipt with base fare, distance charges, wait time and tip. Use it to issue receipts if you drive a taxi or private-hire car, or to keep your own record of a ride.",
    useCases: [
      "Receipts for a taxi or private-hire driver's fares",
      "Your own record of a cash ride",
      "Airport transfer documentation",
      "Client billing for travel costs",
    ],
    faqs: [
      {
        question: "How do I make a receipt for a cash taxi ride?",
        answer:
          "Enter the taxi company name, the trip date and time, then add line items such as base fare, distance charge and airport surcharge. Add a tip if you gave one, select Cash as the payment method, and download the PDF for your own records.",
      },
      {
        question: "Can I make a cab receipt for my own taxi business?",
        answer:
          "Yes. Put your company name, phone and cab or medallion number in the header, and your name on the driver line, then give each passenger a receipt for the fare they paid.",
      },
    ],
    guidance: [
      {
        heading: "What goes on a taxi or cab receipt",
        body:
          "A cab receipt carries the company name and phone number, the cab or medallion number and the driver, the date, the pickup and drop-off points with their times, the distance, the fare, any tolls or surcharges, the tip and the total, with how it was paid. This template has a line for each: the cab number and driver sit in the header, and the fare is split into base fare, distance and wait time so a passenger can see how the total was reached.",
      },
      {
        heading: "Issuing receipts as a driver or cab company",
        body:
          "If you drive a taxi or run a small car service, give every passenger a receipt, even for cash fares. Number them in order and keep a copy of each: they are your own record of what you took in, and they answer a passenger who asks later what a trip cost. Check your city's taxi rules for anything a receipt must show; they differ from place to place.",
      },
      {
        heading: "A filled taxi receipt sample",
        body:
          "The sample is a Metro City Taxi trip in New York: a base fare of $3.50, 8.2 miles of distance at $19.68 and $2.50 of wait time, a subtotal of $25.68, then a $4.00 tip for a total of $29.68, with cab #4127 and the driver in the header. Change each line to your own trip and the total follows.",
      },
    ],
    defaults: {
      businessName: "Metro City Taxi",
      addressLine1: "Licensed Taxi Operator",
      addressLine2: "New York, NY",
      phone: "(212) 555-0166",
      taxLabel: "City Surcharge",
      taxRate: 0,
      tip: 4.0,
      cashier: "Driver: J. Alvarez",
      register: "Cab #4127",
      footerMessage: "Thank you for riding with us.",
      paperStyle: "minimal",
      items: [
        { id: id(), name: "Base Fare", quantity: 1, price: 3.5 },
        { id: id(), name: "Distance (8.2 mi)", quantity: 1, price: 19.68 },
        { id: id(), name: "Wait Time", quantity: 1, price: 2.5 },
      ],
    },
  },
  {
    slug: "hotel",
    name: "Hotel Receipt",
    shortName: "Hotel",
    icon: "🏨",
    seoTitle: "Free Hotel Receipt Generator — Lodging Invoice Maker",
    seoDescription:
      "Create a hotel stay receipt with room rate, nights, taxes and fees. Free hotel folio maker — watermarked PDF or PNG download. No sign-up to start.",
    heading: "Hotel Receipt Generator",
    intro:
      "Build a hotel folio-style receipt with nightly room rate, occupancy taxes, resort fees and incidentals. Use it to issue folios for a small hotel or B&B, or to keep your own record of a stay.",
    useCases: [
      "Folios for a guesthouse, B&B or small hotel",
      "Keep your own record of a hotel stay",
      "Travel budget records",
      "Booking and travel app mockups",
    ],
    faqs: [
      {
        question: "How do I show multiple nights on a hotel receipt?",
        answer:
          "Set the quantity to the number of nights and the price to the nightly rate — for example 3 nights × $129.00. Add separate line items for resort fees, parking or room service, and set the occupancy tax rate to match your city.",
      },
    ],
    defaults: {
      businessName: "Harborview Hotel & Suites",
      addressLine1: "200 Seaside Boulevard",
      addressLine2: "San Diego, CA 92101",
      phone: "(619) 555-0123",
      taxLabel: "Occupancy Tax",
      taxRate: 10.5,
      footerMessage: "We hope you enjoyed your stay!",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Deluxe King Room (Night)", quantity: 3, price: 129.0 },
        { id: id(), name: "Resort Fee (Night)", quantity: 3, price: 25.0 },
        { id: id(), name: "Valet Parking (Night)", quantity: 3, price: 18.0 },
      ],
    },
  },
  {
    slug: "retail-store",
    name: "Retail Store Receipt",
    shortName: "Retail",
    icon: "🏬",
    // 2026-11-16: "store receipt" first — the page ranks ~17 for it.
    seoTitle: "Store Receipt Generator — Retail Receipt Template",
    seoDescription:
      `Make a store receipt online with SKUs, quantities, discounts and sales tax. Watermarked PDF or PNG is free; Pro from ${PRO_FROM} a week removes it.`,
    heading: "Store Receipt Generator: Make a Retail Store Receipt",
    intro:
      "Create a department store or boutique receipt with SKU-style line items, sales tax and card payment details. Handy for a shop's own sales, expense records and point-of-sale mockups.",
    // 2026-11-03: deepened (Notion "Get the 7 templates closest to page 1 into
    // the top 10"). The FAQ that said retailers accept a recreated receipt for
    // a warranty claim is gone: it was untrue as a rule and invited misuse.
    leadAnswer:
      "A retail store receipt shows the store's name, address and store number, the date and time, and the register, transaction and cashier. Each item prints with its SKU or UPC and price, with any discount underneath. After the subtotal come sales tax, the total and the payment, then the return policy and, on many receipts, a barcode the store scans to find the sale for a return.",
    fields: [
      {
        name: "Store number and register",
        description:
          "Chains print a store number with the register, transaction and cashier, so a return can be traced to the original sale.",
      },
      {
        name: "SKU or UPC",
        description:
          "An item code on every line, under the name or before it. Turn on the option to print the SKU or UPC before each item name to put it first.",
      },
      {
        name: "Quantity and unit price",
        description:
          "Several of the same item print as a quantity and unit price, for example 2 @ $19.99.",
      },
      {
        name: "Discounts",
        description:
          "An item discount prints under the item it reduces; a whole-order coupon comes off before tax.",
      },
      {
        name: "Sales tax",
        description:
          "One tax line at the combined state, county and city rate for the store's address.",
      },
      {
        name: "Barcode",
        description:
          "Encodes the transaction so the store can find the sale for a return or exchange. Switch it on in the builder.",
      },
      {
        name: "Return policy",
        description:
          "The return window in the footer, for example Returns accepted within 30 days with receipt.",
      },
      {
        name: "Payment",
        description:
          "Cash with change, or the card type with the last four digits only.",
      },
    ],
    howToSteps: [
      "Open the Retail Store template: it loads with a store, three items and the 10.25% combined sales tax rate charged in Chicago.",
      "Enter the store's name, address and phone, the date and time, and the register and cashier.",
      "Add each item with its SKU, quantity and unit price, and any discounts.",
      "Set the tax rate for your store's address, turn on the barcode if you want one, and put your return policy in the footer.",
      `Choose the payment method, then download a PDF or PNG with no account — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "Store receipt: the fields to fill in",
        body:
          "A store receipt starts with the shop's name, address and phone, then the date and time. Each item gets its own line: the name, the SKU if you use one, the quantity and the price. Discounts go under the item they reduce, and sales tax is worked out on the subtotal after discounts. The payment line closes it: cash with change, or the card type with the last four digits.\n\n" +
          "Fill those in on the template above and the totals work themselves out. Add a return policy in the footer if your shop has one.",
      },
      {
        heading: "Retail receipt for a shop's own sales",
        body:
          "A retail receipt is what a shop hands a customer at the till, and a small shop without a point-of-sale system can issue one from this template. Number each receipt in sequence and keep a copy, so every sale can be matched to its receipt later. For a shop that sells one kind of goods, the specialised store templates linked at the top of this page start with the right sample items.",
      },
      {
        heading: "What the numbers on a store receipt are for",
        body:
          "A store checks a return against its own sales record. The store, register and transaction numbers, or the barcode, point back to the sale in the store's system, and the date is checked against the return window. That is why a store receipt prints those numbers at all.\n\n" +
          "If you run a shop, keep them unique and in sequence so any receipt you issue can be matched to its sale later. If you are a customer who has lost a receipt, ask the store to look the sale up by card or loyalty account; that is the route a return desk accepts.",
      },
      {
        heading: "How the tax line is worked out",
        body:
          "The tax line is the combined state, county and city rate applied to the taxable subtotal after discounts. This template's sample uses 10.25%, the combined rate in Chicago: $114.43 of goods carries $11.73 of tax. Use the rate for your own store's address, which you can find on your state revenue department's website.",
      },
    ],
    useCases: [
      "Receipts for a shop's own sales",
      "Itemized records of a purchase",
      "Bookkeeping for a small shop",
      "Retail POS system mockups",
    ],
    faqs: [
      {
        question: "Can I use a receipt from this template for a warranty claim?",
        answer:
          "A warranty claim needs proof of the original purchase, which the retailer or manufacturer checks against its own records. If you have lost the receipt, ask the store to look up or reprint the sale, or use your card statement and order history. Use this template for your own records and for receipts you issue from your own shop.",
      },
      {
        question: "What is the SKU on a store receipt?",
        answer:
          "The store's item code. It prints under or before each item name so the store can identify exactly what was sold. Enter it in the item's SKU field.",
      },
    ],
    defaults: {
      businessName: "Urban Outfit Co.",
      addressLine1: "55 Commerce Plaza",
      addressLine2: "Chicago, IL 60611",
      phone: "(312) 555-0188",
      taxLabel: "Sales Tax",
      taxRate: 10.25,
      footerMessage: "Returns accepted within 30 days with receipt.",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Cotton T-Shirt M Navy", quantity: 2, price: 19.99 },
        { id: id(), name: "Slim Jeans 32x32", quantity: 1, price: 49.95 },
        { id: id(), name: "Canvas Belt", quantity: 1, price: 24.5 },
      ],
    },
  },
  {
    slug: "pharmacy",
    name: "Pharmacy Receipt",
    shortName: "Pharmacy",
    icon: "💊",
    // 2026-11-16: leads with "Pharmacy Receipt Template"; Rx and OTC sections
    // added, and the HSA/FSA claim positioning removed by the owner's brief.
    seoTitle: "Pharmacy Receipt Template — Rx & OTC Receipt Maker",
    seoDescription:
      `Make a pharmacy receipt with Rx lines, OTC items and sales tax. Edit online; the watermarked PDF is free and Pro from ${PRO_FROM} a week removes the watermark.`,
    heading: "Pharmacy Receipt Generator for Rx and OTC Purchases",
    intro:
      "Fill in a pharmacy receipt template with prescription (Rx) lines, over-the-counter medicine and personal care items, then download it as a PDF or PNG.",
    // 2026-11-03: deepened (Notion "Get the 7 templates closest to page 1 into
    // the top 10"): prescription vs OTC lines and how each is taxed. The FAQ
    // that offered a recreated receipt for an HSA claim is gone.
    leadAnswer:
      "A pharmacy receipt mixes two kinds of line. Over-the-counter items ring up like any store sale, with a short product name, the pack size and the price. A prescription usually prints as an Rx number with the amount you paid, which is the copay rather than the drug's full price. Prescription lines are normally untaxed, while over-the-counter medicine is taxed in some states and not others.",
    fields: [
      {
        name: "Pharmacy name and address",
        description:
          "The store or pharmacy name, address and phone. Chains also print a store number.",
      },
      {
        name: "Register, transaction and cashier",
        description:
          "The register, transaction and cashier near the top. Use the Register ID and Cashier fields.",
      },
      {
        name: "Over-the-counter items",
        description:
          "Medicine, vitamins and personal-care items with a short name, strength and pack size, for example IBUPROFEN 200MG 100CT.",
      },
      {
        name: "Prescription line",
        description:
          "An Rx number and the amount you paid. Enter it as an item named with the Rx number, the copay as the price, and tick 'Not taxed'.",
      },
      {
        name: "Sales tax",
        description:
          "Tax on the taxable lines only. Cosmetics and household items are taxed in full; over-the-counter medicine depends on the state.",
      },
      {
        name: "Savings",
        description:
          "Sale prices and loyalty savings print under the item they reduce, and many drugstores total them after the total.",
      },
      {
        name: "Payment",
        description:
          "Cash, or the card type with the last four digits only.",
      },
    ],
    howToSteps: [
      "Open the Pharmacy template: it loads with a drugstore and three over-the-counter items.",
      "Enter the pharmacy's name, address and phone, the date and time, and the register and cashier.",
      "Add each item with its strength and pack size in the name. For a prescription, name the line with its Rx number, enter the copay as the price and tick 'Not taxed'.",
      "Set the sales tax rate your state charges on over-the-counter items, and tick 'Not taxed' on anything it exempts.",
      `Choose the payment method, then download a PDF or PNG with no account — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "Prescription and over-the-counter lines are taxed differently",
        body:
          "Prescription medicine is exempt from sales tax in almost every US state, so a prescription line normally prints with no tax. Over-the-counter medicine is a state-by-state question: some states exempt it like a prescription, others tax it as ordinary merchandise. Cosmetics, snacks and household items are taxed at the full rate.\n\n" +
          "That is why a pharmacy receipt can show a tax line far smaller than the rate times the subtotal. Tick 'Not taxed' on the lines your state exempts, and the tax is worked out on the rest.",
      },
      {
        heading: "Rx lines: Rx number, quantity and copay",
        body:
          "A prescription line names the prescription by its Rx number rather than the drug, for example RX 4471920. Put the quantity dispensed in the line's name or quantity field, and enter the copay, the amount actually paid at the counter, as the price. Tick 'Not taxed', since prescription medicine is untaxed almost everywhere in the US.",
      },
      {
        heading: "OTC lines: name, strength and pack size",
        body:
          "Over-the-counter items ring up like any store sale. Write each one the way a drugstore prints it, short and in capitals if you like, with the strength and pack size in the name: IBUPROFEN 200MG 100CT. Set the quantity and price, and leave tax on unless your state exempts that item.",
      },
    ],
    useCases: [
      "Receipts for an independent pharmacy's counter sales",
      "Personal records of health and pharmacy spending",
      "Household health budgeting",
      "Healthcare app design mockups",
    ],
    faqs: [
      {
        question: "How do I add a prescription to a pharmacy receipt?",
        answer:
          "Add a line named with the Rx number, for example RX 4471920, enter the amount you paid as the price, and tick 'Not taxed'. Prescription lines usually show the copay rather than the drug's full price.",
      },
      {
        question: "Is medicine taxed on a pharmacy receipt?",
        answer:
          "Prescription medicine is untaxed in almost every US state. Over-the-counter medicine is taxed in some states and exempt in others, and cosmetics and household items are taxed in full, so set the rate and the 'Not taxed' boxes to match your state.",
      },
    ],
    defaults: {
      businessName: "WellCare Pharmacy",
      addressLine1: "910 Health Plaza Drive",
      addressLine2: "Denver, CO 80202",
      phone: "(303) 555-0155",
      taxLabel: "Sales Tax",
      taxRate: 4.81,
      footerMessage: "Your health, our priority.",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Ibuprofen 200mg 100ct", quantity: 1, price: 8.99 },
        { id: id(), name: "Vitamin D3 2000IU", quantity: 1, price: 12.49 },
        { id: id(), name: "Adhesive Bandages 40ct", quantity: 1, price: 4.79 },
      ],
    },
  },
  {
    slug: "bar",
    name: "Bar & Pub Receipt",
    shortName: "Bar",
    icon: "🍺",
    // 2026-11-18: "bar receipt" first — the page ranks ~7 for it.
    seoTitle: "Bar Receipt Template — Pub & Bar Tab Receipt Generator",
    seoDescription:
      `Make a bar tab receipt with drinks, tax and tip, with a live preview. Watermarked PDF or PNG is free; Pro from ${PRO_FROM} a week removes it.`,
    heading: "Bar Receipt Template: Pub & Bar Tab Receipts",
    intro:
      `Make a bar tab receipt with drinks, appetizers, tax and gratuity. Use it to issue tabs if you run a bar, or to keep your own record of a night out. Fill it in on the editor; the PDF or PNG download is free with a watermark, and Pro removes it from ${PRO_TERMS}.`,
    useCases: [
      "Tabs for a bar's own customers",
      "Bookkeeping for a bar or pub",
      "Keep your own record of a night out",
      "Hospitality POS mockups",
    ],
    faqs: [
      {
        question: "How do I add gratuity to a bar receipt?",
        answer:
          "Use the tip field for gratuity — it is added after tax like a genuine bar tab. For large groups you can mirror an automatic 18% service charge by calculating it from the subtotal and entering that amount as the tip.",
      },
    ],
    defaults: {
      businessName: "The Brass Tap House",
      addressLine1: "77 River North Street",
      addressLine2: "Nashville, TN 37201",
      phone: "(615) 555-0144",
      taxLabel: "Sales Tax",
      taxRate: 9.25,
      tip: 8.0,
      cashier: "Bartender: Mike",
      footerMessage: "Drink responsibly. Cheers!",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Craft IPA Draft 16oz", quantity: 3, price: 7.5 },
        { id: id(), name: "House Margarita", quantity: 2, price: 11.0 },
        { id: id(), name: "Loaded Nachos", quantity: 1, price: 13.95 },
      ],
    },
  },
  {
    slug: "salon",
    name: "Salon & Spa Receipt",
    shortName: "Salon",
    icon: "💇",
    seoTitle: "Free Salon Receipt Generator — Spa & Beauty Receipt Maker",
    seoDescription:
      "Make a salon, spa or barbershop receipt for services and products. Free receipt generator with watermarked PDF & PNG download. No sign-up to start.",
    heading: "Salon & Spa Receipt Generator",
    intro:
      "Create a receipt for haircuts, styling, spa treatments and beauty products. Ideal for independent stylists who need to give clients a professional receipt, and for clients tracking personal care expenses.",
    useCases: [
      "Independent stylists issuing client receipts",
      "Spa service records",
      "Beauty product purchase documentation",
      "Booking app design mockups",
    ],
    faqs: [
      {
        question: "I'm an independent stylist — can I issue receipts to clients with this?",
        answer:
          "Yes. Enter your business name and contact details, list the services performed with prices, add tax if you collect it, and download the PDF for your client. It is a quick alternative to a POS system for small independent businesses.",
      },
    ],
    defaults: {
      businessName: "Luxe Hair Studio",
      addressLine1: "24 Fashion Avenue",
      addressLine2: "Miami, FL 33101",
      phone: "(305) 555-0171",
      taxLabel: "Sales Tax",
      taxRate: 7.0,
      tip: 12.0,
      cashier: "Stylist: Ana",
      footerMessage: "Book your next visit online!",
      paperStyle: "minimal",
      items: [
        { id: id(), name: "Women's Cut & Style", quantity: 1, price: 65.0 },
        { id: id(), name: "Full Color Treatment", quantity: 1, price: 95.0 },
        { id: id(), name: "Argan Oil Serum", quantity: 1, price: 28.0 },
      ],
    },
  },
  {
    slug: "auto-repair",
    name: "Auto Repair Receipt",
    shortName: "Auto",
    icon: "🔧",
    // 2026-11-16: this page owns "mechanic receipt"; the how-to posts hand
    // their readers here.
    seoTitle: "Auto Repair & Mechanic Receipt Template — Parts & Labor",
    seoDescription:
      `Make an auto repair or mechanic receipt with parts, labor, vehicle and warranty. Free watermarked PDF or PNG; Pro from ${PRO_FROM} a week removes the watermark.`,
    heading: "Auto Repair & Mechanic Receipt Template",
    intro:
      "Build a mechanic shop receipt with parts, labor hours and shop fees. Useful for vehicle maintenance records, warranty documentation and resale history.",
    useCases: [
      "Vehicle maintenance history for resale",
      "Warranty and insurance documentation",
      "Fleet maintenance records",
      "Small shop invoicing without a POS",
    ],
    faqs: [
      {
        question: "How do I show labor hours on an auto repair receipt?",
        answer:
          "Add a line item like 'Labor' with the quantity set to hours and the price set to your hourly rate — for example 2.5 × $95.00. List parts as separate items so the receipt clearly separates parts from labor, as service invoices normally do.",
      },
    ],
    guidance: [
      {
        heading: "What a mechanic receipt includes",
        body:
          "Parts and labor on separate lines: each part with its name and price, and labor as hours times the shop's hourly rate. The vehicle it was done on, by year, make and model with the VIN or plate, so the receipt can only belong to one car. Add the mileage at the time of service if you record it. Then the warranty the shop gives on the work, which on the sample sits in the footer: 12 months or 12,000 miles on parts and labor.\n\n" +
          `Put the vehicle details in a line of their own, and the warranty in the footer. The free download carries a watermark; a clean copy needs Pro from ${PRO_TERMS}.`,
      },
    ],
    defaults: {
      businessName: "Precision Auto Care",
      addressLine1: "1500 Industrial Parkway",
      addressLine2: "Columbus, OH 43204",
      phone: "(614) 555-0139",
      taxLabel: "Sales Tax",
      taxRate: 7.5,
      register: "Bay 2",
      footerMessage: "12-month / 12,000-mile warranty on parts & labor.",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Synthetic Oil Change", quantity: 1, price: 69.95 },
        { id: id(), name: "Brake Pads (Front Set)", quantity: 1, price: 89.0 },
        { id: id(), name: "Labor (hrs)", quantity: 1.5, price: 95.0 },
      ],
    },
  },
  {
    slug: "oil-change-receipt",
    name: "Oil Change Receipt",
    shortName: "Oil Change",
    icon: "🛢️",
    seoTitle: "Free Oil Change Receipt Generator & Template",
    seoDescription:
      "Make an oil change receipt with the mileage, oil grade, filter and next service due: the maintenance record a warranty claim or a car buyer asks for.",
    heading: "Oil Change Receipt Generator",
    intro:
      "Create an oil change receipt that records what a routine service actually proves: when it happened, at what mileage, with what oil, and when the next one is due. Quick-lube shops, independent mechanics and owners keeping their own service history all use the same few fields.",
    leadAnswer:
      "An oil change receipt shows the service date, the odometer reading, the oil grade and quantity, the filter, the price and when the next change is due. Keep every one: together they are the maintenance history a used-car buyer will ask to see.",
    useCases: [
      "A service record for your own car's maintenance log",
      "Service history for a private car sale",
      "Quick-lube and mobile mechanic receipts",
      "Fleet and company-car maintenance logs",
    ],
    fields: [
      {
        name: "Service date",
        description:
          "The day the oil was changed. Warranty and lease terms count intervals in time as well as miles, so the date matters as much as the mileage.",
      },
      {
        name: "Odometer reading",
        description:
          "The mileage at the time of service. It is the figure that proves the change happened inside the manufacturer's interval.",
      },
      {
        name: "Vehicle",
        description:
          "Year, make and model, and ideally the VIN or plate, so the receipt can only belong to one car.",
      },
      {
        name: "Oil grade and quantity",
        description:
          "The viscosity and type (for example 0W-20 full synthetic) and how many quarts went in. Owner's manuals specify both, and a warranty question can turn on them.",
      },
      {
        name: "Filter",
        description:
          "Whether the filter was replaced, and with which part. A change without a new filter is a different service.",
      },
      {
        name: "Labor and fees",
        description:
          "The labor charge and any shop-supply or disposal fee on their own lines, so the total can be checked.",
      },
      {
        name: "Next service due",
        description:
          "The mileage or date of the next change. It is the line customers read most, and it shows the interval the shop recommended.",
      },
      {
        name: "Business details",
        description:
          "The shop's name, address and phone number. A receipt that names who did the work is the one a warranty company will accept.",
      },
    ],
    howToSteps: [
      "Enter the shop name, address and phone number.",
      "Add the vehicle and the odometer reading at the time of service.",
      "List the oil (grade and quarts), the filter, labor and any disposal fee as separate lines.",
      "Set the next service due, by mileage or date.",
      "Download the PDF or PNG and give the customer a copy.",
    ],
    guidance: [
      {
        heading: "Why the receipt matters for your warranty",
        body:
          "You do not have to use the dealer to keep a new-car warranty. The {cite:ftc-auto-warranties|FTC} says it is illegal for a dealer to deny warranty coverage because routine maintenance was done by someone else. That right only helps if you can show the maintenance happened, and the FTC's advice is to keep records of oil changes and your service receipts.\n\nSo the receipt is the evidence. A quick-lube receipt with the date, mileage and oil grade answers the question a warranty company asks when an engine fails: was the car serviced on schedule, with the right oil?",
      },
      {
        heading: "Mileage is the field that does the work",
        body:
          "Most manufacturers set the oil interval in miles and months, whichever comes first. A receipt with a date but no odometer reading cannot show the interval was kept, and that is the gap a dispute opens.\n\nWrite the reading at the time of service, not an estimate, and print the next-due mileage on the same receipt so the customer and the shop are working from the same number.",
      },
    ],
    sources: ["ftc-auto-warranties"],
    faqs: [
      {
        question: "What should an oil change receipt include?",
        answer:
          "The service date, the odometer reading, the vehicle, the oil grade and quantity, the filter, labor and fees, the total, and when the next change is due.",
      },
      {
        question: "Do I need oil change receipts to keep my warranty?",
        answer:
          "The FTC says a dealer cannot deny coverage just because someone else did the maintenance, and advises keeping records of oil changes. The receipts are how you show the car was maintained.",
      },
      {
        question: "Can I make a receipt for an oil change I did myself?",
        answer:
          "You can record your own service, and you should keep the receipt for the oil and filter you bought alongside it. Your own log is weaker evidence than a shop's receipt, so keep both.",
      },
      {
        question: "How long should I keep oil change receipts?",
        answer:
          "For as long as you own the car. They are the service history a buyer asks for and the record a warranty claim needs.",
      },
    ],
    defaults: {
      businessName: "Express Lube & Tire",
      addressLine1: "2210 Commerce Street",
      addressLine2: "Dallas, TX 75201",
      phone: "(214) 555-0182",
      taxLabel: "Sales Tax",
      taxRate: 8.25,
      register: "Bay 1",
      footerMessage: "Next service due: 47,850 mi or Apr 2027, whichever comes first.",
      paperStyle: "thermal",
      sections: [
        {
          title: "Vehicle",
          rows: [
            { label: "Vehicle", value: "2021 Toyota Camry" },
            { label: "Odometer", value: "42,850 mi" },
            { label: "Next due", value: "47,850 mi" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Full Synthetic 0W-20 (qt)", quantity: 5, price: 8.99 },
        { id: id(), name: "Oil Filter", quantity: 1, price: 12.99 },
        { id: id(), name: "Labor", quantity: 1, price: 24.99 },
        { id: id(), name: "Disposal Fee", quantity: 1, price: 3.5 },
      ],
    },
  },
  {
    slug: "rent-receipt-india",
    name: "Rent Receipt (India)",
    shortName: "Rent (India)",
    icon: "🏠",
    seoTitle: "Rent Receipt Format for HRA — Free Rent Receipt Generator",
    seoDescription:
      "Rent receipt format for HRA in India: tenant, landlord, property, rent in ₹, period, payment mode, landlord PAN and revenue stamp. Download as PDF or PNG.",
    heading: "Rent Receipt Generator (India)",
    intro:
      "Create a rent receipt in the format employers in India accept for HRA: tenant and landlord names, the rented property's address, the rent in rupees, the period it covers and how it was paid, with space for the landlord's PAN, signature and revenue stamp.",
    leadAnswer:
      "A rent receipt for HRA shows the tenant's name, the landlord's name and address, the property address, the rent amount in rupees, the period covered, the payment date and mode, and the landlord's signature. Add the landlord's PAN if your rent for the year exceeds ₹1,00,000, and a ₹1 revenue stamp on a cash payment above ₹5,000.",
    useCases: [
      "HRA proof for your employer (Form 124)",
      "Monthly receipts from a landlord to a tenant",
      "Cash rent payments that need a paper record",
      "Rent paid to a parent who owns the home",
    ],
    fields: [
      { name: "Tenant's name", description: "As it appears in your salary records, so payroll can match the receipt to you." },
      { name: "Landlord's name and address", description: "The person you pay rent to, and where they can be reached." },
      { name: "Property address", description: "The address you actually live at and pay rent for." },
      { name: "Rent amount", description: "In rupees, ideally in figures and in words, for the period stated." },
      { name: "Period covered", description: "For example, rent for October 2026. Monthly, quarterly or annual receipts all work if each states its period." },
      { name: "Date and mode of payment", description: "When the rent was paid, and how: cash, cheque, UPI or bank transfer." },
      { name: "Landlord's PAN", description: "Mandatory when the rent you pay in the year exceeds ₹1,00,000." },
      { name: "Signature and revenue stamp", description: "The landlord signs every receipt. A cash payment above ₹5,000 also needs a ₹1 revenue stamp, signed across." },
    ],
    howToSteps: [
      "Enter the landlord's name and the property address.",
      "Enter the tenant's name.",
      "Add a line for the period, for example Rent for October 2026, with the amount in rupees.",
      "Record the payment date and mode, and the landlord's PAN if your annual rent exceeds ₹1,00,000.",
      "Download, print and have the landlord sign it. Add a ₹1 revenue stamp for a cash payment above ₹5,000.",
    ],
    guidance: [
      {
        heading: "What your employer checks",
        body:
          "Salaried employees claim the HRA exemption through their employer, who reads the rent receipts with the declaration on Form 124 (it replaced Form 12BB from 1 April 2026). Payroll looks for three things: that the receipts cover the months claimed, that the amounts match the declaration, and that the landlord's PAN is there once the year's rent passes ₹1,00,000.\n\nThe exemption is only available under the old tax regime. Under the new regime, now the default, HRA is fully taxable and rent receipts do not reduce your tax.",
      },
      {
        heading: "The revenue stamp is about cash",
        body:
          "Under the Indian Stamp Act, 1899, a receipt for a cash payment of more than ₹5,000 needs a ₹1 revenue stamp, signed across by the person receiving the money. Rent paid by cheque, UPI or bank transfer does not need one, because the payment leaves its own record. Some employers ask for a stamp on every receipt above ₹5,000 anyway; it costs ₹1, so follow your payroll team's rule.",
      },
    ],
    faqs: [
      {
        question: "What is the format of a rent receipt for HRA?",
        answer:
          "Tenant's name, landlord's name and address, property address, rent amount in rupees, period covered, payment date and mode, and the landlord's signature, plus the landlord's PAN above ₹1,00,000 a year and a revenue stamp on cash payments above ₹5,000.",
      },
      {
        question: "Is a revenue stamp mandatory on rent receipts?",
        answer:
          "For cash payments above ₹5,000, yes: a ₹1 revenue stamp. Payments by cheque, UPI or bank transfer do not need one, though some employers ask for it anyway.",
      },
      {
        question: "When is the landlord's PAN required?",
        answer: "When the rent you pay in the financial year exceeds ₹1,00,000.",
      },
      {
        question: "Can I generate rent receipts online?",
        answer:
          "Yes, for rent you actually paid, signed by your landlord. A receipt for rent that was never paid is a false claim, and employers and the Income Tax Department can ask for bank records.",
      },
    ],
    defaults: {
      businessName: "Rajesh Kumar (Landlord)",
      addressLine1: "Flat 302, Shanti Apartments, 14th Main Road",
      addressLine2: "Indiranagar, Bengaluru 560038",
      phone: "",
      currency: "INR",
      taxLabel: "Tax",
      taxRate: 0,
      greeting: "RENT RECEIPT",
      cashier: "Received by: Rajesh Kumar",
      paymentMethod: "Mobile Payment",
      hideStoreLine: true,
      showBarcode: false,
      dateOrder: "dmy",
      footerMessage: "Received with thanks. Landlord's signature: ____________",
      cardLastFour: "", // paid by UPI: no card digits on the payment line
      paperStyle: "modern",
      sections: [
        {
          title: "Tenant",
          rows: [
            { label: "Name", value: "Priya Sharma" },
            { label: "Property", value: "Flat 302, Shanti Apartments, Bengaluru" },
          ],
        },
        {
          title: "Landlord",
          rows: [
            { label: "PAN", value: "XXXXX0000X" },
            { label: "Paid via", value: "UPI" },
          ],
        },
      ],
      items: [{ id: id(), name: "Rent for October 2026", quantity: 1, price: 18000 }],
    },
  },
  {
    slug: "fuel-bill",
    name: "Fuel Bill",
    shortName: "Fuel Bill",
    icon: "⛽",
    seoTitle: "Fuel Bill Generator — Petrol Pump Bill Format (₹)",
    seoDescription:
      "Make a petrol pump fuel bill in rupees: station, bill number, date, nozzle, product, rate per litre, volume, vehicle number and payment mode. PDF or PNG.",
    heading: "Fuel Bill Generator",
    intro:
      "Create a petrol or diesel bill in the format Indian petrol pumps print: the station, bill number, date and time, nozzle, product, rate per litre, litres filled, amount, vehicle number and payment mode. Use it to record a real fill-up when the pump's printer did not issue a bill.",
    leadAnswer:
      "A fuel bill shows the petrol pump's name and address, the bill number, the date and time, the product (petrol or diesel), the rate per litre, the litres filled, the amount in rupees, the vehicle number and the payment mode. Petrol and diesel are outside GST, so there is no GST line: the taxes are already in the price per litre.",
    useCases: [
      "Recording a real fill-up when the pump printer failed",
      "Fuel logs for a company car or a fleet",
      "Monthly fuel records for your own budgeting",
      "Bills for a petrol pump that has no printer",
    ],
    fields: [
      { name: "Pump name and address", description: "The petrol pump and its dealer or company, so the bill can be traced to one station." },
      { name: "Bill number", description: "The pump's own sequence number for the transaction." },
      { name: "Date and time", description: "When the vehicle was filled, written day-first as Indian bills print it." },
      { name: "Nozzle", description: "The nozzle or dispenser number used." },
      { name: "Product", description: "Petrol, diesel, or a premium grade, as named at the pump." },
      { name: "Rate and volume", description: "The price per litre on the day and the litres filled. Amount equals rate times volume." },
      { name: "Vehicle number", description: "The registration number of the vehicle filled. Fleet and company-car records depend on it." },
      { name: "Payment mode", description: "Cash, card or UPI." },
    ],
    howToSteps: [
      "Enter the petrol pump's name and address.",
      "Set the date and time of the fill-up.",
      "Enter the nozzle, product, rate per litre, litres and vehicle number from the pump display.",
      "Check that the amount equals rate times litres, and set the payment mode.",
      "Download the PDF or PNG and keep it with your fuel records.",
    ],
    guidance: [
      {
        heading: "Why a fuel bill has no GST line",
        body:
          "Petrol, diesel, aviation turbine fuel, natural gas and crude oil were kept outside GST when it was introduced. They are taxed through central excise duty and state VAT instead, and both are already inside the price per litre shown at the pump. So a petrol pump bill shows the rate, the volume and the amount, and no separate tax line.",
      },
      {
        heading: "Fuel reimbursement needs the pump's own bill",
        body:
          "Many employers reimburse fuel against monthly bills issued by the fuel station. A bill made here is not issued by a pump, so it is not proof of purchase for a reimbursement claim: if the pump did not print one, ask it for a duplicate or keep your card or UPI record. Use this template for a fuel station's own bills, your own fuel log, or samples. Claiming reimbursement or a tax benefit with bills for fuel you did not buy is a false claim, and employers increasingly check bills against card, UPI and FASTag records. Keep the payment record with every bill.",
      },
    ],
    faqs: [
      {
        question: "What should a petrol pump bill include?",
        answer:
          "The pump's name and address, the bill number, the date and time, the nozzle, the product, the rate per litre, the litres filled, the amount, the vehicle number and the payment mode.",
      },
      {
        question: "Is there GST on a fuel bill?",
        answer:
          "No. Petrol and diesel are outside GST. They carry central excise and state VAT, which are already included in the price per litre.",
      },
      {
        question: "Can I use a generated fuel bill for reimbursement?",
        answer:
          "No. A bill you make is not issued by the fuel station, so it is not proof of purchase for a reimbursement claim. Ask the pump for a duplicate bill or use your card or UPI payment record. Bills for fuel never bought are false claims, and employers check them against payment records.",
      },
      {
        question: "How do I calculate the amount on a fuel bill?",
        answer: "Multiply the rate per litre by the litres filled. A bill where the amount does not match rate times volume will be questioned.",
      },
    ],
    defaults: {
      businessName: "Shree Ganesh Fuels",
      addressLine1: "NH-48, Near Toll Plaza, Manesar",
      addressLine2: "Gurugram, Haryana 122051",
      phone: "",
      currency: "INR",
      taxLabel: "Tax",
      taxRate: 0,
      greeting: "FUEL BILL",
      paymentMethod: "Mobile Payment",
      hideStoreLine: true,
      showBarcode: false,
      dateOrder: "dmy",
      footerMessage: "Thank you. Visit again.",
      cardLastFour: "", // paid by UPI: no card digits on the payment line
      paperStyle: "thermal",
      sections: [
        {
          title: "Fuel details",
          rows: [
            { label: "Nozzle", value: "03" },
            { label: "Product", value: "Petrol" },
            { label: "Rate (₹/L)", value: "94.98" },
            { label: "Volume (L)", value: "31.59" },
            { label: "Vehicle No", value: "HR 26 XX 0000" },
          ],
        },
      ],
      items: [{ id: id(), name: "Petrol 31.59 L @ ₹94.98", quantity: 1, price: 3000.42 }],
    },
  },
  {
    slug: "vat-receipt",
    name: "VAT Receipt",
    shortName: "VAT",
    icon: "🇬🇧",
    seoTitle: "VAT Receipt Template — Free UK VAT Receipt Generator",
    seoDescription:
      "Make a UK VAT receipt: your VAT registration number, tax point, items, the VAT rate and amount, and the total in pounds. Download as PDF or PNG.",
    heading: "VAT Receipt Generator (UK)",
    intro:
      "Create a VAT receipt for a sale in the UK, showing your VAT registration number, the date of supply, what was sold, the VAT rate and amount, and the total in pounds. For sales up to £250 it can serve as a simplified VAT invoice; above that, your customer may need a full one.",
    leadAnswer:
      "A UK VAT receipt shows the seller's name, address and VAT registration number, the date of supply (tax point), a description of what was sold, and for each VAT rate the rate and the total including VAT. For sales of £250 or less, that is a valid simplified VAT invoice; VAT-registered customers buying more need a full VAT invoice.",
    useCases: [
      "VAT receipts for business customers who reclaim VAT",
      "Simplified VAT invoices for sales up to £250",
      "Sole traders and small shops without a till",
      "Replacing a VAT receipt a customer asks for later",
    ],
    fields: [
      { name: "Seller's name and address", description: "Your trading name and business address." },
      { name: "VAT registration number", description: "Nine digits, usually shown with the GB prefix. Without it, a VAT-registered customer cannot reclaim the VAT." },
      { name: "Date of supply (tax point)", description: "When the goods or services were supplied. It decides which VAT return the sale falls into." },
      { name: "Description", description: "Enough to identify what was sold. 'Goods' is not enough; 'A4 printer paper, 5 reams' is." },
      { name: "VAT rate", description: "20% standard, 5% reduced or 0% zero-rated, shown for each rate on the receipt." },
      { name: "VAT amount", description: "The VAT charged, so a business customer knows what to reclaim." },
      { name: "Total including VAT", description: "What the customer paid. On a simplified invoice this, with the rate, is the minimum." },
      { name: "Customer details", description: "Not needed on a simplified invoice up to £250; required on a full VAT invoice." },
    ],
    howToSteps: [
      "Enter your business name, address and VAT registration number.",
      "Set the date of supply.",
      "List what was sold, with prices excluding VAT.",
      "Set VAT to the right rate (20%, 5% or 0%); the VAT amount and total calculate themselves.",
      "Download the PDF or PNG and give it to the customer.",
    ],
    guidance: [
      {
        heading: "VAT receipt or full VAT invoice?",
        body:
          "Under {cite:hmrc-vat-notice-700|HMRC's VAT guide}, a less detailed VAT invoice is allowed when the total of the supply is £250 or less, including VAT. It needs your name, address and VAT registration number, the time of supply, a description that identifies the goods or services, and for each VAT rate the total including VAT and the rate. It does not need the customer's name or address.\n\nAbove £250, a VAT-registered customer who wants to reclaim the VAT needs a full VAT invoice: an invoice number, the issue date, the customer's name and address, quantities, prices excluding VAT, and the VAT amount, alongside everything above.",
      },
      {
        heading: "Retailers issue them on request",
        body:
          "A shop selling to the public does not have to hand every customer a VAT invoice. HMRC's guidance is that retailers provide one when the customer asks for it, which is usually a business customer who needs it to reclaim VAT. Keep a copy of every VAT receipt you issue: it is part of the records behind your VAT return.",
      },
    ],
    sources: ["hmrc-vat-notice-700"],
    faqs: [
      {
        question: "What is a VAT receipt?",
        answer:
          "A receipt that shows the VAT charged on a sale, with the seller's VAT registration number. For sales up to £250 it can serve as a simplified VAT invoice, which VAT-registered customers use to reclaim VAT.",
      },
      {
        question: "What must a VAT receipt show?",
        answer:
          "The seller's name, address and VAT registration number, the date of supply, a description of what was sold, and for each VAT rate the rate and the total including VAT.",
      },
      {
        question: "When do I need a full VAT invoice instead?",
        answer:
          "When the sale is over £250 including VAT and the customer is VAT registered. A full invoice adds an invoice number, the customer's name and address, quantities, prices excluding VAT and the VAT amount.",
      },
      {
        question: "Can I issue a VAT receipt if I'm not VAT registered?",
        answer:
          "No. Only VAT-registered businesses can charge VAT or show a VAT registration number. If you are not registered, issue an ordinary receipt with no VAT line.",
      },
    ],
    defaults: {
      businessName: "Northgate Stationers Ltd",
      addressLine1: "14 Market Street",
      addressLine2: "Leeds LS1 6DT",
      phone: "",
      currency: "GBP",
      taxLabel: "VAT",
      taxRate: 20,
      greeting: "VAT RECEIPT",
      paymentMethod: "Debit Card",
      hideStoreLine: true,
      showBarcode: false,
      dateOrder: "dmy",
      footerMessage: "Thank you for your custom.",
      paperStyle: "thermal",
      sections: [
        {
          title: "VAT details",
          rows: [
            { label: "VAT Reg No", value: "GB 000 0000 00" },
            { label: "Tax point", value: "Date of sale" },
          ],
        },
      ],
      items: [
        { id: id(), name: "A4 Printer Paper (ream)", quantity: 5, price: 4.15 },
        { id: id(), name: "Black Toner Cartridge", quantity: 1, price: 38.0 },
      ],
    },
  },
  {
    slug: "tax-invoice-australia",
    name: "Tax Invoice (Australia)",
    shortName: "Tax Invoice",
    icon: "🇦🇺",
    seoTitle: "Tax Invoice Template Australia — Free GST Tax Invoice Maker",
    seoDescription:
      "Make an Australian tax invoice with your ABN, the date, items, GST at 10% and the total. Shows the buyer's ABN for sales of $1,000 or more. PDF or PNG.",
    heading: "Tax Invoice Generator (Australia)",
    intro:
      "Create a tax invoice for a sale in Australia: marked as a tax invoice, with your business name and ABN, the date, what you sold, the GST and the total. It works as the receipt a business customer needs to claim a GST credit.",
    leadAnswer:
      "An Australian tax invoice must show that it is intended to be a tax invoice, the seller's identity and ABN, the date, a brief description of what was sold with quantity and price, and the GST, either as an amount or as the words 'Total price includes GST'. For sales of $1,000 or more it must also show the buyer's identity or ABN.",
    useCases: [
      "Tradies and contractors billing a job",
      "Receipts business customers need for GST credits",
      "Sole traders without invoicing software",
      "Re-issuing a tax invoice a customer asks for",
    ],
    fields: [
      { name: "The words 'Tax invoice'", description: "The document has to show it is intended to be a tax invoice. Printing 'Tax invoice' at the top does that." },
      { name: "Seller's identity and ABN", description: "Your business name and your 11-digit Australian Business Number." },
      { name: "Date of issue", description: "The date the tax invoice was issued." },
      { name: "Description, quantity and price", description: "A brief description of each item, with the quantity where it applies and the price." },
      { name: "GST", description: "The GST amount, or the statement 'Total price includes GST' when GST is exactly one-eleventh of the total." },
      { name: "Total", description: "The amount payable including GST." },
      { name: "Buyer's identity or ABN", description: "Required only when the sale is $1,000 or more." },
    ],
    howToSteps: [
      "Enter your business name and ABN.",
      "Set the date of issue.",
      "List each item with its quantity and price excluding GST.",
      "Leave GST at 10%; the GST amount and total calculate themselves.",
      "For a sale of $1,000 or more, add the buyer's name or ABN. Then download the PDF or PNG.",
    ],
    guidance: [
      {
        heading: "Under $1,000, and $1,000 or more",
        body:
          "The {cite:ato-tax-invoices|ATO} sets two levels. Under $1,000, a tax invoice needs to show it is intended to be a tax invoice, the seller's identity and ABN, the date, a brief description with quantity and price, the GST, which can be shown as an amount or, where it is exactly one-eleventh of the total, as the words 'Total price includes GST', and how far each sale on it is taxable. From $1,000, it must also show the buyer's identity or ABN.",
      },
      {
        heading: "When a customer asks for one",
        body:
          "If a customer asks for a tax invoice, the {cite:ato-tax-invoices-when|ATO} requires you to provide it within 28 days, unless the sale was $82.50 or less including GST. Business customers ask because they generally need a tax invoice to claim the GST credit on the purchase. Keep a copy of every one you issue.",
      },
    ],
    sources: ["ato-tax-invoices", "ato-tax-invoices-when"],
    faqs: [
      {
        question: "What must an Australian tax invoice include?",
        answer:
          "That it is intended to be a tax invoice, the seller's identity and ABN, the date, a brief description with quantity and price, and the GST. From $1,000, also the buyer's identity or ABN.",
      },
      {
        question: "Do I have to give a tax invoice?",
        answer:
          "If a customer asks, yes, within 28 days, unless the sale was $82.50 or less including GST.",
      },
      {
        question: "Can a receipt be a tax invoice?",
        answer:
          "Yes, if it shows everything a tax invoice must show. Many Australian receipts are printed with 'Tax invoice' at the top for that reason.",
      },
      {
        question: "Can I issue a tax invoice without being registered for GST?",
        answer:
          "Not with GST on it. Only GST-registered businesses charge GST. If you are not registered, issue an invoice or receipt with no GST.",
      },
    ],
    defaults: {
      businessName: "Harbour Electrical Services",
      addressLine1: "Unit 4, 22 Wharf Road",
      addressLine2: "Newcastle NSW 2300",
      phone: "",
      currency: "AUD",
      taxLabel: "GST",
      taxRate: 10,
      greeting: "TAX INVOICE",
      paymentMethod: "Credit Card",
      hideStoreLine: true,
      showBarcode: false,
      dateOrder: "dmy",
      footerMessage: "Total price includes GST. Thank you for your business.",
      paperStyle: "modern",
      sections: [
        {
          title: "Seller",
          rows: [{ label: "ABN", value: "00 000 000 000" }],
        },
      ],
      items: [
        { id: id(), name: "Call-out Fee", quantity: 1, price: 90.0 },
        { id: id(), name: "Labour (hrs)", quantity: 2, price: 95.0 },
        { id: id(), name: "Double Power Point & Fittings", quantity: 1, price: 48.0 },
      ],
    },
  },
  {
    slug: "rent-receipt-ontario",
    name: "Rent Receipt (Ontario)",
    shortName: "Rent (Ontario)",
    icon: "🍁",
    seoTitle: "Ontario Rent Receipt Template — Free Rent Receipt Generator",
    seoDescription:
      "Make an Ontario rent receipt with the four things the law requires: unit address, tenant names, the amount and date of each payment, and what it was for.",
    heading: "Rent Receipt Generator (Ontario)",
    intro:
      "Create a rent receipt that meets Ontario's rules: the rental unit address, every tenant's name, the amount and date of each payment, and what it was for. Landlords must give one free on request, and tenants use them for the Ontario Trillium Benefit.",
    leadAnswer:
      "An Ontario rent receipt must show, at a minimum, the address of the rental unit, the name of each tenant, the amount and date of each payment, and what each payment was for. A landlord must provide one free of charge whenever a tenant asks, and a former tenant can ask for up to 12 months after the tenancy ends.",
    useCases: [
      "Landlords answering a tenant's request for receipts",
      "Tenants' proof of rent for the Ontario Trillium Benefit",
      "Cash rent payments that need a record",
      "Annual receipts listing every month's payment",
    ],
    fields: [
      { name: "Rental unit address", description: "Required. The full address, including the unit number." },
      { name: "Tenant names", description: "Required. Every tenant on the lease." },
      { name: "Amount of each payment", description: "Required, in Canadian dollars." },
      { name: "Date of each payment", description: "Required. The date the landlord received it." },
      { name: "What it was for", description: "Required: rent, rent deposit, arrears, or another amount." },
      { name: "Period covered", description: "Recommended, for example rent for October 2026, so the receipt cannot be read as a different month." },
      { name: "Landlord's name and signature", description: "Recommended, and worth having for cash payments." },
    ],
    howToSteps: [
      "Enter the landlord's name.",
      "Add the rental unit address and every tenant's name.",
      "Add a line for each payment with its amount, and record the date it was received.",
      "Say what each payment was for, and the period it covers.",
      "Download the PDF, sign it for a cash payment, and give the tenant a copy.",
    ],
    guidance: [
      {
        heading: "What Ontario law requires",
        body:
          "Under {cite:on-rta-s109|section 109 of the Residential Tenancies Act, 2006}, a landlord must give a tenant or former tenant a receipt for rent, a rent deposit, arrears or any other amount paid, free of charge, when asked. A former tenant can ask for up to 12 months after the tenancy ends.\n\n{cite:on-reg-516-06|Ontario Regulation 516/06} sets the minimum contents: the rental unit address, the tenant names, the amount and date of each payment and what it was for, the landlord's name, and the signature of the landlord or an authorized agent. Refusing to give a receipt on request is an offence under the Act, and disputes go to the Landlord and Tenant Board.",
      },
      {
        heading: "One receipt or twelve",
        body:
          "Either is fine. The regulation asks for the amount and date of each payment, so a single annual receipt that lists all twelve payments with their dates meets it. A receipt that only states a yearly total does not. Tenants usually ask in tax season: rent paid feeds the Ontario Trillium Benefit, and the CRA can ask for proof after the claim.",
      },
    ],
    sources: ["on-rta-s109", "on-reg-516-06"],
    faqs: [
      {
        question: "Does an Ontario landlord have to give rent receipts?",
        answer: "Yes, free of charge, whenever the tenant asks. A former tenant can ask for up to 12 months after the tenancy ends.",
      },
      {
        question: "What must an Ontario rent receipt include?",
        answer:
          "At a minimum, the rental unit address, the tenant names, the amount and date of each payment, and what each payment was for.",
      },
      {
        question: "Can a landlord charge for a rent receipt?",
        answer: "No. Section 109 requires the receipt to be provided free of charge.",
      },
      {
        question: "Do I need rent receipts for the Ontario Trillium Benefit?",
        answer:
          "You report rent paid without attaching receipts, but the CRA can ask for proof later, so keep the receipts or other proof of payment.",
      },
    ],
    defaults: {
      businessName: "Maple Row Rentals",
      addressLine1: "Landlord: D. Campbell",
      addressLine2: "Toronto, ON",
      phone: "",
      currency: "CAD",
      taxLabel: "Tax",
      taxRate: 0,
      greeting: "RENT RECEIPT",
      paymentMethod: "Mobile Payment",
      cardLastFour: "",
      hideStoreLine: true,
      showBarcode: false,
      footerMessage: "Received with thanks. Landlord's signature: ____________",
      paperStyle: "modern",
      sections: [
        {
          title: "Tenancy",
          rows: [
            { label: "Unit", value: "Unit 1204, 88 Harbour Lane, Toronto, ON" },
            { label: "Tenants", value: "Alex Chen, Sam Okafor" },
            { label: "Paid via", value: "e-Transfer" },
          ],
        },
      ],
      items: [{ id: id(), name: "Rent for October 2026", quantity: 1, price: 2150 }],
    },
  },
  {
    slug: "parking",
    name: "Parking Receipt",
    shortName: "Parking",
    icon: "🅿️",
    seoTitle: "Free Parking Receipt Generator — Parking Ticket Maker",
    seoDescription:
      "Generate a parking garage or lot receipt with entry time, duration and rate. Free parking receipt maker with watermarked PDF & PNG download.",
    heading: "Parking Receipt Generator",
    intro:
      "Create a parking garage or surface lot receipt with duration, rate and location. Use it to issue receipts for a lot or garage you run, or to keep your own record of what you paid.",
    useCases: [
      "Receipts for a lot or garage operator",
      "Airport parking documentation",
      "Monthly parking records",
      "Parking app and kiosk mockups",
    ],
    faqs: [
      {
        question: "What does a parking receipt show?",
        answer:
          "The facility name and address, the date, the time in and out or the duration, the amount paid and the payment method. For an expense claim, use the receipt the lot gave you, or your card statement with your employer's missing-receipt form.",
      },
    ],
    defaults: {
      businessName: "CityPark Garage — Level 2",
      addressLine1: "300 Downtown Crossing",
      addressLine2: "Boston, MA 02108",
      phone: "(617) 555-0150",
      taxLabel: "City Tax",
      taxRate: 0,
      register: "Exit Lane 1",
      footerMessage: "Lost ticket pays daily maximum.",
      paperStyle: "minimal",
      items: [
        { id: id(), name: "Parking 0-2 Hours", quantity: 1, price: 14.0 },
        { id: id(), name: "Each Additional Hour", quantity: 3, price: 6.0 },
      ],
    },
  },
  {
    slug: "rent-receipt",
    name: "Rent Receipt",
    shortName: "Rent",
    icon: "🏠",
    // 2026-10-19: retitled to own "rent receipt" / "rent receipt template"
    // (9,900/mo; we sat at p71, split with /blog/how-to-write-a-rent-receipt).
    // The template is the page that makes one; the post explains writing one.
    seoTitle: "Rent Receipt Template — Free Landlord Rent Receipt Maker",
    seoDescription:
      "Rent receipt template for landlords: tenant, rental address, period covered, amount paid, payment method and balance due. Build it free, then PDF or PNG.",
    heading: "Rent Receipt Template",
    intro:
      "Make a rent receipt for each payment a tenant makes: who paid and who received it, the rental property's address, the period the rent covers, the amount, how it was paid and any balance still due. Landlords and property managers give it as proof of payment; tenants keep it for their records.",
    leadAnswer:
      "A rent receipt shows the landlord or property manager who received the rent, the tenant who paid it, the rental property's address, the period the payment covers, the amount and date paid, the payment method with a check number or transfer reference, and any balance still due. It is signed or initialled by whoever took the payment.",
    useCases: [
      "Landlords issuing proof of payment to tenants",
      "Property managers recording rent across units",
      "Cash rent payments that need a paper trail",
      "Tenants documenting rent for records or benefits",
    ],
    fields: [
      {
        name: "Landlord or property manager",
        description:
          "The name and contact details of whoever the rent is paid to. A management company goes here, with the agent's name on the 'Received by' line.",
      },
      {
        name: "Tenant",
        description:
          "Every tenant named on the lease, or at least the one who paid, so the receipt matches the lease.",
      },
      {
        name: "Property address",
        description:
          "The full address of the rental unit, including the unit or apartment number. It is often not the landlord's address.",
      },
      {
        name: "Period covered",
        description:
          "The dates the payment is for, such as June 1 – June 30, 2026. It is what settles a dispute about which month was paid.",
      },
      {
        name: "Amount and date paid",
        description:
          "What the tenant paid and the day the landlord received it. Late fees or utilities go on their own lines.",
      },
      {
        name: "Payment method and reference",
        description:
          "Cash, check, money order or transfer, with the check number or transaction ID so both sides can trace it.",
      },
      {
        name: "Balance due",
        description:
          "What is still owed for the period after this payment: $0.00 when rent is paid in full, the remainder after a part payment.",
      },
      {
        name: "Received by",
        description:
          "The name, and on paper the signature, of the person who accepted the payment.",
      },
    ],
    howToSteps: [
      "Open the Rent Receipt template. It loads with a landlord, a tenant, one month's rent and a balance-due line.",
      "Enter the landlord or management company and its contact details, and put the name of whoever took the payment on the 'Received by' line.",
      "Under Tenant, enter the tenant's name and the rental unit's full address.",
      "Name the rent line with the period it covers, such as Rent — June 2026, and enter the amount paid. Add late fees or utilities as separate lines.",
      `Set the payment method, the check number or transfer reference and the balance due, then download a PDF or PNG with no account — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "When a landlord has to give a receipt",
        body:
          "Whether a rent receipt is optional depends on where the property is — and in several states it is not optional at all. California is the broadest: {cite:ca-civ-1499|Civil Code § 1499} gives anyone paying what they owe, rent included, the right to require a written receipt from the person they pay. New York is specific to rent — under {cite:ny-rpl-235-e|Real Property Law § 235-e} a landlord must give a written receipt whenever rent is paid by any means other than the tenant's own personal check, and the statute sets out what that receipt has to state.\n\nWashington ties the duty to cash: {cite:wa-rcw-59-18-063|RCW 59.18.063} requires a receipt for any payment made in cash, and on request for other payment methods. Massachusetts covers the money a tenant hands over at the start of a tenancy — {cite:ma-mgl-186-15b|G.L. c.186 § 15B} governs the receipt for a security deposit or last month's rent, down to what it has to contain.\n\nThose four are examples, not the full picture. Rules differ by state and sometimes by city, and the one that binds you is the one where the property sits — not where either party lives. Look yours up before assuming a receipt is a courtesy.",
      },
      {
        heading: "Why cash rent is the case that matters",
        body:
          "A bank transfer or a cheque leaves a record on both sides without anyone doing anything. Cash leaves nothing, which is why the statutes that single out a payment method almost always single out cash, and why a tenant paying in cash should insist on a receipt every month rather than at the end of a dispute.\n\nMake the receipt say which period the payment covers, not just the date it was handed over. 'Rent — June 2026' settles an argument that '$1,850 received on 3 June' does not: a payment made in June could be June's rent, May's arrears, or a part payment of both.",
      },
      {
        heading: "What the landlord keeps it for",
        body:
          "The receipt is the tenant's proof, but it is also the landlord's own income record. {cite:irs-pub-527|Publication 527} sets out the rental income and expense records a landlord is expected to keep, and receipts are the income side of that file. Issuing them monthly means the year-end position is already assembled rather than reconstructed.",
      },
      {
        heading: "Part payments and the balance due",
        body:
          `When a tenant pays less than the full rent, the receipt should say so in figures rather than leave it to memory. Write the period, the amount received and what is still owed for that period. For June rent of ${usd(1850)} paid in part:\n\n` +
          `• Rent — June 2026: ${usd(1850)}\n\n` +
          `• Received June 3: ${usd(1200)}\n\n` +
          `• Balance due for June: ${usd(1850 - 1200)}\n\n` +
          "When the rest arrives, issue a second receipt for that payment that names the same period and shows a balance of $0.00. One receipt per payment, each naming its period, keeps the ledger and the tenant's copies in step.",
      },
    ],
    sources: ["ca-civ-1499", "ny-rpl-235-e", "wa-rcw-59-18-063", "ma-mgl-186-15b", "irs-pub-527"],
    faqs: [
      {
        question: "How do I make a rent receipt?",
        answer:
          "Open the rent receipt template, enter the landlord's details, the tenant's name and the rental address, add a line for the period with the amount paid, set the payment method and reference and the balance due, then download it as a PDF or PNG.",
      },
      {
        question: "What should a rent receipt include?",
        answer:
          "The date paid, the period the rent covers, the rental property's address, the tenant and landlord names, the amount paid, the payment method with a check number or reference, any balance still due, and the name or signature of whoever received the payment.",
      },
      {
        question: "Can I give one receipt for several months?",
        answer:
          "You can, as long as it names each period and the amount paid for it. One receipt per payment is easier to match against bank records and leases, which is why most landlords issue them monthly.",
      },
      {
        question: "What if the tenant only paid part of the rent?",
        answer:
          "Record the amount actually received, the period it was for and the balance still due for that period. When the rest is paid, issue a second receipt for that payment.",
      },
      {
        question: "Is a rent receipt a legal document?",
        answer:
          "A rent receipt is a record of payment and can serve as evidence that rent was paid. In some jurisdictions landlords are required to provide one, as set out above. It is most useful when it accurately reflects a real payment between the named tenant and landlord.",
      },
    ],
    defaults: {
      businessName: "Maple Grove Properties",
      addressLine1: "1420 Fifth Avenue, Suite 300",
      addressLine2: "Seattle, WA 98101",
      phone: "(206) 555-0119",
      greeting: "RENT RECEIPT",
      taxLabel: "Tax",
      taxRate: 0,
      cashier: "Received by: M. Reyes, Property Manager",
      footerMessage: "Payment received with thanks.",
      paymentMethod: "Check",
      cardLastFour: "", // paid by check: no card digits on the payment line
      hideStoreLine: true,
      showBarcode: false,
      paperStyle: "modern",
      sections: [
        {
          title: "Tenant",
          rows: [
            { label: "Name", value: "Jordan Ellis" },
            { label: "Property", value: "Unit 4B, 215 Birch Lane, Seattle, WA 98101" },
          ],
        },
        {
          title: "Payment",
          rows: [
            { label: "Period", value: "June 1 – June 30, 2026" },
            { label: "Check no.", value: "1187" },
            { label: "Balance due", value: "$0.00 (paid in full)" },
          ],
        },
      ],
      itemStyle: "lined",
      items: [
        { id: id(), name: "Rent — June 2026", quantity: 1, price: 1850.0 },
      ],
    },
  },
  {
    slug: "cash-receipt",
    name: "Cash Receipt",
    shortName: "Cash",
    icon: "💵",
    seoTitle: "Free Cash Receipt Generator — Cash Payment Receipt Maker",
    seoDescription:
      "Make a cash payment receipt with amount, payer and purpose. Free cash receipt template — watermarked PDF or PNG download. No sign-up to start.",
    heading: "Cash Receipt Generator",
    intro:
      "Create a simple cash receipt that records a payment made in cash: the amount, who paid, what it was for and the date. Ideal for any transaction where cash changed hands and both sides want a record.",
    useCases: [
      "Documenting a cash payment between two parties",
      "Small businesses giving customers cash proof of payment",
      "Recording deposits, fees or one-off payments",
      "Petty cash and reimbursement records",
    ],
    faqs: [
      {
        question: "How do I write a cash receipt?",
        answer:
          "Enter who received the payment as the business name, add a line item describing what the payment was for, set the amount, choose Cash as the payment method, and date it. Download the PDF and give a copy to the payer.",
      },
    ],
    defaults: {
      businessName: "Cash Payment Receipt",
      addressLine1: "",
      addressLine2: "",
      phone: "",
      taxLabel: "Tax",
      taxRate: 0,
      cashier: "Received from: J. Carter",
      footerMessage: "Paid in cash — received with thanks.",
      paymentMethod: "Cash",
      showBarcode: false,
      paperStyle: "minimal",
      items: [
        { id: id(), name: "Payment for services rendered", quantity: 1, price: 150.0 },
      ],
    },
  },
  {
    slug: "payment-receipt",
    // 2026-10-19: "payment receipt" (~6,600/mo, invoicesimple #2) had only a
    // blog post at p57. Distinct from cash-receipt (cash only) and
    // sales-receipt (goods sold at a till): this confirms any payment, by any
    // method, against what it paid for.
    name: "Payment Receipt",
    shortName: "Payment",
    icon: "💳",
    seoTitle: "Payment Receipt Template & Generator — Receipt of Payment",
    seoDescription:
      "Payment receipt template and generator: payer, payee, amount, method, date and reference. Free to build; PDF or PNG downloads are watermarked until you go Pro.",
    heading: "Payment Receipt Template & Generator",
    intro:
      "Create a receipt of payment that confirms money changed hands: who paid, who received it, how much, how and when it was paid, the transaction reference and what it paid for. Freelancers send one when an invoice is settled; landlords and small sellers send one when a customer pays by transfer, check or app. The receipt comes from you, the person who was paid. It is not the bank's or payment app's own confirmation, and must not be passed off as one.",
    leadAnswer:
      "A payment receipt confirms that a payment was received. It shows the payee who received the money and the payer who sent it, a receipt number and the date paid, the amount, the payment method, a reference such as a check number or transaction ID, and what the payment was for, often an invoice number. Any balance still owed goes on it too.",
    useCases: [
      "Freelancers confirming a client's invoice is paid",
      "Landlords and property managers acknowledging a payment",
      "Small sellers paid by bank transfer, payment app or check",
      "Deposits, installments and final payments",
    ],
    fields: [
      {
        name: "Payee",
        description:
          "The person or business that received the money, with contact details. It is the name at the top of the receipt.",
      },
      {
        name: "Payer",
        description:
          "Who paid: the client, tenant or customer, by name or company, under 'Received from'.",
      },
      {
        name: "Receipt number and date",
        description:
          "A number from your own sequence and the date the money arrived, which can differ from the date it was sent.",
      },
      {
        name: "Amount paid",
        description:
          "The amount received in this payment, not the whole contract value, so a deposit and a final payment each get their own receipt.",
      },
      {
        name: "Payment method",
        description:
          "Bank transfer, check, card, cash or a payment app, named the way it shows on the payer's statement.",
      },
      {
        name: "Reference",
        description:
          "The check number, transfer ID or app transaction ID, so the payer can match the receipt to their bank record.",
      },
      {
        name: "What it paid for",
        description:
          "The invoice number, the job or the goods. 'Balance of invoice INV-0217' says more than 'payment received'.",
      },
      {
        name: "Balance remaining",
        description: "What is still owed after this payment, or $0.00 when the account is settled.",
      },
    ],
    howToSteps: [
      "Open the Payment Receipt template. It loads with a freelancer's receipt for the balance of an invoice.",
      "Enter your name or business as the payee, with your contact details.",
      "Under Received from, enter the payer's name or company.",
      "Add a line for what the payment was for, such as the invoice number, with the amount received.",
      `Fill in the payment method, the reference and the balance remaining, then download a PDF or PNG with no account — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "Payment methods: cash, card, bank transfer or check",
        body:
          "Pick the method in the payment field and give the receipt the reference that lets both sides find the payment later. For a card, that is the last four digits; for a bank transfer, the transfer or transaction reference; for a check, the check number and bank; for cash, the receipt number on its own is the reference, so number every cash receipt in order. A payment made through an app gets the app's transaction ID.",
      },
      {
        heading: "Payment receipt, invoice or cash receipt?",
        body:
          "An invoice asks for money; a payment receipt confirms it arrived. Send the invoice first, and the payment receipt once the money is in your account. A cash receipt is the same confirmation for a payment made in notes and coins. Use this template for any method, and put the method and its reference on it, because that is what lets the payer trace the payment.",
      },
      {
        heading: "Your receipt, not the app's confirmation",
        body:
          "When a payment arrives through a bank or a payment app, that service keeps its own record of the transfer, and only it can confirm that the money moved. A payment receipt made here is a separate document: your own confirmation, under your own name, that you received the money. Keep it plainly yours. Do not lay it out to look like a bank's or an app's confirmation screen, and do not pass it off as one.",
      },
      {
        heading: "Worked example: a deposit, then the balance",
        body:
          `A photographer invoices a client ${usd(PAYMENT.invoiceTotal)} as invoice ${PAYMENT.invoice} and takes a ${usd(PAYMENT.deposit)} deposit to book the date. Each payment gets its own receipt:\n\n` +
          `• Receipt 1, the deposit: ${usd(PAYMENT.deposit)} received, balance remaining ${usd(PAYMENT.invoiceTotal - PAYMENT.deposit)}\n\n` +
          `• Receipt 2, the balance: ${usd(PAYMENT_AMOUNT)} received, balance remaining ${usd(PAYMENT.invoiceTotal - PAYMENT.deposit - PAYMENT_AMOUNT)}\n\n` +
          `Together the two receipts add up to the invoice: ${usd(PAYMENT.deposit)} + ${usd(PAYMENT_AMOUNT)} = ${usd(PAYMENT.deposit + PAYMENT_AMOUNT)}. The template loads with the second one.`,
      },
      {
        heading: "Keep a copy of every receipt you issue",
        body:
          "A payment receipt is the payer's proof, and your copy is part of your own books. {cite:irs-pub-583|IRS Publication 583} lists receipts among the supporting documents for a business's gross receipts, so keep a copy of each one you issue, numbered in sequence, next to the invoice it settles.",
      },
    ],
    sources: ["irs-pub-583"],
    faqs: [
      {
        question: "How can I generate a payment receipt?",
        answer:
          "Open the payment receipt template, enter your details as the payee and the payer under Received from, add what the payment was for with the amount, then fill in the method, reference and balance. Download it as a PDF or PNG and send it to the payer.",
      },
      {
        question: "What should a payment receipt include?",
        answer:
          "The payee and payer, a receipt number, the date paid, the amount, the payment method, a reference such as a check number or transaction ID, what the payment was for, and any balance remaining.",
      },
      {
        question: "What is the difference between a payment receipt and an invoice?",
        answer:
          "An invoice asks for payment and shows what is owed. A payment receipt confirms a payment was received and shows what is left, if anything.",
      },
      {
        question: "Can I make a receipt for a partial payment?",
        answer:
          "Yes. Enter the amount actually received and the balance remaining. When the rest is paid, issue a second receipt for that payment.",
      },
      {
        question: "Is a payment receipt proof of payment?",
        answer:
          "It is the payee's written confirmation that the money was received. Together with the bank, card or app record of the transfer, it gives both sides a full record of the payment.",
      },
    ],
    defaults: {
      businessName: "Dana Whitfield Photography",
      addressLine1: "88 Lake Street, Studio 2",
      addressLine2: "Burlington, VT 05401",
      phone: "(802) 555-0163",
      website: "danawhitfield.photo",
      greeting: "PAYMENT RECEIPT",
      taxLabel: "Tax",
      taxRate: 0,
      grandTotalLabel: "AMOUNT PAID",
      // The method prints under "Payment details": the payment block only
      // knows cash and cards, and this payment was a bank transfer.
      hideTotals: true,
      hideStoreLine: true,
      showBarcode: false,
      cashier: "Received by: Dana Whitfield",
      footerMessage: "Payment received with thanks.",
      paperStyle: "modern",
      sections: [
        {
          title: "Received from",
          rows: [{ value: "Lakeside Events LLC" }, { value: "410 Pine Street, Burlington, VT 05401" }],
        },
        {
          title: "Payment details",
          rows: [
            { label: "Method", value: "Bank transfer (ACH)" },
            { label: "Reference", value: "ACH 0034-7719" },
            { label: "Invoice", value: `${PAYMENT.invoice} (${usd(PAYMENT.invoiceTotal)})` },
            { label: "Balance remaining", value: usd(PAYMENT.invoiceTotal - PAYMENT.deposit - PAYMENT_AMOUNT) },
          ],
        },
      ],
      items: [{ id: id(), name: `Balance of invoice ${PAYMENT.invoice}`, quantity: 1, price: PAYMENT_AMOUNT }],
    },
  },
  {
    slug: "donation-receipt",
    name: "Donation Receipt",
    shortName: "Donation",
    icon: "🎗️",
    seoTitle: "Free Donation Receipt Generator — Charity Receipt Maker",
    seoDescription:
      "Create a donation receipt for nonprofits and charities. Show donor, amount and date for tax records. Free watermarked PDF & PNG, no sign-up needed.",
    heading: "Donation Receipt Generator",
    intro:
      "Create a charitable donation receipt that records a gift to a nonprofit, including the donor, amount, date and organization details. Useful for charities acknowledging donations and for donors keeping tax records.",
    useCases: [
      "Nonprofits acknowledging donor contributions",
      "Donors keeping records for tax deductions",
      "Fundraisers and community drives",
      "In-kind and cash donation documentation",
    ],
    faqs: [
      {
        question: "What does a donation receipt need for tax purposes?",
        answer:
          "A donation receipt generally needs the organization's name, the donor's name, the date and amount of the contribution, and a statement about whether goods or services were provided in return. Tax rules vary by country, so confirm your local requirements before relying on it for a deduction.",
      },
    ],
    guidance: [
      {
        heading: "The $250 line, and the sentence that has to be on the receipt",
        body:
          "For a single contribution of $250 or more, a donor needs a written acknowledgement from the charity. {cite:irs-pub-1771|Publication 1771} sets out that threshold and the statement the acknowledgement carries about whether the organization provided any goods or services in return for the gift.\n\nThat second half is what the familiar line — that no goods or services were provided in exchange for the contribution — is doing on a donation receipt. It is not boilerplate. It is the statement the rule asks for, and a receipt that records the amount but omits it is incomplete for a donor who intends to claim the gift. This template prints it in the footer by default for exactly that reason.\n\nBelow $250 the written acknowledgement is not required, but a charity that issues one anyway spares the donor from reconstructing the gift months later from a bank line that says only 'transfer'.",
      },
      {
        heading: "A receipt records the gift — it does not make it deductible",
        body:
          "Whether a donation can actually be deducted turns on the organization's tax status and on the donor's own circumstances, neither of which a receipt establishes. A charity issuing receipts is documenting what it received; it is not certifying anyone's deduction.\n\nSo write the receipt to be accurate about the facts — who gave, how much, when, and what if anything was given back — and leave the question of deductibility to the donor and their own adviser. Tax rules also differ by country, and the threshold above is a US one.",
      },
    ],
    sources: ["irs-pub-1771"],
    defaults: {
      businessName: "Helping Hands Foundation",
      addressLine1: "501 Charity Way",
      addressLine2: "Denver, CO 80203",
      phone: "(303) 555-0188",
      taxLabel: "Tax",
      taxRate: 0,
      cashier: "Donor: A. Thompson",
      footerMessage: "No goods or services were provided in exchange for this gift.",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Charitable Donation", quantity: 1, price: 250.0 },
      ],
    },
  },
  {
    slug: "invoice",
    // 2026-10-11: was a "paid invoice receipt" sold as an invoice generator.
    // Now a real bill (invoice flag, bill-to, terms, amount due) like the
    // plumbing and HVAC invoices, so the October invoice posts can send
    // readers here for what they asked for.
    name: "Invoice",
    shortName: "Invoice",
    icon: "📋",
    seoTitle: "Free Invoice Generator — Simple Invoice Template",
    seoDescription:
      "Make an invoice with your details, the client, line items, invoice number, issue and due date, and the amount due. Mark it paid to use it as the receipt.",
    heading: "Invoice Generator",
    intro:
      "Create an invoice that asks for payment clearly: who is billing whom, what the work was, the invoice number, the due date and the amount due. When the client pays, mark the same document paid and it becomes their receipt.",
    leadAnswer:
      "An invoice shows your business details, the client you are billing, an invoice number, the issue date and due date, each item or service with its price, any tax, and the amount due. Once it is paid, mark it paid so the same document serves as the client's receipt.",
    useCases: [
      "Freelancers and consultants billing a client",
      "Small businesses invoicing for goods or services",
      "Contractors billing completed work",
      "Turning a paid invoice into the client's receipt",
    ],
    fields: [
      {
        name: "Your business details",
        description:
          "Name, address, phone or email, so the client knows who sent the bill and how to reach you.",
      },
      {
        name: "Bill to",
        description:
          "The client's name or company and billing address. For a company, add the contact or department that approves payment.",
      },
      {
        name: "Invoice number",
        description:
          "A number in a sequence you control, so each payment can be matched to its invoice and no number is used twice.",
      },
      {
        name: "Issue date and due date",
        description:
          "When the invoice was sent and when payment is due, with the terms that produce the date, such as Net 30 or due on receipt.",
      },
      {
        name: "Line items",
        description:
          "Each product or service on its own line with quantity or hours, rate and amount, described in plain words.",
      },
      {
        name: "Tax",
        description:
          "Any sales tax as its own line, at the rate that applies to what you sold.",
      },
      {
        name: "Amount due",
        description:
          "The total the client owes. Once paid, change it to show the amount received and mark the document paid.",
      },
    ],
    howToSteps: [
      "Enter your business name and contact details.",
      "Add the client under Bill to.",
      "List each service or product with quantity and price.",
      "Set the invoice number, payment terms and due date.",
      "Download the PDF and send it. When the client pays, mark it paid and send it again as their receipt.",
    ],
    guidance: [
      {
        heading: "Keep a copy of every invoice",
        body:
          "An invoice is a business record as well as a bill. {cite:irs-pub-583|IRS Publication 583} lists invoices among the supporting documents for a business's gross receipts, so keep a copy of each one you issue, paid or not, with the number sequence unbroken.",
      },
    ],
    sources: ["irs-pub-583"],
    faqs: [
      {
        question: "What should an invoice include?",
        answer:
          "Your business details, the client's name and address, an invoice number, the issue and due dates, each item or service with its price, any tax, and the amount due.",
      },
      {
        question: "What's the difference between an invoice and a receipt?",
        answer:
          "An invoice asks for payment; a receipt confirms it was made. With this template you send the invoice, then mark the same document paid once the client pays.",
      },
      {
        question: "What does Net 30 mean on an invoice?",
        answer:
          "Payment is due 30 days after the invoice date. Write the actual due date next to the terms so the client does not have to work it out.",
      },
      {
        question: "Can I use it for an unpaid invoice?",
        answer:
          "Yes. It starts as a bill showing the amount due and the due date. You only mark it paid after the money arrives.",
      },
    ],
    defaults: {
      businessName: "Bright Studio Design",
      addressLine1: "120 Creative Blvd",
      addressLine2: "Brooklyn, NY 11201",
      phone: "(718) 555-0142",
      website: "brightstudio.design",
      greeting: "INVOICE",
      taxLabel: "Sales Tax",
      taxRate: 0,
      grandTotalLabel: "AMOUNT DUE",
      hideTotals: true,
      invoice: true,
      hideStoreLine: true,
      showBarcode: false,
      footerMessage: "Payment due within 30 days. Thank you for your business.",
      paperStyle: "modern",
      sections: [
        {
          title: "Bill to",
          rows: [
            { value: "Harbor Coffee Co." },
            { value: "Attn: Accounts Payable" },
            { value: "55 Water Street, Brooklyn, NY 11201" },
          ],
        },
        {
          title: "Payment terms",
          rows: [
            { label: "Terms", value: "Net 30" },
            { label: "Due", value: "{{date+30}}" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Logo Design", quantity: 1, price: 450.0 },
        { id: id(), name: "Brand Style Guide", quantity: 1, price: 300.0 },
        { id: id(), name: "Revisions (hrs)", quantity: 2, price: 75.0 },
      ],
    },
  },
  {
    slug: "estimate",
    // 2026-10-19: the "estimate / quote" node had no owner on the site (SEO.md
    // §8 P8). "Estimate" is the slug because it is the contractor's word and
    // invoicesimple's /estimate-template/ is the page earning that traffic;
    // "quote" is answered on the same page rather than split onto a second one.
    name: "Estimate",
    shortName: "Estimate",
    icon: "📝",
    seoTitle: "Estimate Template — Free Job Estimate & Quote Maker",
    seoDescription:
      "Make a job estimate with your business, the customer, itemized labor and materials, the total, a valid-until date and terms. Send a PDF, then invoice it.",
    heading: "Estimate Generator",
    intro:
      "Create an estimate that tells a customer what a job will cost before you start: who it is for, the work broken into labor and materials, the estimate total, how long the price holds and what you need to begin. It is headed ESTIMATE, so nobody mistakes it for a bill.",
    leadAnswer:
      "An estimate shows your business details, the customer and job address, an estimate number and date, each part of the work with quantity, rate and amount, the estimate total, how long the price is valid, and the terms for starting, such as a deposit. It is headed ESTIMATE, not INVOICE: nothing is owed until the customer accepts and the work is done.",
    useCases: [
      "Contractors pricing a job before the customer commits",
      "Painters, landscapers and cleaners quoting by area or visit",
      "Freelancers pricing a project for a client's approval",
      "Repair shops estimating parts and labor",
    ],
    fields: [
      {
        name: "ESTIMATE heading",
        description:
          "The word 'Estimate' (or 'Quote') at the top, so the customer's accounts team does not book it as a bill.",
      },
      {
        name: "Your business and the customer",
        description:
          "Your name, address and contact details, and the customer under Prepared for, with the job address if it differs.",
      },
      {
        name: "Estimate number and date",
        description:
          "Its own reference, so the customer can accept it by number and the final invoice can quote it.",
      },
      {
        name: "Labor and materials",
        description:
          "Each part of the work on its own line with a quantity, unit and rate: square feet, hours, visits or items.",
      },
      {
        name: "Estimate total",
        description:
          "The sum of the lines, plus sales tax if you charge it on the job, so the customer sees the full figure.",
      },
      {
        name: "Valid until",
        description:
          "How long the price holds, such as 30 days. Material prices move, and an open-ended estimate is hard to honor.",
      },
      {
        name: "Terms",
        description:
          "The deposit to book the work, the expected start date, and what would change the price, such as hidden damage.",
      },
    ],
    howToSteps: [
      "Open the Estimate template. The heading is already set to ESTIMATE and the number to Estimate no.",
      "Enter your business details and the customer under Prepared for.",
      "List each part of the work with a quantity and rate: labor by area or hour, then materials.",
      "Set the valid-until date, the deposit and the start terms under Terms.",
      `Download the PDF and send it, no account needed — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}. When the job is done, send an invoice with the same lines and quote the estimate number.`,
    ],
    guidance: [
      {
        heading: "Estimate vs. quote",
        body:
          "In most trades an estimate is your best figure for the job, and the final bill can move if the work turns out different. A quote is usually a fixed price for a defined scope that the customer accepts as it stands. Customers use the two words loosely, so say on the document which one it is, and if the price can change, say what would change it.",
      },
      {
        heading: "Estimate vs. pro forma invoice vs. invoice",
        body:
          "An estimate prices work the customer has not agreed to yet. A pro forma invoice is the next step for goods: it sets out what the invoice will say so the buyer can arrange payment or import paperwork. An invoice bills work that is done. Keep the estimate number on all of them, so the customer can follow one job from price to payment.",
      },
      {
        heading: "Worked example: an interior painting job",
        body:
          `A painter prices a living room, hallway and two bedrooms:\n\n` +
          ESTIMATE_LINES.map((l) => `• ${l.name}: ${l.quantity} at ${usd(l.price)} = ${usd(l.quantity * l.price)}`).join("\n\n") +
          `\n\nEstimate total: ${usd(ESTIMATE_TOTAL)}, with no sales tax charged on this job. The terms ask for a ${ESTIMATE_DEPOSIT_PCT}% deposit of ${usd((ESTIMATE_TOTAL * ESTIMATE_DEPOSIT_PCT) / 100)} to book the dates, with the balance due on completion, and the price holds for 30 days. This is the estimate the template loads with.`,
      },
    ],
    faqs: [
      {
        question: "What is an estimate?",
        answer:
          "A document that tells a customer what a job is expected to cost before the work starts, line by line, with how long the price holds. Nothing is owed until they accept and the work is done.",
      },
      {
        question: "What is the difference between an estimate and a quote?",
        answer:
          "An estimate is usually an approximate price that can change if the job does. A quote is usually a fixed price for a defined scope. Write on the document which one it is.",
      },
      {
        question: "How long should an estimate be valid?",
        answer:
          "You choose. Thirty days is common; shorter suits jobs where material prices move quickly. Put the date on the estimate so there is no argument later.",
      },
      {
        question: "Should an estimate include sales tax?",
        answer:
          "If you charge sales tax on the job, yes, so the customer sees the full figure. Whether labor or materials are taxed depends on your state, so set the rate that applies to you.",
      },
      {
        question: "How do I turn an estimate into an invoice?",
        answer:
          "When the work is done, open the invoice template, copy the lines, adjust anything that changed, and quote the estimate number. Change the heading to INVOICE and set the due date.",
      },
    ],
    defaults: {
      businessName: "Northside Painting Co.",
      addressLine1: "2715 Lyndale Avenue S",
      addressLine2: "Minneapolis, MN 55408",
      phone: "(612) 555-0172",
      website: "northsidepainting.co",
      greeting: "ESTIMATE",
      taxLabel: "Sales Tax",
      taxRate: 0,
      grandTotalLabel: "ESTIMATE TOTAL",
      hideTotals: true,
      invoice: true,
      numberLabel: "Estimate no.",
      hideStoreLine: true,
      showBarcode: false,
      footerMessage: "This is an estimate, not a bill. Prices valid for 30 days. A final invoice will follow on completion.",
      paperStyle: "modern",
      sections: [
        {
          title: "Prepared for",
          rows: [{ value: "Alex and Sam Rivera" }, { value: "4120 Bryant Avenue S, Minneapolis, MN 55409" }],
        },
        {
          title: "Terms",
          rows: [
            { label: "Valid until", value: "30 days from issue" },
            { label: "Deposit", value: `${ESTIMATE_DEPOSIT_PCT}% to book (${usd((ESTIMATE_TOTAL * ESTIMATE_DEPOSIT_PCT) / 100)})` },
            { label: "Start", value: "Within 2 weeks of acceptance" },
          ],
        },
      ],
      items: ESTIMATE_LINES.map((l) => ({ id: id(), ...l })),
    },
  },
  {
    slug: "bill-format",
    // 2026-10-19: Bing's Topic Portfolio lists "bill format" (1K–5K Copilot
    // citations), India-led. This is the GST sales bill for shops and service
    // businesses; rent receipts (rent-receipt-india) and petrol bills
    // (fuel-bill, outside GST) keep their own pages. The required invoice
    // contents cite CBIC's tax-invoice flyer (rule 46 of the CGST Rules). HSN
    // digit thresholds by turnover are deliberately not stated: that flyer
    // does not cover them, and only secondary sources were found.
    name: "Bill Format",
    shortName: "Bill Format",
    icon: "🧾",
    seoTitle: "GST Bill Format — Bill Maker with GSTIN, HSN, CGST & SGST",
    seoDescription:
      "GST bill format for shops and service businesses in India: bill number, date, GSTIN, HSN or SAC codes, taxable value, CGST and SGST, and the total. PDF or PNG.",
    heading: "GST Bill Format Generator",
    intro:
      "Create a bill in the GST format Indian businesses print: your name, address and GSTIN, the bill number and date, the customer and place of supply, each item with its HSN or SAC code, quantity, rate and taxable value, the GST charged and the total in rupees.",
    leadAnswer:
      "A GST bill shows the supplier's name, address and GSTIN, a bill number and date, the customer's name and address (with their GSTIN when the buyer is a registered business), the place of supply, each item with its HSN or SAC code, quantity, rate and taxable value, the GST charged as CGST and SGST or as IGST, and the total in rupees, signed by the supplier.",
    useCases: [
      "Shops billing customers with GST",
      "Service businesses billing a registered business client",
      "Small sellers without billing software",
      "Re-issuing a bill a customer has asked for",
    ],
    fields: [
      { name: "Supplier name, address and GSTIN", description: "Your business name and address as registered, and your GSTIN, printed at the top." },
      { name: "Bill number and date", description: "A number from one running series for the financial year, and the date of the bill, written day-first." },
      { name: "Customer details", description: "The buyer's name and address, and their GSTIN when they are a registered business that will claim the tax." },
      { name: "Place of supply", description: "The state the supply is made to, with its state code, for example Karnataka (29)." },
      { name: "HSN or SAC code", description: "HSN codes classify goods and SAC codes classify services. Print the code next to each item." },
      { name: "Quantity, rate and taxable value", description: "Each item's quantity and rate, and the value before tax, which is what the GST is charged on." },
      { name: "CGST and SGST, or IGST", description: "The tax lines with their rates and amounts. On this sample, 18% is shown as CGST 9% plus SGST 9%." },
      { name: "Total and signature", description: "The amount payable in figures, ideally also in words, and the signature of the supplier or an authorised signatory." },
    ],
    howToSteps: [
      "Enter your business name, address and GSTIN.",
      "Set the bill number and date, then enter the customer, their GSTIN if they have one, and the place of supply under Bill to.",
      "Add each item with its HSN or SAC code in the name, the quantity and the rate before tax.",
      "Set the GST rate and name the tax line with the split you charge, such as CGST 9% + SGST 9%. The tax and total calculate themselves.",
      `Download the PDF or PNG with no account — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}. Print it and sign it, or send the PDF.`,
    ],
    guidance: [
      {
        heading: "Worked example: how the GST is added up",
        body:
          `A computer shop in Bengaluru bills a local business customer at ${GST_RATE}% GST:\n\n` +
          GST_BILL_LINES.map((l) => `• ${l.name}: ${l.quantity} × ${inr(l.price)} = ${inr(l.quantity * l.price)}`).join("\n\n") +
          `\n\nTaxable value: ${inr(GST_TAXABLE)}\n\n` +
          `• CGST ${GST_RATE / 2}%: ${inr(GST_HALF)}\n\n` +
          `• SGST ${GST_RATE / 2}%: ${inr(GST_HALF)}\n\n` +
          `Total: ${inr(GST_TAXABLE)} + ${inr(GST_HALF)} + ${inr(GST_HALF)} = ${inr(GST_TAXABLE + 2 * GST_HALF)}. ` +
          `The template prints the GST as one line labelled with the split, at the combined ${GST_RATE}%, so the total matches. The codes and rate here are a sample: GST rates are revised from time to time, so check the current rate and code for each item you bill.`,
      },
      {
        heading: "What a GST tax invoice has to show",
        body:
          "According to {cite:cbic-gst-tax-invoice|CBIC's guide to tax invoices}, which restates rule 46 of the CGST Rules, a tax invoice carries the supplier's name, address and GSTIN; a serial number of up to sixteen characters (letters, numbers, hyphens and slashes) that is unique for the financial year; the date; the recipient's name, address and GSTIN if they are registered; the HSN code of goods or the accounting code of services; a description, the quantity and the total and taxable value; the rate and amount of each tax (central tax, State tax, integrated tax or cess); the place of supply with the State name for an inter-State supply; whether tax is payable on reverse charge; and the signature of the supplier or an authorised representative.\n\n" +
          "The same guide says a business on the composition scheme, or one that supplies only exempt goods or services, issues a bill of supply instead of a tax invoice. For goods, the invoice is made in triplicate, marked Original for Recipient, Duplicate for Transporter and Triplicate for Supplier; for services, in duplicate.\n\n" +
          "This is a summary of the format, not tax advice. GST rules and rates are amended from time to time, so check the current rules for your business.",
      },
      {
        heading: "Which India template to use",
        body:
          "Use this bill for goods and services you sell with GST. A rent receipt for HRA has its own format, with the landlord's PAN and a revenue stamp, in the India rent receipt template. A petrol pump bill, with the nozzle, rate per litre and vehicle number, has its own fuel bill template.",
      },
    ],
    faqs: [
      {
        question: "What is the format of a GST bill?",
        answer:
          "Supplier name, address and GSTIN; bill number and date; customer name, address and GSTIN if registered; place of supply; each item with HSN or SAC code, quantity, rate and taxable value; CGST and SGST or IGST; the total; and a signature.",
      },
      {
        question: "How do I make a bill with GST?",
        answer:
          "Enter your business and GSTIN, the bill number and date, the customer and place of supply, then add each item with its HSN or SAC code, quantity and rate. Set the GST rate and the tax and total are worked out for you. Download it as a PDF or PNG.",
      },
      {
        question: "What is the difference between HSN and SAC?",
        answer:
          "HSN codes classify goods and SAC codes classify services. A bill that sells both, like a repair with parts, prints the right code against each line.",
      },
      {
        question: "Can I change the GST rate?",
        answer:
          "Yes. Set the rate that applies to what you sell and rename the tax line to match, for example CGST 2.5% + SGST 2.5% at 5%, or IGST 18%.",
      },
    ],
    sources: ["cbic-gst-tax-invoice"],
    defaults: {
      businessName: "Sri Lakshmi Computers",
      addressLine1: "No. 42, 3rd Cross, SP Road",
      addressLine2: "Bengaluru, Karnataka 560002",
      phone: "",
      currency: "INR",
      taxLabel: `GST (CGST ${GST_RATE / 2}% + SGST ${GST_RATE / 2}%)`,
      taxRate: GST_RATE,
      greeting: "TAX INVOICE",
      grandTotalLabel: "TOTAL (₹)",
      invoice: true,
      numberLabel: "Bill no.",
      paymentMethod: "Mobile Payment",
      cardLastFour: "", // paid by UPI: no card digits on the payment line
      hideStoreLine: true,
      showBarcode: false,
      dateOrder: "dmy",
      footerMessage: "Thank you for your business. Authorised signatory: ____________",
      paperStyle: "modern",
      sections: [
        {
          title: "Seller",
          rows: [{ label: "GSTIN", value: "29XXXXX0000X1ZX" }],
        },
        {
          title: "Bill to",
          rows: [
            { value: "Anand Traders" },
            { value: "9th Block, Jayanagar, Bengaluru 560041" },
            { label: "GSTIN", value: "29XXXXX0000X2ZX" },
            { label: "Place of supply", value: "Karnataka (29)" },
          ],
        },
      ],
      items: GST_BILL_LINES.map((l) => ({ id: id(), ...l })),
    },
  },
  {
    slug: "plumbing-invoice",
    name: "Plumbing Invoice",
    shortName: "Plumbing",
    icon: "🔧",
    seoTitle: "Plumbing Invoice Template — Free Plumber Invoice Generator",
    seoDescription:
      "Make a plumbing invoice with the service call, labor hours, parts, amount due and due date, then mark it paid to give the customer a receipt. PDF or PNG.",
    heading: "Plumbing Invoice Generator",
    intro:
      "Create a plumbing invoice that bills a job clearly: the service call, labor hours, each part, the amount due and when it is due. When the customer pays, mark the same document paid and it becomes the receipt.",
    leadAnswer:
      "A plumbing invoice lists your business and license details, the customer and service address, the work done, labor and parts on separate lines, the amount due and the due date. After payment, mark it paid so the same document serves as the customer's receipt.",
    useCases: [
      "Independent plumbers billing a job",
      "Service-call and emergency work",
      "Receipts for customers once an invoice is paid",
      "Landlord and property-manager repair records",
    ],
    fields: [
      {
        name: "Business and license number",
        description:
          "Your trading name, phone number and, where your state licenses plumbers, your license number. It tells the customer who is responsible for the work.",
      },
      {
        name: "Customer and service address",
        description:
          "Who is billed and where the work was done. For rentals they are often different people and places.",
      },
      {
        name: "Description of work",
        description:
          "What was fixed or installed, in plain words: 'Replaced 40-gal water heater' rather than 'Labor'.",
      },
      {
        name: "Labor",
        description:
          "Hours and rate, or a flat charge, on its own line.",
      },
      {
        name: "Parts and materials",
        description:
          "Each part with quantity and price, separate from labor.",
      },
      {
        name: "Service-call or trip fee",
        description:
          "A named line, so it is not mistaken for padding in the labor rate.",
      },
      {
        name: "Invoice number",
        description:
          "A number in a sequence you control, so a payment can be matched to the job and no number is used twice.",
      },
      {
        name: "Issue date and due date",
        description:
          "When the invoice was sent and when payment is due. 'Net 15' or 'due on receipt' belongs on the same line as the date it produces.",
      },
      {
        name: "Amount due",
        description:
          "The total relabelled as the amount the customer owes. Once paid, change it to show the amount received and mark the document paid.",
      },
    ],
    howToSteps: [
      "Enter your business name, phone number and license number.",
      "Add the customer, the billing address and the service address.",
      "List the service call, labor and each part as separate lines.",
      "Set the invoice number, issue date, due date and payment terms.",
      "Download the PDF and send it. When the customer pays, mark it paid and send it again as their receipt.",
    ],
    guidance: [
      {
        heading: "Parts and labor on separate lines",
        body:
          "Customers question a single lump sum far more often than an itemized one, and separate lines make a warranty claim on a part easy to trace. Sales tax is the other reason: whether it applies to parts, labor or both depends on your state, so keep them apart and check your state's rules before you set a rate.",
      },
      {
        heading: "Keep a copy of every invoice",
        body:
          "An invoice is a business record as well as a bill. {cite:irs-pub-583|IRS Publication 583} lists invoices among the supporting documents for a business's gross receipts, so keep a copy of each one you issue, paid or not, with the number sequence unbroken.",
      },
    ],
    sources: ["irs-pub-583"],
    faqs: [
      {
        question: "What should a plumbing invoice include?",
        answer:
          "Your business and license details, the customer and service address, a description of the work, labor and parts on separate lines, any service-call fee, the invoice number, the issue and due dates, and the amount due.",
      },
      {
        question: "What is the difference between a plumbing invoice and a receipt?",
        answer:
          "An invoice asks for payment; a receipt confirms it was made. With this template you send the invoice, then mark the same document paid once the customer pays.",
      },
      {
        question: "Should I charge sales tax on plumbing labor?",
        answer:
          "It depends on your state. Some tax parts only, some tax labor too. Keep them on separate lines and check your state's rules before setting a rate.",
      },
      {
        question: "Do I need my license number on the invoice?",
        answer:
          "Where your state licenses plumbers, showing it is good practice and some jurisdictions expect it. It tells the customer who is responsible for the work.",
      },
    ],
    defaults: {
      businessName: "Clearline Plumbing Co.",
      addressLine1: "88 Harbor Road",
      addressLine2: "Tampa, FL 33602",
      phone: "(813) 555-0127",
      greeting: "INVOICE",
      taxLabel: "Sales Tax",
      taxRate: 0,
      grandTotalLabel: "AMOUNT DUE",
      hideTotals: true,
      invoice: true,
      hideStoreLine: true,
      showBarcode: false,
      footerMessage: "Payment due within 15 days. Thank you for your business.",
      paperStyle: "modern",
      sections: [
        {
          title: "Bill to",
          rows: [
            { value: "Dana Whitfield" },
            { value: "1425 Bayview Drive" },
            { value: "Tampa, FL 33611" },
          ],
        },
        {
          title: "Payment terms",
          rows: [
            { label: "Terms", value: "Net 15" },
            { label: "Due", value: "{{date+15}}" },
            { label: "License #", value: "CFC0000000" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Service Call", quantity: 1, price: 89.0 },
        { id: id(), name: "Labor (hrs)", quantity: 2.5, price: 115.0 },
        { id: id(), name: "40-gal Water Heater", quantity: 1, price: 649.0 },
        { id: id(), name: "Supply Lines & Fittings", quantity: 1, price: 42.5 },
      ],
    },
  },
  {
    slug: "hvac-invoice",
    name: "HVAC Invoice",
    shortName: "HVAC",
    icon: "❄️",
    seoTitle: "HVAC Invoice Template — Free HVAC Invoice Generator",
    seoDescription:
      "Make an HVAC invoice with the equipment, labor, parts, refrigerant, amount due and due date, then mark it paid to give the customer a receipt. PDF or PNG.",
    heading: "HVAC Invoice Generator",
    intro:
      "Create an HVAC invoice for repairs, maintenance visits and installations, with the equipment serviced, labor, parts, refrigerant, the amount due and when it is due. When the customer pays, mark the same document paid and it becomes the receipt.",
    leadAnswer:
      "An HVAC invoice lists your business and license details, the customer and service address, the equipment serviced, labor, parts and refrigerant on separate lines, the amount due and the due date. After payment, mark it paid so the same document serves as the customer's receipt.",
    useCases: [
      "HVAC technicians billing repairs and installs",
      "Seasonal maintenance and tune-up visits",
      "Receipts for customers once an invoice is paid",
      "Records for equipment warranty claims",
    ],
    fields: [
      {
        name: "Business and license number",
        description:
          "Your trading name, phone number and, where your state licenses HVAC contractors, your license number.",
      },
      {
        name: "Customer and service address",
        description:
          "Who is billed and where the equipment is.",
      },
      {
        name: "Equipment serviced",
        description:
          "Make, model and, ideally, serial number of the unit. Manufacturer warranty claims are made by serial number.",
      },
      {
        name: "Labor",
        description:
          "Hours and rate, or a flat charge, on its own line.",
      },
      {
        name: "Parts",
        description:
          "Each part with quantity and price, separate from labor.",
      },
      {
        name: "Refrigerant",
        description:
          "Type and amount added, for example R-410A by the pound, on its own line.",
      },
      {
        name: "Invoice number",
        description:
          "A number in a sequence you control, so a payment can be matched to the job and no number is used twice.",
      },
      {
        name: "Issue date and due date",
        description:
          "When the invoice was sent and when payment is due. 'Net 15' or 'due on receipt' belongs on the same line as the date it produces.",
      },
      {
        name: "Amount due",
        description:
          "The total relabelled as the amount the customer owes. Once paid, change it to show the amount received and mark the document paid.",
      },
    ],
    howToSteps: [
      "Enter your business name, phone number and license number.",
      "Add the customer, the billing address and the service address.",
      "Record the equipment's make, model and serial number.",
      "List labor, each part and any refrigerant as separate lines.",
      "Set the invoice number, issue date, due date and terms, then download and send it. Mark it paid when the customer pays.",
    ],
    guidance: [
      {
        heading: "Why refrigerant gets its own line",
        body:
          "Refrigerant is often the most questioned charge on an HVAC bill, so show the type and amount added rather than folding it into labor. Handling it is regulated: under {cite:epa-section-608|EPA Section 608} technicians who maintain, service or repair equipment that could release refrigerants must be certified, which is why many contractors print the technician's certification on the invoice.",
      },
      {
        heading: "Record the serial number",
        body:
          "Manufacturer warranties on compressors, coils and furnaces are claimed by serial number, and the claim usually asks for proof of the service. An invoice that names the unit and what was done to it is that proof, for you and for the customer.",
      },
    ],
    sources: ["epa-section-608"],
    faqs: [
      {
        question: "What should an HVAC invoice include?",
        answer:
          "Your business and license details, the customer and service address, the equipment's make, model and serial number, labor, parts and refrigerant on separate lines, the invoice number, the issue and due dates, and the amount due.",
      },
      {
        question: "What is the difference between an HVAC invoice and a receipt?",
        answer:
          "An invoice asks for payment; a receipt confirms it was made. Send the invoice, then mark the same document paid once the customer pays.",
      },
      {
        question: "Should refrigerant be listed separately?",
        answer:
          "Yes. Show the type and amount added on its own line. It is often the most questioned charge, and a separate line answers the question before it is asked.",
      },
      {
        question: "Do HVAC technicians need certification to handle refrigerant?",
        answer:
          "Yes. Under EPA Section 608, technicians who maintain, service or repair equipment that could release refrigerants must be certified.",
      },
    ],
    defaults: {
      businessName: "Summit Heating & Air",
      addressLine1: "3100 Ridge Avenue",
      addressLine2: "Charlotte, NC 28203",
      phone: "(704) 555-0164",
      greeting: "INVOICE",
      taxLabel: "Sales Tax",
      taxRate: 0,
      grandTotalLabel: "AMOUNT DUE",
      hideTotals: true,
      invoice: true,
      hideStoreLine: true,
      showBarcode: false,
      footerMessage: "Payment due within 15 days. Thank you for your business.",
      paperStyle: "modern",
      sections: [
        {
          title: "Bill to",
          rows: [
            { value: "Marcus Ellison" },
            { value: "742 Laurel Street" },
            { value: "Charlotte, NC 28205" },
          ],
        },
        {
          title: "Payment terms",
          rows: [
            { label: "Terms", value: "Net 15" },
            { label: "Due", value: "{{date+15}}" },
          ],
        },
        {
          title: "Equipment",
          rows: [
            { label: "Unit", value: "Carrier 24ACC636" },
            { label: "Serial", value: "1023E12345" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Diagnostic Visit", quantity: 1, price: 95.0 },
        { id: id(), name: "Labor (hrs)", quantity: 2, price: 125.0 },
        { id: id(), name: "Dual Run Capacitor", quantity: 1, price: 68.0 },
        { id: id(), name: "R-410A Refrigerant (lb)", quantity: 2, price: 85.0 },
      ],
    },
  },
  {
    slug: "proforma-invoice",
    // 2026-10-18: Bing's Topic Portfolio report lists "proformainvoice" (5K–10K
    // Copilot citations) and "proformarechnung" (1K–5K) as queries where
    // Copilot cites other sites and never this one.
    name: "Pro Forma Invoice",
    shortName: "Pro Forma",
    icon: "🧾",
    seoTitle: "Pro Forma Invoice Template — Make a Proforma Invoice Online",
    seoDescription:
      "Make a pro forma invoice with the buyer, goods, quantities, prices, shipping terms and validity date. Download a PDF to send before you ship or take payment.",
    heading: "Pro Forma Invoice Generator",
    intro:
      "Create a pro forma invoice: a preliminary bill you send before the sale happens, so the buyer knows exactly what they will pay and can arrange payment, an import licence or a letter of credit. It is headed PRO FORMA INVOICE and lists the goods, prices and terms the final invoice will carry.",
    leadAnswer:
      "A pro forma invoice is a preliminary invoice sent before goods are shipped or work is done. It shows the seller and buyer, a pro forma number and date, each item with quantity and price, shipping and payment terms, the total and how long the quote is valid. It is not a bill for a completed sale and not a tax invoice: once you ship or get paid, you issue the real invoice.",
    useCases: [
      "Quoting an export order so the buyer can arrange payment or an import licence",
      "Asking for payment in advance before goods are dispatched",
      "Giving customs a declared value for samples or advance shipments",
      "Letting a client's purchasing team raise a purchase order",
    ],
    fields: [
      {
        name: "PRO FORMA INVOICE heading",
        description:
          "The words 'Pro Forma Invoice' at the top, so nobody books it as a bill that is owed. In the UK it should also say 'This is not a VAT invoice'.",
      },
      {
        name: "Seller and buyer",
        description:
          "Your business name, address and contact details, and the buyer's name and address. For exports, add the delivery address if it differs.",
      },
      {
        name: "Pro forma number and date",
        description:
          "Its own reference, separate from your invoice sequence, plus the issue date. The final invoice can quote it so the two documents match.",
      },
      {
        name: "Validity date",
        description:
          "How long the prices hold, for example 30 days. A pro forma is an offer, and an offer without an end date is hard to hold anyone to.",
      },
      {
        name: "Goods or services",
        description:
          "Each item on its own line with a clear description, quantity, unit price and amount. For exports, add the HS code and country of origin.",
      },
      {
        name: "Shipping and delivery terms",
        description:
          "Freight, packing and insurance as their own lines, and the delivery terms, such as an Incoterm like FCA or CIF, so the buyer knows what the price covers.",
      },
      {
        name: "Payment terms",
        description:
          "How and when you want to be paid: payment in advance, a deposit, or a letter of credit, plus your bank details if you take transfers.",
      },
      {
        name: "Estimated total",
        description:
          "The total the buyer should expect to pay. Taxes and duties that depend on where the goods end up are usually shown as estimates or left to the buyer.",
      },
    ],
    howToSteps: [
      "Open the Pro Forma Invoice template. The heading is already set to PRO FORMA INVOICE.",
      "Enter your business details and the buyer under Bill to.",
      "List each item with quantity and unit price, then freight, packing or insurance as separate lines.",
      "Set the pro forma number, the validity date, the delivery terms and the payment terms.",
      `Download the PDF and send it, no account needed — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}. When the order ships or the buyer pays, send a final invoice with the same figures.`,
    ],
    guidance: [
      {
        heading: "Pro forma invoice vs. invoice",
        body:
          "An invoice bills a sale that has happened: the goods were delivered or the work was done, so the buyer owes the amount and you book it as revenue. A pro forma invoice comes before the sale. It tells the buyer what the invoice will say if they go ahead, so nothing is owed yet and nothing goes into your accounts receivable.\n\nThat is why the heading matters. A document that looks like an invoice but is headed PRO FORMA INVOICE will not be paid twice or booked as a debt. In the UK, {cite:hmrc-vat-700-pro-forma|HMRC's VAT guide} says a pro forma cannot be used to reclaim VAT, should be marked 'this is not a VAT invoice', and must be followed by a proper VAT invoice once you supply the goods or receive payment.",
      },
      {
        heading: "Pro forma invoice vs. quote",
        body:
          "A quote gives a price. A pro forma invoice gives everything the final invoice will hold: the buyer's details, quantities, shipping, delivery terms and payment instructions. Buyers ask for a pro forma when they need a document their bank, customs broker or purchasing team will accept. A quote is usually not enough for an import licence or a letter of credit.",
      },
      {
        heading: "Worked example: an export order",
        body:
          "A furniture maker in Portland quotes a buyer in Vancouver before building the order:\n\n• 2 oak dining tables at $1,250.00 = $2,500.00\n\n• 8 oak dining chairs at $185.00 = $1,480.00\n\n• Export crating, 1 at $240.00 = $240.00\n\n• Freight to the border, 1 at $360.00 = $360.00\n\nSubtotal: $2,500.00 + $1,480.00 + $240.00 + $360.00 = $4,580.00. Oregon has no sales tax, so the pro forma total is $4,580.00. Canadian GST and any duty are paid by the buyer on import, so the pro forma does not include them. The terms say 50% deposit ($2,290.00) to start production, the balance before dispatch, and prices valid for 30 days. When the order ships, the final invoice repeats these lines and quotes the pro forma number.",
      },
      {
        heading: "Pro forma invoices for customs",
        body:
          "When there is no sale, such as free samples, replacement parts or goods sent ahead of payment, customs still need a value for the shipment. A pro forma invoice gives one. Use the same detail as a commercial invoice: a full description of each item, quantity, unit value, country of origin, and the reason for export, for example 'Sample, no commercial value'.",
      },
    ],
    sources: ["hmrc-vat-700-pro-forma"],
    faqs: [
      {
        question: "What is a pro forma invoice?",
        answer:
          "A preliminary invoice sent before goods are shipped or work is done. It tells the buyer what they will be billed, so they can arrange payment, financing or an import licence. It is not a bill for a completed sale and not a tax invoice.",
      },
      {
        question: "What is the difference between a pro forma invoice and an invoice?",
        answer:
          "An invoice bills a completed sale and is owed. A pro forma comes first, as a firm offer: nothing is owed until the buyer accepts and you ship or perform. After that, you send the real invoice.",
      },
      {
        question: "Is a pro forma invoice legally binding?",
        answer:
          "It is an offer, not a bill. Once the buyer accepts it, for example by paying the deposit, the terms on it can become part of the contract, which is why it should carry a validity date and clear payment terms.",
      },
      {
        question: "Do I need to send an invoice after a pro forma invoice?",
        answer:
          "Yes. A pro forma does not replace the final invoice. When the goods ship or the buyer pays, issue an invoice with your normal invoice number and quote the pro forma number on it.",
      },
      {
        question: "Is it proforma, pro-forma or pro forma?",
        answer:
          "All three are used and mean the same document. In German it is a Proformarechnung, in French a facture pro forma and in Spanish a factura proforma.",
      },
    ],
    defaults: {
      businessName: "Harbor & Pine Woodworks",
      addressLine1: "2200 NW Front Avenue",
      addressLine2: "Portland, OR 97209",
      phone: "(503) 555-0186",
      website: "harborandpine.com",
      greeting: "PRO FORMA INVOICE",
      taxLabel: "Sales Tax",
      taxRate: 0,
      grandTotalLabel: "PRO FORMA TOTAL",
      hideTotals: true,
      invoice: true,
      numberLabel: "Pro forma no.",
      hideStoreLine: true,
      showBarcode: false,
      footerMessage: "This is not a tax invoice. Prices valid for 30 days. A final invoice will be issued on dispatch.",
      paperStyle: "modern",
      sections: [
        {
          title: "Bill to",
          rows: [
            { value: "Northshore Interiors Ltd." },
            { value: "1080 Marine Drive" },
            { value: "North Vancouver, BC V7P 1S1, Canada" },
          ],
        },
        {
          title: "Terms",
          rows: [
            { label: "Valid until", value: "30 days from issue" },
            { label: "Payment", value: "50% deposit, balance before dispatch" },
            { label: "Delivery", value: "FCA Blaine, WA" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Oak Dining Table", quantity: 2, price: 1250.0 },
        { id: id(), name: "Oak Dining Chair", quantity: 8, price: 185.0 },
        { id: id(), name: "Export Crating", quantity: 1, price: 240.0 },
        { id: id(), name: "Freight to Border", quantity: 1, price: 360.0 },
      ],
    },
  },
  {
    slug: "credit-note",
    // 2026-10-18: Bing's Topic Portfolio report lists "credit note" (1K–5K
    // Copilot citations) as a query where Copilot cites other sites and never
    // this one. The US name, credit memo, is covered in the copy.
    name: "Credit Note",
    shortName: "Credit Note",
    icon: "↩️",
    seoTitle: "Credit Note Template — Make a Credit Note or Credit Memo",
    seoDescription:
      "Make a credit note for a return, overcharge or discount: the original invoice number, items credited, tax and the total credit. Download a PDF to send.",
    heading: "Credit Note Generator",
    intro:
      "Create a credit note, also called a credit memo, when a customer returns goods, was overcharged or is owed an agreed discount on an invoice you already sent. It names the original invoice, lists what is being credited and shows the total the customer can deduct or have refunded.",
    leadAnswer:
      "A credit note reduces or cancels an invoice you have already issued. It shows a credit note number and date, the seller and customer, the number and date of the original invoice, each item credited with quantity and price, the tax being reversed and the total credit. The customer deducts it from what they owe or gets it back as a refund.",
    useCases: [
      "Crediting goods a customer returned",
      "Correcting an invoice that was overcharged",
      "Applying a discount or rebate agreed after invoicing",
      "Cancelling an invoice that was issued in error",
    ],
    fields: [
      {
        name: "CREDIT NOTE heading",
        description:
          "The words 'Credit Note' or 'Credit Memo' at the top, so the customer's accounts team books it as a reduction, not as a new bill.",
      },
      {
        name: "Credit note number and date",
        description:
          "Its own number, and the date it is issued. Many businesses run a separate sequence, such as CN-0001, so credits never collide with invoice numbers.",
      },
      {
        name: "Original invoice number and date",
        description:
          "The invoice this credit applies to. Without it, neither side can match the credit to the debt it reduces.",
      },
      {
        name: "Seller and customer",
        description:
          "Your business details, tax or VAT number if you have one, and the customer's name and address exactly as on the original invoice.",
      },
      {
        name: "Items credited",
        description:
          "Each item or service being credited, with quantity, price and amount. Credit only what changed, not the whole invoice, unless you are cancelling it.",
      },
      {
        name: "Reason for the credit",
        description:
          "Return, damaged goods, pricing error, agreed discount. One line is enough, and it saves a phone call.",
      },
      {
        name: "Tax credited",
        description:
          "The sales tax or VAT being reversed, at the same rate the original invoice charged.",
      },
      {
        name: "Total credit",
        description:
          "The full amount credited, tax included, and whether it will be refunded or offset against the next invoice.",
      },
    ],
    howToSteps: [
      "Open the Credit Note template. The heading is already set to CREDIT NOTE; change it to CREDIT MEMO if you prefer the US term.",
      "Enter your business details and the customer under Credit to, as they appear on the original invoice.",
      "Add the original invoice number and date, and the reason for the credit.",
      "List only the items being credited, with quantity and price, and set the same tax rate the invoice used.",
      `Download the PDF and send it, no account needed — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "Credit note vs. invoice vs. refund",
        body:
          "An invoice says the customer owes you money. A credit note says they owe you less: it reduces an invoice you already issued, either in part (one returned item) or in full (an invoice sent in error). A refund is the payment that may follow. If the customer already paid, the credit note documents why you are sending money back. If they have not, they simply pay the invoice minus the credit.\n\nNever edit or delete an invoice once it has been sent. Issue a credit note against it, so both your records and the customer's show what happened and when.",
      },
      {
        heading: "Credit note, credit memo and debit note",
        body:
          "Credit note and credit memo are the same document. Credit note is the usual term in the UK, Europe, Australia and India; credit memo, short for credit memorandum, is more common in the US. A debit note goes the other way: it increases an invoice, for example when goods were undercharged.",
      },
      {
        heading: "What a valid credit note shows",
        body:
          "Where VAT applies, the rules are specific. {cite:hmrc-vat-700-credit-notes|HMRC's VAT guide} says a credit note must reflect a genuine mistake, overcharge or agreed reduction and be issued within 14 days of the refund. It must show its own number and date, both parties' details, what is credited with quantity and amount, the total credited excluding VAT, the VAT rate and amount, and the number and date of the original invoice. If the credit makes no VAT adjustment, it should say 'This is not a credit note for VAT'. Outside the UK the list is a good default, because it is what any accounts team needs to match the credit.",
      },
      {
        heading: "Worked example: a return and a price correction",
        body:
          "A supplier invoiced a café on invoice INV-1042 for mugs and espresso cups. Six mugs arrived broken, and the cups were billed at $5.25 instead of the agreed $4.75. The credit note lists:\n\n• 6 ceramic mugs, returned damaged, at $8.50 = $51.00\n\n• 24 espresso cups, price correction of $0.50 each = $12.00\n\nSubtotal credited: $51.00 + $12.00 = $63.00. Sales tax at the 8% rate the invoice charged: $63.00 × 0.08 = $5.04. Total credit: $63.00 + $5.04 = $68.04. The café deducts $68.04 from what it owes on INV-1042, or, if it has already paid, the supplier refunds it.",
      },
    ],
    sources: ["hmrc-vat-700-credit-notes"],
    faqs: [
      {
        question: "What is a credit note?",
        answer:
          "A document a seller issues to reduce or cancel an invoice already sent, after a return, an overcharge or an agreed discount. The customer deducts the credit from what they owe, or receives it as a refund.",
      },
      {
        question: "Is a credit note the same as a credit memo?",
        answer:
          "Yes. Credit memo is the more common name in the US; credit note is used in the UK, Europe, Australia and India. Both reduce an existing invoice.",
      },
      {
        question: "What is the difference between a credit note and a refund?",
        answer:
          "A credit note records that the customer owes less. A refund is money paid back. If the invoice is unpaid, the credit is simply deducted; if it was paid, the credit note explains the refund that follows.",
      },
      {
        question: "Does a credit note need the original invoice number?",
        answer:
          "Yes. Quoting the number and date of the original invoice is how both sides match the credit to the debt it reduces, and under UK VAT rules it is required.",
      },
      {
        question: "Should a credit note show negative amounts?",
        answer:
          "Either works. Most credit notes list positive amounts under a CREDIT NOTE heading, because the heading already says the money flows back. Some accounting systems print them as negatives. What matters is that the total credit is clear.",
      },
    ],
    defaults: {
      businessName: "Cedar Lane Supply Co.",
      addressLine1: "415 North High Street",
      addressLine2: "Columbus, OH 43215",
      phone: "(614) 555-0139",
      website: "cedarlanesupply.com",
      greeting: "CREDIT NOTE",
      taxLabel: "Sales Tax",
      taxRate: 8,
      grandTotalLabel: "TOTAL CREDIT",
      hideTotals: true,
      invoice: true,
      numberLabel: "Credit note no.",
      hideStoreLine: true,
      showBarcode: false,
      footerMessage: "This credit will be deducted from your next payment or refunded on request.",
      paperStyle: "modern",
      sections: [
        {
          title: "Credit to",
          rows: [
            { value: "Morning Ritual Café" },
            { value: "88 East Gay Street" },
            { value: "Columbus, OH 43215" },
          ],
        },
        {
          title: "Against invoice",
          rows: [
            { label: "Invoice", value: "INV-1042" },
            { label: "Invoice date", value: "October 2, 2026" },
            { label: "Reason", value: "Damaged goods returned; price correction" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Ceramic Mug 12oz (returned)", quantity: 6, price: 8.5 },
        { id: id(), name: "Espresso Cup (price correction)", quantity: 24, price: 0.5 },
      ],
    },
  },
  {
    slug: "billing-statement",
    // 2026-11-16: about 100 impressions a quarter for "billing statement
    // template" / "statement of account" landed on the invoice post at ~p70.
    // The invoice-mode builder already makes a statement; this is its page.
    name: "Billing Statement",
    shortName: "Billing Statement",
    icon: "📑",
    seoTitle: "Billing Statement Template — Free Statement of Account Maker",
    seoDescription:
      "Make a billing statement for a customer: the period, opening balance, invoices, payments received and balance due, with an aging summary. Download a PDF.",
    heading: "Billing Statement Generator",
    intro:
      "Create a billing statement, also called a statement of account, to show a customer everything on their account for a period: what they owed at the start, the invoices you issued, the payments you received and the balance still due.",
    leadAnswer:
      "A billing statement summarises a customer's account over a period, usually a month. It shows the statement date and period, the business and the customer, the balance brought forward, each invoice issued and each payment received, and the balance due at the end, often with an aging summary of how long amounts have been outstanding. It asks for nothing new: it reminds the customer what is open.",
    useCases: [
      "Monthly statements for customers who buy on account",
      "Chasing several unpaid invoices with one document",
      "Confirming a customer's balance at year end",
      "Freelancers and agencies billing clients on retainer",
    ],
    fields: [
      {
        name: "STATEMENT heading and number",
        description:
          "'Statement' or 'Statement of Account' at the top, with its own number and date, so the customer does not book it as a new invoice.",
      },
      {
        name: "Statement period",
        description:
          "The dates the statement covers, for example October 1–31. Everything listed falls inside it.",
      },
      {
        name: "Business and customer",
        description:
          "Your details and the customer's name, account number if you use one, and billing address.",
      },
      {
        name: "Balance brought forward",
        description:
          "What the customer owed at the start of the period: the closing balance of the last statement.",
      },
      {
        name: "Activity lines",
        description:
          "Each invoice issued in the period, with its number, date and amount, and each payment or credit received.",
      },
      {
        name: "Balance due",
        description:
          "Balance brought forward plus new invoices, minus payments and credits. This is the one number the customer acts on.",
      },
      {
        name: "Aging summary",
        description:
          "How much of the balance is current and how much is 31–60, 61–90 or over 90 days old, so both sides see what is overdue.",
      },
      {
        name: "Payment details",
        description:
          "How and where to pay, and the due date. The same payment terms as your invoices.",
      },
    ],
    howToSteps: [
      "Open the Billing Statement template. The heading reads STATEMENT OF ACCOUNT and the totals say Balance due.",
      "Enter your business details, then the customer and the statement period in the Statement for block.",
      "Add the balance brought forward as the first line, then one line per invoice issued in the period.",
      "Enter payments received in the Payments received line, and update the aging summary to match the open invoices.",
      `Download the PDF and send it, no account needed — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "Billing statement vs. invoice",
        body:
          "An invoice asks for payment of one sale or one job. A billing statement lists every invoice and payment on the account over a period and shows the total still open. You send an invoice when you bill; you send a statement afterwards, usually monthly, to a customer who has several invoices or pays on account.\n\nA statement does not replace the invoices. Each sale still needs its own invoice; the statement only gathers them, so the customer can match its records to yours and pay what is outstanding in one go.",
      },
      {
        heading: "Billing statement, statement of account and account statement",
        body:
          "These are the same document. Statement of account is common in the UK and in business-to-business billing; billing statement and account statement are more usual in the US and in healthcare and utilities. Whatever the name, it shows the opening balance, the activity and the closing balance for a period.",
      },
      {
        heading: "How to read an aging summary",
        body:
          "The aging summary splits the balance due by how long each invoice has been unpaid: current (0–30 days), 31–60, 61–90 and over 90 days, counted from the invoice date or the due date. A balance that is all current needs no chasing. Amounts moving into the older columns are the ones to follow up first.",
      },
      {
        heading: "Worked example: a monthly statement",
        body:
          "A design studio bills a client on account. On October 1 the client owed $1,250.00 from September. In October the studio issued INV-2048 for the monthly retainer, $1,800.00, and INV-2061 for 6 extra design hours at $95.00 = $570.00. The client paid $1,250.00 on October 12.\n\nBalance due on October 31: $1,250.00 + $1,800.00 + $570.00 − $1,250.00 = $2,370.00. September's balance is paid, so the whole $2,370.00 is current (0–30 days) and nothing is overdue.",
      },
    ],
    faqs: [
      {
        question: "What is a billing statement?",
        answer:
          "A summary of a customer's account for a period: the balance at the start, the invoices issued, the payments received and the balance due at the end. It is usually sent monthly to customers who buy on account.",
      },
      {
        question: "Is a billing statement the same as an invoice?",
        answer:
          "No. An invoice bills one sale or job. A statement lists all the invoices and payments on an account over a period and shows what is still owed. Each sale still needs its own invoice.",
      },
      {
        question: "Is a statement of account the same as a billing statement?",
        answer:
          "Yes. Statement of account is the more common name in the UK and between businesses; billing statement is more usual in the US. Both show opening balance, activity and closing balance.",
      },
      {
        question: "How often should I send a billing statement?",
        answer:
          "Most businesses send one a month, after the month closes. Send one whenever a customer has several open invoices or asks to confirm their balance.",
      },
      {
        question: "What is an aging summary on a statement?",
        answer:
          "A breakdown of the balance due by how long it has been unpaid: current, 31–60, 61–90 and over 90 days. It shows at a glance which amounts are overdue.",
      },
    ],
    defaults: {
      businessName: "Northline Design Studio",
      addressLine1: "2210 Larimer Street",
      addressLine2: "Denver, CO 80205",
      phone: "(303) 555-0186",
      website: "northlinedesign.co",
      greeting: "STATEMENT OF ACCOUNT",
      taxLabel: "Sales Tax",
      taxRate: 0,
      discount: 1250,
      labels: { subtotal: "Balance + new charges", discount: "Payments received" },
      grandTotalLabel: "BALANCE DUE",
      hideTotals: true,
      invoice: true,
      numberLabel: "Statement no.",
      hideStoreLine: true,
      showBarcode: false,
      footerMessage: "Please pay the balance due within 30 days. Thank you for your business.",
      paperStyle: "modern",
      sections: [
        {
          title: "Statement for",
          rows: [
            { value: "Harbor & Pine Coffee Co." },
            { label: "Account", value: "HPC-0412" },
            { label: "Period", value: "October 1–31, 2026" },
          ],
        },
        {
          title: "Aging summary",
          rows: [
            { label: "Current (0–30 days)", value: "$2,370.00" },
            { label: "31–60 days", value: "$0.00" },
            { label: "61–90 days", value: "$0.00" },
            { label: "Over 90 days", value: "$0.00" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Balance brought forward (Oct 1)", quantity: 1, price: 1250 },
        { id: id(), name: "INV-2048 · Oct 6 · Monthly retainer", quantity: 1, price: 1800 },
        { id: id(), name: "INV-2061 · Oct 20 · Extra design hours", quantity: 6, price: 95 },
      ],
    },
  },
  {
    slug: "missing-receipt-form",
    // 2026-11-16: "lost receipt form" and "missing receipt form template" land
    // on /blog/missing-receipt-affidavit at p50–77. Searchers want the form.
    name: "Missing Receipt Form",
    shortName: "Missing Receipt Form",
    icon: "📝",
    seoTitle: "Missing Receipt Form Template — Free Lost Receipt Form",
    seoDescription:
      "Fill in a missing receipt form for an expense you paid but can't document: date, vendor, amount, business purpose, why the receipt is missing, and signatures.",
    heading: "Missing Receipt Form Template",
    intro:
      "Fill in a missing receipt form when you paid a business expense but lost the receipt or never got one. It records what was bought, from whom, when and for how much, why there is no receipt, and your signed statement, for your employer or accountant to approve.",
    leadAnswer:
      "A missing receipt form, sometimes called a lost receipt affidavit, documents a real expense when the receipt is gone. It lists the employee, the date, the vendor, the amount, the business purpose and the reason the receipt is missing, with the employee's signed statement that the expense is genuine and not claimed elsewhere, and a manager's approval. It stands in for the receipt; it is not a copy of one.",
    useCases: [
      "Expense reports when a receipt was lost",
      "Vendors that give no receipt (parking meters, tips, small cash purchases)",
      "Documenting a cash expense for your own bookkeeping",
      "Small businesses setting a standard lost-receipt process",
    ],
    fields: [
      {
        name: "Employee details",
        description:
          "Name, department and employee ID of the person who paid, so the form can be matched to the expense report.",
      },
      {
        name: "Date and vendor",
        description:
          "When the expense was paid and the business it was paid to, as precisely as you can.",
      },
      {
        name: "Description and amount",
        description:
          "What was bought and the exact amount paid, including tax and tip.",
      },
      {
        name: "Business purpose",
        description:
          "Why the expense was needed for work: the trip, client meeting or project it belongs to.",
      },
      {
        name: "Payment method",
        description:
          "Card, cash or other. If it was a card, attach the statement line; it is the strongest evidence you have.",
      },
      {
        name: "Reason the receipt is missing",
        description:
          "Lost, never issued, faded thermal paper. One honest line.",
      },
      {
        name: "Employee statement and signature",
        description:
          "A signed statement that the expense is real, was paid by you, and has not been and will not be claimed again.",
      },
      {
        name: "Approval",
        description:
          "The manager's or finance team's name, signature and date accepting the form.",
      },
    ],
    howToSteps: [
      "Open the Missing Receipt Form template. The heading reads MISSING RECEIPT FORM.",
      "Put your employer's name at the top, then your name, department and employee ID in the Employee block.",
      "Enter the expense as the line item: what was bought, from which vendor, and the exact amount.",
      "Fill in the date, business purpose, payment method and reason the receipt is missing, then print it to sign.",
      `Download the PDF, no account needed — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}. Attach any card statement or booking email you have.`,
    ],
    guidance: [
      {
        heading: "When a missing receipt form is accepted",
        body:
          "It is up to the employer. Most expense policies accept a missing receipt form for an occasional lost receipt below a set amount, with a manager's approval, and ask for more evidence above it. Some cap how many a person can file in a year. Check your company's policy before you rely on one.\n\nFor US business travel and entertainment, {cite:irs-pub-463|IRS Publication 463} asks for documentary evidence such as a receipt for any lodging expense and for any other expense of $75 or more. Below that, a written record of the amount, date, place and business purpose can be enough. A completed missing receipt form is that kind of record.",
      },
      {
        heading: "Make it stronger with other evidence",
        body:
          "A form on its own is your word. Attach whatever else shows the payment: the card or bank statement line, a booking confirmation, an order email, a calendar entry for the meeting. A card statement proves the amount, date and vendor, and the form adds what the statement cannot: what was bought and why.",
      },
      {
        heading: "Only for a real expense",
        body:
          "A missing receipt form records an expense you actually paid. It is not a receipt, and it must never be used to claim something you did not buy, to claim the same expense twice, or to replace a receipt with a higher amount. Signing a false statement on an expense claim is fraud. If you are not sure of the amount, write the amount on your card statement.",
      },
      {
        heading: "Worked example",
        body:
          "Dana, a sales manager, took a taxi from the airport to a client meeting on November 4, 2026, paid $46.80 by card, and lost the paper receipt. Her form lists: Metro Cab Co., airport to the client's office, $46.80, business purpose 'client meeting, Brightwell account', paid by company card ending 4417, reason 'paper receipt lost'. She attaches the card statement line for $46.80 and her manager signs. Under $75, so the IRS documentary-evidence rule for non-lodging expenses does not apply, and her employer's policy accepts the form.",
      },
    ],
    sources: ["irs-pub-463"],
    faqs: [
      {
        question: "What is a missing receipt form?",
        answer:
          "A form an employee fills in when they paid a business expense but have no receipt. It records the date, vendor, amount, business purpose and reason the receipt is missing, with the employee's signed statement and a manager's approval.",
      },
      {
        question: "Is a missing receipt form the same as a lost receipt affidavit?",
        answer:
          "Mostly. Many companies use the names interchangeably. An affidavit is sometimes signed before a notary, which a standard internal form does not need. Follow whatever your employer calls it and asks for.",
      },
      {
        question: "Will my employer accept a missing receipt form?",
        answer:
          "It depends on the company's expense policy. Most accept one for an occasional lost receipt under a set amount, with approval. Larger amounts or lodging usually need more evidence, such as a card statement or the hotel's folio.",
      },
      {
        question: "Does the IRS accept a missing receipt form?",
        answer:
          "For US travel and entertainment expenses, IRS Publication 463 asks for receipts for lodging and for other expenses of $75 or more. For smaller expenses, a written record of amount, date, place and business purpose can be adequate. A form is that record; a card statement makes it stronger.",
      },
      {
        question: "Can I make a replacement receipt instead?",
        answer:
          "Not for an expense claim. Use a missing receipt form, which says plainly that the receipt is missing. A recreated receipt submitted as if it were the original would misrepresent the document.",
      },
    ],
    defaults: {
      businessName: "Brightwell Partners LLC",
      addressLine1: "600 Congress Avenue, Suite 1400",
      addressLine2: "Austin, TX 78701",
      phone: "(512) 555-0122",
      website: "",
      greeting: "MISSING RECEIPT FORM",
      taxLabel: "Sales Tax",
      taxRate: 0,
      grandTotalLabel: "AMOUNT CLAIMED",
      hideTotals: true,
      invoice: true,
      numberLabel: "Form no.",
      hideStoreLine: true,
      showBarcode: false,
      paperStyle: "modern",
      sections: [
        {
          title: "Employee",
          rows: [
            { label: "Name", value: "Dana Whitfield" },
            { label: "Department", value: "Sales" },
            { label: "Employee ID", value: "E-20731" },
          ],
        },
        {
          title: "Expense",
          rows: [
            { label: "Date paid", value: "November 4, 2026" },
            { label: "Vendor", value: "Metro Cab Co." },
            { label: "Business purpose", value: "Client meeting, Brightwell account" },
            { label: "Paid by", value: "Company card ending 4417" },
            { label: "Receipt missing because", value: "Paper receipt lost" },
          ],
        },
        {
          title: "Statement",
          rows: [
            { value: "I paid this expense for business. It has not been and will not be claimed again." },
            { label: "Employee signature", value: "______________________" },
            { label: "Approved by", value: "______________________" },
            { label: "Date", value: "______________________" },
          ],
        },
      ],
      items: [{ id: id(), name: "Taxi, airport to client office", quantity: 1, price: 46.8 }],
    },
  },
  {
    slug: "superbill",
    // 2026-11-16: "sample superbill" / "superbill template" land on
    // /blog/superbill-template at p78. A fillable sample suits that intent.
    name: "Superbill",
    shortName: "Superbill",
    icon: "🩺",
    seoTitle: "Superbill Template — Free Sample Superbill Generator",
    seoDescription:
      "Make a superbill for out-of-network reimbursement: provider NPI and tax ID, patient and insurance details, date of service, ICD-10 and CPT codes, fees and payment.",
    heading: "Superbill Template & Generator",
    intro:
      "Create a superbill, the itemized statement a healthcare provider gives a patient who paid out of pocket, so the patient can ask their insurer for out-of-network reimbursement. It carries the provider's identifiers, the patient's details, the diagnosis and procedure codes, and what was charged and paid.",
    leadAnswer:
      "A superbill is an itemized record of a healthcare visit that a patient submits to their insurer for reimbursement. It shows the provider's name, address, NPI and tax ID, the patient's name, date of birth and insurance member ID, the date and place of service, the diagnosis codes (ICD-10), the procedure codes (CPT) with a fee for each, and the amount the patient paid. It is issued by the provider, from the provider's own records.",
    useCases: [
      "Therapists and counselors seeing out-of-network clients",
      "Private-pay clinics giving patients a claim-ready statement",
      "Practitioners who don't bill insurance directly",
      "Patients asking their provider for the document",
    ],
    fields: [
      {
        name: "Provider details",
        description:
          "The practice or clinician's name, address and phone, the rendering provider's NPI, and the practice's tax ID (EIN). Some insurers also ask for a license number.",
      },
      {
        name: "Patient details",
        description:
          "The patient's name, date of birth and address, and the insurance company and member ID if the patient gives them.",
      },
      {
        name: "Date and place of service",
        description:
          "The date of each visit and where it took place, often as a place-of-service code: 11 for an office, 02 or 10 for telehealth.",
      },
      {
        name: "Diagnosis codes (ICD-10)",
        description:
          "The diagnosis the visit treated, as ICD-10-CM codes. Only the provider can assign these.",
      },
      {
        name: "Procedure codes (CPT)",
        description:
          "What was done at each visit, as CPT codes such as 90837 for 60 minutes of psychotherapy, with any modifiers.",
      },
      {
        name: "Fees",
        description:
          "The fee for each procedure line and the total charged.",
      },
      {
        name: "Amount paid",
        description:
          "What the patient paid and when, and any balance. Insurers reimburse against what was actually paid.",
      },
      {
        name: "Provider signature",
        description:
          "The provider's signature and date, confirming the services were rendered.",
      },
    ],
    howToSteps: [
      "Open the Superbill template. The heading reads SUPERBILL and the provider block is at the top.",
      "Enter the practice name and address, then the NPI and tax ID in the Provider block.",
      "Fill in the patient's name, date of birth and insurance member ID, and the date and place of service.",
      "Add the ICD-10 diagnosis codes, then one line per CPT procedure with its fee, and the amount the patient paid.",
      `Download the PDF and give it to the patient, no account needed — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "Who issues a superbill",
        body:
          "The provider does. A superbill restates the provider's own record of a visit, with codes the provider assigned, so it must come from the practice that delivered the care. A patient cannot write their own; if you are a patient, ask the practice for one. This template is for providers and their billing staff.",
      },
      {
        heading: "How patients submit a superbill",
        body:
          "The patient sends the superbill with the insurer's own claim form, usually through the member portal, by mail or by fax, and the insurer reimburses part of the cost under the plan's out-of-network benefits, if it has any. Whether a visit is covered, how much comes back and how long it takes depend entirely on the plan. The patient should check their out-of-network benefits and deductible before relying on reimbursement.",
      },
      {
        heading: "Codes: check them before you send",
        body:
          "ICD-10 and CPT codes are what the insurer pays on, and a wrong or missing code is the most common reason a claim comes back. Use the codes from the visit record, keep them current to the year of service, and add any modifier the service needs, such as 95 for some telehealth visits. The codes in the sample are illustrations, not advice for a particular patient.",
      },
      {
        heading: "Worked example: two therapy sessions",
        body:
          "A licensed counselor sees a client twice in October, on October 7 and October 21, for 60-minute psychotherapy sessions (CPT 90837) at $180.00 each, treating generalized anxiety disorder (ICD-10 F41.1), in the office (place of service 11). The superbill lists two lines: 2 × $180.00 = $360.00. The client paid $360.00 by card on the day of each session, so the balance is $0.00. The client submits it with the insurer's claim form, and the insurer reimburses whatever the plan's out-of-network benefit allows.",
      },
    ],
    faqs: [
      {
        question: "What is a superbill?",
        answer:
          "An itemized statement a healthcare provider gives a patient who paid directly, listing the provider's NPI and tax ID, the patient's details, the date of service, ICD-10 diagnosis codes, CPT procedure codes, fees and payments, so the patient can claim reimbursement from their insurer.",
      },
      {
        question: "What has to be on a superbill?",
        answer:
          "Provider name, address, NPI and tax ID; patient name, date of birth and insurance ID; date and place of service; ICD-10 diagnosis codes; CPT codes with fees; amount paid; and the provider's signature. Some insurers ask for more, so check their claim form.",
      },
      {
        question: "Can a patient make their own superbill?",
        answer:
          "No. A superbill must come from the provider, because it restates the provider's record and uses codes the provider assigned. Ask the practice for one.",
      },
      {
        question: "Will insurance reimburse a superbill?",
        answer:
          "Only if the plan has out-of-network benefits, and then only the share the plan allows after any deductible. Coverage varies by plan, so the patient should check with their insurer.",
      },
      {
        question: "Is a superbill the same as a medical receipt?",
        answer:
          "No. A medical receipt shows a payment. A superbill adds the diagnosis and procedure codes and provider identifiers an insurer needs to process a claim.",
      },
    ],
    defaults: {
      businessName: "Clearwater Counseling, PLLC",
      addressLine1: "1801 Fourth Avenue, Suite 300",
      addressLine2: "Seattle, WA 98101",
      phone: "(206) 555-0147",
      website: "",
      greeting: "SUPERBILL",
      taxLabel: "Tax",
      taxRate: 0,
      grandTotalLabel: "TOTAL CHARGES",
      invoice: true,
      numberLabel: "Superbill no.",
      hideStoreLine: true,
      showBarcode: false,
      paymentMethod: "Credit Card",
      cardLastFour: "2290",
      footerMessage: "Provider signature: ______________________   Date: __________",
      paperStyle: "modern",
      sections: [
        {
          title: "Provider",
          rows: [
            { label: "Rendering provider", value: "Jordan Ellis, LMHC" },
            { label: "NPI", value: "1234567893" },
            { label: "Tax ID", value: "91-1234567" },
          ],
        },
        {
          title: "Patient",
          rows: [
            { label: "Name", value: "Sam Rivera" },
            { label: "Date of birth", value: "03/14/1990" },
            { label: "Insurance member ID", value: "XYZ123456789" },
          ],
        },
        {
          title: "Services",
          rows: [
            { label: "Dates of service", value: "10/07/2026, 10/21/2026" },
            { label: "Place of service", value: "11 (Office)" },
            { label: "Diagnosis (ICD-10)", value: "F41.1 Generalized anxiety disorder" },
          ],
        },
      ],
      items: [
        { id: id(), name: "90837 Psychotherapy, 60 min", quantity: 2, price: 180 },
      ],
    },
  },
  {
    slug: "sales-receipt",
    name: "Sales Receipt",
    shortName: "Sales",
    icon: "🛍️",
    seoTitle: "Free Sales Receipt Generator — Itemized Sales Receipt Maker",
    seoDescription:
      "Create an itemized sales receipt for any product sale with tax and payment details. Free sales receipt template — watermarked PDF or PNG download.",
    heading: "Sales Receipt Generator",
    intro:
      "Create a general-purpose sales receipt for any product or service sale, with itemized lines, tax, discount and payment method. Flexible enough for market stalls, online sellers, pop-ups and side businesses.",
    useCases: [
      "Independent sellers and market vendors",
      "Online resellers shipping with a receipt",
      "Pop-up shops and craft fairs",
      "General proof of sale and bookkeeping",
    ],
    faqs: [
      {
        question: "Can I use a sales receipt as proof of purchase?",
        answer:
          "Yes — an itemized sales receipt showing the seller, date, items, amounts and payment method is a standard proof of purchase. Keep it with your card or bank statement for the strongest record.",
      },
    ],
    defaults: {
      businessName: "Riverside Goods",
      addressLine1: "78 Market Street",
      addressLine2: "Savannah, GA 31401",
      phone: "(912) 555-0173",
      taxLabel: "Sales Tax",
      taxRate: 7.0,
      footerMessage: "Thank you for your purchase!",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Handmade Candle", quantity: 2, price: 16.0 },
        { id: id(), name: "Gift Wrap", quantity: 1, price: 3.5 },
      ],
    },
  },
  {
    slug: "itemized-receipt",
    name: "Itemized Receipt",
    shortName: "Itemized",
    icon: "📝",
    seoTitle: "Free Itemized Receipt Generator — Detailed Receipt Maker",
    seoDescription:
      "Create a fully itemized receipt listing every product, quantity and price with tax. Free itemized receipt maker for expenses — watermarked PDF & PNG.",
    heading: "Itemized Receipt Generator",
    intro:
      "Create a fully itemized receipt that breaks out every product or service with its quantity and price. Many expense policies ask for an itemized receipt rather than just a total, so a business that itemizes saves its customers a question.",
    useCases: [
      "Itemized receipts for a business's customers",
      "Your own record of what each item cost",
      "Detailed bookkeeping records",
      "Splitting shared costs accurately",
    ],
    faqs: [
      {
        question: "Why do expense policies require an itemized receipt?",
        answer:
          "An itemized receipt shows exactly what was purchased, which lets approvers verify that each line is eligible under the policy (for example, excluding alcohol or personal items). A total-only receipt doesn't provide that detail, so many systems reject it.",
      },
    ],
    defaults: {
      businessName: "Office Supply Depot",
      addressLine1: "44 Commerce Drive",
      addressLine2: "Dallas, TX 75201",
      phone: "(214) 555-0160",
      taxLabel: "Sales Tax",
      taxRate: 8.25,
      footerMessage: "Itemized receipt — keep for your records.",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Printer Paper A4 (Ream)", quantity: 3, price: 5.99 },
        { id: id(), name: "Ballpoint Pens 12ct", quantity: 2, price: 4.49 },
        { id: id(), name: "Sticky Notes 4pk", quantity: 1, price: 6.99 },
        { id: id(), name: "Stapler", quantity: 1, price: 9.99 },
      ],
    },
  },
  {
    slug: "medical-receipt",
    name: "Medical Receipt",
    shortName: "Medical",
    icon: "🩺",
    seoTitle: "Free Medical Receipt Generator — Doctor & Clinic Receipt Maker",
    // 2026-12-02: HSA/FSA and insurance-claim uses removed (SEO audit
    // 2026-11-27), as on Pharmacy and Dental: a receipt made here is for a
    // clinic's own patients or your own records, never a claim document.
    seoDescription:
      `Create a medical or clinic receipt for visits, copays and lab work. The watermarked PDF or PNG is free; Pro from ${PRO_FROM} a week removes it.`,
    heading: "Medical Receipt Generator",
    intro:
      "Create a receipt for medical services, copays or treatments, with provider details and itemized charges. It suits a clinic issuing receipts to its patients, or your own record of medical spending.",
    useCases: [
      "Receipts for a clinic's patients",
      "Your own record of a copay or visit you paid",
      "Household medical spending records",
      "Bookkeeping for a small practice",
    ],
    faqs: [
      {
        question: "Can I use a receipt made here for an HSA, FSA or insurance claim?",
        answer:
          "Not one you made yourself. FSA administrators and insurers ask for the itemized statement the provider issued, with the date of service, the service and the amount, and for an HSA you keep the provider's own statement with your records. If you lost it, ask the provider for a copy. A clinic can use this template to issue receipts to its own patients.",
      },
    ],
    defaults: {
      businessName: "Lakeside Family Clinic",
      addressLine1: "330 Wellness Avenue",
      addressLine2: "Minneapolis, MN 55401",
      phone: "(612) 555-0137",
      taxLabel: "Tax",
      taxRate: 0,
      cashier: "Patient: R. Daniels",
      footerMessage: "Thank you. Please keep this receipt for your records.",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Office Visit Copay", quantity: 1, price: 30.0 },
        { id: id(), name: "Lab Work — Basic Panel", quantity: 1, price: 45.0 },
      ],
    },
  },
  {
    slug: "email-receipt",
    // 2026-11-20: "email receipt generator" (~140/mo, makereceipt.com #3) and
    // "digital receipt maker" (~260/mo, our best page at ~28) had no owner. A
    // receipt laid out like the one a small business emails after a sale.
    name: "Email Receipt",
    shortName: "Email",
    icon: "📧",
    seoTitle: "Email Receipt Generator — Make a Digital Receipt Online",
    seoDescription:
      "Make an email receipt: order number, items, tax, payment and a billed-to block in a clean digital layout. Free to build; the PDF or PNG download is watermarked.",
    heading: "Email Receipt Generator — Digital Receipt Maker",
    intro:
      "Build the receipt a small business emails to a customer after an online or card payment: the business, an order number and date, who it was billed to, what was bought, the tax, the total and how it was paid. It comes in a clean digital layout you download as a PDF or PNG and attach to your own email.",
    leadAnswer:
      "An email receipt is the digital receipt a business sends after a sale. It shows the business name and contact details, an order or receipt number, the date, the customer it was billed to, each item with its price, any tax and shipping, the total, the payment method with the last four card digits, and where to get help. It replaces the paper slip, so it carries the same facts.",
    useCases: [
      "Small online shops sending a receipt after each order",
      "Freelancers emailing a receipt when a client pays",
      "Mockups of an order-confirmation email for an app or store",
      "Keeping a PDF copy of your own sales",
    ],
    fields: [
      {
        name: "Business name and contact",
        description:
          "Your business name, address and website at the top, so the customer knows who the receipt is from and where to reach you.",
      },
      {
        name: "Order number and date",
        description:
          "A number for each order, in sequence, and the date of the sale. The customer quotes it if they write to you about the order.",
      },
      {
        name: "Billed to",
        description:
          "The customer's name and email address. Add a shipping address too if the order was sent by post.",
      },
      {
        name: "Items, shipping and tax",
        description:
          "One line per item with its quantity and price, shipping as a line of its own, then the subtotal, any sales tax and the total.",
      },
      {
        name: "Payment method",
        description:
          "How the order was paid, with the last four digits of the card, never the full number.",
      },
      {
        name: "Help line",
        description:
          "One line at the foot telling the customer how to ask about the order, for example by replying to the email.",
      },
    ],
    howToSteps: [
      "Enter your business name, address and website, and set the order number and date.",
      "Fill in the customer's name and email in the Billed to block.",
      "Add each item with its quantity and price, then shipping as its own line, and set the sales tax rate if you charge one.",
      `Choose the payment method, then download a PDF to attach to your email or a PNG to paste into it. The free download carries a watermark; Pro removes it from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "Email receipt vs printed receipt",
        body:
          "Both carry the same facts: who sold what, when, for how much and how it was paid. A printed till receipt adds the register, the cashier and the store number. An email receipt drops those and adds what an online sale needs instead: an order number, the customer's name and email, a shipping address when there is one, and a line on how to get help.",
      },
      {
        heading: "Download as a PDF or image",
        body:
          `Download a PDF to attach to your email, or a PNG to paste into the body of the message. Both are rendered at 3x resolution, so they stay sharp on a phone and when printed. The free download carries a watermark; Pro removes it from ${PRO_TERMS}.`,
      },
    ],
    faqs: [
      {
        question: "How do I make an email receipt?",
        answer:
          "Fill in your business details, the order number and date, the customer in the Billed to block and each item with its price, set the tax, choose the payment method and download a PDF or PNG.",
      },
      {
        question: "How do I send the receipt to my customer?",
        answer:
          "Download the PDF and attach it to your email, or paste the PNG into the message. Makecepeit makes the receipt; you send it from your own email account.",
      },
      {
        question: "Is a digital receipt the same as an email receipt?",
        answer:
          "Here, yes: a digital receipt is one made and sent on screen rather than printed. This template lays it out the way a business emails it.",
      },
      {
        question: "Is the email receipt generator free?",
        answer:
          `Building and a watermarked download are free with no account; a clean download needs Pro from ${PRO_TERMS}.`,
      },
    ],
    defaults: {
      businessName: "Lumen & Loom Studio",
      addressLine1: "48 Market Street",
      addressLine2: "Portland, OR 97204",
      phone: "",
      website: "lumenandloom.shop",
      greeting: "Thanks for your order!",
      numberLabel: "Order no.",
      taxLabel: "Sales Tax",
      taxRate: 0,
      paymentMethod: "Credit Card",
      cardLastFour: "4242",
      hideStoreLine: true,
      showBarcode: false,
      fontFamily: "sans",
      headerAlign: "left",
      ruleStyle: "solid",
      footerMessage: "Questions about your order? Reply to this email.",
      paperStyle: "modern",
      sections: [
        {
          title: "Billed to",
          rows: [{ value: "Jordan Ellis" }, { value: "jordan.ellis@example.com" }],
        },
      ],
      items: [
        { id: id(), name: "Hand-poured candle, cedar", quantity: 2, price: 24.0 },
        { id: id(), name: "Linen tea towel set", quantity: 1, price: 18.5 },
        { id: id(), name: "Shipping", quantity: 1, price: 6.95 },
      ],
    },
  },
  {
    slug: "proof-of-purchase",
    name: "Proof of Purchase Receipt",
    shortName: "Proof",
    icon: "✅",
    seoTitle: "Free Proof of Purchase Generator — Receipt of Purchase Maker",
    seoDescription:
      `Make a proof of purchase receipt showing the item, date, price and payment, for a sale you made or your own records. Watermarked PDF free; Pro from ${PRO_FROM} a week removes it.`,
    heading: "Proof of Purchase Generator",
    intro:
      `Create a proof-of-purchase receipt showing what was bought, when, for how much and how it was paid. Use it to give a buyer a receipt when you sell something, for a small shop's own sales, or to keep your own record of a purchase. Fill it in on the editor; the PDF or PNG download is free with a watermark, and Pro removes it from ${PRO_TERMS}.`,
    // 2026-12-02: was pitched for warranty, return and insurance claims and for
    // replacing a lost receipt. A receipt the buyer makes is not the seller's
    // proof, so the uses are now seller-side or own records (SEO audit
    // 2026-11-27, same fix as dental). Defaults unchanged: the template
    // picture is rendered from them, and the footer is what a seller prints.
    useCases: [
      "Receipts for an item you sold privately",
      "Proof of purchase for a small shop's customers",
      "Sales records for a marketplace seller",
      "Your own record of a purchase",
    ],
    faqs: [
      {
        question: "What counts as proof of purchase?",
        answer:
          "A record from the seller showing who sold the item, what it was, the date and the amount paid. If you sold the item, a receipt made here is a genuine proof of purchase to give your buyer.",
      },
      {
        question: "Can I use this for a warranty, return or insurance claim on something I bought?",
        answer:
          "Not one you made yourself. Manufacturers, stores and insurers ask for the seller's own receipt. Ask the store to look the sale up or reprint it, or send your order confirmation or card statement. This template is for receipts you issue, or for your own records.",
      },
    ],
    defaults: {
      businessName: "Tech & Home Store",
      addressLine1: "1200 Retail Park",
      addressLine2: "Phoenix, AZ 85001",
      phone: "(602) 555-0124",
      taxLabel: "Sales Tax",
      taxRate: 8.6,
      footerMessage: "Retain as proof of purchase for warranty claims.",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Cordless Vacuum Cleaner", quantity: 1, price: 199.99 },
      ],
    },
  },
  {
    slug: "childcare-receipt",
    name: "Childcare Receipt",
    shortName: "Childcare",
    icon: "👶",
    // 2026-11-18: "childcare receipt" first — the page ranks ~11 for it.
    seoTitle: "Childcare Receipt Template — Daycare Receipt Generator",
    seoDescription:
      `Create a childcare, daycare or babysitting receipt with dates, hours and rate. Watermarked PDF or PNG is free; Pro from ${PRO_FROM} a week removes it.`,
    heading: "Childcare Receipt Template for Daycare & Babysitting",
    intro:
      `Create a childcare or babysitting receipt showing the provider, dates, hours and rate. Parents use it for childcare tax credits and employer benefits; providers use it to give families a professional record. Fill it in on the editor; the PDF or PNG download is free with a watermark, and Pro removes it from ${PRO_TERMS}.`,
    // 2026-11-03: deepened (Notion "Get the 7 templates closest to page 1 into
    // the top 10") around IRS Pub 503's provider identification test. Citing
    // it replaces the Pub 463 business-expense figure, which never fitted
    // childcare: it is a credit claim, not a business expense.
    leadAnswer:
      "A childcare receipt shows the provider's name, address and taxpayer identification number, who was cared for and the dates of care, the rate and quantity, the amount paid and how it was paid. The provider details matter most at tax time: to claim the US child and dependent care credit, parents must give the IRS the provider's name, address and SSN, ITIN or EIN.",
    fields: [
      {
        name: "Provider name and address",
        description:
          "The daycare's or babysitter's name and address, in the business fields.",
      },
      {
        name: "Provider tax ID",
        description:
          "An EIN for a daycare business, or an SSN or ITIN for an individual. A tax-exempt provider such as a church or school writes Tax-Exempt instead. Put it in the footer.",
      },
      {
        name: "Child and dates of care",
        description:
          "Who was cared for and the days or weeks covered, for example Full-day care, Mon–Fri. Name the line with them.",
      },
      {
        name: "Rate and quantity",
        description:
          "Days, weeks or hours as the quantity and the rate as the price, so the line shows how the amount was worked out.",
      },
      {
        name: "Amount paid",
        description:
          "The total for the period. The template's tax is 0%, as childcare is generally not subject to sales tax.",
      },
      {
        name: "Date and payment method",
        description:
          "When the family paid and how: cash, check, card or a payment app.",
      },
    ],
    howToSteps: [
      "Open the Childcare template: it loads with a daycare, one line of 5 full days at $55 a day, and no sales tax.",
      "Enter the provider's name and address, and put the provider's EIN, SSN or ITIN, or Tax-Exempt, in the footer.",
      "Name the line with the child and the period of care, then enter days, weeks or hours as the quantity and the rate as the price.",
      "Set the date paid and the payment method.",
      `Download a PDF or PNG with no account — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "The provider details the IRS asks for",
        body:
          "To claim the child and dependent care credit, {cite:irs-pub-503|IRS Publication 503} says you must identify the care provider on your return: their name, address and taxpayer identification number. For an individual that is a Social Security number or ITIN; for a daycare business it is the EIN. A tax-exempt provider such as a church or school needs no number, and Form 2441 takes Tax-Exempt in its place.\n\n" +
          "If the details are wrong or missing, the credit may not be allowed unless you can show you used due diligence to get them. The same publication names Form W-10 as the way to ask a provider for them. A receipt that carries the provider's name, address and number keeps all three in one place.",
      },
      {
        heading: "Dates of care and the amount",
        body:
          "Write the period of care on the receipt, not only the date paid. Dependent-care FSA plans generally reimburse care once it has been provided, so a receipt that names the days answers the first question a claim reviewer asks.\n\n" +
          "This template's sample charges 5 full days at $55, a total of $275, with no sales tax. Use hours for a babysitter paid by the hour, or weeks for a weekly rate, so the line shows how the total was reached.",
      },
    ],
    sources: ["irs-pub-503"],
    useCases: [
      "Childcare tax credit documentation",
      "Dependent-care FSA reimbursement",
      "Independent babysitters issuing receipts",
      "Nanny and daycare payment records",
    ],
    faqs: [
      {
        question: "What should a childcare receipt show for a tax credit?",
        answer:
          "The provider's name, address and taxpayer identification number (an EIN, SSN or ITIN), the dates of care and the amount paid. IRS Publication 503 requires the provider's name, address and number to claim the child and dependent care credit. Put the provider in the business fields, each period of care as a line, and the tax ID in the footer.",
      },
      {
        question: "Can a babysitter use this template?",
        answer:
          "Yes. Enter the hours as the quantity and the hourly rate as the price, for example 6 hours at $20, and name the line with the child and the date. Add your SSN, ITIN or EIN in the footer if the family needs it for their taxes, or give it to them on Form W-10 instead.",
      },
    ],
    defaults: {
      businessName: "Sunshine Childcare",
      addressLine1: "1420 NW Everett Street",
      addressLine2: "Portland, OR 97205",
      phone: "(503) 555-0181",
      taxLabel: "Tax",
      taxRate: 0,
      cashier: "Provider: L. Nguyen",
      footerMessage: "Provider EIN: 00-0000000. Thank you for trusting us with your family.",
      paymentMethod: "Mobile Payment",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Full-Day Care, Mon–Fri (days)", quantity: 5, price: 55.0 },
      ],
    },
  },
  {
    slug: "handyman-receipt",
    name: "Handyman Receipt",
    shortName: "Handyman",
    icon: "🔨",
    seoTitle: "Free Handyman Receipt Generator — Contractor Receipt Maker",
    seoDescription:
      "Create a handyman receipt with labor, materials and tax. Free receipt maker for home services — download as PDF or PNG with no sign-up.",
    heading: "Handyman & Contractor Receipt Generator",
    intro:
      "Create a handyman or contractor receipt that separates labor, materials and tax. Ideal for independent tradespeople giving customers a professional record and for homeowners tracking home-improvement costs.",
    useCases: [
      "Independent handymen issuing receipts",
      "Home repair and improvement records",
      "Landlord maintenance documentation",
      "Customer proof of completed work",
    ],
    faqs: [
      {
        question: "How do I separate labor and materials on the receipt?",
        answer:
          "Add a line item for labor with the quantity set to hours and the price set to your hourly rate, then list each material as its own line. This mirrors how professional service invoices break out labor from parts, which customers and tax records expect.",
      },
    ],
    defaults: {
      businessName: "Reliable Home Repairs",
      addressLine1: "Licensed & Insured",
      addressLine2: "Charlotte, NC 28202",
      phone: "(704) 555-0166",
      taxLabel: "Sales Tax",
      taxRate: 7.25,
      footerMessage: "90-day workmanship guarantee. Thank you!",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Labor (hrs)", quantity: 3, price: 65.0 },
        { id: id(), name: "Drywall & Supplies", quantity: 1, price: 48.5 },
        { id: id(), name: "Paint (Gal)", quantity: 1, price: 32.0 },
      ],
    },
  },
  {
    slug: "tutoring-receipt",
    name: "Tutoring Receipt",
    shortName: "Tutoring",
    icon: "📚",
    seoTitle: "Free Tutoring Receipt Generator — Tutor Payment Receipt Maker",
    seoDescription:
      "Create a tutoring receipt with sessions, hours and rate. Free receipt maker for tutors and parents — download as PDF or PNG. No sign-up to start.",
    heading: "Tutoring Receipt Generator",
    intro:
      "Create a tutoring receipt showing sessions, hours and rate for academic or test-prep tutoring. Independent tutors use it to bill families professionally; parents use it for education expense records.",
    useCases: [
      "Independent tutors issuing client receipts",
      "Parents' own records of lesson payments",
      "Test-prep and lesson payment tracking",
      "Receipts for lesson packages and terms",
    ],
    faqs: [
      {
        question: "How do I bill for multiple tutoring sessions on one receipt?",
        answer:
          "Add a line item such as 'Math Tutoring' with the quantity set to the number of hours or sessions and the price set to your per-hour or per-session rate. You can list different subjects as separate lines so the receipt clearly shows what each charge covers.",
      },
    ],
    defaults: {
      businessName: "Bright Minds Tutoring",
      addressLine1: "Private Tutor",
      addressLine2: "Boston, MA 02116",
      phone: "(617) 555-0190",
      taxLabel: "Tax",
      taxRate: 0,
      cashier: "Tutor: S. Patel",
      footerMessage: "Next session booked — see you then!",
      paymentMethod: "Mobile Payment",
      paperStyle: "minimal",
      items: [
        { id: id(), name: "Algebra Tutoring (hrs)", quantity: 4, price: 45.0 },
        { id: id(), name: "SAT Prep Session (hrs)", quantity: 2, price: 60.0 },
      ],
    },
  },
  {
    slug: "cleaning-service-receipt",
    name: "Cleaning Service Receipt",
    shortName: "Cleaning",
    icon: "🧹",
    // 2026-11-16: "house cleaning receipt template" first; dry cleaning stays
    // on /templates/dry-cleaning-receipt and the two link each other.
    seoTitle: "House Cleaning Receipt Template — Free Cleaning Receipt Generator",
    seoDescription:
      "Create a cleaning service receipt with services, hours and tax. Free receipt maker for house cleaners and clients — watermarked PDF & PNG, no sign-up.",
    heading: "Cleaning Service Receipt Template & Generator",
    intro:
      "Create a house-cleaning or commercial-cleaning receipt with itemized services, hours and tax. Independent cleaners use it to give clients a professional record; clients use it for expense and reimbursement tracking.",
    useCases: [
      "Independent house cleaners issuing receipts",
      "Recurring service payment records",
      "Move-in / move-out cleaning documentation",
      "Office cleaning expense tracking",
    ],
    faqs: [
      {
        question: "How do I show recurring cleaning visits on a receipt?",
        answer:
          "Use a line item like 'Standard Clean' with the quantity set to the number of visits and the price set to your per-visit rate, or list each dated visit separately. Add extras such as deep cleaning or window washing as their own lines.",
      },
    ],
    defaults: {
      businessName: "Spotless Home Cleaning",
      addressLine1: "Insured Cleaning Service",
      addressLine2: "Tampa, FL 33602",
      phone: "(813) 555-0155",
      taxLabel: "Sales Tax",
      taxRate: 7.5,
      footerMessage: "Thank you — your next clean is on us if you're not satisfied!",
      paymentMethod: "Mobile Payment",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Standard Home Clean", quantity: 1, price: 120.0 },
        { id: id(), name: "Interior Windows", quantity: 1, price: 35.0 },
      ],
    },
  },
  {
    slug: "fast-food-receipt",
    name: "Fast Food Receipt",
    shortName: "Fast Food",
    icon: "🍔",
    seoTitle: "Free Fast Food Receipt Generator — Burger & Combo Receipts",
    seoDescription:
      "Make an editable fast food receipt online: burgers, combos, fries and drinks with tax. Download as PDF or PNG in seconds. Free, free to build and preview.",
    heading: "Fast Food Receipt Generator",
    intro:
      "Create an editable fast food or drive-thru receipt with combo meals, add-ons, fountain drinks and sales tax. Use it for a food truck or small takeaway's own receipts, your own spending records, or design mockups.",
    useCases: [
      "Track drive-thru spending in a budget",
      "Receipts for a food truck or small takeaway",
      "Bookkeeping for daily meal spending",
      "Props for film, TV and advertising",
    ],
    faqs: [
      { question: "How do I make a fast food receipt?", answer: "Pick the fast food template, set the restaurant name and location, add each item and combo with its price, set the local tax rate, then download as PDF or PNG. It takes under a minute." },
      { question: "Can I add combo meals and add-ons?", answer: "Yes. Add any number of line items — combos, sides, drinks and add-ons — each with its own quantity and price. The subtotal, tax and total update automatically." },
    ],
    defaults: {
      businessName: "Burger Junction",
      addressLine1: "880 Drive-Thru Lane",
      addressLine2: "Columbus, OH 43004",
      phone: "(614) 555-0193",
      taxLabel: "Sales Tax",
      taxRate: 7.5,
      footerMessage: "Thanks — come back soon!",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Double Cheeseburger Combo", quantity: 1, price: 8.99 },
        { id: id(), name: "Chicken Nuggets 10pc", quantity: 1, price: 5.49 },
        { id: id(), name: "Large Fries", quantity: 1, price: 3.29 },
        { id: id(), name: "Soft Drink (L)", quantity: 2, price: 2.49 },
      ],
    },
  },
  {
    slug: "pizza-receipt",
    name: "Pizza Receipt",
    shortName: "Pizza",
    icon: "🍕",
    seoTitle: "Free Pizza Receipt Generator — Pizzeria & Delivery Receipts",
    seoDescription:
      "Create an editable pizza receipt with pies, toppings, sides and delivery fees. Download as PDF or PNG instantly. Free pizza receipt maker, no sign-up needed.",
    heading: "Pizza Receipt Generator",
    intro:
      "Make an editable pizzeria or pizza delivery receipt with custom pies, toppings, sides, drinks, delivery fees and tip. Use it for a pizzeria's own receipts, your own records, or props.",
    useCases: [
      "Track takeout and delivery spending",
      "Office party and catering expense records",
      "Bookkeeping for a small pizzeria",
      "Film and advertising props",
    ],
    faqs: [
      { question: "Can I add delivery fees and tips?", answer: "Yes. Add line items for the delivery fee and driver tip just like any other item, and the total recalculates instantly." },
      { question: "Can I itemize toppings?", answer: "Absolutely — add each pizza and topping as its own line, or as a single line with the full price. It's completely flexible." },
    ],
    defaults: {
      businessName: "Tony's Pizzeria",
      addressLine1: "245 Brick Oven Road",
      addressLine2: "Brooklyn, NY 11215",
      phone: "(718) 555-0142",
      taxLabel: "Sales Tax",
      taxRate: 8.875,
      footerMessage: "Grazie! See you next slice.",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Large Pepperoni Pizza", quantity: 1, price: 18.99 },
        { id: id(), name: "Garlic Knots (6)", quantity: 1, price: 6.49 },
        { id: id(), name: "2L Soda", quantity: 1, price: 3.49 },
        { id: id(), name: "Delivery Fee", quantity: 1, price: 3.99 },
      ],
    },
  },
  {
    slug: "clothing-store-receipt",
    name: "Clothing Store Receipt",
    shortName: "Clothing",
    icon: "👕",
    // 2026-11-18: "clothing receipt" first — the page ranks ~10 for it.
    seoTitle: "Clothing Receipt Template — Clothing Store Receipt Generator",
    // 2026-11-25: description and intro name the garment details (size,
    // colour, SKU) the template has; title and H1 unchanged (pos 10.9 for
    // "clothing receipt template", re-read Search Console 2026-12-09).
    seoDescription:
      `Clothing receipt template with sizes, colors, SKUs, markdowns and sales tax. Edit every line; watermarked PDF is free and Pro from ${PRO_FROM} a week removes it.`,
    heading: "Clothing Receipt Template & Generator",
    intro:
      `Make a clothing store receipt with each garment's size, color and SKU, markdowns as minus lines and sales tax worked out after discounts. Build it free in the editor and download a watermarked PDF or PNG; Pro removes the watermark from ${PRO_TERMS}.`,
    // 2026-11-03: deepened (Notion "Get the 7 templates closest to page 1 into
    // the top 10"): garment lines, markdowns before tax, clothing-exempt states.
    leadAnswer:
      "A clothing store receipt shows the store and its address, the date, the register and the sales associate, then each garment with its size and colour, a style or SKU number, and the price. Markdowns and coupons print as minus lines under the item they reduce, and sales tax is worked out on the price after them. Most end with the payment and the store's return policy.",
    fields: [
      {
        name: "Store, register and associate",
        description:
          "The store's name and address, the register, and the sales associate who rang the sale. Use the Cashier field for the associate.",
      },
      {
        name: "Garment lines",
        description:
          "Each item with its size and colour in the name, for example Crewneck Sweater — Navy / M. Add a style or SKU number in the item's SKU field.",
      },
      {
        name: "Markdowns and coupons",
        description:
          "A sale price or coupon prints as a minus line under the item. Use the item discount for one item, or the order discount, in dollars or percent, for a whole-basket coupon.",
      },
      {
        name: "You saved",
        description:
          "Many apparel receipts total the markdowns as 'You saved $x' after the total. Turn on the 'You saved' line to show it.",
      },
      {
        name: "Sales tax",
        description:
          "Charged on the price after discounts. A few states exempt clothing, or clothing up to a price limit, from sales tax.",
      },
      {
        name: "Return policy",
        description:
          "The return window in the footer, for example Returns accepted within 30 days with receipt.",
      },
      {
        name: "Payment",
        description:
          "Cash, store credit or the card type with the last four digits only.",
      },
    ],
    howToSteps: [
      "Open the Clothing Store template: it loads with a boutique, three garments with sizes and colours, and 9.5% sales tax.",
      "Enter the store's name, address and phone, the date and time, the register and the sales associate.",
      "Add each garment with its size and colour in the name and its style number in the SKU field.",
      "Add markdowns as item discounts and any whole-basket coupon as the order discount, then check the tax rate.",
      `Set the payment method and the return policy in the footer, then download a PDF or PNG with no account — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "Discounts come off before the tax",
        body:
          "Sales tax is charged on what the customer paid for the goods, so a store coupon lowers the tax as well as the price. On this template's sample, $124.97 of clothing at 9.5% carries $11.87 of tax. Take a $20 coupon off first and the tax falls to $9.97, because it is now 9.5% of $104.97.\n\n" +
          "Manufacturer coupons are treated differently in many states, where tax is still charged on the price before the coupon, so a real receipt's tax line may not drop by as much.",
      },
      {
        heading: "States that do not tax clothing",
        body:
          "New Jersey, Pennsylvania and Minnesota exempt most clothing from sales tax, and New York and Massachusetts exempt clothing up to a price limit. Accessories such as jewellery and handbags are usually still taxed.\n\n" +
          "If the sale happened in one of those states, tick 'Not taxed' on the exempt lines or set the rate to 0%. Everywhere else, use the combined state and local rate for the store's address.",
      },
    ],
    useCases: [
      "Receipts for a boutique's or resale shop's own sales",
      "Wardrobe and business-attire expense records",
      "Bookkeeping for a boutique or resale shop",
      "Styling and design mockups",
    ],
    faqs: [
      { question: "Can I add a discount or coupon?", answer: "Yes — the builder supports a flat or percentage discount that's applied before tax, so you can show a sale price or coupon." },
      { question: "Can I include sizes and colors?", answer: "Yes. Put the size or color right in the item name (e.g. \"T-Shirt — Black / M\") so the receipt reads naturally." },
      {
        question: "Is sales tax charged before or after a discount on a clothing receipt?",
        answer:
          "After a store discount: the tax is worked out on the discounted price. On the sample, a $20 coupon on $124.97 of clothing lowers the 9.5% tax from $11.87 to $9.97.",
      },
    ],
    defaults: {
      businessName: "Urban Thread Apparel",
      addressLine1: "57 Fashion Avenue",
      addressLine2: "Los Angeles, CA 90014",
      phone: "(213) 555-0166",
      taxLabel: "Sales Tax",
      taxRate: 9.5,
      footerMessage: "Returns accepted within 30 days with receipt.",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Crewneck Sweater — Navy / M", quantity: 1, price: 49.99 },
        { id: id(), name: "Slim Jeans — 32x32", quantity: 1, price: 59.99 },
        { id: id(), name: "Crew Socks 3-Pack", quantity: 1, price: 14.99 },
      ],
    },
  },
  {
    slug: "electronics-store-receipt",
    name: "Electronics Store Receipt",
    shortName: "Electronics",
    icon: "📱",
    seoTitle: "Free Electronics Store Receipt Generator — Tech Receipts",
    seoDescription:
      "Create an editable electronics store receipt with devices, accessories, warranties and sales tax. Download as PDF or PNG. Free, no sign-up needed.",
    heading: "Electronics Store Receipt Generator",
    intro:
      "Make an editable electronics or tech store receipt with devices, accessories, protection plans and sales tax. Use it to issue receipts for an electronics or repair shop, for your own records, or for props.",
    useCases: [
      "Issue receipts for an electronics or repair shop's own sales",
      "Your own record of a device you bought",
      "Records for a repair or resale shop",
      "Design and advertising mockups",
    ],
    faqs: [
      { question: "Can I add a serial number or warranty?", answer: "Yes — add a line for the protection plan, and include serial or model numbers in the item name or a custom note section." },
      { question: "Can I use this for an insurance claim?", answer: "No. An insurer checks the purchase against the seller's own records, so a receipt you make here is not proof of purchase. If you lost the original, ask the store for a copy or use your card or bank statement." },
    ],
    defaults: {
      businessName: "VoltTech Electronics",
      addressLine1: "1200 Circuit Drive",
      addressLine2: "San Jose, CA 95110",
      phone: "(408) 555-0119",
      taxLabel: "Sales Tax",
      taxRate: 9.25,
      footerMessage: "Keep your receipt for warranty service.",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Wireless Earbuds", quantity: 1, price: 129.99 },
        { id: id(), name: "USB-C Charger 30W", quantity: 1, price: 24.99 },
        { id: id(), name: "2-Year Protection Plan", quantity: 1, price: 19.99 },
      ],
    },
  },
  {
    slug: "hardware-store-receipt",
    name: "Hardware Store Receipt",
    shortName: "Hardware",
    icon: "🔨",
    // 2026-11-18: "hardware receipt" first — the page ranks ~9 for it.
    seoTitle: "Hardware Receipt Template — Hardware Store Receipt Generator",
    seoDescription:
      `Make a hardware store receipt with tools, lumber, paint and supplies plus tax. Watermarked PDF or PNG is free; Pro from ${PRO_FROM} a week removes it.`,
    heading: "Hardware Receipt Template & Generator",
    intro:
      `Create an editable hardware or home-improvement store receipt with tools, building materials, paint and supplies. Use it for a hardware store's own receipts, contractor job costing and bookkeeping. Fill it in on the editor; the PDF or PNG download is free with a watermark, and Pro removes it from ${PRO_TERMS}.`,
    useCases: [
      "Job-costing and contractor expense records",
      "Receipts for a lumber yard or supply counter",
      "Sample receipts for staff training",
      "Bookkeeping for a trades business",
    ],
    faqs: [
      { question: "Can I add materials sold by length or weight?", answer: "Yes. Use the quantity field for board feet, pounds or units, and set the unit price — totals calculate automatically." },
      { question: "Can a contractor use this for job materials?", answer: "Yes. A contractor or supplier can itemize the materials sold to a client, or keep a record of a job's materials for their own books. It is not a store-issued receipt, so it is not proof of purchase for a return or an expense claim." },
    ],
    defaults: {
      businessName: "Cornerstone Hardware",
      addressLine1: "78 Builders Way",
      addressLine2: "Denver, CO 80216",
      phone: "(303) 555-0188",
      taxLabel: "Sales Tax",
      taxRate: 8.0,
      footerMessage: "Returns with receipt within 90 days.",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Cordless Drill Kit", quantity: 1, price: 99.0 },
        { id: id(), name: "2x4 Lumber 8ft", quantity: 8, price: 3.78 },
        { id: id(), name: "Interior Paint (Gallon)", quantity: 2, price: 29.98 },
        { id: id(), name: "Drywall Screws 1lb", quantity: 1, price: 8.47 },
      ],
    },
  },
  {
    slug: "pet-store-receipt",
    name: "Pet Store Receipt",
    shortName: "Pet Store",
    icon: "🐾",
    seoTitle: "Free Pet Store Receipt Generator — Pet Supplies Receipts",
    seoDescription:
      "Create an editable pet store receipt with food, supplies and grooming plus tax. Download as PDF or PNG instantly. Free pet store receipt maker, free to build and preview.",
    heading: "Pet Store Receipt Generator",
    intro:
      "Make an editable pet store receipt with pet food, toys, supplies and grooming services. Use it for a pet shop's own receipts, your own records, bookkeeping or props.",
    useCases: [
      "Pet-care and supply expense documentation",
      "Grooming and daycare receipts for clients",
      "Bookkeeping for a pet shop or groomer",
      "Issue receipts for a pet shop's own sales",
    ],
    faqs: [
      { question: "Can I add grooming or services?", answer: "Yes — add grooming, boarding or vet services as line items alongside products. Everything totals together." },
      { question: "Can I change the currency?", answer: "Yes, the builder supports multiple currencies and custom tax labels like VAT or GST." },
    ],
    defaults: {
      businessName: "Happy Tails Pet Supply",
      addressLine1: "330 Paw Print Plaza",
      addressLine2: "Austin, TX 78745",
      phone: "(512) 555-0173",
      taxLabel: "Sales Tax",
      taxRate: 8.25,
      footerMessage: "Give your pet a treat on us — thank you!",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Dry Dog Food 30lb", quantity: 1, price: 54.99 },
        { id: id(), name: "Cat Litter 20lb", quantity: 1, price: 16.99 },
        { id: id(), name: "Chew Toy", quantity: 2, price: 7.99 },
        { id: id(), name: "Nail Trim Service", quantity: 1, price: 12.0 },
      ],
    },
  },
  {
    slug: "liquor-store-receipt",
    name: "Liquor Store Receipt",
    shortName: "Liquor Store",
    icon: "🍾",
    seoTitle: "Free Liquor Store Receipt Generator — Wine & Spirits Receipts",
    seoDescription:
      "Make an editable liquor store receipt with wine, beer and spirits plus tax. Download as PDF or PNG. Free liquor store receipt maker, no sign-up needed.",
    heading: "Liquor Store Receipt Generator",
    intro:
      "Create an editable liquor, wine or spirits store receipt with bottles, cases and applicable taxes. Useful for event expense records, bookkeeping or props.",
    useCases: [
      "Event and hospitality expense documentation",
      "Bookkeeping for a wine shop or bar",
      "Your own record of a purchase",
      "Film and TV props",
    ],
    faqs: [
      { question: "Can I add bottle deposits or excise tax?", answer: "Yes — add deposits as a line item and use the custom tax label and rate for any excise or sales tax that applies." },
      { question: "Can I itemize a mixed case?", answer: "Yes, list each bottle separately or add a single 'Mixed Case' line — whichever matches your need." },
    ],
    defaults: {
      businessName: "Vine & Barrel Wine & Spirits",
      addressLine1: "412 Cellar Street",
      addressLine2: "Chicago, IL 60614",
      phone: "(312) 555-0150",
      taxLabel: "Sales Tax",
      taxRate: 10.25,
      footerMessage: "Please enjoy responsibly. Must be 21+.",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Cabernet Sauvignon 750ml", quantity: 2, price: 18.99 },
        { id: id(), name: "Craft IPA 6-Pack", quantity: 1, price: 11.99 },
        { id: id(), name: "Bourbon Whiskey 750ml", quantity: 1, price: 34.99 },
      ],
    },
  },
  {
    slug: "car-rental-receipt",
    name: "Car Rental Receipt",
    shortName: "Car Rental",
    icon: "🚗",
    seoTitle: "Free Car Rental Receipt Generator — Rental Car Receipts",
    seoDescription:
      "Create an editable car rental receipt with daily rate, insurance, fuel and taxes. Download as PDF or PNG. Free rental car receipt maker, no sign-up needed.",
    heading: "Car Rental Receipt Generator",
    intro:
      "Make an editable rental car receipt with daily rates, insurance, fuel charges, fees and taxes. Use it to issue receipts for a car or equipment rental business, or to keep your own trip records.",
    useCases: [
      "Return receipts for a small rental fleet",
      "Rental app and booking mockups",
      "Personal travel and trip records",
      "Issue receipts for a car or equipment rental business",
    ],
    faqs: [
      { question: "Can I add insurance and fees?", answer: "Yes — add daily insurance, young-driver fees, airport surcharges and a fuel charge as separate line items." },
      { question: "Can I show the number of rental days?", answer: "Yes, set the quantity to the number of days and the daily rate as the price; the line total multiplies automatically." },
    ],
    defaults: {
      businessName: "FreedomDrive Car Rental",
      addressLine1: "1 Airport Terminal Blvd",
      addressLine2: "Orlando, FL 32827",
      phone: "(407) 555-0128",
      taxLabel: "Tax & Fees",
      taxRate: 11.5,
      footerMessage: "Thank you for renting with us. Safe travels!",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Midsize SUV — Daily Rate", quantity: 4, price: 62.0 },
        { id: id(), name: "Collision Damage Waiver (day)", quantity: 4, price: 19.99 },
        { id: id(), name: "Prepaid Fuel", quantity: 1, price: 48.0 },
      ],
    },
  },
  {
    slug: "airline-receipt",
    name: "Airline Ticket Receipt",
    shortName: "Airline",
    icon: "✈️",
    // 2026-11-19: "Airline Receipt Template" first — the page sits at ~8.3
    // with 714 impressions in 28 days ("airline receipt", "airline ticket receipt").
    seoTitle: "Airline Receipt Template — Flight Ticket Receipt Generator",
    seoDescription:
      `Make an airline ticket receipt with fare, taxes, baggage and seat fees. Watermarked PDF or PNG is free; Pro from ${PRO_FROM} a week removes it.`,
    heading: "Airline Ticket Receipt Template & Generator",
    intro:
      `Create an editable airline or flight ticket receipt with base fare, taxes, baggage, seat selection and booking fees. Use it for travel app mockups or your own record of a trip's costs. Fill it in on the editor; the PDF or PNG download is free with a watermark, and Pro removes it from ${PRO_TERMS}.`,
    useCases: [
      "Fare breakdowns for a travel agent's clients",
      "Sample airline receipts for travel app mockups",
      "Personal trip records and budgeting",
      "Keep your own record of flights and fees",
    ],
    faqs: [
      { question: "Can I add baggage and seat fees?", answer: "Yes — add checked-bag, seat-selection and booking fees as separate line items along with the base fare and taxes." },
      { question: "Can I set a different currency?", answer: "Yes, the builder supports 10 currencies and a custom tax label for international fares." },
    ],
    defaults: {
      businessName: "SkyHigh Airlines",
      addressLine1: "Booking Ref: XK7P2Q",
      addressLine2: "JFK to LAX · Economy",
      phone: "",
      taxLabel: "Taxes & Carrier Fees",
      taxRate: 0,
      footerMessage: "Thank you for flying SkyHigh.",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Base Fare (JFK-LAX)", quantity: 1, price: 214.0 },
        { id: id(), name: "Taxes & Carrier Fees", quantity: 1, price: 58.4 },
        { id: id(), name: "Checked Bag", quantity: 1, price: 35.0 },
        { id: id(), name: "Seat Selection", quantity: 1, price: 22.0 },
      ],
    },
  },
  {
    slug: "dry-cleaning-receipt",
    name: "Dry Cleaning Receipt",
    shortName: "Dry Cleaning",
    icon: "👔",
    seoTitle: "Free Dry Cleaning Receipt Generator — Laundry Receipts",
    seoDescription:
      "Create an editable dry cleaning or laundry receipt with garments, services and tax. Download as PDF or PNG. Free dry cleaning receipt maker, no sign-up needed.",
    heading: "Dry Cleaning Receipt Generator",
    intro:
      "Make an editable dry cleaning or laundry service receipt with garments, pressing, alterations and pickup details. Use it for a cleaners' own tickets and receipts, or your own records.",
    useCases: [
      "Business-attire and uniform expense records",
      "Receipts for a laundry or alteration service",
      "Bookkeeping for a cleaners or laundromat",
      "Claim tickets for a cleaners' own counter",
    ],
    faqs: [
      { question: "Can I list each garment?", answer: "Yes — add each shirt, suit or dress as a line item with its service price, or group them into one line." },
      { question: "Can I add a pickup date?", answer: "Yes, set the date on the receipt and add a note for the ready-by date in a message section." },
    ],
    defaults: {
      businessName: "Crisp & Clean Cleaners",
      addressLine1: "92 Press Street",
      addressLine2: "Seattle, WA 98109",
      phone: "(206) 555-0137",
      taxLabel: "Sales Tax",
      taxRate: 10.1,
      footerMessage: "Ready by 5 PM. Thank you!",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Dress Shirt — Laundered", quantity: 5, price: 3.5 },
        { id: id(), name: "Two-Piece Suit — Dry Clean", quantity: 1, price: 18.0 },
        { id: id(), name: "Hem Pants (alteration)", quantity: 1, price: 12.0 },
      ],
    },
  },
  {
    slug: "gym-membership-receipt",
    name: "Gym Membership Receipt",
    shortName: "Gym",
    icon: "🏋️",
    seoTitle: "Free Gym Membership Receipt Generator — Fitness Receipts",
    seoDescription:
      "Make an editable gym or fitness membership receipt with dues, classes and fees. Download as PDF or PNG. Free gym receipt maker, free to build and preview.",
    heading: "Gym Membership Receipt Generator",
    intro:
      "Create an editable gym or fitness studio membership receipt with monthly dues, class packs, personal training and initiation fees. Use it for a gym or studio's own receipts, or your own membership records.",
    useCases: [
      "Receipts for a studio's members",
      "Personal budgeting and membership records",
      "Bookkeeping for a gym or studio",
      "Class-pack and drop-in receipts",
    ],
    faqs: [
      { question: "Can I show monthly dues?", answer: "Yes — add the monthly membership as a line item, plus any class packs, training sessions or fees." },
      { question: "Can I add a payment method?", answer: "Yes, the builder lets you show cash, card (with last four digits) or other payment methods." },
    ],
    defaults: {
      businessName: "Iron Peak Fitness",
      addressLine1: "55 Strength Avenue",
      addressLine2: "Phoenix, AZ 85004",
      phone: "(602) 555-0181",
      taxLabel: "Tax",
      taxRate: 0,
      footerMessage: "See you at the gym — let's go!",
      paymentMethod: "Credit Card",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Monthly Membership", quantity: 1, price: 49.99 },
        { id: id(), name: "Personal Training (3 sessions)", quantity: 3, price: 55.0 },
        { id: id(), name: "Initiation Fee", quantity: 1, price: 25.0 },
      ],
    },
  },
  {
    slug: "dental-receipt",
    name: "Dental Receipt",
    shortName: "Dental",
    icon: "🦷",
    // 2026-12-02: the FSA/HSA reimbursement and "proof of payment" uses are
    // gone (SEO audit 2026-11-27: they contradicted the "your own records"
    // framing everywhere else, as on Pharmacy). The page now serves a practice
    // issuing receipts and a patient keeping a record, and gains depth: CDT
    // codes, the fee → adjustment → patient-paid arithmetic, and an honest
    // answer for claims (ask the office for its statement). Sample lines are
    // unchanged, so the page's picture of the sample still matches.
    seoTitle: "Dental Receipt Template — Dentist Receipt Generator",
    seoDescription:
      `Make a dental receipt with CDT-coded procedures, the insurance adjustment and what the patient paid. Watermarked PDF free; Pro from ${PRO_FROM} a week removes it.`,
    heading: "Dental Receipt Template for a Dental Office",
    intro:
      "Fill in a dental receipt template with cleanings, exams, x-rays and other procedures, the insurance adjustment and what the patient paid, then download it as a PDF or PNG. It suits a dental practice issuing receipts to its patients, or your own record of a dental bill you paid.",
    leadAnswer:
      "A dental receipt shows the practice's name, address and phone, the patient and the date of service, then one line per procedure, often with its CDT code, such as D1110 for an adult cleaning. Below the fees come any insurance payment and adjustment, then the amount the patient paid and any balance left. Dental care is untaxed in most US states.",
    fields: [
      {
        name: "Practice name, address and phone",
        description:
          "The dental office as it appears on its sign and letterhead. Group practices often add the treating dentist's name.",
      },
      {
        name: "Patient and date of service",
        description:
          "Who was treated and on which day. Put the patient's name in the Cashier field, for example Patient: J. Rivera, so it prints on the receipt.",
      },
      {
        name: "Procedure lines with CDT codes",
        description:
          "One line per procedure with the office's fee. Dental offices identify procedures with CDT codes from the American Dental Association: D0120 for a periodic exam, D1110 for an adult cleaning, D0274 for four bitewing x-rays.",
      },
      {
        name: "Insurance payment and adjustment",
        description:
          "What the dental plan paid, and the in-network write-off between the office's fee and the plan's allowed fee. Both are entered as negative lines.",
      },
      {
        name: "Amount paid and balance",
        description:
          "What the patient paid at the visit and how, and any balance the office will bill later.",
      },
    ],
    howToSteps: [
      "Open the Dental template: it loads with a practice, a cleaning, an exam, bitewing x-rays and an insurance adjustment.",
      "Enter the practice's name, address and phone, the date of service, and the patient in the Cashier field.",
      "Add one line per procedure with its fee. Start the name with the CDT code if the office uses them, for example D1110 Adult Cleaning.",
      "Add the insurance payment and the in-network adjustment as negative lines, so the total comes out at what the patient owes.",
      `Choose the payment method, then download a PDF or PNG with no account — free with a watermark, or watermark-free with Pro from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "From the office's fee to what the patient pays",
        body:
          "A dental receipt starts from the office's full fee for each procedure and works down. In the sample, an adult cleaning, a periodic exam and bitewing x-rays come to $240.00. The plan's in-network adjustment takes off $110.00, the difference between the office's fees and the fees the plan allows, which leaves $130.00 for the patient.\n\n" +
          "When the plan pays part of the bill too, add the insurance payment as another negative line. Enter each one as its own line rather than netting them into the fees, so the patient can see what the visit cost, what the plan covered and what they paid.",
      },
      {
        heading: "Dental care and sales tax",
        body:
          "Dental services are untaxed in most US states, so a dental receipt normally has no tax line, and the template starts at a 0% rate. If the office also sells retail products, such as an electric toothbrush or whitening kit, those can be taxable where the state taxes merchandise. Set the rate and tick 'Not taxed' on the treatment lines.",
      },
      {
        heading: "A receipt for your records, not for a claim",
        body:
          "A dental practice can use this template to issue receipts to its own patients, and a patient can use it to keep a record of a bill they paid. A receipt you make yourself is not a claim document. FSA administrators and dental insurers ask for the itemized statement the dental office issued, with the date of service, each procedure and the amount. If you lost it, ask the office for a copy; they keep a record of every visit.",
      },
    ],
    useCases: [
      "Receipts for a dental practice's patients",
      "Walkout receipts after a cleaning or exam",
      "Your own record of a dental bill you paid",
      "Bookkeeping for a dental practice",
    ],
    faqs: [
      {
        question: "Can I use this receipt for an FSA, HSA or insurance claim?",
        answer:
          "Not one you made yourself. FSA administrators and dental insurers ask for the itemized statement the dental office issued, and for an HSA you keep the office's own statement with your records. If you lost it, ask the office for a copy. A dental practice can use this template to issue that receipt to its own patients.",
      },
      {
        question: "How do I show an insurance adjustment?",
        answer:
          "Add a line named Insurance Adjustment with a negative price, for example -110.00, and another negative line for any insurance payment. The total then shows what the patient owes.",
      },
      {
        question: "What is a CDT code on a dental receipt?",
        answer:
          "A CDT code identifies the procedure, from the Current Dental Terminology code set the American Dental Association maintains: D0120 is a periodic oral evaluation and D1110 an adult cleaning. Put the code at the start of the line's name.",
      },
    ],
    defaults: {
      businessName: "Bright Smile Dental",
      addressLine1: "210 Wellness Court",
      addressLine2: "San Jose, CA 95128",
      phone: "(408) 555-0164",
      taxLabel: "Tax",
      taxRate: 0,
      footerMessage: "Thank you. Your next visit is in 6 months.",
      paymentMethod: "Credit Card",
      paperStyle: "modern",
      // Unchanged on 2026-12-02: public/template-images/dental-receipt is a
      // picture of exactly these lines (scripts/template-images.ts).
      items: [
        { id: id(), name: "Adult Cleaning (Prophylaxis)", quantity: 1, price: 120.0 },
        { id: id(), name: "Periodic Exam", quantity: 1, price: 55.0 },
        { id: id(), name: "Bitewing X-rays", quantity: 1, price: 65.0 },
        { id: id(), name: "Insurance Adjustment", quantity: 1, price: -110.0 },
      ],
    },
  },
  {
    slug: "veterinary-receipt",
    name: "Veterinary Receipt",
    shortName: "Veterinary",
    icon: "🐶",
    seoTitle: "Free Veterinary Receipt Generator — Vet Bill & Invoice",
    seoDescription:
      "Make an editable veterinary receipt with exams, vaccines and treatments. Download as PDF or PNG. Free vet receipt maker, no sign-up needed.",
    heading: "Veterinary Receipt Generator",
    // 2026-12-02: intro and uses now match this page's own insurance FAQ
    // (SEO audit 2026-11-27): a clinic's receipts or your own records.
    intro:
      "Create an editable veterinary clinic receipt with wellness exams, vaccines, medications and procedures. It suits a clinic issuing receipts to its clients, or your own record of a vet bill you paid.",
    useCases: [
      "Receipts for a veterinary clinic's clients",
      "Your own record of a vet bill you paid",
      "Bookkeeping for a veterinary clinic",
      "Pet care budgeting",
    ],
    faqs: [
      { question: "Can I use this for a pet insurance claim?", answer: "No. Pet insurers ask for the invoice the vet issued. If you lost it, ask the clinic for a copy; they keep records of every visit. This template is for a clinic's own receipts and for your own records." },
      { question: "Can I list medications?", answer: "Yes — add exams, vaccines, medications and procedures as separate line items with their own prices." },
    ],
    defaults: {
      businessName: "Paws & Claws Veterinary",
      addressLine1: "1450 Animal Care Drive",
      addressLine2: "Denver, CO 80205",
      phone: "(303) 555-0156",
      taxLabel: "Tax",
      taxRate: 0,
      footerMessage: "Thank you for caring for your pet!",
      paymentMethod: "Credit Card",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Wellness Exam", quantity: 1, price: 65.0 },
        { id: id(), name: "Rabies Vaccine", quantity: 1, price: 32.0 },
        { id: id(), name: "Flea & Tick Prevention (6mo)", quantity: 1, price: 78.0 },
      ],
    },
  },
  {
    slug: "spa-receipt",
    name: "Spa Receipt",
    shortName: "Spa",
    icon: "💆",
    seoTitle: "Free Spa Receipt Generator — Massage & Spa Receipts",
    seoDescription:
      "Create an editable spa or massage receipt with treatments, add-ons and gratuity. Download as PDF or PNG. Free spa receipt maker, no sign-up needed.",
    heading: "Spa Receipt Generator",
    intro:
      "Make an editable spa, massage or wellness receipt with treatments, add-ons, packages and gratuity. Use it for a spa's own receipts, gift records or your own records.",
    useCases: [
      "Gift records for a treatment you paid for",
      "Bookkeeping for a spa or massage studio",
      "Your own record of a treatment",
      "Gift and package receipts for clients",
    ],
    faqs: [
      { question: "Can I add gratuity?", answer: "Yes — the builder has a dedicated tip field, or you can add gratuity as its own line item." },
      { question: "Can I list packages?", answer: "Yes, add a spa package as one line or itemize each treatment — whatever you prefer." },
    ],
    defaults: {
      businessName: "Serenity Day Spa",
      addressLine1: "88 Tranquil Way",
      addressLine2: "Scottsdale, AZ 85251",
      phone: "(480) 555-0145",
      taxLabel: "Sales Tax",
      taxRate: 8.6,
      footerMessage: "Relax, recharge, return soon.",
      tip: 25,
      paperStyle: "modern",
      items: [
        { id: id(), name: "60-Min Swedish Massage", quantity: 1, price: 110.0 },
        { id: id(), name: "Aromatherapy Add-On", quantity: 1, price: 20.0 },
        { id: id(), name: "Express Facial", quantity: 1, price: 65.0 },
      ],
    },
  },
  {
    slug: "barber-receipt",
    name: "Barbershop Receipt",
    shortName: "Barber",
    icon: "💈",
    seoTitle: "Free Barbershop Receipt Generator — Haircut Receipts",
    seoDescription:
      "Make an editable barbershop or haircut receipt with services, products and tip. Download as PDF or PNG. Free barber receipt maker, no sign-up needed.",
    heading: "Barbershop Receipt Generator",
    intro:
      "Create an editable barbershop receipt with haircuts, beard trims, shaves, products and gratuity. Useful for expense records, bookkeeping or props.",
    useCases: [
      "Grooming expense records",
      "Bookkeeping for a barbershop or stylist",
      "Receipts for a barber's clients",
      "Tip and gratuity documentation",
    ],
    faqs: [
      { question: "Can I add a tip?", answer: "Yes — use the tip field or add gratuity as a line item; the total updates automatically." },
      { question: "Can I sell products on the same receipt?", answer: "Yes, add pomade, beard oil or other retail products alongside the services." },
    ],
    defaults: {
      businessName: "Sharp Edge Barbershop",
      addressLine1: "14 Main Street",
      addressLine2: "Brooklyn, NY 11211",
      phone: "(347) 555-0177",
      taxLabel: "Sales Tax",
      taxRate: 8.875,
      footerMessage: "Looking sharp! Thanks for stopping by.",
      tip: 8,
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Men's Haircut", quantity: 1, price: 30.0 },
        { id: id(), name: "Beard Trim", quantity: 1, price: 15.0 },
        { id: id(), name: "Beard Oil", quantity: 1, price: 12.0 },
      ],
    },
  },
  {
    slug: "towing-receipt",
    name: "Towing Receipt",
    shortName: "Towing",
    icon: "🚙",
    seoTitle: "Free Towing Receipt Generator — Tow Truck Service Receipts",
    seoDescription:
      "Create an editable towing receipt with hook-up, mileage and storage fees. Download as PDF or PNG. Free tow truck receipt maker, free to build and preview.",
    heading: "Towing Receipt Generator",
    intro:
      "Make an editable towing or roadside-assistance receipt with hook-up fees, mileage, storage and labor. Use it for a towing company's own receipts, or your own record of a tow.",
    useCases: [
      "Receipts for a tow operator's customers",
      "Your own record of a tow you paid for",
      "Bookkeeping for a towing company",
      "Storage and impound fee receipts",
    ],
    faqs: [
      { question: "Can I bill mileage?", answer: "Yes — set the quantity to the number of miles and the per-mile rate as the price; the line total multiplies automatically." },
      { question: "Can I add storage fees?", answer: "Yes, add daily storage as its own line item along with the hook-up and labor charges." },
    ],
    defaults: {
      businessName: "Rapid Response Towing",
      addressLine1: "640 Recovery Road",
      addressLine2: "Houston, TX 77003",
      phone: "(713) 555-0190",
      taxLabel: "Tax",
      taxRate: 8.25,
      footerMessage: "Drive safe out there. Thank you!",
      paymentMethod: "Credit Card",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Hook-Up Fee", quantity: 1, price: 85.0 },
        { id: id(), name: "Mileage (mi)", quantity: 12, price: 4.5 },
        { id: id(), name: "After-Hours Surcharge", quantity: 1, price: 35.0 },
      ],
    },
  },
  {
    slug: "catering-receipt",
    name: "Catering Receipt",
    shortName: "Catering",
    icon: "🍽️",
    seoTitle: "Free Catering Receipt Generator — Event Catering Receipts",
    seoDescription:
      "Make an editable catering receipt with per-person pricing, staffing and gratuity. Download as PDF or PNG. Free catering receipt maker, no sign-up needed.",
    heading: "Catering Receipt Generator",
    intro:
      "Create an editable catering or event food receipt with per-person packages, staffing, rentals and gratuity. Use it for a caterer's own receipts, or your own event records.",
    useCases: [
      "Receipts for a caterer's clients",
      "Your own record of an event's food costs",
      "Bookkeeping for a caterer or food business",
      "Deposit and final-payment receipts",
    ],
    faqs: [
      { question: "Can I use per-person pricing?", answer: "Yes — set the quantity to the guest count and the per-person price; the line total multiplies for you." },
      { question: "Can I add a service charge?", answer: "Yes, add a staffing or service charge and a gratuity line in addition to the food packages." },
    ],
    defaults: {
      businessName: "Gather & Feast Catering",
      addressLine1: "300 Banquet Boulevard",
      addressLine2: "Nashville, TN 37203",
      phone: "(615) 555-0133",
      taxLabel: "Sales Tax",
      taxRate: 9.25,
      footerMessage: "Thank you for letting us cater your event!",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Buffet Package (per guest)", quantity: 40, price: 28.0 },
        { id: id(), name: "Staffing & Service", quantity: 1, price: 250.0 },
        { id: id(), name: "Linen & Rentals", quantity: 1, price: 180.0 },
      ],
    },
  },
  {
    slug: "florist-receipt",
    name: "Florist Receipt",
    shortName: "Florist",
    icon: "💐",
    seoTitle: "Free Florist Receipt Generator — Flower Shop Receipts",
    seoDescription:
      "Create an editable florist or flower shop receipt with arrangements, delivery and tax. Download as PDF or PNG. Free florist receipt maker, no sign-up needed.",
    heading: "Florist Receipt Generator",
    intro:
      "Make an editable florist or flower shop receipt with arrangements, bouquets, vases and delivery. Use it for a flower shop's own receipts, gift and event records, or bookkeeping.",
    useCases: [
      "Gift and event flower expense records",
      "Delivery receipts for a flower shop",
      "Bookkeeping for a flower shop",
      "Your own record of flowers you sent",
    ],
    faqs: [
      { question: "Can I add a delivery fee and card message?", answer: "Yes — add the delivery fee as a line item and include the gift-card message in a note section if you like." },
      { question: "Can I itemize an arrangement?", answer: "Yes, list each arrangement or a single custom bouquet line — both work." },
    ],
    defaults: {
      businessName: "Petal & Stem Florist",
      addressLine1: "27 Garden Lane",
      addressLine2: "Portland, OR 97205",
      phone: "(503) 555-0124",
      taxLabel: "Sales Tax",
      taxRate: 0,
      footerMessage: "Thank you — wishing you bloom and joy!",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Seasonal Bouquet (Deluxe)", quantity: 1, price: 64.99 },
        { id: id(), name: "Glass Vase", quantity: 1, price: 14.99 },
        { id: id(), name: "Same-Day Delivery", quantity: 1, price: 12.0 },
      ],
    },
  },
];

/**
 * The templates that have a page. A template whose page was deleted or merged
 * into another stays in ALL_TEMPLATES, because the builder can still open its
 * layout from an old link.
 */
export const TEMPLATES: ReceiptTemplate[] = ALL_TEMPLATES.filter((t) => !REMOVED_TEMPLATES.has(t.slug));

/** Any layout by slug, with or without a page. Not the ones in BLOCKED_LAYOUTS. */
export function getTemplate(slug: string): ReceiptTemplate | undefined {
  if (BLOCKED_LAYOUTS.has(slug)) return undefined;
  return [...ALL_TEMPLATES, ...BRAND_TEMPLATES].find((t) => t.slug === slug);
}

/**
 * Build-time copy invariants.
 *
 * Every template, generic or brand, is free to build and preview; there is no
 * Pro-only template. The paywall is on the watermark-free download alone, so
 * there is no per-template gate to check here (the free/Pro split checks that
 * used to live in this block went with it, 2026-10-24).
 *
 * This module is imported by the brand pages and the builder, so it evaluates
 * during `next build` and a violation fails the build rather than reaching a
 * visitor.
 */

{
  const problems: string[] = [];

  // The builder's chips are a hand-kept copy (lib/builder-templates.ts) so the
  // page need not import this module; they must still name these templates.
  TEMPLATES.slice(0, BUILDER_TEMPLATE_CHIPS.length).forEach((t, i) => {
    const c = BUILDER_TEMPLATE_CHIPS[i];
    if (c.slug !== t.slug || c.shortName !== t.shortName || c.icon !== t.icon) {
      problems.push(`builder chip ${i} (${c.slug}) no longer matches template ${t.slug}`);
    }
  });

  /**
   * No template may promise a "realistic" version of someone else's receipt.
   *
   * Added after the Aug 2026 external audit: "Create a realistic Walmart
   * receipt" reads as a promise to reproduce a specific company's document,
   * which invites fraudulent use and is the wording payment processors and ad
   * platforms act on. The replacement vocabulary is editable / sample /
   * template.
   *
   * Checked here rather than at the point each string is written because the
   * copy is assembled from variant pools, which is why it runs at
   * assembly. Fixing a pool does not prove a hand-written title
   * elsewhere was fixed too, and 118 brands carry hand-written copy.
   *
   * "photorealistic" is deliberately not matched: it appears in
   * lib/comparisons.ts describing a competitor's own named feature, which is
   * reporting rather than a claim about us.
   */
  const IMITATION_CLAIM = /(?<!photo)\brealistic\b/i;
  const copyOf = (t: ReceiptTemplate): [string, string][] => [
    ["title", t.seoTitle],
    ["description", t.seoDescription],
    ["heading", t.heading],
    ["intro", t.intro],
    ...t.useCases.map((u, i): [string, string] => [`useCase[${i}]`, u]),
    ...t.faqs.map((f): [string, string] => [`faq "${f.question}"`, `${f.question} ${f.answer}`]),
  ];
  for (const t of [...TEMPLATES, ...BRAND_TEMPLATES]) {
    for (const [field, text] of copyOf(t)) {
      if (IMITATION_CLAIM.test(text)) {
        problems.push(`"${t.slug}" ${field} promises a realistic receipt: ${text.slice(0, 90)}`);
      }
    }
  }

  /*
   * No brand title may carry a clause that is only the head term ("— Receipt
   * Maker", "— Free Receipt Generator"). Those clauses made 53 brand pages
   * compete with /create for "receipt maker" and "receipt generator"; see
   * fitBrandTitle in lib/brands.ts. Checked on the assembled title because
   * hand-written titles never pass through the variant pools.
   */
  for (const t of BRAND_TEMPLATES) {
    if (t.seoTitle.split(" — ").some((c) => BARE_HEAD_TERM.test(c.trim()))) {
      problems.push(`"${t.slug}" title has a bare head-term clause: ${t.seoTitle}`);
    }
  }

  if (problems.length > 0) {
    throw new Error(
      `Template copy invariants violated (${problems.length}):\n  ` +
        problems.slice(0, 12).join("\n  ") +
        (problems.length > 12 ? `\n  …and ${problems.length - 12} more` : "")
    );
  }
}

/* -------------------------------------------------------------------------- */
/*  Sourced figures                                                           */
/* -------------------------------------------------------------------------- */

/**
 * A specific, sourced number for template pages that carry none of their own.
 *
 * Replacing vague claims with a figure attributed to the body that published it
 * is the single highest-lift GEO intervention measured, and 39 of the 42
 * templates had nothing extractable — no number, no publisher, no checked date.
 *
 * Two rules cover almost every receipt honestly:
 *
 *  - card-present sales are bound by the federal truncation rule, which caps
 *    what may be printed of a card number
 *  - receipts kept for a business expense are bound by the IRS substantiation
 *    threshold
 *
 * Assignment is by what the receipt actually involves, not by convenience.
 * medical, dental and veterinary templates are deliberately excluded: their
 * claims run through FSA/HSA and insurance rules we hold no source for, and
 * citing Pub 463 at them would be citing a document for something it does not
 * say. A missing figure is recoverable; a mis-attributed one is not.
 */
type FigureKind = "card-present" | "business-expense";

const FIGURE_BY_SLUG: Record<string, FigureKind> = {};
for (const slug of [
  "grocery-store", "retail-store", "clothing-store-receipt", "electronics-store-receipt",
  "hardware-store-receipt", "pet-store-receipt", "liquor-store-receipt", "pharmacy",
  "fast-food-receipt", "pizza-receipt", "coffee-shop", "bar", "salon", "barber-receipt",
  "spa-receipt", "dry-cleaning-receipt", "florist-receipt", "catering-receipt",
  "gym-membership-receipt",
]) FIGURE_BY_SLUG[slug] = "card-present";
for (const slug of [
  "hotel", "airline-receipt", "car-rental-receipt", "taxi", "parking", "gas-station",
  "invoice", "sales-receipt", "itemized-receipt", "proof-of-purchase", "cash-receipt",
  "auto-repair", "towing-receipt", "handyman-receipt", "cleaning-service-receipt",
  "tutoring-receipt", "childcare-receipt",
]) FIGURE_BY_SLUG[slug] = "business-expense";

export interface SourcedFigure {
  heading: string;
  body: string;
  sources: SourceId[];
}

/**
 * The figure section for a template, or null when it already cites its own
 * sources (restaurant, rent, donation) or has no rule we can honestly attach.
 *
 * The subject noun is the template's own, so the passage reads as being about
 * that receipt rather than as a block pasted onto every page.
 */
export function sourcedFigure(template: ReceiptTemplate): SourcedFigure | null {
  if (template.sources?.length) return null;
  const kind = FIGURE_BY_SLUG[template.slug];
  if (!kind) return null;

  const noun = template.shortName.toLowerCase();

  if (kind === "card-present") {
    return {
      heading: `What a ${noun} receipt may show of your card`,
      body:
        `Federal law limits this, and the limit is specific. {cite:fcra-1681c-g|15 U.S.C. § 1681c(g)} bars any business that accepts cards from printing more than the last five digits of the card number, or the expiry date at all, on the receipt handed to the cardholder at the point of sale. Most merchants print four digits rather than five, which is inside the rule.\n\n` +
        `It is why a genuine ${noun} receipt shows something like "VISA ****4821" and never the full number. A recreated receipt should follow the same convention — our builder takes only the last four digits for that reason. The rule governs the printed customer copy, so it is one of the few receipt details that is a legal requirement rather than a merchant's house style.`,
      sources: ["fcra-1681c-g"],
    };
  }

  return {
    heading: `Using a ${noun} receipt for an expense claim`,
    body:
      `The threshold is a number, not a judgement call. {cite:irs-pub-463|IRS Publication 463} requires documentary evidence — a receipt — for any lodging expense and for any other expense of $75 or more. Below $75, and for non-lodging costs, a written record may be accepted instead, though most employers set a stricter bar than the IRS does.\n\n` +
      `The same publication sets out what that evidence has to show: the amount, the date, the place, and the nature of the expense. A ${noun} receipt that records a total but not what was bought fails the last of those, which is why itemisation matters more on an expense claim than it does at the till. Check your employer's own policy as well — it binds you whether or not the IRS threshold does.\n\n` +
      `For the claim itself, use the receipt the business gave you, or your card statement with your employer's missing-receipt form. A receipt made here is for your own records, or for issuing receipts if you run the business.`,
    sources: ["irs-pub-463"],
  };
}
