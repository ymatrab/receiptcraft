import { BUILDER_TEMPLATE_CHIPS } from "./builder-templates";
import type { ReceiptTemplate } from "./types";
import type { SourceId } from "./sources";
import { BRAND_TEMPLATES, BARE_HEAD_TERM } from "./brands";
import { BLOCKED_LAYOUTS, REMOVED_TEMPLATES } from "./retired-pages";
import { MERGED_TEMPLATES } from "./merged-pages";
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
      {
        heading: "Groceries outside the US",
        body:
          "A US receipt adds sales tax at the end. In Europe and Australia the shelf price already has the tax in it, so the items add up to the total and the tax appears as a note below. Two cartons of milk at €0.95, bread rolls at €0.99, a kilo of bananas at €1.49 and cheese at €2.99 come to €7.37, and €7.37 is what the shopper pays. Switch the currency and the setting for prices that already include tax, and keep item names in the local language.\n\nFruit sold by weight has a quantity like 0.84 and a price per kilogram. A quantity of 1 on that line means one kilogram, not one banana.",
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
          "A tip is voluntary and usually written in by the guest after tax, which is why the printed merchant copy leaves the 'Tip' and 'Total' lines blank while the customer copy shows suggested totals.\n\nA service charge (or 'auto-gratuity') is a mandatory percentage the restaurant adds itself — commonly 18–20% for parties of six or more — and prints as its own line before the total. The two are taxed and reported differently, so keep a service charge out of the tip field and add it as its own line labelled 'Service Charge (18%)'.\n\nThe IRS draws the same line. Under {cite:irs-rr-2012-18|Revenue Ruling 2012-18} an automatic gratuity the restaurant sets is a service charge rather than a tip, and {cite:irs-pub-531|Publication 531} treats tips separately from employer-set service charges. That is the reason the two get their own lines on a real check instead of being merged into one figure.",
      },
      {
        heading: "How tax is applied to a restaurant bill",
        body:
          "Sales tax on prepared food is charged on the food-and-drink subtotal, before the tip — the math reads subtotal → tax → tip → total. Tax is never charged on the tip itself.\n\nMany states tax restaurant meals at a higher 'prepared food' rate than groceries, and some cities add a separate meals tax on top. Set the rate your own restaurant charges; the template works out the amount from the subtotal.",
      },
      {
        heading: "Splitting the check",
        body:
          "When a table splits the bill, each guest's receipt shows only their share of the items plus a proportional share of tax and tip. To reconcile a bill paid across several cards or cash, the Split-payment checker adds every tender back to the grand total so nothing is double-counted.",
      },
      {
        heading: "Alcohol and separate bar tabs",
        body:
          "Bars and many restaurants ring alcohol on a separate tab or under a different tax line, and many company expense policies do not cover it. Put drinks on their own lines so a guest on a work meal can see that amount separately. A total-only receipt usually fails an itemization requirement: {cite:irs-pub-463|Publication 463} sets out what a receipt has to show to substantiate a business expense — the amount, the date, the place and what the expense was for.",
      },
      {
        heading: "Delivery and pizza orders",
        body:
          "A delivery order needs lines a dine-in check does not: the delivery fee, any service fee the app or the kitchen charges, and the driver's tip. Keep all three apart from the food so the customer can see what the meal itself cost.\n\nFor pizza, put the size and crust in the item name and use \"Priced add-ons\" for each paid topping, so a large pepperoni with extra cheese reads as one pizza and not two items. A carryout order simply leaves the delivery lines out.",
      },
      {
        heading: "Catering by the head",
        body:
          "Caterers price by the guest. Put the package on one line, set the quantity to the guest count and the price to the rate per person: 40 guests at $28.00 is $1,120.00. Staff, linen and equipment hire follow as their own lines, because those do not change when three guests cancel.\n\nMost events are paid in two parts. Give a receipt for the deposit when the date is booked and a second one for the balance after the event, each showing the full price and what is still owed.",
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
    seoTitle: "Coffee Shop Receipt Template — Cafe Orders & Add-Ons",
    seoDescription:
      "A coffee shop receipt template with drink sizes, milk and shot add-ons, pastries, retail beans and tax. Filled cafe sample, plus UK prices with VAT inside.",
    heading: "Coffee Shop & Cafe Receipt Template",
    intro:
      "A café order is short but full of small changes: the size, the milk, the extra shot. This template prints each change under its drink, so the barista, the customer and the books all read the same order.",
    leadAnswer:
      "A coffee shop receipt lists each drink with its size, the paid changes under it such as oat milk or an extra shot, then food and any bags of beans, the sales tax, the tip and the total. The order name or number is printed large, because that is what gets called at the counter.",
    fields: [
      { name: "Order name or number", description: "What the barista calls out. Put it in the Cashier field so it prints near the top." },
      { name: "Drink and size", description: "\"Latte, 16 oz\" is clearer to a new customer than a house size name." },
      { name: "Add-ons", description: "Milk swaps, shots and syrups, each with its price, printed under the drink they belong to." },
      { name: "Food", description: "Pastries and sandwiches, with \"heated\" noted if it changes the tax where you are." },
      { name: "Beans and merchandise", description: "Bags of coffee, mugs and gift cards. They are often taxed differently from a hot drink." },
      { name: "For here or to go", description: "Some places tax the two differently, so it is worth printing." },
    ],
    howToSteps: [
      "Open the coffee template and add your café's name, address and Wi-Fi or loyalty line.",
      "Enter each drink with its size, then add milk and shot charges as add-ons on that drink.",
      "Add food and retail items, ticking \"Not taxed\" where your state exempts them.",
      `Set the tax rate, check the total and print or send it. Printed copies are watermark-free with Pro, from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "The sample order",
        body:
          "A 16 oz latte at $5.25 with oat milk at $0.80, a cappuccino at $4.50, two butter croissants at $3.75 and a blueberry muffin at $3.50 come to $21.55. A bag of house beans adds $16.00. Tax at 8.25% is charged on the drinks and food only, which is $1.78, and the total is $39.33.",
      },
      {
        heading: "Hot coffee is taxed, coffee beans may not be",
        body:
          "Texas, where the sample café is, draws the line clearly. {cite:tx-grocery-tax|The Texas Comptroller} says coffee is taxable when it is sold hot or in a cup, while beans, ground coffee and pods are not. So one receipt can hold both, and a single rate on the whole order would overcharge. Other states draw the line elsewhere; check yours before you set up the till.",
      },
      {
        heading: "Cafés in the UK: the tax is already inside",
        body:
          "A London lunch of a flat white at £3.15, a chicken baguette at £4.99 and a bottle of water at £1.35 totals £9.49, and that is what the customer pays. UK shelf prices include VAT, so nothing is added at the end. In the editor, switch the currency to pounds and switch on \"Prices already include tax\". If a colleague is paying you back for two sausage rolls at £1.30, the line reads 2 x £1.30 and your share is easy to see.",
      },
      {
        heading: "Carts and pop-ups",
        body:
          "A coffee cart rarely has a printer. Take the order name, build the receipt on a phone and send the PDF by text. Keep one number series for the whole season, not one per event, and put the location in the address line, because the tax rate follows the place where you sold the coffee.",
      },
    ],
    useCases: [
      "Independent cafés without a till printer",
      "Coffee carts, markets and pop-ups",
      "Office coffee orders split between people",
      "Menu, app and packaging mockups",
    ],
    faqs: [
      { question: "Why does my coffee receipt fade?", answer: "Most tills print on thermal paper, which darkens and fades with heat and light. A PDF does not fade. If you have a paper receipt to keep, photograph it the same week." },
      { question: "How do I show a free loyalty drink?", answer: "List the drink at its normal price and add a discount line with the reason, such as \"Loyalty card, 10th coffee\". The customer sees the reward and your stock count stays right." },
      { question: "Is the tip on a coffee receipt taxed?", answer: "A tip the customer chooses is entered in the tip field and added after tax." },
    ],
    sources: ["tx-grocery-tax"],
    defaults: {
      businessName: "Daily Grind Coffee Co.",
      addressLine1: "412 Oak Street",
      addressLine2: "Austin, TX 78701",
      phone: "(512) 555-0177",
      taxLabel: "Sales Tax",
      taxRate: 8.25,
      cashier: "Order for: Maya",
      footerMessage: "Buy 9 coffees, the 10th is on us.",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Latte, 16 oz", quantity: 1, price: 5.25, addons: [{ name: "Oat milk", price: 0.8 }] },
        { id: id(), name: "Cappuccino, 12 oz", quantity: 1, price: 4.5 },
        { id: id(), name: "Butter Croissant", quantity: 2, price: 3.75 },
        { id: id(), name: "Blueberry Muffin", quantity: 1, price: 3.5 },
        { id: id(), name: "House Beans, 12 oz bag", quantity: 1, price: 16.0, notTaxed: true },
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
      {
        heading: "Reading the receipt at a glance",
        body:
          "Two of the numbers look alike and mean different things. The quantity, 12.418, is a volume in gallons, not a count of items. The price beside it is for one gallon. Only the last figure is money paid. A driver who logs all three each time can see whether a rising fuel bill comes from the price or from driving more.\n\nOutside the US the unit is the liter. Change \"Gal\" in the item name and enter liters and the price per liter; the sum works the same way.",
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
    seoTitle: "Taxi Receipt Template — Cab Receipt with Fare and Tip",
    seoDescription:
      "Taxi receipt template for drivers and cab companies: metered fare, waiting time, surcharges, tolls and tip, with the cab number. PDF or PNG.",
    heading: "Taxi Receipt Template",
    intro:
      "Give a passenger a cab receipt that shows how the fare was reached: the starting charge, the distance, the time spent waiting, each surcharge, the tip and the total. Drivers and small car services issue it at the end of a trip; passengers can keep their own record of a ride with it.",
    leadAnswer:
      "A taxi receipt shows the company, the cab number and driver, the date, the pickup and drop-off points, the metered fare split into starting charge, distance and waiting time, any surcharges or tolls, the tip, the total and how it was paid. The sample is a New York trip with a $37.40 fare and a $7.00 tip, $44.40 in all.",
    useCases: [
      "Taxi and private-hire drivers giving passengers a receipt",
      "Small car services billing an account customer",
      "A passenger's own log of cash rides",
      "Airport transfers priced at a flat fare",
    ],
    fields: [
      { name: "Company and phone", description: "The name on the door of the cab, with a number to call about lost property." },
      { name: "Cab and driver", description: "The cab, medallion or license number goes in the Register ID field and the driver in the Cashier field." },
      { name: "Pickup and drop-off", description: "Street or area for each end, with the times if the trip was long." },
      { name: "Starting charge", description: "The amount on the meter before the car moves." },
      { name: "Distance", description: "Miles or kilometers in the line name, with the amount the meter charged for them." },
      { name: "Waiting time", description: "Minutes stopped or in slow traffic, on a line of its own." },
      { name: "Surcharges and tolls", description: "One line each, named as your city names them." },
      { name: "Tip and payment", description: "The tip is separate from the fare, followed by cash or the card's last four digits." },
    ],
    howToSteps: [
      "Enter the cab company, phone number, cab number and driver.",
      "Fill in the pickup and drop-off points.",
      "Add the starting charge, the distance and any waiting time as three lines.",
      "Add each surcharge or toll as its own line.",
      "Enter the tip, choose the payment method and download the receipt.",
    ],
    guidance: [
      {
        heading: "How the sample fare adds up",
        body:
          "The sample is an 8.2 mile weekday trip from Astoria to Downtown Brooklyn, priced with the {cite:nyc-tlc-fares|New York City metered rate}: $3.00 to start, then 70 cents for each fifth of a mile, or for each 60 seconds in slow traffic.\n\n• Starting charge: $3.00\n\n• Distance: 8.2 miles is 41 fifths of a mile, and 41 × $0.70 = $28.70\n\n• Slow traffic: 6 minutes × $0.70 = $4.20\n\n• MTA State Surcharge: $0.50\n\n• Improvement Surcharge: $1.00\n\nThe fare comes to $37.40. With a $7.00 tip the passenger pays $44.40. Your own city sets its own rates, so change the amounts and the line names to match the meter.",
      },
      {
        heading: "Surcharges belong on their own lines",
        body:
          "A passenger who sees one lump sum assumes the driver made it up. Named lines settle that. New York shows why it matters: the city lists $2.50 more for a trip on a weekday between 4pm and 8pm, $1.00 more between 8pm and 6am, and separate congestion charges for parts of Manhattan. Two identical trips can therefore cost different amounts, and only the lines explain the gap.\n\nTolls work the same way. Put the bridge or tunnel in the line name and enter what the passenger was charged for it.",
      },
      {
        heading: "Flat fares and airport runs",
        body:
          "When the price was agreed in advance, leave out the distance and waiting lines. Write one line that names the trip, such as \"Flat fare, airport to downtown hotel\", with the agreed price, then add tolls and the tip below it if they were extra. If the toll was included in the price, say so in the line name so nobody is asked for it twice.",
      },
      {
        heading: "Receipts for cash passengers",
        body:
          "A card payment leaves a trace and a cash fare does not, so the receipt is the only record either side has. Number your receipts in order and keep a copy of each one. The run of numbers doubles as your list of the day's takings, and it answers a passenger who rings the next week about a bag left on the back seat.\n\nRides booked in an app are different. Uber and Lyft send their own trip receipt, and that is the one a passenger should keep. Our {link:/receipt-help/uber|guide to finding an Uber receipt} shows where it is.",
      },
    ],
    faqs: [
      {
        question: "What should a taxi receipt include?",
        answer:
          "The company, cab number and driver, the date, the pickup and drop-off points, the starting charge, distance and waiting time, each surcharge or toll, the tip, the total and the payment method.",
      },
      {
        question: "How do I write a receipt for a cash cab ride?",
        answer:
          "Enter the fare lines as they were on the meter, choose Cash as the payment method and number the receipt. Give the passenger one copy and keep the other.",
      },
      {
        question: "Where do I put the cab number?",
        answer: "In the Register ID field. It prints near the top, beside the driver's name in the Cashier field.",
      },
      {
        question: "Should the tip be on the receipt?",
        answer:
          "Yes, on its own line under the fare. The passenger can then see what the trip cost and what they chose to add.",
      },
      {
        question: "Can I use it for a private-hire or chauffeur booking?",
        answer:
          "Yes. Replace the metered lines with the agreed price or an hourly rate, and add the booking number.",
      },
    ],
    sources: ["nyc-tlc-fares"],
    defaults: {
      businessName: "Metro City Taxi",
      addressLine1: "Licensed Taxi Operator",
      addressLine2: "New York, NY",
      phone: "(212) 555-0166",
      taxLabel: "Tax",
      taxRate: 0,
      tip: 7.0,
      cashier: "Driver: J. Alvarez",
      register: "Cab #4127",
      footerMessage: "Left something behind? Call us with the cab number.",
      paperStyle: "minimal",
      sections: [
        {
          title: "Trip",
          rows: [
            { label: "Pickup", value: "Astoria, Queens" },
            { label: "Drop-off", value: "Downtown Brooklyn" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Starting Charge", quantity: 1, price: 3.0 },
        { id: id(), name: "Distance (8.2 mi)", quantity: 1, price: 28.7 },
        { id: id(), name: "Slow Traffic (6 min)", quantity: 1, price: 4.2 },
        { id: id(), name: "MTA State Surcharge", quantity: 1, price: 0.5 },
        { id: id(), name: "Improvement Surcharge", quantity: 1, price: 1.0 },
      ],
    },
  },
  {
    slug: "hotel",
    name: "Hotel Receipt",
    shortName: "Hotel",
    icon: "🏨",
    seoTitle: "Hotel Receipt Template — Folio with Nights, Taxes & Fees",
    seoDescription:
      "A hotel receipt template laid out like a guest folio: dates, nightly rate, occupancy tax, parking and extras. For B&Bs, guesthouses and small hotels.",
    heading: "Hotel Receipt Template",
    intro:
      "A guest folio for a small hotel, guesthouse, B&B or short-term rental. It shows the guest, the dates, the nightly rate and the occupancy tax, with parking and breakfast kept apart from the room.",
    leadAnswer:
      "A hotel receipt, also called a folio, shows the property's name and address, the guest, the room, the arrival and departure dates, the nightly rate times the nights, the occupancy tax, and each extra such as parking or breakfast on its own line. It ends with the payments received and a balance, which is zero at checkout.",
    fields: [
      { name: "Property and folio number", description: "The name and full address of the place the guest stayed, not a head office, and a number you can look up." },
      { name: "Guest and company", description: "The person who stayed. If an employer pays, add the company name below it." },
      { name: "Arrival, departure, nights", description: "Three nights means four dates. Printing both dates and the count prevents the usual mistake." },
      { name: "Room rate", description: "The nightly rate times the nights. If the rate changed mid-stay, use one line per night." },
      { name: "Mandatory fees", description: "A resort, cleaning or facility fee that every guest pays, with its own name and amount." },
      { name: "Occupancy tax", description: "The city, county or state lodging tax. It is worked out on the room and may not apply to extras." },
      { name: "Extras", description: "Parking, breakfast, minibar and room service, each on its own line." },
    ],
    howToSteps: [
      "Open the hotel template and enter the property's name, address and phone.",
      "Fill in the guest, the room number and both dates in the stay block.",
      "Set the room line's quantity to the nights and the price to the nightly rate.",
      "Enter your occupancy tax rate, and tick \"Not taxed\" on extras your city leaves out.",
      `Send the folio as a PDF at checkout. Removing the watermark takes a Pro pass, from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "The sample folio",
        body:
          "A guest stays three nights in a king room at $129.00, which is $387.00. The occupancy tax of 11.75% applies only to the room, so it adds $45.47. Valet parking at $18.00 a night is $54.00 and two breakfasts at $16.00 are $32.00. The total is $518.47. One tax rate on the whole bill would have charged the guest about $10 too much.",
      },
      {
        heading: "Lodging tax depends on the address",
        body:
          "San Diego, where the sample hotel is, shows how local this gets. Since May 2025 {cite:san-diego-tot|the city} has had three tax zones, at 11.75%, 12.75% and 13.75%. Larger hotels may also pass on a tourism district assessment, and the city says it must be a separate line on the folio, never merged with the tax. Look up your own address with your city or county before you set the rate.",
      },
      {
        heading: "Resort and cleaning fees",
        body:
          "A federal rule in force since May 2025 covers prices for short-term lodging, including vacation rentals. {cite:ftc-fees-rule|The FTC's rule} says an advertised price must include every mandatory fee, although government charges may be left out. So a compulsory cleaning fee has to be in the price a guest sees before booking. You can still show it as its own line on the receipt, and guests generally prefer that.",
      },
      {
        heading: "What a business traveller will ask you for",
        body:
          "Employers usually want the room, the tax and the extras split out, because minibar and valet charges often follow different rules from the room. Two nights at $224.00 with $104.00 of valet parking and an $18.00 minibar is one $570.00 stay, but only $448.00 of it is lodging. The IRS also asks for a receipt for any lodging expense, whatever the amount, as {cite:irs-pub-463|Publication 463} explains.\n\n" +
          "If you were the guest, ask the hotel's front desk or accounts office for the folio. A copy made here records your spending but is not the hotel's document.",
      },
    ],
    useCases: [
      "B&Bs, guesthouses and small hotels",
      "Hosts who rent a room or a holiday home directly",
      "Corporate stays billed to a company",
      "Keeping your own record of what a trip cost",
    ],
    faqs: [
      { question: "What is a hotel folio?", answer: "It is the running account of a guest's stay. Every charge and payment is posted to it by date, and the printed copy given at checkout is the hotel receipt." },
      { question: "How do I show a deposit already paid?", answer: "Add it as a negative line named \"Deposit received\" with the date, so the total becomes the balance due. When the rest is paid, show the balance as zero." },
      { question: "How do I write a receipt for an Airbnb-style stay?", answer: "If a platform took the payment, the guest's receipt comes from the platform. Use this template only for stays the guest paid you for directly." },
      { question: "Should each night be a separate line?", answer: "Only when the rate or the tax changes. If every night costs the same, one line with the number of nights is easier to read." },
    ],
    sources: ["san-diego-tot", "ftc-fees-rule", "irs-pub-463"],
    defaults: {
      businessName: "Harborview Hotel & Suites",
      addressLine1: "200 Seaside Boulevard",
      addressLine2: "San Diego, CA 92101",
      phone: "(619) 555-0123",
      taxLabel: "Occupancy Tax",
      taxRate: 11.75,
      footerMessage: "Balance due: $0.00. Thank you for staying with us.",
      paymentMethod: "Credit Card",
      paperStyle: "modern",
      sections: [
        {
          title: "Stay",
          rows: [
            { label: "Guest", value: "A. Thompson" },
            { label: "Room", value: "412, Deluxe King" },
            { label: "Arrival", value: "Tue, Nov 10" },
            { label: "Departure", value: "Fri, Nov 13 (3 nights)" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Deluxe King Room (night)", quantity: 3, price: 129.0 },
        { id: id(), name: "Valet Parking (night)", quantity: 3, price: 18.0, notTaxed: true },
        { id: id(), name: "Breakfast", quantity: 2, price: 16.0, notTaxed: true },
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
      {
        heading: "One expensive item and its extras",
        body:
          "An electronics sale often has one line that matters and a few small ones around it: earbuds at $249.00, an adapter at $19.00 and a two-year protection plan at $29.00, $297.00 before tax. Put the plan on its own line, because it has its own end date and is claimed separately. For anything with a serial number, write it in the SKU field so the receipt can be tied to that exact unit when a warranty claim comes up.",
      },
      {
        heading: "Packs, pairs and states without sales tax",
        body:
          "Say in the item name what one unit is. \"Ballpoint pens, 12-pack\" with a quantity of 2 is 24 pens; without the pack size, someone will ask. If your shop is in a state with no sales tax, such as Oregon, set the rate to 0 and the tax line drops out of the sum.",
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
    seoTitle: "Bar Receipt Template — Bar Tab with Rounds, Tax & Tip",
    seoDescription:
      "A bar receipt template for an open tab: rounds, pour sizes, happy hour prices, tax and tip or service charge. Filled pub sample to edit.",
    heading: "Bar Receipt Template for Tabs & Rounds",
    intro:
      "A bar tab grows all evening and gets read at the end of it. This template keeps rounds as quantities, prints the name on the tab and leaves a clear place for the tip.",
    leadAnswer:
      "A bar receipt shows the bar's name and address, the name or number on the tab, the bartender, each drink with its size, quantity and price, any food, the sales tax, and the tip or service charge. When a card was left behind the bar, it also shows the last four digits of the card that was charged.",
    fields: [
      { name: "Tab name", description: "The name on the card or the table number. It is how the tab is found when it is time to pay." },
      { name: "Bartender and time", description: "Who ran the tab, and when it was opened and closed." },
      { name: "Drinks", description: "Name and pour: 16 oz draft, 1.5 oz pour, bottle. The same whiskey as a double is a different line." },
      { name: "Happy hour items", description: "Rung at the lower price, with the reason in the name, so two prices for one beer make sense." },
      { name: "Service charge", description: "A percentage the bar adds to large groups. It goes on its own line above the tip." },
      { name: "Tip", description: "Left blank for the guest, or filled in on the final copy." },
    ],
    howToSteps: [
      "Open the bar template and enter the tab name and the bartender.",
      "Add drinks by the round, raising the quantity when the same drink is ordered again.",
      "Put comps and happy hour discounts in as their own lines.",
      "Add the food, set the tax rate, and enter the tip once the guest has written it.",
      `Close the tab and print or send the receipt. With Pro, from ${PRO_TERMS}, there is no watermark.`,
    ],
    guidance: [
      {
        heading: "Closing the sample tab",
        body:
          "Three pints of draft IPA at $7.50 are $22.50, two house margaritas at $11.00 are $22.00 and the nachos are $13.95. The subtotal is $58.45. Tax at 9.25% adds $5.41. The guest tips 20% of the subtotal, $11.69, so the card is charged $75.55.",
      },
      {
        heading: "Automatic gratuity is not a tip",
        body:
          "If the bar adds 18% to groups of six or more, the guest did not choose it. {cite:irs-rr-2012-18|IRS Revenue Ruling 2012-18} treats that as a service charge, and service charges paid to staff are wages, not tips. {cite:irs-pub-531|Publication 531} explains the same point for employees. Print it as \"Service charge 18%\", above the tip line, so the guest sees it before adding more.",
      },
      {
        heading: "Splitting a tab without an argument",
        body:
          "The easy way is an even split: divide the total, including tax and tip, by the number of people. The fair way needs an itemized receipt. Give each person their own drinks, share the food, then divide tax and tip in the same proportion. On the sample, whoever had only one IPA owes $7.50 plus a share of the nachos, not a third of the margaritas.",
      },
      {
        heading: "Records a small bar should keep",
        body:
          "Comps, spills and staff drinks are where stock goes missing. Ring them up at full price and take them off with a line such as \"Comp, spilled drink\". At the end of the night the receipts then show what was poured, not only what was paid for, and you can compare that with the bottles.",
      },
    ],
    useCases: [
      "Pubs and small bars without a till system",
      "Mobile bars at weddings and private events",
      "Open tabs for groups and work drinks",
      "Splitting a night out between friends",
    ],
    faqs: [
      { question: "How do I add gratuity to a bar receipt?", answer: "Use the tip field for a tip the guest chose. Add a line named \"Service charge\" if the bar set the amount." },
      { question: "Should the tip be worked out before or after tax?", answer: "Either is common. The sample uses the amount before tax. If you print suggested tips, say which amount they are based on." },
      { question: "How do I receipt a prepaid open bar?", answer: "Use one line for the package, such as \"Open bar, 40 guests, 4 hrs\", with the guests as the quantity. List overtime or premium bottles separately." },
      { question: "Can I reprint a receipt from a bar I visited?", answer: "Ask the bar. It can usually find the tab by date, card digits and amount. A copy built here is your own note of the evening and not the bar's receipt." },
    ],
    sources: ["irs-rr-2012-18", "irs-pub-531"],
    defaults: {
      businessName: "The Brass Tap House",
      addressLine1: "77 River North Street",
      addressLine2: "Nashville, TN 37201",
      phone: "(615) 555-0144",
      taxLabel: "Sales Tax",
      taxRate: 9.25,
      tip: 11.69,
      cashier: "Bartender: Mike",
      register: "Tab: Rivera",
      footerMessage: "Drink responsibly. Ask us to call you a cab.",
      paymentMethod: "Credit Card",
      paperStyle: "modern",
      items: [
        { id: id(), name: "Craft IPA Draft, 16 oz", quantity: 3, price: 7.5 },
        { id: id(), name: "House Margarita", quantity: 2, price: 11.0 },
        { id: id(), name: "Loaded Nachos", quantity: 1, price: 13.95 },
      ],
    },
  },
  {
    slug: "salon",
    name: "Salon & Barber Receipt",
    shortName: "Salon",
    icon: "💇",
    seoTitle: "Salon Receipt Template — Hair, Barber & Beauty Services",
    seoDescription:
      "A salon and barbershop receipt template with stylist, services, products, deposit and tip. Made for chair renters and small shops. Filled samples.",
    heading: "Salon & Barbershop Receipt Template",
    intro:
      "For hair salons, barbershops, nail and brow studios, and stylists who rent a chair. Services, products and the tip each keep to their own place, and the stylist's name is on every receipt.",
    leadAnswer:
      "A salon receipt names the salon or the stylist, the date, each service such as a cut or color with its price, any products sold, the deposit already paid, the tax, the tip and the total. If the stylist rents a chair, the receipt should carry the stylist's own business name, because they are the one being paid.",
    fields: [
      { name: "Stylist or barber", description: "The person who did the work, so the client can rebook and the tip reaches the right hands." },
      { name: "Services", description: "One line each: cut, color, blowout, beard trim. Add the length or shade where it sets the price." },
      { name: "Color notes", description: "Extra tubes or a corrective step, listed as their own charge and not hidden in the color price." },
      { name: "Products", description: "Shampoo, pomade or oil taken home. In many states goods are taxed and the haircut is not." },
      { name: "Deposit", description: "A booking deposit already paid, as a negative line with its date." },
      { name: "Tip", description: "Kept apart from the service price, in cash or on the card." },
    ],
    howToSteps: [
      "Load the salon template and enter your business name, or your own name if you rent a chair.",
      "Add each service, then each product, with the product's size.",
      "Tick \"Not taxed\" on services if your state only taxes goods.",
      "Take off any deposit, add the tip and check the total with the client.",
      `Text or email the PDF before they leave. Pro removes the watermark for clients, from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "The sample: cut, color and a bottle of oil",
        body:
          "A cut and style at $65.00 and a full color at $95.00 make $160.00 of services. A bottle of argan oil adds $28.00. The sample taxes only the oil, at 7%, which is $1.96. The client tips 20% of the services, $32.00, and pays $221.96.",
      },
      {
        heading: "Barbershop version",
        body:
          "Barber receipts are shorter and quicker. A men's haircut at $30.00, a beard trim at $15.00 and a beard oil at $12.00 come to $57.00 before tax and tip. If you sell a cut-and-beard combo, use one line at the combo price. For walk-ins, the date, the service, the price and your name are enough.",
      },
      {
        heading: "If you rent your chair",
        body:
          "A chair renter is a separate business from the salon. Put your own business name at the top and the salon's address below it, and keep your own receipt numbers. The rent you pay is an expense with its own receipt from the salon owner. Mixing the two, or using the salon's name on your receipts, makes your income hard to show when you file taxes or apply for a loan.",
      },
      {
        heading: "Deposits and no-shows",
        body:
          "Give a receipt when you take a booking deposit, with the appointment date on it and your cancellation rule in the footer. On the day, show the full price and subtract the deposit: a $160.00 service less a $40.00 deposit leaves $120.00. If the client does not come and you keep the deposit, you already have the paper that explains why.",
      },
    ],
    useCases: [
      "Hair salons, nail bars and brow studios",
      "Barbershops and walk-in cuts",
      "Stylists and barbers who rent a chair",
      "Bridal and event styling with a deposit",
    ],
    faqs: [
      { question: "Can an independent stylist give receipts without a salon system?", answer: "Yes. Use your business name, a contact number and your own number series. The PDF works for the client and for your income records." },
      { question: "Are haircuts taxed?", answer: "In many states they are not, while hair products are. Some states and cities do tax them. Check with your state's revenue department, then set the template once." },
      { question: "How do I record tips paid in cash?", answer: "Enter them in the tip field even when the service was paid by card, and write \"cash tip\" in the note. Tips count as income, so a record made the same day helps at tax time." },
      { question: "How do I show a package of blowouts?", answer: "Sell the package on one receipt with the number of visits. At each visit, issue a receipt at $0.00 that says which visit it was." },
    ],
    defaults: {
      businessName: "Luxe Hair Studio",
      addressLine1: "24 Fashion Avenue",
      addressLine2: "Miami, FL 33101",
      phone: "(305) 555-0171",
      taxLabel: "Sales Tax",
      taxRate: 7,
      tip: 32,
      cashier: "Stylist: Ana",
      footerMessage: "Next visit suggested in 6 weeks.",
      paperStyle: "minimal",
      items: [
        { id: id(), name: "Women's Cut & Style", quantity: 1, price: 65.0, notTaxed: true },
        { id: id(), name: "Full Color Treatment", quantity: 1, price: 95.0, notTaxed: true },
        { id: id(), name: "Argan Oil Serum, 50 ml", quantity: 1, price: 28.0 },
      ],
    },
  },
  {
    slug: "auto-repair",
    name: "Auto Repair Receipt",
    shortName: "Auto",
    icon: "🔧",
    seoTitle: "Auto Repair Receipt Template — Mechanic Parts & Labor",
    seoDescription:
      "An auto repair receipt template with vehicle, mileage, labor hours, parts marked new or used, and warranty. For shops and mobile mechanics.",
    heading: "Auto Repair & Mechanic Receipt Template",
    intro:
      "Whether you run three bays or work out of a van, the customer needs the same four things in writing: the car, the labor, the parts and the warranty. This template keeps them in that order.",
    leadAnswer:
      "An auto repair receipt identifies the shop and the vehicle by year, make, model, plate or VIN and mileage. It lists labor as hours times the rate, then each part with its price and whether it was new, used or rebuilt, a subtotal for each group, the sales tax, the total, the payment method and the warranty on the work.",
    fields: [
      { name: "Vehicle and mileage", description: "Year, make, model, plate or VIN, and the odometer in and out. Without it the receipt could belong to any car." },
      { name: "What the customer reported", description: "In their words: \"grinding noise when braking\". It helps if they come back." },
      { name: "Labor", description: "Hours times your rate for each job, or a flat price if you quoted one." },
      { name: "Parts", description: "In words a customer knows, with the condition: new, used, rebuilt. Add the part number if you want it traceable." },
      { name: "Subtotals and tax", description: "Labor and parts totalled apart, because many states tax one and not the other." },
      { name: "Warranty", description: "Months and miles, and whether it covers parts, labor or both." },
      { name: "Authorized by", description: "Who approved the work and when, especially if the price went up during the job." },
    ],
    howToSteps: [
      "Open the auto repair template and enter the car first, reading the mileage off the dash.",
      "Under Labor, add a line per job with the hours as the quantity and your rate as the price.",
      "Under Parts, list everything you fitted and say whether each part is new, used or rebuilt.",
      "Set the tax rate and tick \"Not taxed\" on the labor lines if your state does not tax labor.",
      `Write the warranty in the footer and hand over the receipt with the keys. Pro, from ${PRO_TERMS}, takes the watermark off.`,
    ],
    guidance: [
      {
        heading: "The sample job: front brakes and an oil change",
        body:
          "The Civic had 1.5 hours of brake labor and half an hour for the oil change, both at $95.00, so labor is $190.00. The parts are a set of new front pads at $89.00, five quarts of synthetic oil at $8.99 and a filter at $12.50, which is $146.45. The subtotal is $336.45, the tax at 7.5% is $25.23 and the total is $361.68. The sample taxes every line. Where repair labor is not taxed, tick \"Not taxed\" on the two labor lines and only the parts are counted.",
      },
      {
        heading: "What a repair invoice must show in California",
        body:
          "California has some of the most detailed rules, and they make a good checklist anywhere. {cite:ca-ccr-3356|State regulations} require each service and each part to be listed with its price, each part to be described as new, used, reconditioned or rebuilt, and labor and parts to have separate subtotals. The shop's registration number goes on it too.\n\n" +
          "The {cite:ca-bar-wir|Bureau of Automotive Repair} adds that a charge for generic \"shop supplies\" is not allowed. List what you actually used, such as \"brake cleaner, 1 can\". It also expects free and warranty repairs to be written up.",
      },
      {
        heading: "Mobile mechanics and cash jobs",
        body:
          "You have no counter, so the receipt has to say more. Add the place where the work was done, even if it is a parking lot, and put any call-out charge on its own line. When you are paid in cash, write \"cash\", ask the customer to sign your copy, and make the receipt before you pack up.\n\n" +
          "If they pay part now, show what is left and when it is due. If they brought their own part, list it at $0.00 as \"customer supplied\" and say in the warranty that you cover only the fitting. Number every job in one series, such as 2026-001. Those numbers are how you will find the job when the car comes back in the spring.",
      },
      {
        heading: "Receipts that build a service history",
        body:
          "Routine visits are worth writing up in full. An oil change at $79.99, an air filter at $24.99 and a tire rotation at $19.99 look minor, but with the date and mileage they show a later buyer that the car was looked after. They also show when the next service is due. If you only do oil changes, the {link:/templates/oil-change-receipt|oil change receipt} is shorter.",
      },
    ],
    useCases: [
      "Independent garages without shop software",
      "Mobile mechanics working in driveways and lots",
      "Fleet owners tracking work by vehicle",
      "Warranty and comeback records",
    ],
    faqs: [
      { question: "Is a mechanic receipt the same as an invoice?", answer: "An invoice asks for payment and a receipt confirms it. Many shops use one document for both: they hand over the invoice and mark it paid, with the date and method." },
      { question: "Do I have to give back the old parts?", answer: "Rules vary by state. In California a customer who asks when they authorize the work can have the replaced parts back, apart from parts returned under warranty or for a core charge." },
      { question: "How do I charge for diagnosis?", answer: "Give it a line of its own, such as \"Diagnosis, brake noise, 1 hr\". If you waive the fee when the customer goes ahead with the repair, add a negative line so they can see it." },
      { question: "Can I put a tow on the repair receipt?", answer: "Keep it separate. Use the towing receipt template for the tow; California requires a separate document for it." },
    ],
    sources: ["ca-ccr-3356", "ca-bar-wir"],
    defaults: {
      hideTitle: true,
      businessName: "Precision Auto Care",
      addressLine1: "1500 Industrial Parkway",
      addressLine2: "Columbus, OH 43204",
      phone: "(614) 555-0139",
      taxLabel: "Sales Tax",
      taxRate: 7.5,
      register: "Bay 2",
      footerMessage: "Warranty: 12 months or 12,000 miles, parts and labor.",
      paperStyle: "modern",
      sections: [
        {
          title: "Vehicle",
          rows: [
            { label: "Vehicle", value: "2019 Honda Civic LX" },
            { label: "Plate", value: "OH JKL 4827" },
            { label: "Mileage in / out", value: "61,204 / 61,209" },
            { label: "Reported", value: "Grinding when braking" },
          ],
        },
      ],
      items: [
        { id: id(), name: "LABOR", quantity: 1, price: 0, heading: true },
        { id: id(), name: "Front Brakes (hrs)", quantity: 1.5, price: 95.0 },
        { id: id(), name: "Oil Change (hrs)", quantity: 0.5, price: 95.0 },
        { id: id(), name: "PARTS", quantity: 1, price: 0, heading: true },
        { id: id(), name: "Front Brake Pads, new", quantity: 1, price: 89.0 },
        { id: id(), name: "Synthetic Oil 5W-30 (qt)", quantity: 5, price: 8.99 },
        { id: id(), name: "Oil Filter, new", quantity: 1, price: 12.5 },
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
      {
        heading: "Write the oil down in full",
        body:
          "\"Oil change\" on a receipt tells the next mechanic nothing. The useful version names the type, the grade and the amount: full synthetic 0W-20, five quarts. Add the filter's part number if you record it. A manufacturer sets the grade for each engine, so this line is how an owner shows the right oil went in.\n\nIf the customer asks for a different grade from the one in the manual, do the job and write their request on the receipt. It is their car, and the note protects both of you.",
      },
      {
        heading: "The sample, line by line",
        body:
          "Five quarts at $8.99 come to $44.95. The filter is $12.99, labor is $24.99 and the disposal fee is $3.50, so the job is $86.43 before tax. The vehicle block above the items carries what makes it a service record: a 2021 Toyota Camry at 42,850 miles, next due at 47,850. For repairs beyond the service, use the {link:/templates/auto-repair|auto repair receipt}, which has separate parts and labor.",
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
      hideTitle: true,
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
      "Sending a VAT receipt a customer asks for after the sale",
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
      {
        heading: "A full VAT invoice, worked out",
        body:
          "A printer sells a VAT-registered café 2,000 flyers at £0.09, which is £180.00, and three hours of design at £45.00, which is £135.00. The net total is £315.00, VAT at 20% is £63.00 and the café pays £378.00. That is over £250, so the invoice also needs its number, the date of supply and the café's name and address.\n\nFor a single £96.00 order, a VAT receipt would do. The VAT inside a price that includes 20% is one sixth of it: £16.00.",
      },
      {
        heading: "Mixed rates, and how long you have",
        body:
          "When a sale mixes rates, give the total for each rate separately. Printed books at 0% and stationery at 20% cannot share one VAT line. Add a tax line for each rate and put the matching flag on each item, and the template works out both.\n\n{cite:hmrc-vat-700-invoice-contents|HMRC} says you normally issue a VAT invoice within 30 days of the tax point. A pro forma, a statement or a delivery note is not a VAT invoice, so nobody can reclaim VAT with one. If the amount turns out wrong, send a {link:/templates/credit-note|credit note} and leave the first invoice as it is.",
      },
    ],
    sources: ["hmrc-vat-notice-700", "hmrc-vat-700-invoice-contents"],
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
          "At a minimum, the rental unit address, the tenant names, the amount and date of each payment and what it was for, the landlord's name, and the signature of the landlord or an authorized agent.",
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
    seoTitle: "Parking Receipt Template — Time In, Time Out & Rate",
    seoDescription:
      "A parking receipt template with entry and exit times, hours, rate and space. For garages, lots, event parking and monthly permits.",
    heading: "Parking Receipt Template",
    intro:
      "For garages, private lots, event parking and monthly spaces. The entry and exit times print above the charge, so the hours billed explain themselves.",
    leadAnswer:
      "A parking receipt shows the garage or lot and its address, the date, the time in and the time out, the hours charged and the rate, the total and how it was paid. A monthly permit shows the period covered and the space number instead of times. A plate number is optional but settles most disputes.",
    fields: [
      { name: "Location", description: "The street address and the level or lot. A company name alone does not say where the car was." },
      { name: "Time in and time out", description: "The two times that decide the price. Show the length of stay as well." },
      { name: "Rate", description: "First hours, extra hours and the daily maximum, or the flat event price." },
      { name: "Plate or space number", description: "Links the payment to a car. Useful when a paid car gets a ticket." },
      { name: "Operator contact", description: "A phone number for lost tickets and wrong charges." },
    ],
    howToSteps: [
      "Load the parking template and set the lot's name and address.",
      "Enter the time in and time out from the ticket or your log.",
      "Add the first period as one line and the extra hours as another, with the hours as the quantity.",
      "For a monthly space, replace both lines with \"Monthly parking, December, space 14\".",
      `Print it on receipt paper or send the PDF. The free one is watermarked; with Pro, from ${PRO_TERMS}, it is not.`,
    ],
    guidance: [
      {
        heading: "How the sample stay is charged",
        body:
          "The car came in at 9:04 AM and left at 1:52 PM, a stay of 4 hours 48 minutes. The first two hours cost $14.00. The remaining 2 hours 48 minutes count as three more hours at $6.00, or $18.00, so the total is $32.00. This garage rounds up to the next hour. If yours bills by the half hour, change the quantity and the line name together.",
      },
      {
        heading: "Hourly, event and monthly receipts",
        body:
          "Hourly parking needs the times. A client visit of three hours at $7.00 an hour is one line, 3 x $7.00, and comes to $21.00. Event parking needs only the date, the event and the flat price. Monthly parking needs the period, the space, and whether the payment is for the month ahead or the month just ended. If you take a key-card deposit, list it apart from the rent.",
      },
      {
        heading: "Do you need a parking receipt for taxes?",
        body:
          "Often not, if the amount is small. {cite:irs-pub-463|IRS Publication 463} does not require a receipt for a business expense under $75 unless it is lodging. You still need a record of the amount, the date, the place and the business reason. Employers can be stricter. If yours is, use the receipt from the machine or the parking app, because one you made yourself does not show that the garage was paid.",
      },
      {
        heading: "Running a small lot by hand",
        body:
          "If you rent out a driveway or manage a church lot on match days, number the receipts and keep a copy of each. Write the plate on it. At the end of the day the last number less the first, plus one, gives the cars you should have been paid for, and you can count the cash against it.",
      },
    ],
    useCases: [
      "Garages and private lots without a ticket machine",
      "Event and stadium parking at a flat price",
      "Monthly spaces and driveway rentals",
      "Test screens for a parking app",
    ],
    faqs: [
      { question: "How do I write a receipt for monthly parking?", answer: "Use one line with the month, the space number and the price, for example \"Parking, December 2026, space 14\". Add the tenant's name and the plate so the receipt can be matched to the car." },
      { question: "What if the parking ticket was lost?", answer: "Many garages charge the daily maximum. Print \"Lost ticket, daily maximum\" as the line, so the driver knows why the amount is higher than the hours." },
      { question: "Is there tax on parking?", answer: "Some cities tax it and some do not. The sample is at 0%. If your city has a parking tax, enter its rate and name it on the tax line." },
      { question: "Where do I get a receipt for street parking?", answer: "From the meter or the city's parking app, which keeps past sessions under your account. A receipt made here cannot stand in for one of those." },
    ],
    sources: ["irs-pub-463"],
    defaults: {
      businessName: "CityPark Garage",
      addressLine1: "300 Downtown Crossing, Level 2",
      addressLine2: "Boston, MA 02108",
      phone: "(617) 555-0150",
      taxLabel: "City Tax",
      taxRate: 0,
      register: "Exit Lane 1",
      footerMessage: "Lost ticket pays the daily maximum.",
      paperStyle: "minimal",
      sections: [
        {
          title: "Stay",
          rows: [
            { label: "Time in", value: "9:04 AM" },
            { label: "Time out", value: "1:52 PM" },
            { label: "Length", value: "4 hr 48 min" },
            { label: "Plate", value: "MA 7TR 419" },
          ],
        },
      ],
      items: [
        { id: id(), name: "First 2 Hours", quantity: 1, price: 14.0 },
        { id: id(), name: "Each Extra Hour", quantity: 3, price: 6.0 },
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
      {
        heading: "Rent receipts for HRA in India",
        body:
          "Salaried employees in India use rent receipts to support a claim for house rent allowance. The format adds a few things to the fields above:\n\n• The rent in rupees, with the period, for example \"Rent for October 2026\"\n\n• The landlord's name, address and signature on every receipt\n\n• The landlord's PAN when the rent for the year is above ₹1,00,000\n\n• A ₹1 revenue stamp, signed across, on a cash payment above ₹5,000. Payments by UPI, cheque or bank transfer leave their own record\n\nSwitch the currency to INR, and add rows for the PAN and the payment mode to the Payment block. The receipts go to your employer with Form 124, which took over from Form 12BB on 1 April 2026. The exemption is only open to people in the old tax regime, and payroll teams differ on what they accept, so ask yours before the deadline.",
      },
      {
        heading: "Late fees and numbering",
        body:
          "Put a late fee on its own line under the rent. Folded into one figure, it looks like the rent went up. Number receipts so that a gap is easy to spot: unit, year and month works well, as in 4B-2026-06. Give the tenant one copy and keep the other.",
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
    seoTitle: "Cash Receipt Template — Fill In, Print or Save as PDF",
    seoDescription:
      "A cash receipt template with who paid, what for, the amount in words and the change given. Filled sample, plus petty cash slips and how to balance the box.",
    heading: "Cash Receipt Template",
    intro:
      "Cash leaves no bank record, so the receipt is the only paper both sides have. Fill in who paid, what it was for and how much changed hands, then print two copies or send a PDF.",
    leadAnswer:
      "A cash receipt records that one person received cash from another. It needs a receipt number, the date, who paid, who received the money, what it was for, the amount in figures and in words, and the word cash. The person who took the money signs it. The payer keeps one copy and the receiver keeps the other.",
    fields: [
      { name: "Receipt number", description: "One running series, such as 2026-041. If a receipt is spoiled, mark it void and keep it, so the series has no holes." },
      { name: "Received from", description: "The full name of the person or business who handed over the money. This is the line people most often forget." },
      { name: "Received by", description: "Your name or business name, with a phone number or address. The signature goes here." },
      { name: "What it was for", description: "Specific enough to make sense next year: \"Lawn mowing, 3 visits in November\", not \"services\"." },
      { name: "Amount in figures and words", description: "Writing \"one hundred fifty dollars\" beside $150.00 makes the figure hard to alter later." },
      { name: "Cash tendered and change", description: "What was handed over and what went back. Leave it out when the exact amount was paid." },
      { name: "Balance left", description: "If this is a part payment, say how much is still owed." },
    ],
    howToSteps: [
      "Count the cash with the payer watching, before you write anything.",
      "Open the cash template and enter your name or business, the date and the next receipt number.",
      "Put the payer's name in the received-from row and the amount in words below it.",
      "Add one line for each thing the money paid for, and enter the cash tendered so the change prints.",
      `Print two copies, sign both and hand one over. Printing the free version leaves a watermark on it; Pro takes that off from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "The sample, line by line",
        body:
          "Greenway Lawn Care was paid for three November visits at $50.00 each, so the receipt totals $150.00. J. Carter handed over $160.00 and got $10.00 back. The dates of the visits are in the item name, which settles the question of which month was paid if it ever comes up.",
      },
      {
        heading: "Petty cash slips: the same receipt, used inside an office",
        body:
          "A petty cash slip, or voucher, is filled in each time money leaves the petty cash box. Use this template with the shop's name as the payee and add two rows: the expense category and who approved it. Write what was actually spent, not what was handed out, and staple the store's receipt to the slip. Nobody should approve their own.\n\n" +
          "The box is easy to check because the cash plus the slips must always equal the fixed amount you started with. Say the fund is $200.00 and the month's slips are parking $12.00, coffee and milk $23.60, postage $18.40 and a courier taxi $31.00. That is $85.00 of slips, so there should be $115.00 in the box. To top it up, put $85.00 back in and file the slips. If the count is out, look for a missing slip or change that never came back, then record the difference as \"cash over or short\".",
      },
      {
        heading: "When a cash payment is over $10,000",
        body:
          "A US business that receives more than $10,000 in cash in one transaction, or in related ones, generally has to file {cite:irs-form-8300|Form 8300} within 15 days. It must also send a written statement by January 31 of the next year to each person named on the form. A cash receipt does not replace either step.",
      },
      {
        heading: "Deposits and part payments",
        body:
          "Say which it is on the item line: \"Deposit, kitchen table, balance $400.00 due on delivery\". Give a new receipt with a new number for the final payment rather than editing the first one. If a deposit is non-refundable, write that down before the money changes hands.",
      },
    ],
    useCases: [
      "Tradespeople and home services paid in cash",
      "Deposits and part payments between two people",
      "Petty cash slips for a small office",
      "Clubs, classes and events that take cash at the door",
    ],
    faqs: [
      { question: "Does a cash receipt need a signature?", answer: "The signature of the person who received the money is what makes it useful, because there is no card slip or transfer to back it up. Print the receipt and sign it, or sign both copies by hand." },
      { question: "Who keeps the original cash receipt?", answer: "The payer keeps the original and the person who received the cash keeps the copy. If you send a PDF, keep the same file with the same number." },
      { question: "Is a petty cash voucher the same as a cash receipt?", answer: "The layout is the same but the job differs. A cash receipt is given to someone who paid you. A petty cash voucher stays inside the business and shows where its own cash went." },
      { question: "How do I write a receipt for cash without a business?", answer: "Use your own name in place of the business name and add a phone number. Two private people can use a cash receipt for a used item, a loan repayment or shared costs." },
    ],
    sources: ["irs-form-8300"],
    defaults: {
      businessName: "Greenway Lawn Care",
      addressLine1: "118 Orchard Lane",
      addressLine2: "Dayton, OH 45402",
      phone: "(937) 555-0142",
      taxLabel: "Tax",
      taxRate: 0,
      footerMessage: "Received by: ____________________",
      paymentMethod: "Cash",
      amountTendered: 160,
      showBarcode: false,
      paperStyle: "minimal",
      sections: [
        {
          title: "Cash received",
          rows: [
            { label: "Received from", value: "J. Carter" },
            { label: "Amount in words", value: "One hundred fifty dollars" },
            { label: "Balance left", value: "None, paid in full" },
          ],
        },
      ],
      items: [{ id: id(), name: "Lawn mowing (Nov 4, 11, 18)", quantity: 3, price: 50.0 }],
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
      {
        heading: "Paid by Zelle, Cash App or Venmo",
        body:
          "The app shows that money moved between two people. It does not say what was sold, whether tax was included or whether this was a deposit. A receipt from you fills that in. Wait until the payment shows as completed, then copy the amount, the date and the transaction ID from the payment details, and write the app's name as the method.",
      },
      {
        heading: "Loan repayments between friends and family",
        body:
          "Each time a payment comes in, the lender can give the borrower a receipt with the original loan, the payment number and the balance after it. For a $3,000.00 loan repaid at $250.00 a month, the fourth receipt reads: payment 4 of 12, $250.00 received, $2,000.00 still owed. The last one says $0.00 and \"paid in full\".\n\nThe set of receipts also shows the money was a loan. {cite:irs-gift-tax-faq|The IRS} says an interest-free or low-interest loan may count as a gift, and lists a yearly exclusion of $19,000 per person for 2026. For a larger sum, ask a tax professional.",
      },
    ],
    sources: ["irs-pub-583", "irs-gift-tax-faq"],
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
    seoTitle: "Donation Receipt Template for Nonprofits and Churches",
    seoDescription:
      "Donation receipt template with the EIN, donor, date, amount and the goods-or-services statement the IRS asks for at $250. PDF or PNG.",
    heading: "Donation Receipt Template",
    intro:
      "Thank a donor and give them the record they need in one document: your organization and its EIN, who gave, when, how much, and whether they got anything back. It works for a cash gift, a box of donated goods, a gala ticket or a church's year-end giving statement.",
    leadAnswer:
      "A donation receipt shows the organization's legal name, the donor, the date and the amount given, or a description of donated property without a value. For a single gift of $250 or more it must also say whether the donor received any goods or services in return. The sample records a $250.00 gift with that statement in the footer.",
    useCases: [
      "Charities acknowledging a gift of money",
      "Churches preparing year-end giving statements",
      "Receipts for donated goods, described without a value",
      "Fundraising dinners where part of the ticket is a gift",
    ],
    fields: [
      { name: "Organization and EIN", description: "Your legal name as registered, the address, and the employer identification number so a donor can look you up." },
      { name: "Donor", description: "The person or business that gave, spelled the way it appears on their tax return." },
      { name: "Date received", description: "The day the gift reached you. It decides which tax year the gift falls in." },
      { name: "Amount", description: "For money, the full amount given, before any card processing fee." },
      { name: "Description of goods", description: "For property: what it was, how many and in what condition. Leave the value to the donor." },
      { name: "Fund or purpose", description: "General fund, building fund, scholarship: whatever the donor asked for." },
      { name: "Goods or services statement", description: "One sentence that says nothing was given in return, or describes what was and estimates its value." },
      { name: "Receipt number and signature", description: "A number for your own books and the name of whoever signed." },
    ],
    howToSteps: [
      "Enter the organization's legal name, address and EIN.",
      "Add the donor's name and the date you received the gift.",
      "Enter the amount, or describe the donated goods and enter 0 as the price.",
      "Check that the statement in the footer is true for this gift, and change it if it is not.",
      "Download the receipt, send it to the donor and file your copy.",
    ],
    guidance: [
      {
        heading: "What the IRS asks for at $250",
        body:
          "A donor who gives $250 or more in one gift needs a written acknowledgment before they can deduct it. {cite:irs-written-ack|The IRS list} is short: the organization's name, the amount of cash or a description of the property, and a statement about goods or services. {cite:irs-pub-1771|Publication 1771} explains each part.\n\nThe statement is the part that gets left off. \"No goods or services were provided in exchange for this gift\" sounds like filler, yet a letter without it does not do its job. The template prints it in the footer, so it goes out unless you remove it.\n\nSmaller gifts do not need the letter, although donors still like to have one. Several small gifts are not added together to reach $250.",
      },
      {
        heading: "Wording for a gala, auction or benefit dinner",
        body:
          "When a donor pays more than $75 and gets something back, {cite:irs-quid-pro-quo|the IRS} requires you to tell them how much of the payment was a gift. Take a $150.00 dinner ticket where the meal is worth about $60.00:\n\n\"Your payment of $150.00 included a dinner with an estimated value of $60.00. The part of your payment above that value, $90.00, is your contribution.\"\n\nA charity that skips this can be charged $10 per contribution, up to $5,000 for one event or mailing. Use that sentence in place of the usual footer.",
      },
      {
        heading: "Donated goods: describe them, do not price them",
        body:
          "The IRS asks for a description \"but not value\" when the gift is property. Working out what a used desk was worth is the donor's job, and a figure from you would be a guess with your letterhead on it.\n\nA useful description can be checked later. \"Eight men's shirts and two winter coats, good condition\" says something; \"bag of clothes\" does not. In this template, put each group of goods on its own line, use the quantity for the count and set the price to 0.\n\nDonors dropping off at a thrift store often get a blank dated slip. They can write their own list and keep it with the slip, as long as the list is clearly theirs and not made to look as if the store wrote it. {cite:irs-pub-526|Publication 526} says clothing and household items generally have to be in good used condition or better.",
      },
      {
        heading: "Church giving statements",
        body:
          "Most church gifts are small and weekly, so one statement in January is more use than fifty slips. List each gift with its date and fund, total the money at the end, and keep donated goods apart from the total. Any single gift of $250 or more should stand out on its own line, because that is the one that needs the acknowledgment.\n\nIf the only thing a giver received was a religious benefit such as a service, say so: the IRS has its own wording for \"intangible religious benefits\". Loose cash in the plate cannot be credited to anyone. Record it as offering income and leave it off members' statements.",
      },
      {
        heading: "When to send it",
        body:
          "Publication 526 says organizations typically send acknowledgments by January 31 of the following year. The donor's own deadline is earlier than it looks: they must have the letter by the day they file or by the due date of the return, whichever comes first. Sending the receipt when the gift arrives avoids the January rush.",
      },
      {
        heading: "What to leave off",
        body:
          "Do not write \"this gift is tax deductible\". Whether a donor can deduct it depends on their return, which you have not seen. State what you know: your name, your EIN, your 501(c)(3) status if the IRS has recognized it, and the facts of the gift. A group still waiting for its determination letter should not print the status yet.\n\nThese are US rules, and this is general information, not tax advice. Other countries set their own.",
      },
    ],
    faqs: [
      {
        question: "What does a donation receipt need for taxes?",
        answer:
          "For a gift of $250 or more: the organization's name, the cash amount or a description of the property, and a statement about whether goods or services were given in return. The date, the donor's name and the EIN belong on it too.",
      },
      {
        question: "What is the wording for \"no goods or services\"?",
        answer:
          "\"No goods or services were provided in exchange for this contribution.\" Use it only when it is true. If the donor received something, describe it and give an honest estimate of its value.",
      },
      {
        question: "Can a charity put a value on donated items?",
        answer:
          "It should not. The IRS asks for a description of the property without a value. The donor works out the value.",
      },
      {
        question: "Does a donor need a receipt for a gift under $250?",
        answer:
          "Not a written acknowledgment, but they do need a record. For money, that is a bank record or a note from the charity with its name, the date and the amount.",
      },
      {
        question: "Can one receipt cover a whole year?",
        answer:
          "Yes. A year-end statement can list every gift with its date and amount. Show each gift of $250 or more separately and include the goods-or-services statement.",
      },
    ],
    sources: ["irs-written-ack", "irs-pub-1771", "irs-quid-pro-quo", "irs-pub-526"],
    defaults: {
      businessName: "Helping Hands Foundation",
      addressLine1: "501 Charity Way",
      addressLine2: "Denver, CO 80203",
      phone: "(303) 555-0188",
      taxLabel: "Tax",
      taxRate: 0,
      greeting: "DONATION RECEIPT",
      cashier: "Received by: M. Ortega, Treasurer",
      paymentMethod: "Check",
      cardLastFour: "",
      showBarcode: false,
      footerMessage: "No goods or services were provided in exchange for this gift.",
      paperStyle: "modern",
      sections: [
        {
          title: "Donor",
          rows: [
            { label: "Name", value: "A. Thompson" },
            { label: "Fund", value: "General fund" },
            { label: "Our EIN", value: "00-0000000" },
          ],
        },
      ],
      items: [{ id: id(), name: "Charitable Donation", quantity: 1, price: 250.0 }],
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
        heading: "The sample invoice",
        body:
          "A design studio bills a coffee company for three pieces of work:\n\n• Logo design: $450.00\n\n• Brand style guide: $300.00\n\n• Revisions: 2 hours at $75.00 = $150.00\n\nThe amount due is $900.00 on Net 30 terms. Each line says what was delivered, so whoever approves the bill does not have to ask. \"Design work, $900\" would get the same money, but later.",
      },
      {
        heading: "Numbering invoices",
        body:
          "Pick a pattern and never repeat a number. INV-1001, INV-1002 is enough for most people. If you bill many clients, add the year: 2026-041. Start above 1 if you like, but do not skip numbers, because a gap looks like a missing sale. A cancelled invoice keeps its number and gets a {link:/templates/credit-note|credit note}.",
      },
      {
        heading: "Payment terms that get read",
        body:
          "\"Net 30\" means 30 days from the invoice date, and plenty of clients read it as \"some time next month\". Print the actual due date beside it. \"Due on receipt\" suits small jobs and new clients. Agree the terms before the work starts and repeat them here; an invoice is a poor place to announce a late fee for the first time.\n\nSend the PDF with the number, amount and due date in the subject line: \"Invoice INV-1043, $900.00, due November 22\". The person paying may never open the message itself.",
      },
      {
        heading: "Deposits, stages and retainers",
        body:
          "Three situations need more than one invoice:\n\n• Deposit. Bill it before you start, with the full job price on the page. On an $8,400.00 job with 40% up front, the first invoice asks for $3,360.00 and the final one lists the whole job, takes off the deposit and asks for $5,040.00.\n\n• Progress billing. For a long job, list each phase with its price and the percentage finished. Bill what has been earned so far, minus what you billed before and anything the contract lets the client hold back.\n\n• Retainer. Bill the agreed amount in advance, then send a statement each month that shows the hours used and the balance left. Say what happens to unused money.",
      },
      {
        heading: "When the client has not paid",
        body:
          "Most late invoices are lost, not refused, so start gently. A reminder on the due date can be two lines with the invoice attached again. A week later, ask whether anything is holding it up. If a month passes, send a final notice: the invoice number, the amount, the original due date, a new date about ten days away and what you will do after it. Only name a step you are prepared to take.",
      },
      {
        heading: "Invoices in the UK",
        body:
          "{cite:govuk-invoices|GOV.UK} lists what an invoice must include: a unique number, your name, address and contact details, the customer's name and address, a clear description, the supply date, the invoice date, the amounts, VAT if it applies and the total. A sole trader also has to show their own name along with any business name. Do not add VAT unless you are registered for it.\n\nSubcontractors in construction should put labour and materials on separate lines. Under the Construction Industry Scheme, {cite:govuk-cis|a contractor deducts 20%} from a registered subcontractor's payments, or 30% if you have not registered, and passes it to HMRC.",
      },
      {
        heading: "Tax invoices in Australia",
        body:
          "The {cite:ato-tax-invoices|ATO} asks for a document that is clearly a tax invoice, with your name and ABN, the date, what was sold with quantity and price, and the GST. For sales of $1,000 or more, it must also show the buyer's identity or ABN. If a customer asks for one, {cite:ato-tax-invoices-when|you have 28 days} to provide it, unless the sale was $82.50 or less with GST. Rename the heading to TAX INVOICE and the tax line to GST at 10%.",
      },
      {
        heading: "Shipping goods: packing slips and customs",
        body:
          "A packing slip travels in the box and lists what was ordered and what was shipped, usually with no prices. The invoice goes to whoever pays.\n\nGoods that cross a border need a commercial invoice. {cite:ita-commercial-invoice|The International Trade Administration} says customs in the buyer's country uses it to work out duties and taxes, and that most countries accept the seller's own version. Add to each line the country of origin and tariff code, and state the currency, the delivery terms and the reason for export. Write what the thing is: \"stoneware mugs, glazed\", not \"gifts\".",
      },
      {
        heading: "Keep a copy of every invoice",
        body:
          "An invoice is a business record as well as a bill. {cite:irs-pub-583|IRS Publication 583} lists invoices among the supporting documents for a business's gross receipts, so keep a copy of each one you issue, paid or not, with the number sequence unbroken.",
      },
    ],
    sources: ["irs-pub-583", "govuk-invoices", "govuk-cis", "ato-tax-invoices", "ato-tax-invoices-when", "ita-commercial-invoice"],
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
      {
        question: "How do I invoice as a freelancer or 1099 contractor?",
        answer:
          "Use your own name or business name, the client's details, an invoice number, the work done with hours or a flat price, and how to pay you. Give the client your taxpayer ID on Form W-9 instead of printing it on each invoice.",
      },
      {
        question: "Can I send an invoice before the work is done?",
        answer:
          "Yes, if you agreed to it: a deposit, a stage payment or a retainer. For a price the client has not accepted yet, send an estimate or a pro forma invoice.",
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
      {
        heading: "Writing a quote the client can accept",
        body:
          "A quote holds you to the price, so spend your effort on the edges of the job. Three lines prevent most arguments:\n\n• What is included: \"walls and trim in three bedrooms, two coats\"\n\n• What is not: \"ceilings and moving furniture\"\n\n• How long the price stands, with a date\n\nGive the quote a number and a place to sign, or ask the client to reply \"accepted\" with that number. If they come back with changes, issue a new version with its own number so there is no doubt which price was agreed.",
      },
      {
        heading: "When the job changes halfway",
        body:
          "Extra work found behind a wall is where estimates turn sour. Stop, price it and get a yes in writing before you carry on. A short revised estimate that lists only the added lines and the new total is enough. The final invoice can then show the approved lines, the approved extras and the deposit already paid.",
      },
      {
        heading: "From estimate to invoice",
        body:
          "Copy the accepted lines into the {link:/templates/invoice|invoice template}, give the invoice its own number and quote the estimate number on it. For the painting job above, the invoice would show $3,217.50, take off the $804.38 deposit and ask for $2,413.12. Swap \"valid until\" for a due date.",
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
          "Use this bill for goods and services you sell with GST. A rent receipt for HRA has its own format, with the landlord's PAN and a revenue stamp, in the India part of the {link:/templates/rent-receipt|rent receipt template}. A petrol pump bill, with the nozzle, rate per litre and vehicle number, has its own fuel bill template.",
      },
      {
        heading: "Numbering bills through the year",
        body:
          "The number can have up to sixteen characters and must not repeat within the financial year, so build the year into it: 2026-27/0148 is twelve characters. Start a new series on 1 April. If you bill from two shops, give each its own letter so both can run at once without a clash.",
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
      {
        heading: "A water heater job, line by line",
        body:
          "The sample bills a water heater replacement in Tampa:\n\n• Service call: $89.00\n\n• Labor: 2.5 hours at $115.00 = $287.50\n\n• 40-gallon water heater: $649.00\n\n• Supply lines and fittings: $42.50\n\nThe amount due is $1,068.00 on Net 15 terms. Add the heater's model and serial number under the item, since the maker will ask for both if the tank fails under warranty. If you waive the service call when the customer goes ahead, keep the line and set it to 0: people like to see what they were not charged.",
      },
      {
        heading: "Emergency and after-hours calls",
        body:
          "A burst pipe at midnight costs more, and the bill is where that gets disputed. Put the after-hours rate in the line name, \"Labor, after-hours (hrs)\", with the time you arrived and left in the notes. Tell the customer the rate on the phone before you set off, and send a photo of the finished work with the invoice.",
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
      {
        question: "What if the customer pays on the spot?",
        answer:
          "Mark the invoice paid and choose the payment method. The same document becomes the receipt, so there is nothing else to write.",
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
      {
        heading: "A capacitor repair, line by line",
        body:
          "The sample is a no-cooling call in Charlotte:\n\n• Diagnostic visit: $95.00\n\n• Labor: 2 hours at $125.00 = $250.00\n\n• Dual run capacitor: $68.00\n\n• R-410A refrigerant: 2 pounds at $85.00 = $170.00\n\nThe amount due is $583.00. Someone reading this a year later can tell that the unit was low on refrigerant as well as short of a capacitor, which points to a leak worth finding.",
      },
      {
        heading: "Maintenance visits and installations",
        body:
          "A tune-up has few parts, so the value is in what you checked. List it: coil cleaned, drain cleared, temperature drop measured. If the customer has a service plan, show the normal price and the plan discount.\n\nAn installation needs more room. Give the equipment its own lines with model and serial numbers, and put labor, the permit and removal of the old unit on others. Large jobs usually start with a deposit; take it off the final invoice and show the balance.",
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
      {
        heading: "Where it sits in the paperwork",
        body:
          "Quote, pro forma invoice, commercial invoice, receipt: each step is firmer than the one before. The quote gives a price. The pro forma sets out the whole sale. The commercial invoice is the real bill and the one customs relies on. The receipt says the money arrived. A pro forma never proves payment, so when the deposit comes in, send a {link:/templates/payment-receipt|payment receipt} for it.",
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
      {
        heading: "Partial, full or for next time",
        body:
          "A credit note can do three things, and it should say which:\n\n• Lower an unpaid invoice, so the customer pays the difference\n\n• Cancel an invoice completely, line by line, when it should never have gone out\n\n• Stand as credit on the account for a future order, when the invoice is already paid\n\nNumber credit notes in their own series, such as CN-0007, so nobody mistakes one for a bill. If the invoice has not been sent yet, there is nothing to credit: just correct it.",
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
      {
        heading: "Preparing one without mistakes",
        body:
          "Work in this order. Copy last month's closing balance as the opening balance. Add every invoice, payment and credit in date order. Check that the closing balance equals the invoices still open in your books; if it does not, find out why before the customer does. Then split the balance by age.\n\nCount the age from the due date if your invoices have one, and say on the statement which date you used. When a payment names an invoice, set it against that invoice. When it does not, most businesses clear the oldest one first.",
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
      {
        heading: "Superbill, receipt or claim form",
        body:
          "A receipt shows that the patient paid. A superbill shows that too, and adds the codes an insurer needs to pay the patient back. A claim is what a provider sends to the insurer directly, usually when the practice is in network. A patient who only wants a record for an HSA can often use an itemized {link:/templates/medical-receipt|medical receipt} with no codes on it.",
      },
      {
        heading: "Telehealth visits",
        body:
          "Place of service changes when the visit was online. Code 11 means the office. Code 10 is telehealth with the patient at home, and 02 is telehealth with the patient somewhere else. Some insurers also ask for a modifier on the procedure code, so check with the plan before the first claim instead of after a rejection.",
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
    seoTitle: "Sales Receipt Template — For Shops, Markets & Sellers",
    seoDescription:
      "A sales receipt template for goods paid on the spot: items, quantity, discount, sales tax and payment. Filled market stall sample, plus used-item sales.",
    heading: "Sales Receipt Template",
    intro:
      "Use this when goods and money change hands at the same moment: a market stall, a pop-up, a small shop or a private sale. If the customer will pay later, you want an invoice instead.",
    leadAnswer:
      "A sales receipt is given when a customer pays in full at the time of the sale. It shows the seller, the date, a receipt number, each item with its quantity and price, any discount, the sales tax, the total and how it was paid. An invoice is sent before payment; a sales receipt is given after it.",
    fields: [
      { name: "Seller", description: "Business name and a way to reach you. A market seller with no shop can use an email address and a town." },
      { name: "Receipt number and date", description: "One series for all sales. The date starts your return period." },
      { name: "Items", description: "Name, quantity and unit price. Add size or color where you stock more than one." },
      { name: "Discount", description: "Shown as its own line, so the full price and the saving are both visible." },
      { name: "Sales tax", description: "The rate and the amount. You need a permit in most states before you may collect it." },
      { name: "Payment and return terms", description: "Cash, card or app, then your return rule in one short sentence." },
    ],
    howToSteps: [
      "Open the sales template and type your business name and contact details.",
      "Add one line per product, with the quantity and the price for one.",
      "Enter any discount in the discount field rather than lowering the prices.",
      "Set the tax rate for the place where the sale happens, which at a market is the market's address.",
      `Print it, or text the PDF to the buyer. If the watermark bothers you, Pro removes it from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "A market stall sale, worked out",
        body:
          "Riverside Goods sells two candles at $16.00, three bars of soap at $6.50 and one gift wrap at $3.50. The subtotal is $55.00, tax at 7% is $3.85 and the customer pays $58.85. The soap shows as 3 x $6.50, not as one line of $19.50, so a customer who returns a single bar knows what they are owed.",
      },
      {
        heading: "Sales receipt, invoice or bill of sale?",
        body:
          "Choose by when the money arrives. Paid now: a sales receipt. Paid later: an {link:/templates/invoice|invoice}, followed by a {link:/templates/payment-receipt|payment receipt}. For a car, a boat or anything else with a title, use your state's bill of sale form, because the buyer needs it to register the vehicle.",
      },
      {
        heading: "Selling a used item privately",
        body:
          "Two private people can use this template for a bike, a phone or a sofa. Put your name as the seller, describe the item closely enough to recognize it (brand, model, color, serial number) and write \"used, sold as seen\" if there is no warranty. Both sign, both keep a copy. The serial number is the most useful line on the page if the item is ever stolen or disputed.",
      },
      {
        heading: "Services sold over the counter",
        body:
          "It also suits small services that are finished before the customer leaves. A car wash might list a premium wash at $18.00, an interior vacuum at $8.00 and a tire shine at $5.00, for $31.00. Someone who drives for a living and washes the car weekly will want that split, since it goes in their vehicle costs.",
      },
    ],
    useCases: [
      "Market stalls, craft fairs and pop-up shops",
      "Small shops without a register",
      "Private sales of used goods",
      "Car washes and other pay-now services",
    ],
    faqs: [
      { question: "Is a sales receipt the same as an invoice?", answer: "No. An invoice asks for money and has a due date. A sales receipt confirms the money has been received, so it shows a payment method and no due date." },
      { question: "Do I have to charge sales tax at a craft fair?", answer: "In most states with a sales tax, yes, if what you sell is taxable, and you usually need a permit first. The rate is normally the one for the fair's location. Your state's revenue department can confirm both." },
      { question: "Can I use this for a sale made in an app?", answer: "Yes, for goods you sold and were paid for by a payment app. Put the app's name as the payment method and the buyer's name in a note." },
      { question: "Can I make a receipt for something I bought in a store?", answer: "Only as a note for yourself. For a return, a warranty or a claim you need the store's own receipt, which its customer service desk or app can often look up." },
    ],
    defaults: {
      businessName: "Riverside Goods",
      addressLine1: "78 Market Street, Stall 12",
      addressLine2: "Savannah, GA 31401",
      phone: "(912) 555-0173",
      taxLabel: "Sales Tax",
      taxRate: 7,
      footerMessage: "Returns within 14 days with this receipt.",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Handmade Candle", quantity: 2, price: 16.0 },
        { id: id(), name: "Lavender Soap Bar", quantity: 3, price: 6.5 },
        { id: id(), name: "Gift Wrap", quantity: 1, price: 3.5 },
      ],
    },
  },
  {
    slug: "itemized-receipt",
    name: "Itemized Receipt",
    shortName: "Itemized",
    icon: "📝",
    seoTitle: "Itemized Receipt Template — Every Item, Tax & Total",
    seoDescription:
      "An itemized receipt template that shows quantity, unit price, line totals and tax, with the math done for you. Good and bad item lines compared.",
    heading: "Itemized Receipt Template",
    intro:
      "An itemized receipt lets someone who was not there check what was bought. Enter each item once; the line totals, subtotal and tax are worked out for you.",
    leadAnswer:
      "An itemized receipt lists every product or service on its own line with a quantity, a unit price and a line total. Below that come the subtotal, any discount, the tax rate and amount, and the total. A card slip or a one-line receipt that shows only the amount paid is not itemized.",
    fields: [
      { name: "Description", description: "Clear to a stranger. \"Printer paper, letter, 500 sheets\" works. \"Item 4\" and a bare stock code do not." },
      { name: "Quantity and unit", description: "How many, and of what: boxes, hours, pounds or feet." },
      { name: "Unit price and line total", description: "Both. The line total should equal the two numbers before it." },
      { name: "Subtotal", description: "The line totals added up, before discount and tax." },
      { name: "Discount", description: "A line of its own, taken off before tax in most cases." },
      { name: "Tax", description: "The rate and the amount. If some items are untaxed, mark which." },
    ],
    howToSteps: [
      "Open the itemized template and enter the seller's details, the date and a receipt number.",
      "Type each item with its unit in the name, then its quantity and unit price.",
      "Tick \"Not taxed\" on exempt items so tax is charged only where it applies.",
      "Compare the line count with the goods or the order, then check the total.",
      `Download the PDF or PNG. Free files carry a watermark, and Pro removes it from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "Checking the arithmetic on the sample",
        body:
          "Three reams of paper at $5.99 are $17.97. Two packs of pens at $4.49 are $8.98. With sticky notes at $6.99 and a stapler at $9.99, the subtotal is $43.93. Tax at 8.25% is $3.62, so the total is $47.55. Anyone can repeat those steps from the paper alone, and that is the test of an itemized receipt.",
      },
      {
        heading: "Lines that work and lines that get questioned",
        body:
          "Weak: \"Materials, $210.00\". Better: \"2x4 pine stud, 8 ft, 24 at $4.25\" and \"Deck screws, 5 lb box, 3 at $36.00\". Weak: \"Dinner, $180.00\". Better: each dish and drink on its own line, because an employer who does not pay for alcohol has to be able to see it. Weak: \"Consulting\". Better: \"Consulting, Nov 3 to 7, 6 hrs at $90.00\".",
      },
      {
        heading: "When some items are taxed and others are not",
        body:
          "This is where home-made receipts usually go wrong. Tax belongs on the taxed lines only, not on the subtotal. Suppose a customer buys $30.00 of taxed goods and $20.00 of exempt goods at 8%. The tax is $2.40, not $4.00. If a sale is exempt because the buyer gave you a resale certificate, say so on the receipt, so a zero does not look like a mistake.",
      },
      {
        heading: "Why people ask for one",
        body:
          "A card slip proves that money was spent. It does not say on what. Employers, insurers and clients billed at cost all need the second part, so businesses that itemize by default save themselves the follow-up email. If you have only a card slip, ask the business for its itemized receipt; most can reprint it from the card number and date.",
      },
    ],
    useCases: [
      "Businesses whose customers claim expenses",
      "Contractors billing materials at cost",
      "Sales that mix taxed and untaxed goods",
      "Splitting one purchase between several people",
    ],
    faqs: [
      { question: "What is the difference between an itemized receipt and a credit card receipt?", answer: "A credit card receipt shows the merchant, the date and the amount charged. An itemized receipt also shows each thing that was bought, with its price." },
      { question: "Does an itemized receipt have to show tax?", answer: "If tax was charged, show the rate and the amount on a separate line. If none was charged, a line at 0% or a short note is clearer than leaving it out." },
      { question: "How do I itemize services?", answer: "Use the hours or visits as the quantity and the rate as the price, and put the dates in the description. Add materials as separate lines." },
      { question: "Can I itemize a receipt for a store that only gave me a total?", answer: "You can list the items for your own budget, but it will not be the store's receipt. Ask the store for an itemized copy if someone else has to accept it." },
    ],
    defaults: {
      businessName: "Commerce Street Stationers",
      addressLine1: "44 Commerce Street",
      addressLine2: "Dallas, TX 75201",
      phone: "(214) 555-0160",
      taxLabel: "Sales Tax",
      taxRate: 8.25,
      footerMessage: "Itemized receipt. Keep for your records.",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Printer Paper, 500 sheets", quantity: 3, price: 5.99 },
        { id: id(), name: "Ballpoint Pens, 12 ct", quantity: 2, price: 4.49 },
        { id: id(), name: "Sticky Notes, 4 pk", quantity: 1, price: 6.99 },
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
      {
        heading: "The sample order, added up",
        body:
          "Two cedar candles at $24.00 are $48.00, a linen tea towel set is $18.50 and shipping is $6.95. That is $73.45 before tax. Shipping has its own line because customers ask about it, and because some states tax it and others do not.",
      },
      {
        heading: "A subject line people can find later",
        body:
          "Your customer will search their inbox for this one day, probably for a return. Put the shop name, the word receipt and the order number in the subject, such as \"Your receipt from Fern & Wick, order 1048\". Write the total in the body as well as in the attachment, so it shows up in the search result. Never ask for a card number or a password in a receipt email: that is what scam emails do.",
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
      {
        heading: "A month of babysitting on one receipt",
        body:
          "A sitter paid by the hour can give one receipt a month, with a line for each week:\n\n• Oct 5 to 9: 12 hours at $20.00 = $240.00\n\n• Oct 12 to 16: 12 hours at $20.00 = $240.00\n\n• Oct 19 to 23: 10 hours at $20.00 = $200.00\n\n• Oct 26 to 30: 12 hours at $20.00 = $240.00\n\nThat is 46 hours and $920.00. The dates matter more than the hours: they show the care fell in the period the parent is claiming for.",
      },
      {
        heading: "Keep your Social Security number off weekly receipts",
        body:
          "A sitter does not have to print it every time. Give it once a year on Form W-10, or on a single year-end statement, and fewer copies end up in kitchen drawers. If a sitter will not share it, Publication 503 lets the parent still claim by showing they asked, so parents should keep that request in writing.",
      },
      {
        heading: "Payments that do not count",
        body:
          "Some care cannot be claimed however good the receipt is. Publication 503 leaves out payments to the parent's spouse, to their own child under 19, and to someone they claim as a dependent. The care also has to be so the parent can work or look for work. After-school care qualifies; a sitter for date night does not.",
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
    seoTitle: "Handyman Receipt Template — Labor, Materials & Job Address",
    seoDescription:
      "A handyman receipt template with job address, hours, materials, deposit and guarantee. Filled drywall repair sample you can edit for any small job.",
    heading: "Handyman Receipt Template",
    intro:
      "Small jobs are agreed on a doorstep and forgotten by the next month. This receipt fixes the address, the work, the hours and the materials on one page, for you and for the homeowner.",
    leadAnswer:
      "A handyman receipt shows your name and phone number, the customer and the job address, what was done and on which day, labor as hours times your rate or a flat price, each material with its cost, any deposit taken off, the total, how it was paid and how long you guarantee the work.",
    fields: [
      { name: "Job address", description: "Where the work was done. Landlords and property managers need it to file the cost against the right unit." },
      { name: "Work done", description: "What changed, in plain words: \"Patched and repainted 2 ft hole, hallway wall\"." },
      { name: "Labor", description: "Hours and rate, or \"flat price\" if that is what you quoted. Say if it covers two people." },
      { name: "Materials", description: "What you bought and the price you charge for it. Keep the store receipt behind your copy." },
      { name: "Trip or minimum charge", description: "If you have one, name it. Hidden in the labor, it looks like slow work." },
      { name: "Guarantee", description: "How long and what it covers, such as workmanship but not the customer's own parts." },
    ],
    howToSteps: [
      "Open the handyman template and enter the customer's name and the job address.",
      "Describe the finished work in a sentence the owner will understand next year.",
      "Add your labor, then the materials one by one, including the small ones.",
      "Take off any deposit and enter how the balance was paid.",
      `Send the PDF from your phone before you drive away. Pro gives customers a copy with no watermark, from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "The sample job",
        body:
          "Three hours of labor at $65.00 come to $195.00. Drywall, tape and compound cost $48.50 and a gallon of paint $32.00, so the job is $275.50 before tax. The sample adds 7.25% tax, $19.97, for a total of $295.47. Whether you charge tax on repairs, on materials only or not at all depends on your state, so set that before you use it.",
      },
      {
        heading: "Do you mark up materials?",
        body:
          "Many handymen do, to cover the drive to the store and the money tied up. If you do, charge one price for the material and leave it there. If you promised materials at cost, the price must match the store receipt, and it is a good idea to attach a photo of it. What causes trouble is saying \"at cost\" and charging more.",
      },
      {
        heading: "License limits: a California example",
        body:
          "Many states let you do small jobs without a contractor license, up to a limit. In California, {cite:ca-cslb-license|the state license board} says a job needs a licensed contractor when labor and materials together reach $1,000, when a building permit is required, or when you use helpers. Splitting one bigger job into several receipts to stay below the limit is not allowed. If you are unlicensed, do not write \"licensed\" anywhere on the receipt.",
      },
      {
        heading: "Working for landlords",
        body:
          "A landlord often pays from an office and never sees the job. Put the unit number in the address, use one receipt per unit, and add the tenant's report and the date you finished. If you visit six units in a day, six short receipts are more useful to them than a long one.",
      },
    ],
    useCases: [
      "Independent handymen paid on the day",
      "Repairs in rental units, one receipt per unit",
      "Homeowners filing home improvement costs",
      "Odd jobs: assembly, mounting, gutter cleaning",
    ],
    faqs: [
      { question: "Should a handyman give a receipt or an invoice?", answer: "If you are paid on the spot, a receipt. If the customer pays later, send an invoice first and a receipt when the money arrives." },
      { question: "How do I receipt a job done over several days?", answer: "Use one labor line per day with its date and hours. Take a deposit or a part payment on its own receipt, and subtract it on the last one." },
      { question: "Do I need the customer's signature?", answer: "It is not required for a receipt, but a signature under the words \"work completed\" is helpful if they pay in cash or raise a problem later." },
      { question: "What if the customer supplied the parts?", answer: "List them at $0.00 as \"customer supplied\". It shows you fitted them and that your guarantee covers the work, not the part." },
    ],
    sources: ["ca-cslb-license"],
    defaults: {
      businessName: "Reliable Home Repairs",
      addressLine1: "Sam Whitfield, Handyman",
      addressLine2: "Charlotte, NC 28202",
      phone: "(704) 555-0166",
      taxLabel: "Sales Tax",
      taxRate: 7.25,
      footerMessage: "Workmanship guaranteed for 90 days.",
      paperStyle: "modern",
      sections: [
        {
          title: "Job",
          rows: [
            { label: "Customer", value: "L. Bennett" },
            { label: "Address", value: "2210 Selwyn Ave, Unit 3" },
            { label: "Work done", value: "Patched and painted hallway wall" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Labor (hrs)", quantity: 3, price: 65.0 },
        { id: id(), name: "Drywall, Tape & Compound", quantity: 1, price: 48.5 },
        { id: id(), name: "Interior Paint (gal)", quantity: 1, price: 32.0 },
      ],
    },
  },
  {
    slug: "tutoring-receipt",
    name: "Tutoring Receipt",
    shortName: "Tutoring",
    icon: "📚",
    seoTitle: "Tutoring Receipt Template — Student, Sessions & Rate",
    seoDescription:
      "A tutoring receipt template with student, subject, session dates, hours and rate. Includes lesson packages and what parents can and cannot claim.",
    heading: "Tutoring Receipt Template",
    intro:
      "Parents pay for tutoring weekly and look for the paperwork once a year. One receipt a month, with the student's name and every session date on it, saves both of you the search.",
    leadAnswer:
      "A tutoring receipt shows the tutor's name and contact details, the student's name, the subject, the date and length of each session, the rate, the total, and how and when it was paid. If the family bought a package, it also shows how many sessions have been used and how many are left.",
    fields: [
      { name: "Tutor", description: "Your name or business name, email and phone. Add a tax number only when a parent needs it for a form." },
      { name: "Student and parent", description: "The student who was taught and the adult who paid. They are often different people." },
      { name: "Subject and level", description: "\"Algebra II\" or \"SAT prep\", one line for each if you teach more than one." },
      { name: "Session dates and length", description: "Every date, with the minutes or hours. This is what a parent checks." },
      { name: "Rate", description: "Per hour or per session, times the number of them." },
      { name: "Package balance", description: "Sessions bought, used and left." },
    ],
    howToSteps: [
      "At the end of the month, open the tutoring template and enter the student and the parent.",
      "Put the session dates in the lesson block, copied from your calendar.",
      "Add one line per subject, with the hours as the quantity and your rate as the price.",
      "Add books or practice tests as separate lines and enter the payment method.",
      `Email the PDF to the parent. A version with no watermark needs Pro, from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "One month on one page",
        body:
          "In the sample, a student had four hours of algebra at $45.00 and two hours of SAT prep at $60.00. That is $180.00 plus $120.00, or $300.00. The six dates are printed above the lines. If the parent remembers five lessons, you can both look at the dates instead of guessing.",
      },
      {
        heading: "Can parents claim tutoring on their taxes?",
        body:
          "Usually not. The child and dependent care credit is for care, and {cite:irs-pub-503|IRS Publication 503} says plainly that summer school and tutoring programs are not care, even when the parent is at work during the lesson. Do not promise families otherwise.\n\n" +
          "There are narrower cases, such as teaching a doctor recommends for a child with a learning disability, which a parent should take to a tax professional. For those, a receipt with the dates, the subject and your details is the starting point.",
      },
      {
        heading: "Selling lesson packages",
        body:
          "Give a receipt on the day the package is sold: \"10 x 60-min math lessons\", the price, and the date they expire. After that, use a monthly statement at $0.00 with the balance: \"Used 3 of 10\". Decide in advance what happens if a family stops halfway, and print that rule on the first receipt.",
      },
      {
        heading: "Your side of the paper",
        body:
          "Money you earn from tutoring is taxable income, including what arrives by payment app or in cash. A numbered receipt for every payment gives you the year's total by adding up one folder. Record what you spend on books, software and travel too, since those are usually business costs.",
      },
    ],
    useCases: [
      "Private tutors billing families monthly",
      "Test prep courses and lesson packages",
      "Music, language and coding teachers",
      "Tutoring centers with several students",
    ],
    faqs: [
      { question: "Should I put my Social Security number on a tutoring receipt?", answer: "No. If a parent needs a tax number, get a free Employer Identification Number from the IRS and use that instead." },
      { question: "How do I write a receipt for two children?", answer: "Start each line with the child's first name, or make one receipt per child if the parents split the cost." },
      { question: "How do I show a missed lesson?", answer: "If you charge for it, add a line such as \"Late cancellation, Nov 12\" with the fee. If you do not, leave the date off so the hours match." },
      { question: "Do I need to charge sales tax on tutoring?", answer: "In most states private tutoring is not taxed, so the template starts at 0%. Books and materials you sell can be different." },
    ],
    sources: ["irs-pub-503"],
    defaults: {
      businessName: "Bright Minds Tutoring",
      addressLine1: "S. Patel, Private Tutor",
      addressLine2: "Boston, MA 02116",
      phone: "(617) 555-0190",
      taxLabel: "Tax",
      taxRate: 0,
      footerMessage: "Next lesson: Tuesday, 4:30 PM.",
      paymentMethod: "Mobile Payment",
      paperStyle: "minimal",
      sections: [
        {
          title: "Lessons in November",
          rows: [
            { label: "Student", value: "Maya R." },
            { label: "Paid by", value: "Elena R. (parent)" },
            { label: "Algebra II", value: "Nov 3, 10, 17, 24 (1 hr each)" },
            { label: "SAT prep", value: "Nov 7, 21 (1 hr each)" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Algebra II Tutoring (hrs)", quantity: 4, price: 45.0 },
        { id: id(), name: "SAT Prep (hrs)", quantity: 2, price: 60.0 },
      ],
    },
  },
  {
    slug: "cleaning-service-receipt",
    name: "Cleaning Service Receipt",
    shortName: "Cleaning",
    icon: "🧹",
    seoTitle: "Cleaning Service Receipt Template — House & Office",
    seoDescription:
      "A house cleaning receipt template with rooms, visits, extras and supplies. Also covers office cleaning and dry cleaning tickets, with filled examples.",
    heading: "Cleaning Service Receipt Template",
    intro:
      "For house cleaners, small cleaning companies and laundries. It records the address, the visit date and what was cleaned, so a client who was at work can see what they paid for.",
    leadAnswer:
      "A cleaning service receipt shows the cleaner's name and phone number, the client and the address cleaned, the date of each visit, the type of clean, extras such as windows or the oven on their own lines, the total and the payment method. For regular clients, one receipt a month can cover every visit if each date is listed.",
    fields: [
      { name: "Address cleaned", description: "It may differ from the billing address, for example with a rental or an office." },
      { name: "Visit date", description: "Each visit, not only the date of payment." },
      { name: "Type of clean", description: "Standard, deep, move-out or after building work. They take different times and have different prices." },
      { name: "Extras", description: "Inside windows, oven, fridge, laundry. Priced and listed one by one." },
      { name: "Hours or flat price", description: "Use whichever you quoted. For hours, include how many people came." },
      { name: "Supplies", description: "A line only if you charge for them. Otherwise write \"supplies included\"." },
    ],
    howToSteps: [
      "Open the cleaning template and add your name, phone and insurance line.",
      "Enter the client and the address that was cleaned.",
      "Add the clean as a flat price, or set the quantity to hours or visits.",
      "Add extras as separate lines, then the payment method.",
      `Leave a printed copy or send the PDF. Pro, from ${PRO_TERMS}, prints without a watermark.`,
    ],
    guidance: [
      {
        heading: "The sample clean",
        body:
          "A standard clean of a two-bedroom home is $120.00 and the inside of the windows is $35.00, so the client pays $155.00. There is no tax line, because the sample is a home in Florida. The rooms are listed above the prices, which answers the question \"did you do the guest bathroom?\" before it is asked.",
      },
      {
        heading: "Homes and offices can be taxed differently",
        body:
          "Florida shows why the type of building matters. Under {cite:fl-cleaning-rule|the state's cleaning services rule}, cleaning inside a nonresidential building, such as an office, is taxable, while cleaning a home is not. A cleaner there with both kinds of client needs tax on one receipt and none on the other. Your state may treat both the same, so check once and save a version for each.",
      },
      {
        heading: "Regular clients: weekly or monthly?",
        body:
          "If a client pays at each visit, give a receipt at each visit. If they pay monthly, make one receipt with a line per date: \"Standard clean, Nov 5\", \"Standard clean, Nov 12\" and so on. A line that only says \"4 cleans\" cannot show that one was skipped for a holiday.",
      },
      {
        heading: "Dry cleaning and laundry tickets",
        body:
          "A dry cleaner's paper does two jobs: it is a claim ticket at drop-off and a receipt at pickup. List garments by type and service, with any stain or damage you noticed. Five laundered shirts at $3.50, a two-piece suit at $18.00 and a hem at $12.00 come to $47.50. Add the ready-by date and a ticket number, and write \"paid\" with the date when the clothes are collected.",
      },
    ],
    useCases: [
      "Independent house cleaners",
      "Office and shop cleaning contracts",
      "Move-out cleans that a tenant shows a landlord",
      "Dry cleaning and alteration tickets",
    ],
    faqs: [
      { question: "What should a move-out cleaning receipt say?", answer: "The full address with the unit, the date, the words \"move-out clean\" and a list of what was cleaned, including the oven, fridge and carpets. A tenant can then show the landlord exactly what was done." },
      { question: "How do I receipt a client who pays through an app?", answer: "Choose Mobile Payment and add the app's name and the payment date in a note. The app shows money moving, and your receipt says what it was for." },
      { question: "Do I list my helpers?", answer: "Names are not needed. If you bill by the hour, show the number of people, such as \"2 cleaners x 3 hrs\", so the hours make sense." },
      { question: "Should I add a cancellation fee to a receipt?", answer: "Only when it was charged. Give it its own line with the date of the missed visit." },
    ],
    sources: ["fl-cleaning-rule"],
    defaults: {
      businessName: "Spotless Home Cleaning",
      addressLine1: "Insured Cleaning Service",
      addressLine2: "Tampa, FL 33602",
      phone: "(813) 555-0155",
      taxLabel: "Sales Tax",
      taxRate: 0,
      footerMessage: "Something missed? Call within 24 hours.",
      paymentMethod: "Mobile Payment",
      paperStyle: "modern",
      sections: [
        {
          title: "Visit",
          rows: [
            { label: "Client", value: "K. Osei" },
            { label: "Address", value: "915 Bayshore Ct, Apt 6" },
            { label: "Rooms", value: "2 bed, 2 bath, kitchen, living" },
            { label: "Supplies", value: "Included" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Standard Home Clean", quantity: 1, price: 120.0 },
        { id: id(), name: "Inside Windows", quantity: 1, price: 35.0 },
      ],
    },
  },
  {
    slug: "fast-food-receipt",
    name: "Fast Food Receipt",
    shortName: "Fast Food",
    icon: "🍔",
    seoTitle: "Fast Food Receipt Template with a Large Order Number",
    seoDescription:
      "A fast food receipt template with a big order number, combos, changes like \"no onion\", tax and payment. For food trucks, takeaways and counters.",
    heading: "Fast Food Receipt Template",
    intro:
      "A counter receipt is built around the order number. This one prints it large, keeps combos on one line and puts changes under the item, so the kitchen and the customer read the same thing.",
    leadAnswer:
      "A fast food receipt has a large order number, the date and time, whether the order is dine-in, takeaway or drive-thru, each item or combo with its size and changes, the subtotal, the tax, the total and the payment method. The order number is for calling the food and usually restarts each day.",
    fields: [
      { name: "Order number", description: "Printed large. This is what gets called, so keep it to two or three digits." },
      { name: "Order type", description: "Dine-in, takeaway, delivery or drive-thru. It tells the counter how to pack it." },
      { name: "Combos", description: "One line at the combo price, with the side and drink listed below it." },
      { name: "Changes", description: "\"No onion\" or \"extra cheese +$0.80\", printed under the item they belong to." },
      { name: "Sizes", description: "In the item name: Fries (L). It is the detail that is most often wrong in the bag." },
      { name: "Receipt number", description: "Separate from the order number. It never repeats, so it is the one for your books." },
    ],
    howToSteps: [
      "Open the fast food template and enter your truck or counter's name and today's location.",
      "Change the large order number, and write dine-in or to go in the Cashier line.",
      "Add combos and single items, with changes under the item.",
      "Set the prepared-food tax rate for the place you are selling.",
      `Show the number on the phone screen or print it. Printing without a watermark needs Pro, from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "Order 47, line by line",
        body:
          "The sample order is a double cheeseburger combo at $8.99 with no onion, ten nuggets at $5.49, a large fries at $3.29 and two large drinks at $2.49. That is $22.75. Tax at 7.5% adds $1.71 and the total is $24.46. The \"no onion\" is printed under the burger. Written anywhere else on the receipt, it would be missed.",
      },
      {
        heading: "Order numbers and receipt numbers do different jobs",
        body:
          "Restart the order number every day or every shift, so staff call \"47\" and not \"20,847\". Give the receipt itself a second number that only goes up. Without it, two receipts marked 47 from different days look the same when you add up the week.",
      },
      {
        heading: "How combos should print",
        body:
          "Two value baskets at $9.29 are one line with a quantity of 2, because each basket already includes a side and a drink. A dessert bought with them is a separate line. If a customer upgrades the drink, show the upgrade as an add-on with its own price. When part of a combo has to be refunded, that detail shows what the customer paid for it.",
      },
      {
        heading: "A food truck order that several people share",
        body:
          "Three al pastor tacos at $3.50, a carne asada quesadilla at $9.00 and two large horchatas at $3.00 come to $25.50. With quantities on the lines, friends can settle up from the receipt: two tacos and a drink cost one person $10.00. Cash orders should show the amount handed over and the change, because a line forms while you argue about a twenty.",
      },
    ],
    useCases: [
      "Food trucks and market stalls",
      "Takeaway counters without a till printer",
      "School, church and sports club food stands",
      "Test orders for a menu or kitchen app",
    ],
    faqs: [
      { question: "How do I add an order number to the receipt?", answer: "The template already has a large number near the end of the receipt. Click it and type yours. The receipt number is a separate field, with the date and time." },
      { question: "How do I show \"no pickles\" or extra cheese?", answer: "Open the item and add a change. Free changes print as text under the item, and paid ones add their price to the line." },
      { question: "Is takeaway food taxed?", answer: "In many states hot prepared food is taxed even when it is taken away, and some places add a local meals tax. Use the rate for the place you are parked." },
      { question: "I lost a receipt from a burger chain. Can I use this?", answer: "Not for a claim or a refund. Look in the chain's app, which keeps past orders, or ask the restaurant with the card digits and time. This template is for your own counter or your own notes." },
    ],
    defaults: {
      businessName: "Burger Junction",
      addressLine1: "880 Drive-Thru Lane",
      addressLine2: "Columbus, OH 43004",
      phone: "(614) 555-0193",
      taxLabel: "Sales Tax",
      taxRate: 7.5,
      cashier: "Counter 2, to go",
      orderNumber: "47",
      footerMessage: "Wrong order? Show us this receipt.",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Double Cheeseburger Combo", quantity: 1, price: 8.99, modifiers: ["No onion", "Medium fries, cola"] },
        { id: id(), name: "Chicken Nuggets, 10 pc", quantity: 1, price: 5.49 },
        { id: id(), name: "Fries (L)", quantity: 1, price: 3.29 },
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
    icon: "🔩",
    seoTitle: "Hardware Store Receipt Template — Lumber, Tools & Paint",
    seoDescription:
      "A hardware store receipt template with SKUs, lumber by the piece or board foot, job name and tax. Filled sample for supply counters and contractors.",
    heading: "Hardware Store Receipt Template",
    intro:
      "Hardware counters sell by the piece, the pound, the foot and the box, often on one ticket. This template prints the unit next to every quantity and has room for a job name, which contractors ask for.",
    leadAnswer:
      "A hardware store receipt lists each item with its size or stock number, the quantity and its unit (each, box, pound, foot or board foot), the unit price and the line total, followed by tax and payment. For trade customers it also carries the job name or purchase order, so the cost can be booked to the right project.",
    fields: [
      { name: "Item and size", description: "\"Deck screw #8 x 2-1/2 in\" can be bought again. \"Screws\" cannot." },
      { name: "Stock number", description: "Your SKU, so a return is matched to the shelf without a search." },
      { name: "Unit", description: "Each, box, lb, ft or bf. A quantity with no unit is the usual cause of a wrong charge." },
      { name: "Job name or PO", description: "What the contractor calls the project. It lets them sort a month of tickets." },
      { name: "Trade discount", description: "The percentage or amount off, on its own line." },
      { name: "Returns", description: "Your time limit, and what cannot come back, such as cut lumber and tinted paint." },
    ],
    howToSteps: [
      "Open the hardware template and enter the store name, address and return policy.",
      "Add each item with its size, and put the unit in the unit field.",
      "Enter the customer's job name or purchase order number.",
      "Apply any trade discount and set the local tax rate.",
      `Print it for the counter or email it to the office. Pro, from ${PRO_TERMS}, removes the watermark on both.`,
    ],
    guidance: [
      {
        heading: "The sample ticket",
        body:
          "A drill kit at $99.00, eight 8 ft 2x4s at $3.78, two gallons of paint at $29.98 and a pound of drywall screws at $8.47 come to $197.67. Tax at 8% is $15.81, for a total of $213.48. The job name \"Unit 4 remodel\" is printed at the top, so the buyer's office knows where to book it.",
      },
      {
        heading: "Selling lumber by the board foot",
        body:
          "Framing lumber is usually priced per piece and hardwood by the board foot. To get board feet, multiply thickness by width in inches by length in feet, then divide by 12. A 2 x 4 that is 8 ft long is 2 x 4 x 8 / 12, or 5.33 board feet. A hardwood board 1 in thick, 8 in wide and 9 ft long is 6 board feet, so at $7.50 a board foot it costs $45.00. Put 6 in the quantity, bf in the unit and $7.50 as the price.",
      },
      {
        heading: "Contractors: billing the materials on",
        body:
          "A contractor can use this layout to show a client what went into a job. Keep it honest about what it is: your materials list, on your letterhead, with the store's own receipts attached. If you mark materials up, use your price and do not call it the store price. For the labor side, the {link:/templates/handyman-receipt|handyman receipt} fits better.",
      },
      {
        heading: "Tax-exempt and resale purchases",
        body:
          "Some buyers do not pay sales tax: a business buying to resell, a school or a farm, depending on the state. Keep their certificate on file, untick tax on the sale and print the reason, for example \"Resale certificate on file\". Without the note, a ticket with no tax looks like an error in your next audit.",
      },
    ],
    useCases: [
      "Independent hardware stores and lumber yards",
      "Supply counters selling on account",
      "Contractors listing job materials for a client",
      "Staff training with sample tickets",
    ],
    faqs: [
      { question: "Can I sell by weight or length?", answer: "Yes. Enter the pounds or feet as the quantity, including decimals, and the price per unit. The line total is worked out for you." },
      { question: "How do I put a job name on the receipt?", answer: "Use the job block at the top of the template. Rename its rows to suit you, for example PO number, site or crew." },
      { question: "How do I receipt a tool rental?", answer: "Use one line for the days and one for the deposit note. For a machine with hours or fuel to record, the car rental template already has those rows." },
      { question: "Can a contractor use this to return items to a store?", answer: "No. The store needs its own receipt, or it can often find the purchase from the card or the account used." },
    ],
    defaults: {
      businessName: "Cornerstone Hardware",
      addressLine1: "78 Builders Way",
      addressLine2: "Denver, CO 80216",
      phone: "(303) 555-0188",
      taxLabel: "Sales Tax",
      taxRate: 8,
      register: "Pro Counter",
      footerMessage: "Returns within 90 days. No returns on cut lumber or tinted paint.",
      paperStyle: "thermal",
      sections: [
        {
          title: "Job",
          rows: [
            { label: "Customer", value: "Hale Contracting" },
            { label: "Job name", value: "Unit 4 remodel" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Cordless Drill Kit", quantity: 1, price: 99.0, sku: "204418" },
        { id: id(), name: "2x4 Lumber, 8 ft", quantity: 8, price: 3.78, sku: "161640" },
        { id: id(), name: "Interior Paint (gal)", quantity: 2, price: 29.98, sku: "330172" },
        { id: id(), name: "Drywall Screws, 1 lb", quantity: 1, price: 8.47, sku: "118025" },
      ],
    },
  },
  {
    slug: "pet-store-receipt",
    name: "Pet Store Receipt",
    shortName: "Pet Store",
    icon: "🐾",
    seoTitle: "Pet Store Receipt Template — Food, Supplies & Grooming",
    seoDescription:
      "A pet store receipt template for food, litter, toys, grooming and boarding, with the pet's name and bag sizes. Filled sample for shops and groomers.",
    heading: "Pet Store Receipt Template",
    intro:
      "Pet shops sell products and services on the same ticket: a bag of food, a toy and a nail trim. This template keeps both and adds the pet's name, which groomers and boarding clients look for.",
    leadAnswer:
      "A pet store receipt lists products such as food and litter with their brand and size, services such as grooming or a nail trim, the pet's name when a service was done, the tax, the total and the payment method. For boarding it also shows the drop-off and pickup dates and the number of nights.",
    fields: [
      { name: "Product, brand and size", description: "\"Dry dog food, chicken, 30 lb\". The size and recipe matter if there is a recall or a return." },
      { name: "Pet's name and type", description: "For services. A family with three dogs needs to know which one was groomed." },
      { name: "Services", description: "Bath, haircut, nail trim, with the groomer's name in the Cashier field." },
      { name: "Boarding dates", description: "Drop-off, pickup and nights, with any extras such as walks or medicine." },
      { name: "Autoship or loyalty discount", description: "A separate line, so the shelf price stays visible." },
      { name: "Return policy", description: "Opened food, live animals and worn items often have their own rules. Print them." },
    ],
    howToSteps: [
      "Open the pet store template and put in your shop's details.",
      "Add products with their brand and size, then services with the pet's name.",
      "Set your tax rate and untick tax on anything your state exempts.",
      "Write the return rule for food and live animals in the footer.",
      `Print or send the receipt. The free version is watermarked, and Pro from ${PRO_TERMS} is clean.`,
    ],
    guidance: [
      {
        heading: "The sample sale",
        body:
          "A 30 lb bag of dog food at $54.99, a 20 lb box of litter at $16.99, two chew toys at $7.99 and a nail trim for Biscuit at $12.00 come to $99.96. Tax at 8.25% is $8.25 and the total is $108.21. The sample taxes every line. If your state does not tax grooming, tick \"Not taxed\" on the nail trim.",
      },
      {
        heading: "Grooming and boarding receipts",
        body:
          "For a groom, write the pet's name, the breed or size that set the price, and anything you noticed, such as a hot spot or a torn nail. Owners forget what they were told at the door. For boarding, use the nights as the quantity: \"Boarding, medium dog, 4 nights\" at $38.00 is $152.00. If you charge a holiday rate, put those nights on a line of their own.",
      },
      {
        heading: "Selling an animal",
        body:
          "A receipt for a live animal should describe it well enough to identify: species, breed or type, sex, color, date of birth if known, and a microchip or ring number. Many states set rules for pet sellers, such as health papers or a return period, and these go beyond a receipt. Check them, hand over the papers with the receipt, and list what you gave.",
      },
      {
        heading: "Food recalls and batch numbers",
        body:
          "When a pet food is recalled, the notice names a product, a size and a lot code. If the receipt already shows the product and size, you can work out who to call. Shops that sell by subscription or loose from a bin should also note the lot code. It takes a few seconds and it is the only way to trace food once the bag is gone.",
      },
    ],
    useCases: [
      "Independent pet shops and feed stores",
      "Groomers and mobile grooming vans",
      "Boarding kennels and dog sitters",
      "Tracking what a pet costs in a year",
    ],
    faqs: [
      { question: "Can one receipt cover products and grooming?", answer: "Yes. Add both as lines. Put the pet's name on the grooming line so the two are easy to tell apart." },
      { question: "Is pet food taxed?", answer: "In most states with a sales tax, pet food is taxed even though groceries for people may not be. Check your state's list before you mark it exempt." },
      { question: "Which template should a vet use?", answer: "The veterinary receipt template. It has lines for the exam, vaccines, lab work and medicine, which is what a pet insurer looks for." },
      { question: "How do I receipt dog walking or pet sitting?", answer: "Use the visits as the quantity, list the dates, and add the pet's name and the address. A monthly receipt works well for regular walks." },
    ],
    defaults: {
      businessName: "Happy Tails Pet Supply",
      addressLine1: "330 Paw Print Plaza",
      addressLine2: "Austin, TX 78745",
      phone: "(512) 555-0173",
      taxLabel: "Sales Tax",
      taxRate: 8.25,
      footerMessage: "Unopened food can be returned within 30 days.",
      paperStyle: "thermal",
      items: [
        { id: id(), name: "Dry Dog Food, 30 lb", quantity: 1, price: 54.99 },
        { id: id(), name: "Cat Litter, 20 lb", quantity: 1, price: 16.99 },
        { id: id(), name: "Chew Toy", quantity: 2, price: 7.99 },
        { id: id(), name: "Nail Trim (Biscuit)", quantity: 1, price: 12.0 },
      ],
    },
  },
  {
    slug: "liquor-store-receipt",
    name: "Liquor Store Receipt",
    shortName: "Liquor Store",
    icon: "🍾",
    seoTitle: "Liquor Store Receipt Template — Wine, Beer & Spirits",
    seoDescription:
      "Make a liquor store receipt with bottle sizes, packs, case discounts, container deposits and tax. Filled wine shop sample you can edit.",
    heading: "Liquor Store Receipt Template",
    intro:
      "A receipt for wine shops, beer stores and spirits counters. Each line carries the bottle size, packs count as packs, and deposits and case discounts have a place of their own.",
    leadAnswer:
      "A liquor store receipt lists each bottle or pack by name and size, such as Bourbon 750ml or IPA 6-pack, with the quantity and price, then any case discount, container deposit and sales tax. Many shops also print an age reminder and the cashier's number, since alcohol sales are checked at the till.",
    fields: [
      { name: "Product and size", description: "The size belongs in the name. A 750ml, a 1L and a 1.75L of the same bourbon are three different prices." },
      { name: "Pack count", description: "Count packs, not cans. A quantity of 2 beside \"IPA 6-pack\" is twelve cans." },
      { name: "Vintage", description: "For wine, the year tells two bottles with the same label apart." },
      { name: "Case or mixed-six discount", description: "A negative line, so the customer sees what the deal saved." },
      { name: "Container deposit", description: "Charged in states with a bottle bill. It is refundable, so it is kept out of the item price." },
      { name: "Sales tax", description: "One rate for the sale in the template. Some states and cities set a separate rate for alcohol." },
    ],
    howToSteps: [
      "Open the liquor store template and enter your shop's name and address.",
      "Add each product with its size. Use the quantity for bottles or packs.",
      "Enter a case discount as a line with a minus price, such as -11.40.",
      "In a deposit state, add a deposit line with the number of containers as its quantity, and tick \"Not taxed\" if your state leaves deposits untaxed.",
      `Set the tax rate for your city, then print or save it. The free download is watermarked; Pro, from ${PRO_TERMS}, is not.`,
    ],
    guidance: [
      {
        heading: "Reading the sample receipt",
        body:
          "Two bottles of Cabernet Sauvignon at $18.99 make $37.98. With a six-pack of IPA at $11.99 and a 750ml bourbon at $34.99, the subtotal is $84.96. Tax at 10.25% adds $8.71 and the total is $93.67. Every line shows a size, so the receipt can be checked against the bag.",
      },
      {
        heading: "Buying for a party and splitting the cost",
        body:
          "A host's receipt for a birthday might show two 750ml Cabernets at $16.99, two IPA six-packs at $12.49 and a bourbon at $34.99, or $93.95 before tax. Between five people that is $18.79 each. If only three of them drank the bourbon, split that line among the three and the other two lines among everyone. You can only do that when the receipt is itemized.",
      },
      {
        heading: "Bottle deposits, using Iowa as the example",
        body:
          "Some states add a refundable deposit to drink containers. {cite:iowa-bottle-deposit|Iowa's bottle deposit law} covers carbonated and alcoholic drinks at five cents each, returned when the empties come back. Two six-packs there would carry a line of 12 containers at $0.05, or $0.60. The states that do this set their own amounts and lists of drinks, so use your state's figures.",
      },
      {
        heading: "Cases, mixed sixes and returns",
        body:
          "A case of wine is twelve bottles. List the bottles at full price and put the case discount below them, because a customer who brings one back is owed the discounted price. Say 12 bottles at $9.50 come to $114.00 and the shop takes off 10%: a line of -$11.40 leaves $102.60, or $8.55 a bottle. Print your return rule in the footer, since many states limit returns of alcohol.",
      },
    ],
    useCases: [
      "Wine shops, beer stores and spirits counters",
      "Tasting rooms and breweries selling bottles to go",
      "Party and event purchases shared by a group",
      "Stock bought in for a bar, for the bar's books",
    ],
    faqs: [
      { question: "Why do some receipts tax alcohol at a different rate?", answer: "Some states and cities set a special rate for alcohol on top of, or in place of, the normal sales tax. If you sell other goods too, add a second tax line in the editor so each rate shows." },
      { question: "Is federal excise tax shown on a store receipt?", answer: "Usually not. It is paid by the producer or importer and is already inside the shelf price, so a store receipt normally shows only sales tax." },
      { question: "How do I list a mixed six-pack?", answer: "Either one line named \"Mixed 6-pack\" at the pack price, or six lines and a discount line. The second takes longer but helps your stock count." },
      { question: "Should the receipt show the customer's age or ID?", answer: "Do not print a date of birth or ID number. A short line such as \"ID checked\" is enough for the shop's own record." },
    ],
    sources: ["iowa-bottle-deposit"],
    defaults: {
      businessName: "Vine & Barrel Wine & Spirits",
      addressLine1: "412 Cellar Street",
      addressLine2: "Chicago, IL 60614",
      phone: "(312) 555-0150",
      taxLabel: "Sales Tax",
      taxRate: 10.25,
      cashier: "Cashier 04",
      footerMessage: "Must be 21 or older. Please enjoy responsibly.",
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
    seoTitle: "Car Rental Receipt Template — Daily Rate, Fuel & Mileage",
    seoDescription:
      "A car rental receipt template with days, odometer out and in, fuel level, damage waiver and tax. Filled sample for small rental fleets.",
    heading: "Car Rental Receipt Template",
    intro:
      "Made for a small rental fleet that has to close out a car at the counter: rental days, the odometer and fuel at pickup and return, optional cover, and the tax. Renters can use the same layout to log what a trip cost.",
    leadAnswer:
      "A car rental receipt identifies the renter, the agreement number and the car, then shows the pickup and return times, the odometer and fuel level at each end, the daily rate times the days, any optional cover, fuel or mileage charges, the tax and the total. The security deposit is listed separately because it is not part of the price.",
    fields: [
      { name: "Agreement number and renter", description: "The contract number links the receipt to the signed rental agreement." },
      { name: "Vehicle", description: "Make, model and plate, plus your fleet number if you use one." },
      { name: "Out and in", description: "Date and time the car left and came back. Most price disputes are about an extra day." },
      { name: "Odometer and fuel", description: "The reading and the tank level at both ends. They support any mileage or refueling charge." },
      { name: "Rate and days", description: "The number of days times the daily rate, or weeks and days on longer rentals." },
      { name: "Optional cover", description: "A collision damage waiver or liability cover the renter accepted, charged by the day." },
      { name: "Deposit", description: "What was held on the card and what was released. Keep it in the notes, not in the total." },
    ],
    howToSteps: [
      "Open the car rental template when the car comes back and enter the agreement number.",
      "Fill in the return time, the odometer and the fuel gauge while you are standing at the car.",
      "Set the quantity to the billed days for the car, and again for the cover if it was taken.",
      "Add fuel, extra miles, tolls or cleaning as separate lines with the reason in the name.",
      `Set your local rental tax and send the PDF. For receipts with no watermark on them, Pro starts from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "Closing out the sample rental",
        body:
          "The SUV went out for four days at $62.00, which is $248.00. The renter took the damage waiver at $19.99 a day, or $79.96, and prepaid a tank of fuel for $48.00. That makes $375.96 before tax. At 11.5% the tax is $43.24 and the total is $419.20. The car covered 412 miles, and because the rate includes unlimited miles, no mileage line appears.",
      },
      {
        heading: "Days, half days and late returns",
        body:
          "Many rental companies bill in 24-hour periods from the pickup time, not by calendar day. A car taken at 10 AM on Monday and returned at 9 AM on Friday is four days. State your grace period in the agreement and, if a late charge applies, name it: \"Late return, 3 hrs at $12.00\". A bare extra day on the bill is what makes people call their bank.",
      },
      {
        heading: "Mileage and fuel charges people accept",
        body:
          "Show the working in the line itself. For a plan with 150 miles a day over four days, a car that did 700 miles went 100 over, so the line reads \"Extra miles, 100 at $0.25\" and comes to $25.00. For fuel, write what was missing: \"Refuel, 1/4 tank, 4 gal at $5.50\". Both can be checked against the readings at the top of the receipt.",
      },
      {
        heading: "The deposit is not income",
        body:
          "A hold on a card is money you may give back, so it should never raise the total. Put it in the notes: \"$250.00 deposit released on return\". If you keep part of it for damage, add that amount as a line, say what it repaired, and note the balance you released.",
      },
    ],
    useCases: [
      "Small car, van and scooter rental fleets",
      "Private car sharing between a car owner and a renter",
      "Equipment and trailer rental by the day",
      "Logging the full cost of a road trip",
    ],
    faqs: [
      { question: "What is the difference between a rental agreement and a rental receipt?", answer: "The agreement is signed before the car leaves and sets the terms. The receipt is made when the car comes back and shows the final charges." },
      { question: "How do I bill a weekly rate?", answer: "Use one line for the week and another for the extra days, such as 1 week at $310.00 and 2 days at $62.00." },
      { question: "Can I use this for trailers or equipment?", answer: "Yes. Swap the odometer for an hour meter or remove the row, and use the serial number in place of the plate." },
      { question: "I rented from a big company and need the receipt. Can I make it here?", answer: "Get it from them. Rental companies let you look up a past rental on their website with the agreement number and your last name. A copy made here is only for your own notes." },
    ],
    defaults: {
      businessName: "FreedomDrive Car Rental",
      addressLine1: "1 Airport Terminal Blvd",
      addressLine2: "Orlando, FL 32827",
      phone: "(407) 555-0128",
      taxLabel: "Rental Tax",
      taxRate: 11.5,
      footerMessage: "$250.00 deposit released on return.",
      paymentMethod: "Credit Card",
      paperStyle: "modern",
      sections: [
        {
          title: "Rental",
          rows: [
            { label: "Agreement", value: "RA-20418" },
            { label: "Renter", value: "P. Nguyen" },
            { label: "Vehicle", value: "Midsize SUV, plate QRT-482" },
            { label: "Out / in", value: "Mon 10:05 AM / Fri 9:20 AM" },
            { label: "Odometer", value: "18,240 / 18,652 (412 mi)" },
            { label: "Fuel", value: "Full / 1/4" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Midsize SUV (days)", quantity: 4, price: 62.0 },
        { id: id(), name: "Damage Waiver (days)", quantity: 4, price: 19.99 },
        { id: id(), name: "Prepaid Fuel", quantity: 1, price: 48.0 },
      ],
    },
  },
  {
    slug: "airline-receipt",
    name: "Airline Ticket Receipt",
    shortName: "Airline",
    icon: "✈️",
    seoTitle: "Airline Receipt Generator — Flight Ticket Receipt Template",
    seoDescription:
      "Make a flight receipt that separates the fare, the US taxes, the seat and the bag. Filled sample, with every tax line explained.",
    heading: "Airline Receipt Generator & Flight Ticket Template",
    intro:
      "Build a flight receipt line by line: the base fare, each government tax and fee, then the seat and the bag. It is made for travel agents who itemize a client's trip, for travel app mockups, and for your own log of what a flight cost.",
    leadAnswer:
      "An airline ticket receipt names the passenger, the ticket number, the booking reference and the flight, then breaks the price into the base fare, government taxes and airport fees, and optional extras such as a seat or checked bag. On a US domestic flight the usual lines are a 7.5% ticket tax, a segment tax, a passenger facility charge and the September 11 security fee.",
    fields: [
      { name: "Passenger and ticket number", description: "The traveller's name as booked. The ticket number is 13 digits, and the first three identify the airline." },
      { name: "Booking reference", description: "Six letters and numbers, also called the record locator or PNR. It finds the booking; the ticket number proves which ticket was paid for." },
      { name: "Route, flight and date", description: "Airport codes, flight number, travel date and cabin. Put each flight on its own row when the trip has a connection." },
      { name: "Base fare", description: "What the airline charges for the seat before any government tax or airport fee." },
      { name: "Taxes and airport fees", description: "One line each, with the amount. They are set by governments and airports, so they do not move with the airline's own prices." },
      { name: "Optional extras", description: "Seat selection, checked bags, early boarding and Wi-Fi, listed apart from the fare because the traveller chose them." },
    ],
    howToSteps: [
      "Open the airline template. It loads with a one-way JFK to LAX trip, already broken into fare, taxes and extras.",
      "Replace the passenger, ticket number, booking reference and flight in the trip block.",
      "Enter the base fare, then each tax as its own line. Leave the tax rate at 0%, because the taxes are already listed.",
      "Add the bag and the seat last, so the optional costs sit together.",
      `Check the total against the payment, then download it. The free file has a watermark; Pro removes it from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "The four US tax lines, worked through",
        body:
          "The sample is a one-way domestic flight with a $214.00 fare and a $22.00 seat. {cite:irs-pub-510|IRS Publication 510} sets the ticket tax at 7.5% of what is paid for the transportation, and it counts seat selection as part of that amount. So the tax is 7.5% of $236.00, which is $17.70. The same publication puts the 2026 domestic segment tax at $5.30.\n\n" +
          "Two fees follow. The {cite:faa-pfc|FAA} caps the passenger facility charge at $4.50 per flight segment. The {cite:tsa-security-fee|TSA} sets the September 11 security fee at $5.60 per one-way trip. The checked bag adds $35.00, and Publication 510 says the ticket tax does not apply to excess baggage. The total is $304.10.",
      },
      {
        heading: "What changes on a round trip or a connection",
        body:
          "The segment tax and the facility charge are counted per flight segment, so a connection adds both again. The FAA allows at most two facility charges on a one-way trip and four on a round trip, or $18.00 in all. The security fee is counted per one-way trip, and TSA caps it at $11.20 for a round trip. International flights use different taxes, set by each country on the route.",
      },
      {
        heading: "Why extras belong on their own lines",
        body:
          "Take a $119.00 fare from JFK to FLL with $45.00 for extra legroom and $35.00 for a bag. As one figure, $199.00 looks like an expensive ticket. Split into three lines, anyone checking the trip can approve the fare and ask about the legroom. Travel agents who itemize this way get fewer questions back from clients.",
      },
      {
        heading: "If you need the airline's own receipt",
        body:
          "A receipt made here does not come from an airline and will not match a ticket in its system. For a work claim, a tax file or a refund, look the trip up on the airline's website with the ticket number or booking reference and download the receipt there. If you booked through a travel site, its confirmation email shows both numbers.",
      },
    ],
    useCases: [
      "Travel agents itemizing a client's trip",
      "Screens and test data for a travel or expense app",
      "A personal log of what each flight really cost",
      "Teaching how a ticket price is built up",
    ],
    faqs: [
      { question: "What is the difference between a ticket number and a booking reference?", answer: "The ticket number has 13 digits and belongs to one paid ticket. The booking reference has six characters and opens the whole reservation, which can hold several passengers and tickets." },
      { question: "Is an itinerary the same as a flight receipt?", answer: "No. An itinerary shows when and where you fly. A receipt shows what was paid, how it was split between fare, taxes and extras, and the payment method." },
      { question: "Is there sales tax on a plane ticket?", answer: "US domestic tickets carry the federal ticket and segment taxes instead of an ordinary sales tax line. That is why the template's tax rate stays at 0% and the taxes are entered as items." },
      { question: "Can I make a receipt in another currency?", answer: "Yes. Change the currency in the editor, then replace the US tax lines with the ones on your own ticket." },
    ],
    sources: ["irs-pub-510", "faa-pfc", "tsa-security-fee"],
    defaults: {
      businessName: "SkyHigh Airlines",
      addressLine1: "E-Ticket Receipt",
      addressLine2: "",
      phone: "",
      taxLabel: "Tax",
      taxRate: 0,
      footerMessage: "Thank you for flying SkyHigh.",
      paymentMethod: "Credit Card",
      paperStyle: "modern",
      sections: [
        {
          title: "Trip",
          rows: [
            { label: "Passenger", value: "Rivera / Jordan" },
            { label: "Ticket no.", value: "000 2417 583 906" },
            { label: "Booking ref.", value: "XK7P2Q" },
            { label: "Flight", value: "SH 418, JFK to LAX" },
            { label: "Cabin / seat", value: "Economy / 14C" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Base Fare (JFK-LAX)", quantity: 1, price: 214.0 },
        { id: id(), name: "Seat Selection 14C", quantity: 1, price: 22.0 },
        { id: id(), name: "US Ticket Tax (7.5%)", quantity: 1, price: 17.7 },
        { id: id(), name: "US Segment Tax", quantity: 1, price: 5.3 },
        { id: id(), name: "Passenger Facility Charge", quantity: 1, price: 4.5 },
        { id: id(), name: "September 11 Security Fee", quantity: 1, price: 5.6 },
        { id: id(), name: "Checked Bag", quantity: 1, price: 35.0 },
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
    seoTitle: "Gym Membership Receipt Template — Dues, Fees & Classes",
    seoDescription:
      "A gym membership receipt template with member number, billing period, joining fee, personal training and class packs. Filled sample for gyms and studios.",
    heading: "Gym Membership Receipt Template",
    intro:
      "Members rarely question the price. They question the period: what month was that, and why was I charged twice? This template prints the billing period and the next payment date where they can be seen.",
    leadAnswer:
      "A gym membership receipt shows the gym, the member's name and number, the period the payment covers, the monthly dues, one-time charges such as a joining fee on their own line, extras such as personal training, the total and the next billing date. Keeping one-time and repeating charges apart is what makes it easy to check.",
    fields: [
      { name: "Member and number", description: "The name on the membership, plus the number at the front desk." },
      { name: "Billing period", description: "From and to dates, such as Dec 1 to Dec 31. \"Monthly dues\" alone is not enough." },
      { name: "Dues", description: "The plan name and price: Off-Peak, Full Access, Family." },
      { name: "One-time fees", description: "Joining, key card or annual maintenance fee. Mark them as one-time." },
      { name: "Training and class packs", description: "Sessions bought, with the trainer's name and an expiry date." },
      { name: "Next payment", description: "The date and amount of the next charge, and how to cancel." },
    ],
    howToSteps: [
      "Open the gym template and add your studio's name and address.",
      "Enter the member, the plan and the exact billing period.",
      "Put the dues first, then training or classes, then one-time fees.",
      "Add the next payment date to the membership block.",
      `Email it on billing day. For a studio sending these monthly, Pro from ${PRO_TERMS} removes the watermark.`,
    ],
    guidance: [
      {
        heading: "A first-month receipt, explained",
        body:
          "The first bill is the one that surprises people. In the sample it holds one month of dues at $49.99, three personal training sessions at $55.00, which is $165.00, and a $25.00 joining fee, for $239.99. Next month's bill is only $49.99. Because the next payment is printed on the receipt, the member knows that the high figure will not repeat.",
      },
      {
        heading: "Joining part-way through a month",
        body:
          "Work out the daily rate and charge the days that are left. Someone who joins on December 17 has 15 days including that day. At $49.99 for a 31-day month, that is 49.99 / 31 x 15, or $24.19. Write it as \"Dues, Dec 17 to 31 (15 days)\". A line that shows its dates needs no phone call.",
      },
      {
        heading: "Can a member claim the gym as a medical expense?",
        body:
          "Rarely. The {cite:irs-wellness-faq|IRS} says a gym membership counts as a medical expense only when it was bought for the sole purpose of treating a specific disease a doctor has diagnosed, or affecting a structure or function of the body, such as prescribed therapy for an injury. Joining for general health does not count. Members may still ask you for a receipt with their name, the dates and the amount, so include all three.",
      },
      {
        heading: "Freezes, refunds and cancellations",
        body:
          "Issue a document for these too. For a freeze, a $0.00 receipt with the frozen dates, or the small holding fee if you charge one. For a refund, a receipt with a negative line that names the original payment date. For a cancellation, a final receipt that says \"membership ended\" with the last day of access. The member will keep it, and it is your evidence too if the bank asks about a dispute.",
      },
    ],
    useCases: [
      "Independent gyms and CrossFit boxes",
      "Yoga, pilates and dance studios",
      "Personal trainers selling session packs",
      "Drop-in and day-pass sales",
    ],
    faqs: [
      { question: "How do I receipt a class pack?", answer: "Sell it as one line with the number of classes and the expiry date, such as \"10-class pack, valid to June 30\". Track the classes used in your booking list or on later $0.00 receipts." },
      { question: "My employer pays part of my gym. What do they need?", answer: "Usually the gym's own receipt with your name, the period and the amount paid. Ask the front desk or download it from the member app; one you make yourself is not issued by the gym." },
      { question: "Should an annual fee be spread over the months?", answer: "On the receipt, no. Show it in the month it was charged, named \"Annual fee 2026\", so members can find it." },
      { question: "Is a gym membership taxed?", answer: "It depends on the state and sometimes the city. The template starts at 0%. Set your rate once you have checked." },
    ],
    sources: ["irs-wellness-faq"],
    defaults: {
      businessName: "Iron Peak Fitness",
      addressLine1: "55 Strength Avenue",
      addressLine2: "Phoenix, AZ 85004",
      phone: "(602) 555-0181",
      taxLabel: "Tax",
      taxRate: 0,
      footerMessage: "Freeze or cancel any time at the front desk.",
      paymentMethod: "Credit Card",
      paperStyle: "modern",
      sections: [
        {
          title: "Membership",
          rows: [
            { label: "Member", value: "C. Alvarez, #10482" },
            { label: "Plan", value: "Full Access" },
            { label: "Period", value: "Dec 1 to Dec 31" },
            { label: "Next payment", value: "Jan 1, $49.99" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Monthly Dues", quantity: 1, price: 49.99 },
        { id: id(), name: "Personal Training (session)", quantity: 3, price: 55.0 },
        { id: id(), name: "Joining Fee (one-time)", quantity: 1, price: 25.0 },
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
    seoTitle: "Vet Receipt Template — Itemized Veterinary Bill",
    seoDescription:
      "Vet receipt template for clinics and mobile vets: patient, owner, exam, vaccines, medication and any balance due, line by line. PDF or PNG.",
    heading: "Vet Receipt Template",
    intro:
      "A receipt for a clinic, a mobile vet or a locum without billing software. It names the animal as well as the owner, lists every service on its own line and shows what was paid, so the client can follow the bill and find it again next year.",
    leadAnswer:
      "A vet receipt shows the practice and the vet, the owner, the patient's name, species and breed, the date of the visit, each exam, vaccine, test and medication with its price, the total and how it was paid. In the sample, a wellness visit for a Labrador named Biscuit comes to $175.00.",
    useCases: [
      "Clinics without their own billing software",
      "Mobile vets who treat animals at home",
      "Deposits taken before surgery or dental work",
      "Rescues and shelters recording care they paid for",
    ],
    fields: [
      { name: "Practice and vet", description: "Clinic name, address and phone, and the vet who saw the animal." },
      { name: "Owner", description: "The person responsible for the bill." },
      { name: "Patient", description: "Name, species and breed. A household with three cats needs to know which one this was." },
      { name: "Exam", description: "The visit itself, on its own line, named by type: wellness, urgent or recheck." },
      { name: "Vaccines and tests", description: "One line for each, with the vaccine named." },
      { name: "Medication", description: "The product and how much was sent home, such as six monthly doses." },
      { name: "Balance and next visit", description: "Anything still owed, and when the next vaccine or recheck is due." },
    ],
    howToSteps: [
      "Enter the practice details and the vet's name.",
      "Fill in the owner and the patient block.",
      "Add the exam, then each vaccine, test and medication.",
      "Set the tax rate if you charge tax on any line, and mark the others \"Not taxed\".",
      "Choose the payment method, download the PDF and send it to the client.",
    ],
    guidance: [
      {
        heading: "The sample visit",
        body:
          "Biscuit, a five-year-old Labrador, comes in for a yearly check:\n\n• Wellness exam: $65.00\n\n• Rabies vaccine: $32.00\n\n• Flea and tick prevention, six monthly doses: $78.00\n\nThe total is $175.00, paid by card. The medication line says how many doses went home, which is what the owner will want to know in month seven. Whether products sold by a vet are taxed depends on your state, so the sample leaves the rate at zero for you to set.",
      },
      {
        heading: "What pet insurers want to see",
        body:
          "An insurer pays from the clinic's own paperwork. {cite:nationwide-pet-claims|Nationwide}, for one, says every claim needs a legible paid invoice, and lists a missing diagnosis or itemized invoice among the reasons it goes back to a client. A card slip that says $175.00 is no help.\n\nSo a clinic does its clients a favor by naming the patient, itemizing each treatment, adding the diagnosis when there is one and showing that the bill was paid. An owner cannot supply this for the clinic: if your invoice is missing, ask the practice for a copy.",
      },
      {
        heading: "Deposits before surgery",
        body:
          "Surgery and dental work often start with a deposit. Give a receipt for it that shows the estimate, the amount paid today and the balance: for example, estimate $900.00, deposit $300.00, balance $600.00. After the procedure, issue the final receipt with the itemized services and take the deposit off at the end. Two receipts, one story.",
      },
      {
        heading: "Service animals and taxes",
        body:
          "Vet bills for a pet are a personal cost. {cite:irs-pub-502|IRS Publication 502} says veterinary fees generally cannot be included in medical expenses, with one exception: a guide dog or other service animal that assists a person with a disability. There, food, grooming and vet care that keep the animal fit for its work can count. A client in that position will ask for an itemized receipt, so name the animal on every one.",
      },
    ],
    faqs: [
      {
        question: "What should a vet receipt include?",
        answer:
          "The practice and vet, the owner, the patient's name, species and breed, the date, each service with its price, the total, the payment method and any balance due.",
      },
      {
        question: "Can I use this for a pet insurance claim?",
        answer:
          "Only if you are the clinic that treated the animal. Insurers want the invoice the vet issued. If you lost yours, ask the practice for a copy.",
      },
      {
        question: "Is a vet receipt the same as a vet invoice?",
        answer:
          "An invoice asks for payment and a receipt confirms it. Many clinics take payment at the desk, so one itemized document marked paid does both jobs.",
      },
      {
        question: "Can one receipt cover two animals?",
        answer:
          "It can, but one receipt per animal is easier for everyone. If you do combine them, add a heading with the animal's name above its lines.",
      },
    ],
    sources: ["nationwide-pet-claims", "irs-pub-502"],
    defaults: {
      businessName: "Paws & Claws Veterinary",
      addressLine1: "1450 Animal Care Drive",
      addressLine2: "Denver, CO 80205",
      phone: "(303) 555-0156",
      taxLabel: "Tax",
      taxRate: 0,
      cashier: "Dr. L. Moreno",
      footerMessage: "Next rabies vaccine: see your certificate for the due date.",
      paymentMethod: "Credit Card",
      paperStyle: "modern",
      sections: [
        {
          title: "Patient",
          rows: [
            { label: "Name", value: "Biscuit" },
            { label: "Breed", value: "Labrador, 5 years" },
            { label: "Owner", value: "Jordan Ellis" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Wellness Exam", quantity: 1, price: 65.0 },
        { id: id(), name: "Rabies Vaccine", quantity: 1, price: 32.0 },
        { id: id(), name: "Flea & Tick Prevention (6 doses)", quantity: 1, price: 78.0 },
      ],
    },
  },
  {
    slug: "spa-receipt",
    name: "Spa Receipt",
    shortName: "Spa",
    icon: "💆",
    seoTitle: "Spa Receipt Template — Massage & Treatment Receipts",
    seoDescription:
      "Make a spa or massage receipt with timed treatments, therapist, retail products, packages, gift cards and tip. Filled day spa sample to edit.",
    heading: "Spa & Massage Receipt Template",
    intro:
      "For day spas, massage therapists and wellness studios: list each treatment with its length, name the therapist, and keep products, packages and the tip apart so the client can read the bill in one look.",
    leadAnswer:
      "A spa receipt lists each treatment with its length and price, the therapist who gave it, any products bought to take home, then the tax, the tip and the total. If the visit was paid from a package or a gift card, it also shows how much was used and how much is left.",
    fields: [
      { name: "Treatment and length", description: "\"Swedish Massage, 60 min\". Length decides the price at most spas, so it belongs in the line." },
      { name: "Therapist", description: "Who gave the treatment. It helps the client rebook, and it tells you who the tip is for." },
      { name: "Add-ons", description: "Aromatherapy, hot stones or a scalp treatment, each on its own line instead of folded into the massage price." },
      { name: "Retail products", description: "Oils, creams and candles. Many places tax goods but not the treatment, so keep them separate." },
      { name: "Tip or service charge", description: "A tip is the client's choice. A percentage the spa adds itself is a service charge and should be named that." },
      { name: "Package or gift card balance", description: "Sessions used and sessions left, or the gift card amount before and after." },
    ],
    howToSteps: [
      "Load the spa template and add your studio's name, address and booking phone.",
      "Enter each treatment with its minutes in the name, and put the therapist in the Cashier field.",
      "Add products as separate lines. Tick \"Not taxed\" on the treatments if your state taxes only goods.",
      "Enter the tip in the tip field so it stays out of the taxable amount.",
      `Email the PDF after the visit. A copy without the watermark needs Pro, from ${PRO_TERMS}.`,
    ],
    guidance: [
      {
        heading: "How the sample visit adds up",
        body:
          "The client had a 60-minute Swedish massage at $110.00, an aromatherapy add-on at $20.00 and an express facial at $65.00, which is $195.00 of treatments. A $28.00 body oil is the only taxed line, so 8.6% tax adds $2.41. The tip is 20% of the treatments, $39.00, and the total is $264.41. The oil is left out of the tip, which is how many clients work it out.",
      },
      {
        heading: "Tip or service charge?",
        body:
          "Spas often add 18% or 20% for couples and groups. {cite:irs-rr-2012-18|IRS Revenue Ruling 2012-18} treats an amount the business sets, with no say from the customer, as a service charge and not a tip. The difference matters in payroll, because the IRS treats service charges paid out to staff as wages. On the receipt, call it \"Service charge (20%)\" and leave the tip line free, so nobody tips twice by mistake.",
      },
      {
        heading: "Packages and gift cards",
        body:
          "When someone buys five massages, issue one receipt for the full price and write what they bought: \"5 x 60-min massage, valid to December 2027\". At each visit, issue a receipt with the treatment at $0.00 and a note such as \"Session 2 of 5\". That keeps the sale from being counted twice.\n\n" +
          "For a gift card, sell it as one line with its value. When it is used, charge the treatment at full price, choose Gift Card as the payment method, and note what remains on the card.",
      },
      {
        heading: "Massage as a medical expense",
        body:
          "Some clients ask for a receipt for a health spending account. Whether a massage qualifies depends on the plan and on a medical reason for it, which a receipt cannot create. What you can do is print what they will be asked for: the date, the exact treatment and its length, the therapist's name and license number, and the amount paid.",
      },
    ],
    useCases: [
      "Day spas and massage studios",
      "Mobile massage therapists billing at a client's home",
      "Package and gift card sales",
      "Couples and group bookings with a service charge",
    ],
    faqs: [
      { question: "Is the tip taxed on a spa receipt?", answer: "A tip the client chooses freely is entered in the tip field, and the template adds it after tax. A mandatory service charge can be treated differently, so check your state's rule before you leave tax off it." },
      { question: "How do I show two people on one bill?", answer: "Put each person's name at the start of their lines, such as \"Dana: Hot Stone Massage, 90 min\". If they pay separately, make two receipts with their own numbers." },
      { question: "Can I add a therapist's license number?", answer: "Yes. Put it beside the name in the Cashier field, for example \"M. Ortiz, LMT 12345\"." },
      { question: "Should I use the spa or the salon template?", answer: "Use this one for timed treatments, packages and gift cards. The salon template is set up for haircuts, color and chair renters." },
    ],
    sources: ["irs-rr-2012-18"],
    defaults: {
      businessName: "Serenity Day Spa",
      addressLine1: "88 Tranquil Way",
      addressLine2: "Scottsdale, AZ 85251",
      phone: "(480) 555-0145",
      taxLabel: "Sales Tax",
      taxRate: 8.6,
      cashier: "Therapist: M. Ortiz",
      footerMessage: "Rest, drink water, and see you soon.",
      tip: 39,
      paperStyle: "modern",
      items: [
        { id: id(), name: "Swedish Massage, 60 min", quantity: 1, price: 110.0, notTaxed: true },
        { id: id(), name: "Aromatherapy Add-On", quantity: 1, price: 20.0, notTaxed: true },
        { id: id(), name: "Express Facial, 30 min", quantity: 1, price: 65.0, notTaxed: true },
        { id: id(), name: "Lavender Body Oil", quantity: 1, price: 28.0 },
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
    seoTitle: "Towing Receipt Template — Tow Truck Receipt with Mileage",
    seoDescription:
      "A tow truck receipt template with the vehicle, pickup and drop-off, hook-up, mileage and after-hours lines. Filled sample and what a Texas tow ticket must show.",
    heading: "Towing Receipt Template",
    intro:
      "Give the customer a receipt before the truck leaves: the vehicle, where it was picked up, where it went and each charge on its own line. It also works as your own record of a tow you paid for.",
    leadAnswer:
      "A towing receipt shows the tow company and its phone and license numbers, the driver, the vehicle by make, model, plate or VIN, the pickup and drop-off places with times, and each charge on its own line: hook-up, loaded miles, after-hours, winching and storage. It ends with the total and how it was paid.",
    fields: [
      { name: "Company, driver and license numbers", description: "The licensed name of the company, a phone number that is answered, and the numbers your state gives the company and the operator." },
      { name: "Vehicle", description: "Year, make, model and color, with the plate and state. Add the VIN when there is no plate." },
      { name: "Pickup and drop-off", description: "The address or mile marker where the vehicle was hooked up, where it was left, and the time of each." },
      { name: "Hook-up fee", description: "The flat charge for attending and loading. Say in the line whether it was a flatbed or wheel-lift." },
      { name: "Loaded miles", description: "Miles driven with the vehicle on the truck, times the per-mile rate. State the free miles if some are included." },
      { name: "Extra work", description: "Winching, dollies, a lockout, a jump start or after-hours service. Each has its own price and line." },
      { name: "Storage", description: "Days at the daily rate, with the first and last date, so the customer can count them." },
    ],
    howToSteps: [
      "Open the towing template and set your company name, phone and license numbers once.",
      "Enter the vehicle, the plate and the two locations. Read the plate off the car, not off the call notes.",
      "Set the mileage line's quantity to the loaded miles and its price to your rate per mile.",
      "Add storage as a quantity of days, and any winching or after-hours charge as its own line.",
      `Send the PDF from the cab or print it at the yard. The clean version is part of Pro, from ${PRO_TERMS}; the free one is watermarked.`,
    ],
    guidance: [
      {
        heading: "The sample tow, added up",
        body:
          "A Ford Escape is towed at 9:40 PM from a highway shoulder to a repair shop 12 miles away. The hook-up is $85.00, the 12 loaded miles at $4.50 come to $54.00 and the after-hours charge is $35.00, for a total of $174.00. The miles and the rate both show, so the customer can check the largest variable charge without calling you.",
      },
      {
        heading: "What Texas asks for on a tow ticket",
        body:
          "Rules differ by state, and they are strictest when the owner did not ask for the tow. In Texas a nonconsent tow needs a tow ticket that itemizes each charge, using the same fee names as the schedule the company has filed. {cite:tx-tdlr-towing|The state licensing department} says it must carry the company's licensed name, a listed phone number, its registration number and the operator's license number. The owner gets a copy if present.\n\n" +
          "Look up your own state's rule before you set up a template for private-property or police tows.",
      },
      {
        heading: "Storage and impound lines",
        body:
          "Storage causes more arguments than towing, because the bill grows every day. Print the date in, the date out, the number of days and the daily rate. In Texas, a storage lot that charges an impoundment fee must state on the bill exactly which services it covers and the dates they were done. That is a sensible habit anywhere.",
      },
      {
        heading: "Tow and repair on the same day",
        body:
          "If your shop tows and repairs, issue two documents. {cite:ca-bar-wir|California's Bureau of Automotive Repair} says towing fees must be on a separate document and may not be put on the repair estimate or invoice. For the work in the shop, use the {link:/templates/auto-repair|auto repair receipt template}.",
      },
    ],
    useCases: [
      "Tow operators giving a receipt at the roadside",
      "Storage and impound charges by the day",
      "Roadside help: jump starts, lockouts, tire changes",
      "Your own record of a tow you paid for",
    ],
    faqs: [
      { question: "What is a hook-up fee?", answer: "It is the flat charge for coming out and loading the vehicle, before any miles are counted. Some companies include the first few miles in it. If yours does, say so on the line." },
      { question: "Do I charge for the miles driven to reach the car?", answer: "Many companies bill only loaded miles, which are the miles with the vehicle on the truck. If you also charge to get there, list it as a separate line named travel to pickup." },
      { question: "Will my insurer or roadside club accept a receipt I made?", answer: "Ask for the tow company's own itemized receipt. A copy you typed yourself is fine for your records, but a claim needs the document the company issued." },
      { question: "Should a towing receipt show sales tax?", answer: "That depends on the state and on what else is on the bill. The sample leaves the rate at 0%. Check with your state's tax office before you add one." },
    ],
    sources: ["tx-tdlr-towing", "ca-bar-wir"],
    defaults: {
      hideTitle: true,
      businessName: "Rapid Response Towing",
      addressLine1: "640 Recovery Road",
      addressLine2: "Houston, TX 77003",
      phone: "(713) 555-0190",
      taxLabel: "Tax",
      taxRate: 0,
      cashier: "Operator: D. Reyes",
      register: "Truck 7",
      footerMessage: "Questions about this tow? Call the number above.",
      paymentMethod: "Credit Card",
      paperStyle: "thermal",
      sections: [
        {
          title: "Vehicle and tow",
          rows: [
            { label: "Vehicle", value: "2018 Ford Escape, gray" },
            { label: "Plate", value: "TX ABC-1234" },
            { label: "Picked up", value: "I-10 E, mile 771, 9:40 PM" },
            { label: "Dropped off", value: "Bayou Auto Shop, 10:25 PM" },
          ],
        },
      ],
      items: [
        { id: id(), name: "Hook-Up Fee (flatbed)", quantity: 1, price: 85.0 },
        { id: id(), name: "Loaded Miles", quantity: 12, price: 4.5 },
        { id: id(), name: "After-Hours Service", quantity: 1, price: 35.0 },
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
    seoTitle: "Florist Receipt Template — Flowers, Delivery & Card Note",
    seoDescription:
      "A florist receipt template with arrangement, vase, delivery date, recipient and card message. Covers wedding deposits. Filled flower shop sample.",
    heading: "Florist Receipt Template",
    intro:
      "Flowers are usually paid for by one person and received by another. This template holds both names, the delivery date and the card message, next to the arrangement and its price.",
    leadAnswer:
      "A florist receipt shows the shop, the buyer, each arrangement with its size, extras such as a vase or chocolates, the delivery fee, the tax and the total. For a delivery it also shows the recipient, the address, the delivery date and the exact card message. Wedding and event orders add the deposit paid and the balance due.",
    fields: [
      { name: "Arrangement", description: "Name, size and main flowers: \"Deluxe seasonal bouquet, roses and ranunculus\"." },
      { name: "Buyer", description: "Who paid. Their copy shows prices; the recipient's card does not." },
      { name: "Recipient and address", description: "With a phone number for the driver if you have one." },
      { name: "Delivery date and window", description: "The date matters more than the order date, above all around holidays." },
      { name: "Card message", description: "Word for word, so a spelling question can be settled." },
      { name: "Substitution note", description: "Whether you may swap a flower that is out of season." },
    ],
    howToSteps: [
      "Open the florist template and add the shop's name, address and phone.",
      "Enter the arrangement, then the vase and any gifts as separate lines.",
      "Fill in the recipient, the delivery date and the card message, and read the message back to the buyer.",
      "Add the delivery fee as the last line and set the tax rate.",
      `Send the PDF to the buyer, not to the recipient. Pro, from ${PRO_TERMS}, removes the watermark.`,
    ],
    guidance: [
      {
        heading: "The sample order",
        body:
          "A deluxe seasonal bouquet at $64.99, a glass vase at $14.99 and same-day delivery at $12.00 come to $91.98. The sample shop is in Oregon, which has no sales tax, so nothing is added. Keeping the vase apart from the flowers matters if the vase arrives broken, because you know what to refund.",
      },
      {
        heading: "Weddings and events",
        body:
          "Event work needs at least two receipts. When the couple books, give a receipt for the deposit with the event date, the order total and the balance. Suppose the order is $2,400.00 and the deposit is 30%: the first receipt is for $720.00 and shows $1,680.00 due by a named date.\n\n" +
          "On the final receipt, list what was delivered, such as one bridal bouquet, five bridesmaid bouquets, eight centerpieces and setup, then subtract the deposit. If the guest count changes the number of centerpieces, the quantities make the new total easy to follow.",
      },
      {
        heading: "Which tax rate applies to a delivery?",
        body:
          "Flowers sold in one town are often delivered in another. In many states the rate follows the place of delivery, and in some the shop's own address decides. Florist orders passed to a second shop can have their own rule. Ask your state's tax office once, then write the answer beside the till. The delivery fee may be taxed too.",
      },
      {
        heading: "Sympathy and business orders",
        body:
          "For a funeral, add the name of the person being remembered, the funeral home and the time of the service, since a late delivery cannot be put right. For a company account, add the purchase order number and the person who ordered. Send the receipt to the office; a price must never travel with the flowers.",
      },
    ],
    useCases: [
      "Flower shops taking phone and walk-in orders",
      "Home florists and market flower stalls",
      "Wedding and event flowers with a deposit",
      "Weekly flowers for offices and restaurants",
    ],
    faqs: [
      { question: "Should the recipient see the receipt?", answer: "No. Put only the card with the flowers and send the receipt to the buyer. If you have to include paper for the driver, leave the prices off." },
      { question: "How do I receipt a flower subscription?", answer: "For a prepaid plan, use one line with the number of deliveries and the dates. For weekly billing, make one receipt a month and list every delivery date." },
      { question: "Can I list each stem?", answer: "Yes, for loose flowers: use the stems as the quantity, such as 12 roses at $3.50. For arrangements, one line with the size is clearer." },
      { question: "What if a flower was substituted?", answer: "Write the change on the line, for example \"peonies replaced with garden roses\". If the new flower costs less, add a discount line for the difference." },
    ],
    defaults: {
      businessName: "Petal & Stem Florist",
      addressLine1: "27 Garden Lane",
      addressLine2: "Portland, OR 97205",
      phone: "(503) 555-0124",
      taxLabel: "Sales Tax",
      taxRate: 0,
      footerMessage: "Change the water every two days.",
      paperStyle: "modern",
      sections: [
        {
          title: "Delivery",
          rows: [
            { label: "Ordered by", value: "T. Morgan" },
            { label: "Deliver to", value: "Ruth Ellison, 14 Alder St" },
            { label: "Date", value: "Fri, Dec 4, by 1 PM" },
            { label: "Card", value: "Happy 70th, Mom. Love, Tess" },
          ],
        },
      ],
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
export const TEMPLATES: ReceiptTemplate[] = ALL_TEMPLATES.filter(
  (t) => !REMOVED_TEMPLATES.has(t.slug) && !MERGED_TEMPLATES.has(t.slug)
);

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
  "grocery-store", "retail-store", "clothing-store-receipt", 
  "pharmacy",
  
  
  
]) FIGURE_BY_SLUG[slug] = "card-present";
for (const slug of [
  "taxi", "gas-station",
  "invoice", 
  
  "childcare-receipt",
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
