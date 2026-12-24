/**
 * What only one brand's page can say: the lines that print on that brand's
 * own receipt and what each one means.
 *
 * Written 2026-11-03 for the 15 brand pages with the most commercial search
 * demand (Search Console, Oct 19–31: Walmart, PayPal, Home Depot, Amazon…).
 * The rest of each brand page is assembled from shared copy pools in
 * lib/brands.ts, which an audit measured at ~61–64% vocabulary overlap between
 * pages; this is the part that can't be produced by swapping a name in.
 *
 * Every line here follows the researched layout in lib/brand-specs.ts (whose
 * comments list the full research sources). `sources` keeps only official or
 * neutral pages a reader can check — never competitor receipt sites or
 * uploaded document mirrors. Sample values on the template are invented, and
 * the copy says so; nothing here describes a real transaction.
 */
export interface BrandDepth {
  /** Printed lines, in the order they appear on the receipt. */
  lines: { label: string; meaning: string }[];
  /** One paragraph on how this brand's receipt differs from a generic one. */
  note: string;
  sources?: { title: string; url: string }[];
}

export const BRAND_DEPTH: Record<string, BrandDepth> = {
  walmart: {
    lines: [
      { label: "ST# OP# TE# TR#", meaning: "Store number, operator (cashier) ID, terminal and transaction number, printed on one line under the header." },
      { label: "Item + UPC", meaning: "Each item prints as a short all-caps name followed by its 12-digit UPC, e.g. GV 2% MLK GAL." },
      { label: "Tax flag", meaning: "A letter after the price, such as F, marks how the item was taxed." },
      { label: "TAX 1", meaning: "Tax prints against a numbered rate code rather than a plain \"Tax\" line." },
      { label: "Card block", meaning: "Card type, masked number, APPROVAL #, REF #, TRANS ID, VALIDATION and AID from the payment terminal." },
      { label: "# ITEMS SOLD", meaning: "A count of items in the basket, printed just above the TC#." },
      { label: "TC#", meaning: "The 20-digit transaction code. It is what Walmart's own receipt lookup and many cashback apps read." },
    ],
    note: "A Walmart receipt is a long monospaced thermal slip. What sets it apart is the UPC printed after every item and the TC# near the bottom, plus a survey line with an ID # at the top. The template keeps that order. To print one, download the PDF: it keeps the narrow slip width, and the builder's print-ready PDF centres the same receipt on an A4 page for an office printer.",
    sources: [
      { title: "Ibotta: sending a Walmart receipt", url: "https://help.ibotta.com/hc/en-us/articles/360012110879-How-do-I-send-my-Walmart-receipt-" },
    ],
  },
  "home-depot": {
    lines: [
      { label: "Store / register / transaction", meaning: "A number line such as 0121 00034 58210 with the date and cashier, under the store header." },
      { label: "SKU first", meaning: "Each line leads with the item's SKU, then a short description." },
      { label: "Quantity column", meaning: "Bulk lumber and hardware print as quantity × unit price, e.g. 12 @ 3.98." },
      { label: "Bracketed code", meaning: "A short code such as <A> prints after the item description." },
      { label: "SALES TAX", meaning: "One sales-tax line before the total." },
      { label: "Card block", meaning: "Masked card, AUTH CODE, Chip Read and AID." },
    ],
    note: "Home Depot receipts are built around quantities and SKUs, because so much of what people buy there is sold by the piece: studs, screws, bags of concrete. That is why the template puts a quantity column next to every line.",
    // No sources: the one listed (a Hunker article) 404s since Nov 2026 and has
    // no archive copy.
  },
  amazon: {
    lines: [
      { label: "Final Details for Order #", meaning: "The heading of Amazon's printable order summary, with the order number in 3-7-7 format." },
      { label: "Order Placed", meaning: "The date the order was placed, not the delivery date." },
      { label: "Shipping Speed + address", meaning: "Delivery option and the ship-to name and address." },
      { label: "Items Ordered / Sold by", meaning: "Each product with its quantity, price and the seller of record." },
      { label: "Estimated tax to be collected", meaning: "Amazon's own wording for the tax line." },
      { label: "Grand Total + payment", meaning: "The order total and the card it was charged to." },
    ],
    note: "Amazon does not hand out a paper receipt. What people print is the order details page, so the template copies that page rather than a till slip, including the 'Sold by' line that matters when a third-party seller fulfilled the order.",
    sources: [
      { title: "SlashGear: how to print or view an Amazon receipt", url: "https://www.slashgear.com/1778351/amazon-receipt-how-to-print-view/" },
      { title: "University of Utah: viewing Amazon order details", url: "https://fbs.admin.utah.edu/download/ushop/quickref/view-amazon-order-detail.pdf" },
    ],
  },
  uber: {
    lines: [
      { label: "Here's your receipt for your ride", meaning: "An emailed receipt that opens with the rider's name." },
      { label: "Fare breakdown", meaning: "Trip fare and fees as separate lines, then tax and total." },
      { label: "Payments", meaning: "The card or wallet charged." },
      { label: "Ride type + distance", meaning: "UberX (or another product) with miles and minutes, e.g. 9.84 miles | 24 min." },
      { label: "Pickup and drop-off", meaning: "Two timed address lines for where the trip started and ended." },
    ],
    note: "An Uber receipt documents a trip, not a basket of items, so the distance, duration and the two timed addresses carry as much weight as the fare. Expense policies usually ask for exactly those fields.",
  },
  starbucks: {
    lines: [
      { label: "Store #", meaning: "The store number printed in the header." },
      { label: "CHK", meaning: "The check number for the order." },
      { label: "Reg / Drawer", meaning: "Register and cash-drawer number." },
      { label: "Drink + modifiers", meaning: "Each drink prints with its add-ons as separate priced lines, e.g. Add Shot." },
      { label: "Card + Auth", meaning: "Masked card number and authorisation code." },
      { label: "Check Closed", meaning: "A line marking the check as paid." },
      { label: "Survey code", meaning: "A code for the mystarbucksvisit.com survey at the bottom." },
    ],
    note: "Starbucks receipts are short, but the modifiers make them distinctive: an extra shot or a syrup prints as its own line under the drink. The template keeps those lines editable.",
  },
  target: {
    lines: [
      { label: "DPCI before the name", meaning: "Each item starts with a 9-digit department-class-item number, then a short name such as THRESHOLD THROW PILLOW." },
      { label: "T tax flag", meaning: "A letter after the price marks taxed items, and the tax line names the state, e.g. T = MN TAX." },
      { label: "Card line", meaning: "Masked card with VISA CHARGE, then AID and AUTH CODE." },
      { label: "Barcode", meaning: "A barcode near the bottom that store systems scan for returns." },
      { label: "Expect More. Pay Less.", meaning: "Target's slogan in the footer." },
    ],
    note: "The DPCI is the Target-specific detail: department, class and item number, printed ahead of every product name. It is how Target staff find an item, and the template prints it the same way.",
    sources: [
      { title: "Racklify: how Target's DPCI system works", url: "https://racklify.com/encyclopedia/what-is-target-dpci-how-the-departmentclassitem-system-works/" },
    ],
  },
  "cvs-pharmacy": {
    lines: [
      { label: "REG# TRN# CSHR# STR#", meaning: "Register, transaction, cashier and store numbers on one line." },
      { label: "ExtraCare Card #", meaning: "The masked loyalty card number." },
      { label: "Tax flags", meaning: "A letter after each price marks taxed and untaxed items; whether medicines are taxed depends on the state." },
      { label: "Card block", meaning: "Masked card, APPROVED#, REF#, TRAN TYPE, AID, TC and TERMINAL#." },
      { label: "Return date", meaning: "A line saying returns with the receipt are accepted through a specific date." },
      { label: "Survey ID + Year to Date Savings", meaning: "A survey code and the ExtraCare savings total for the year." },
      { label: "Coupons and rewards", meaning: "Reward offers printed at the end, which is why CVS receipts are famously long." },
    ],
    note: "The length is the giveaway: ExtraCare savings, coupon offers and a dated return line all print below the payment block. The template includes them so the receipt doesn't stop short of where a real one ends.",
  },
  "apple-store": {
    lines: [
      { label: "Store name", meaning: "The specific Apple Store, e.g. Apple Fifth Avenue." },
      { label: "Part numbers", meaning: "Each product lists Apple's part number, e.g. MG0X4LL/A, next to its name." },
      { label: "AppleCare+", meaning: "Coverage prints as its own line item when it is bought at the same time." },
      { label: "Specialist", meaning: "The name of the staff member who served you." },
      { label: "Return by", meaning: "The last day for a standard return, 14 days after purchase." },
      { label: "Payment", meaning: "Card or mobile payment such as Apple Pay." },
    ],
    note: "Apple Store receipts are usually emailed, not printed, and they are clean and sans-serif rather than thermal. The part number and the dated return line are the details that make one recognisable.",
    sources: [
      { title: "Apple: retail sales and refund policy", url: "https://www.apple.com/legal/sales-support/sales-policies/retail/" },
    ],
  },
  lyft: {
    lines: [
      { label: "Thanks for riding with…", meaning: "An emailed receipt naming the driver." },
      { label: "Pickup and drop-off", meaning: "Two timed address lines for the start and end of the ride." },
      { label: "Ride type", meaning: "Lyft Standard or another option." },
      { label: "Fare lines", meaning: "Ride fare and fees, then tax and total." },
      { label: "Payment", meaning: "The card charged." },
      { label: "Lost something?", meaning: "A footer pointing to help.lyft.com to contact the driver." },
    ],
    note: "Like Uber, a Lyft receipt is about the trip: who drove, from where, to where and when. Those are the fields most expense policies check, so the template puts them first.",
  },
  sephora: {
    lines: [
      { label: "Reg + Beauty Advisor", meaning: "Register number and the name of the Beauty Advisor who helped you." },
      { label: "Member", meaning: "The masked Beauty Insider membership number." },
      { label: "Status", meaning: "The member's tier, e.g. VIB." },
      { label: "Points balance", meaning: "Beauty Insider points after the purchase." },
      { label: "Item lines", meaning: "Brand and product name, then price." },
    ],
    note: "The loyalty block is what makes a Sephora receipt: member number, tier and points sit right on the receipt. Sephora can also find in-store purchases from the member account, which matters for returns.",
    sources: [
      { title: "Sephora: returns and exchanges", url: "https://www.sephora.com/returns" },
    ],
  },
  mcdonalds: {
    lines: [
      { label: "Survey Code", meaning: "A long, dash-separated code at the very top for the mcdvoice.com survey." },
      { label: "Restaurant #", meaning: "The restaurant number in the header." },
      { label: "Order number", meaning: "The number called out when the order is ready." },
      { label: "Meal + components", meaning: "A meal prints as one priced line with its side and drink listed under it." },
      { label: "Take-Out Total", meaning: "The total line names eat-in or take-out." },
    ],
    note: "Two things make a McDonald's receipt recognisable: the long survey code at the very top, and meals printed as one line with their parts underneath rather than three separate items.",
    sources: [
      { title: "McDonald's customer survey (mcdvoice)", url: "https://www.mcdvoice.com/" },
    ],
  },
  costco: {
    lines: [
      { label: "Item number first", meaning: "Each line starts with Costco's item number, then a short name; KS marks Kirkland Signature." },
      { label: "Instant savings", meaning: "Discounts print as their own line under the item they apply to." },
      { label: "Tax flag", meaning: "A letter after the price marks taxable items." },
      { label: "**** TOTAL", meaning: "Costco's starred total line." },
      { label: "Card block", meaning: "Masked card, Chip Read, AID, Seq#, App# and the response." },
      { label: "Whse / Trm / Trn / OP", meaning: "Warehouse, terminal, transaction and operator numbers near the bottom." },
    ],
    note: "Costco receipts are checked at the door, so they are dense with numbers: item numbers on every line, instant savings beneath them, and the warehouse and terminal numbers at the end.",
    sources: [
      { title: "Chowhound: what Costco looks for on your receipt", url: "https://chowhound.com/1508140/what-costco-looks-for-customer-receipt-check" },
    ],
  },
  "best-buy": {
    lines: [
      { label: "REG / TRANS", meaning: "Register and transaction number." },
      { label: "Your cashier was…", meaning: "The cashier's name." },
      { label: "SKU per item", meaning: "Each product shows Best Buy's 7-digit SKU." },
      { label: "Card block", meaning: "Masked card and authorisation." },
      { label: "My Best Buy member", meaning: "The masked member number and points earned." },
    ],
    note: "A Best Buy receipt is short but SKU-heavy, because electronics returns and warranty claims go by the SKU. The member points line at the bottom is the other Best Buy detail.",
  },
  walgreens: {
    lines: [
      { label: "REG TRAN STORE", meaning: "Register, transaction and store numbers on one line." },
      { label: "Item lines + savings", meaning: "Products with their prices, and sale or coupon savings shown under them." },
      { label: "Untaxed items", meaning: "Items exempt from sales tax in that state print without it." },
      { label: "SALES TAX with rate", meaning: "One tax line that shows the rate." },
      { label: "Card + AUTH CODE", meaning: "Masked card and authorisation code." },
      { label: "RFN#", meaning: "A reference number near the bottom that identifies the transaction." },
    ],
    note: "The RFN# and the savings lines are the Walgreens markers, along with a pointer to myWalgreens for full reward details.",
    sources: [
      { title: "Walgreens: return policy", url: "https://www.walgreens.com/returns" },
      { title: "Wikimedia Commons: Walgreens customer receipt", url: "https://commons.wikimedia.org/wiki/File:Walgreens_customer_receipt_with_RX_number.jpg" },
    ],
  },
  // 2026-11-09: the 37 brand pages Search Console listed as "Crawled – currently
  // not indexed" (URL Inspection of every sitemap URL). Most were last crawled
  // in June or July and judged on the shared-pool copy alone. Each entry follows
  // that brand's researched layout in lib/brand-specs.ts. Cartier and Kate Spade
  // were also dropped but are left out on purpose, like Balenciaga and Versace:
  // luxury receipts are searched for fake proof of purchase.
  chipotle: {
    lines: [
      { label: "TO GO", meaning: "The order type prints across the top of the ticket." },
      { label: "Server", meaning: "The name of the crew member who rang up the order." },
      { label: "Entrée lines", meaning: "Each bowl, burrito or taco order prints as one priced line, e.g. Chicken Burrito Bowl." },
      { label: "Add-ons", meaning: "Guacamole and queso print as their own priced lines because they cost extra." },
      { label: "Tax / Total", meaning: "A single tax line, then the total." },
      { label: "Survey Code", meaning: "A long numeric code for the chipotlefeedback.com survey in the footer." },
    ],
    note: "A Chipotle receipt is short: a handful of entrées, the extras that cost more, and a survey code at the bottom. Guacamole is the line people look for, because it is the item that is charged separately.",
    sources: [
      { title: "Chipotle customer survey", url: "https://www.chipotlefeedback.com/" },
    ],
  },
  "pizza-hut": {
    lines: [
      { label: "Order type + number", meaning: "CARRYOUT or DELIVERY with the order number, e.g. CARRYOUT · Order #1184." },
      { label: "Customer", meaning: "The name the order was placed under." },
      { label: "Size + crust", meaning: "Pizzas print with size and crust first, e.g. Lg Pan Pepperoni." },
      { label: "Wings and sides", meaning: "Sides print with their piece count, e.g. 8pc Bone-Out Wings." },
      { label: "Tax / Total", meaning: "One tax line, then the total." },
      { label: "Slogan", meaning: "No One OutPizzas the Hut. in the footer." },
    ],
    note: "Pizza Hut tickets are built around the order, not a register: carryout or delivery, an order number and the customer's name come first. Size and crust lead every pizza line.",
    sources: [
      { title: "Pizza Hut Help: invoices for Pizza Hut orders", url: "https://pizzahut-helpdesk.zendesk.com/hc/en-us/articles/13637341620495-Do-you-provide-invoices-for-Pizza-Hut-orders" },
    ],
  },
  dunkin: {
    lines: [
      { label: "TAKE OUT", meaning: "The order type at the top." },
      { label: "Crew", meaning: "The crew member's first name." },
      { label: "Size first", meaning: "Drinks lead with a size code, e.g. LG Iced Coffee or MD Hot Latte." },
      { label: "Food lines", meaning: "Sandwiches and donuts print as separate priced lines." },
      { label: "Tax / Total", meaning: "One tax line, then the total." },
      { label: "Survey Code", meaning: "A code for the dunkinrunsonyou.com survey in the footer." },
    ],
    note: "The size prefix is the Dunkin' detail: SM, MD and LG lead every drink line. The survey code at the bottom is what most people keep the receipt for.",
    sources: [
      { title: "Dunkin' customer survey", url: "https://dunkinrunsonyou.com/" },
    ],
  },
  "jamba-juice": {
    lines: [
      { label: "Reg + cashier", meaning: "Register number and the team member's name." },
      { label: "Size first", meaning: "Smoothies lead with Sm, Md or Lg, e.g. Md Mango-A-Go-Go." },
      { label: "Boosts", meaning: "Add-ins such as a Protein Boost print as their own priced line." },
      { label: "Bowls", meaning: "Açaí bowls print by name, without a size." },
      { label: "Card + Auth", meaning: "Masked card number and authorisation code." },
      { label: "Rewards code", meaning: "A code to add the visit to Jamba Rewards afterwards." },
    ],
    note: "Jamba receipts are short; the rewards code makes them distinctive. Boosts print under the smoothie they were added to, so the price of each add-in is visible.",
  },
  "boba-guys": {
    lines: [
      { label: "Clean layout", meaning: "A tablet-style receipt in a sans-serif font, not a thermal printout." },
      { label: "Drink lines", meaning: "Each tea or latte prints by name, e.g. Classic Black Milk Tea." },
      { label: "Boba", meaning: "Toppings such as boba print as their own line." },
      { label: "Sales Tax", meaning: "One sales-tax line." },
      { label: "Card + contactless", meaning: "The card brand, last four digits and Contactless." },
      { label: "Auth code", meaning: "The authorisation code from the card terminal." },
    ],
    note: "Boba Guys takes orders on Square, so its receipt looks like a clean digital slip rather than a register printout, with toppings priced separately from the drink.",
  },
  "sam-s-club": {
    lines: [
      { label: "ST# OP# TE# TR#", meaning: "Club number, operator ID, terminal and transaction number on one line." },
      { label: "Short names", meaning: "Items print in abbreviated caps; MM marks the Member's Mark house brand, e.g. MM ROTIS CHKN." },
      { label: "Pack sizes", meaning: "The pack size is part of the item name, e.g. MM WATER 40PK." },
      { label: "Instant Savings", meaning: "Member discounts print as their own line under the item." },
      { label: "TAX 1", meaning: "Tax prints against a numbered rate code." },
      { label: "# ITEMS SOLD", meaning: "A count of items in the basket near the bottom." },
    ],
    note: "Sam's Club shares Walmart's receipt layout, so the ST# OP# TE# TR# line looks familiar. What differs is the club stock: bulk pack sizes and the Member's Mark MM prefix on many lines.",
    sources: [
      { title: "Sam's Club Help: Instant Savings", url: "https://help.samsclub.com/app/answers/detail/a_id/1130/~/sam%E2%80%99s-club-instant-savings%E2%84%A0-program-faq" },
    ],
  },
  "lowe-s": {
    lines: [
      { label: "LOWE'S HOME CENTERS, LLC", meaning: "The legal name printed in the header." },
      { label: "STORE / TERMINAL", meaning: "Store and terminal number." },
      { label: "SALES# / TRANS#", meaning: "A sales number and a transaction number under the - SALE - heading." },
      { label: "Long item names", meaning: "Items print with brand and spec in caps, e.g. 1/2-IN X 10-FT PVC SCH 40 PIPE." },
      { label: "TOTAL TAX", meaning: "Lowe's names the tax line TOTAL TAX." },
      { label: "INVOICE TOTAL", meaning: "The total is labelled INVOICE TOTAL, not just TOTAL." },
    ],
    note: "A Lowe's receipt reads like a building-supplies invoice: full item specs in caps, a sales number and the words INVOICE TOTAL. Those are the lines to look for when matching it to a project.",
  },
  autozone: {
    lines: [
      { label: "Store # + Reg", meaning: "The store and register number." },
      { label: "Part names", meaning: "Parts print with brand and spec, e.g. MOBIL 1 EXT PERF 5W-30 5QT." },
      { label: "Battery core charge", meaning: "A separate charge that is refunded when the old battery comes back." },
      { label: "Duralast lines", meaning: "AutoZone's own Duralast parts are named on the line, which matters for warranty claims." },
      { label: "AutoZone Rewards", meaning: "The masked phone number of the rewards account in the footer." },
    ],
    note: "The core charge is the AutoZone detail: a battery purchase prints a second line for the deposit on the old one. Warranty claims on Duralast parts start from this receipt.",
  },
  marriott: {
    lines: [
      { label: "GUEST FOLIO", meaning: "Marriott's checkout statement is a folio, not a till receipt." },
      { label: "ROOM / NAME / RATE", meaning: "Room number, the guest as SURNAME/INITIAL, and the nightly rate." },
      { label: "ARRIVE / DEPART", meaning: "Check-in and check-out dates with times." },
      { label: "MBV#", meaning: "The masked Marriott Bonvoy member number." },
      { label: "Nightly lines", meaning: "One ROOM line per night, then city fees and restaurant charges." },
      { label: "ROOM TAX / OCC TAX", meaning: "Room tax and occupancy tax print as separate lines." },
      { label: "TO BE SETTLED TO", meaning: "The card the folio was settled to, with a zero CURRENT BALANCE." },
    ],
    note: "A hotel folio lists every night separately and splits the taxes by type. The Bonvoy number and the settled balance at the bottom are the Marriott-specific parts.",
  },
  hilton: {
    lines: [
      { label: "Room No / Folio No", meaning: "The room and the folio number, plus a confirmation number." },
      { label: "Arrival / Departure", meaning: "Check-in and check-out dates with times." },
      { label: "Adult/Child", meaning: "The guest count for the room." },
      { label: "HH #", meaning: "The masked Hilton Honors member number." },
      { label: "GUEST ROOM lines", meaning: "One line per night at the room rate." },
      { label: "Occupancy taxes", meaning: "State, city and county occupancy taxes on separate lines." },
      { label: "CREDIT CARD DETAIL", meaning: "Approval code, merchant ID and transaction ID for the payment." },
    ],
    note: "Hilton folios split occupancy tax three ways (state, city and county) and close with a credit-card detail block. The Honors line notes that points post within 72 hours of checkout.",
  },
  hyatt: {
    lines: [
      { label: "INVOICE + Folio No.", meaning: "Hyatt's statement is headed INVOICE, with a folio number." },
      { label: "Guest address", meaning: "The guest's name and home address print under the header." },
      { label: "Room / Arrival / Departure", meaning: "Room number and the stay dates." },
      { label: "Confirmation No. / Folio Window", meaning: "The booking confirmation and which folio window the charges sit on." },
      { label: "Accommodation lines", meaning: "One line per night." },
      { label: "Occupancy taxes with rates", meaning: "State and county occupancy taxes, each with its percentage." },
      { label: "World of Hyatt Summary", meaning: "Membership number and qualifying nights at the bottom." },
    ],
    note: "Hyatt prints the tax rate inside each tax line and ends with a World of Hyatt summary. The folio-window number matters when a stay is split between two payers.",
  },
  avis: {
    lines: [
      { label: "RENTAL AGREEMENT NUMBER", meaning: "The agreement number that identifies the rental." },
      { label: "Vehicle", meaning: "Avis car number, plate and description, e.g. GRY TOYOTA CAMRY." },
      { label: "Odometer and fuel", meaning: "Odometer and fuel gauge readings when the car went out and came back." },
      { label: "Pickup / Return", meaning: "Locations and date-times for both ends of the rental." },
      { label: "TIME & MILEAGE", meaning: "The daily rate × days, with the mileage allowance." },
      { label: "Fees", meaning: "Facility, licence recovery, energy recovery and concession fees, each on its own line." },
      { label: "Optional products", meaning: "Loss Damage Waiver and other cover, marked Accepted or Declined." },
    ],
    note: "A car-rental receipt documents the car as much as the charge: odometer readings, fuel levels and the declined or accepted cover. The long list of per-day fees is normal for an airport rental.",
    sources: [
      { title: "Avis: fees and taxes", url: "https://avis.ca/en/customer-service/faqs/canada/fees-taxes" },
    ],
  },
  joann: {
    lines: [
      { label: "REG + Cashier", meaning: "Register number and cashier name." },
      { label: "Item names", meaning: "Fabric and notions print in caps, e.g. GUTERMANN SEW-ALL THREAD 110YD." },
      { label: "Discounts", meaning: "Sale and coupon savings print under the item." },
      { label: "TAX / TOTAL", meaning: "One tax line, then the total." },
      { label: "Bounce-back coupon", meaning: "A Stop back and save! offer with a valid-through date at the bottom." },
    ],
    note: "JOANN receipts are known for the coupon at the bottom, a percentage off one regular-priced item with an expiry date. Fabric prints by the product, with the cut length in the description.",
  },
  "raising-canes": {
    lines: [
      { label: "Check Number", meaning: "The check number for the order." },
      { label: "Fiscal Transaction ID", meaning: "A long date-and-time based transaction ID." },
      { label: "Order Type", meaning: "Drive Thru, Dine In or Carry Out." },
      { label: "Quoted combo names", meaning: "Combos print in quotes, e.g. 'BOX COMBO' or 'CANIAC COMBO'." },
      { label: "Extra sauce", meaning: "An extra Cane's Sauce prints as its own line." },
      { label: "Order-type total", meaning: "The total is named for the order type, e.g. Drive Thru Total." },
      { label: "Customer's Copy", meaning: "A footer with Customer Relations contact details." },
    ],
    note: "Raising Cane's prints its combo names in quotation marks and names the total after the order type. Those two details make the receipt easy to recognise.",
  },
  applebees: {
    lines: [
      { label: "Server + table", meaning: "The server's name and table number, e.g. TB#14." },
      { label: "GUESTS", meaning: "The number of people at the table." },
      { label: "Check #", meaning: "The check number for the table." },
      { label: "Abbreviated items", meaning: "Dishes and drinks print in short caps, e.g. BOURBON ST STEAK." },
      { label: "TAX / Total Due", meaning: "Tax, then Total Due." },
      { label: "Survey Code", meaning: "A talktoapplebees.com survey code, valid for three days." },
    ],
    note: "As a sit-down restaurant, Applebee's prints the table, guest count and server, which matter when a bill is split or tipped. The survey block takes up the bottom third.",
  },
  "red-lobster": {
    lines: [
      { label: "Server / Table / Guests", meaning: "Who served the table, the table number and how many people ate." },
      { label: "Check", meaning: "The check number." },
      { label: "Dishes by name", meaning: "Menu names such as Ultimate Feast or Walt's Favorite Shrimp." },
      { label: "Soups and drinks", meaning: "Each prints as its own line, with the cup or bowl size." },
      { label: "Tax / Total", meaning: "One tax line, then the total before tip." },
    ],
    note: "Red Lobster checks follow the sit-down pattern: server, table and guest count in the header, then the full menu names. My Red Lobster Rewards points are tied to the check, not printed on it.",
    sources: [
      { title: "Red Lobster: My Red Lobster Rewards FAQ", url: "https://www.redlobster.com/rewards/faq" },
    ],
  },
  portillos: {
    lines: [
      { label: "Reg + cashier", meaning: "Register number and cashier name." },
      { label: "Chicago staples", meaning: "Hot Dog, Italian Beef and Chocolate Cake Slice print by name." },
      { label: "Sizes", meaning: "Fries and drinks lead with size, e.g. Large Fries." },
      { label: "AUTH / ENTRY", meaning: "Authorisation code and how the card was read, e.g. CONTACTLESS." },
      { label: "TOTAL", meaning: "The total after one tax line." },
    ],
    note: "Portillo's receipts are simple counter tickets; the menu gives them away. Italian beef and chocolate cake on one slip is about as Chicago as a receipt gets.",
  },
  "noodles-company": {
    lines: [
      { label: "Host + register", meaning: "The host or register name and the team member." },
      { label: "Indented add-ons", meaning: "Proteins and add-ins print indented under the dish they belong to." },
      { label: "After Order Add-On", meaning: "Items added after the order was rung up print under this heading." },
      { label: "TO GO Total", meaning: "The total names the order type." },
      { label: "Signature line", meaning: "VISA with masked digits, then a SIGNATURE line." },
      { label: "Survey code", meaning: "A tellnoodles.com code that earns a reward on the next visit." },
    ],
    note: "The indented add-ons are the Noodles & Company detail: grilled chicken prints under the pad thai it was added to, with its own price.",
  },
  "blue-bottle-coffee": {
    lines: [
      { label: "Cafe name", meaning: "The specific cafe, e.g. Blue Bottle Coffee - Franklin St." },
      { label: "Clean layout", meaning: "A Square-style digital receipt in a sans-serif font." },
      { label: "Drink + milk", meaning: "Alternative milks print as their own line under the drink, e.g. Oat Milk." },
      { label: "Pastries", meaning: "Food such as a Liège waffle prints separately." },
      { label: "Sales Tax / Total", meaning: "One tax line, then the total." },
    ],
    note: "Blue Bottle runs on Square, so receipts are usually emailed or texted. The cafe name in the header matters, because each location prints its own.",
  },
  "pret-a-manger": {
    lines: [
      { label: "POS / Till", meaning: "The till number, e.g. 2 - Till 2, with the team member's name." },
      { label: "TAKE AWAY", meaning: "Eat-in or take-away prints as a line, because in the UK it changes the VAT." },
      { label: "Item names in caps", meaning: "FLAT WHITE, CHICKEN CAESAR BACON BAG and so on." },
      { label: "VAT INCLUDED", meaning: "Prices already include VAT, and the receipt says so." },
      { label: "INCLUSIVE TOTAL DUE", meaning: "Pret's wording for the total." },
    ],
    note: "UK receipts show the VAT inside the price, and Pret's take-away line matters: hot food and drink are taxed whether you eat in or not, but some cold items are taxed only when eaten in.",
  },
  "caffe-nero": {
    lines: [
      { label: "Download our App", meaning: "The app prompt prints above the order." },
      { label: "Shift + CHK", meaning: "A shift line and the check number." },
      { label: "Take Away / Drink In", meaning: "The order type, which sets the VAT." },
      { label: "Drink + Classico + milk", meaning: "Each coffee prints with its blend (Classico) and milk on separate lines." },
      { label: "VAT 20 %", meaning: "The VAT amount at the standard rate." },
      { label: "Check Closed", meaning: "A dashed line marking the check as paid." },
    ],
    note: "Caffè Nero splits each coffee into drink, blend and milk lines, and prints whether it was a take-away. That decides the VAT on food.",
  },
  "winco-foods": {
    lines: [
      { label: "Abbreviated items", meaning: "Produce prints as type, then variety, e.g. LETT,ROMAINE or ROOT,GINGER." },
      { label: "Weights", meaning: "Bulk items carry the weight in the name, e.g. POTATOES,10#." },
      { label: "WINCO house brand", meaning: "Store-brand items start with WINCO." },
      { label: "Debit block", meaning: "US DEBIT, Chip Read, Verified By PIN, AID and approval code." },
      { label: "Oper / Trx / Term / Store", meaning: "Operator, transaction, terminal and store numbers at the end." },
    ],
    note: "WinCo is employee-owned and debit-heavy, so many receipts end with a PIN-verified debit block. The comma-style produce names are the other giveaway.",
  },
  mercadona: {
    lines: [
      { label: "Company + NIF", meaning: "MERCADONA, S.A. with its Spanish tax ID, A-46103834." },
      { label: "FACTURA SIMPLIFICADA", meaning: "The simplified invoice number. In Spain a till receipt is a simplified invoice." },
      { label: "OP", meaning: "The operator number." },
      { label: "Item names in Spanish", meaning: "LECHE ENTERA, BARRA DE PAN and so on, in caps." },
      { label: "IVA 4% / 10% / 21%", meaning: "VAT split by rate: basic food, other food and everything else." },
      { label: "TOTAL (€)", meaning: "The total in euros." },
    ],
    note: "A Mercadona ticket is legally a factura simplificada, which is why it carries the company tax ID and a numbered invoice. The three-rate IVA table at the bottom shows how much tax each kind of product carried.",
    sources: [
      { title: "TaxDown: what a factura simplificada is", url: "https://taxdown.es/informacion-autonomos/factura-simplificada" },
    ],
  },
  kohls: {
    lines: [
      { label: "Store / register / transaction", meaning: "A slash-separated number line, e.g. 0731/0010/4418/6." },
      { label: "ID#", meaning: "A long transaction ID used for returns." },
      { label: "Department names", meaning: "Items print by department, e.g. MENS KNIT TOPS or BATH TOWELS." },
      { label: "Savings", meaning: "Offers such as 15% SPECIAL OFFER print as their own lines, with TOTAL SAVED at the end." },
      { label: "Survey block", meaning: "kohls.com/survey with a store number and access code, valid 48 hours." },
    ],
    note: "Kohl's receipts are about savings: offers, Kohl's Cash and a TOTAL SAVED line. Items print by department rather than product name.",
  },
  "williams-sonoma": {
    lines: [
      { label: "Order confirmation", meaning: "An online receipt that opens with Thanks! Your Order's all set!" },
      { label: "Order number", meaning: "A 12-digit order number." },
      { label: "Shipping To", meaning: "The delivery name, address and phone." },
      { label: "Delivery and Gift Options", meaning: "Shipping method and whether gift wrap was added." },
      { label: "Full product names", meaning: "Brand, product and size, e.g. All-Clad D3 Stainless-Steel Fry Pan, 10\"." },
      { label: "Order Total", meaning: "Tax, then Order Total." },
    ],
    note: "Most Williams Sonoma purchases are confirmed online, so the receipt is an order page with shipping and gift options, not a till slip.",
  },
  rei: {
    lines: [
      { label: "REI Co-op", meaning: "REI is a co-op, and the header says so." },
      { label: "Full product names", meaning: "Brand and model, e.g. HOKA Speedgoat 6 Trail Running Shoes." },
      { label: "Member number", meaning: "Members' purchases are tied to their membership, which tracks the annual member reward." },
      { label: "Tax / Total", meaning: "One tax line, then the total." },
    ],
    note: "The membership link is the REI-specific part: member purchases count toward the annual member reward, and REI can look them up for returns.",
    sources: [
      { title: "REI: membership", url: "https://www.rei.com/membership" },
    ],
  },
  arco: {
    lines: [
      { label: "ampm # + ARCO", meaning: "ARCO stations print the ampm store number in the header." },
      { label: "Site + Pump", meaning: "The site ID and the pump number." },
      { label: "Fuel line", meaning: "The grade and pump, e.g. UNLEADED CR #04, with gallons × price." },
      { label: "Card block", meaning: "Masked card, transaction number, approval code, entry method and mode." },
      { label: "ORIGINAL / CUSTOMER COPY", meaning: "Marks the copy as the customer's." },
    ],
    note: "ARCO pumps are paired with ampm stores, so the receipt carries both names. Fuel prints as one line with the gallons and price per gallon, then the payment details.",
  },
  "spirit-airlines": {
    lines: [
      { label: "Your Itinerary Receipt", meaning: "An emailed receipt, not a paper one." },
      { label: "Confirmation Code", meaning: "The six-character booking code." },
      { label: "Flights", meaning: "Date, flight number such as NK1123, and the departure and arrival times." },
      { label: "Passenger + Free Spirit #", meaning: "The passenger's name and loyalty number." },
      { label: "Taxes and carrier charges", meaning: "Federal excise tax, security fee, segment fee and others, each on its own line." },
      { label: "BAGS / SEATS", meaning: "Bags and seat choices are separate charges, because the fare covers neither." },
      { label: "TOTAL PAID", meaning: "The total charged for the booking." },
    ],
    note: "Spirit sold the fare, bags and seats separately, so its receipt is longer than most airlines': each extra is a line, and the government fees are broken out one by one. Spirit Airlines stopped flying on May 2, 2026, so a Spirit receipt is for a booking made before then.",
    sources: [
      { title: "NPR via OPB: Spirit Airlines ceases operations (May 2, 2026)", url: "https://www.opb.org/article/2026/05/02/spirit-airlines-says-it-will-cease-operations/" },
    ],
  },
  bolt: {
    lines: [
      { label: "Invoice no. + Recipient", meaning: "A ride invoice addressed to the rider." },
      { label: "Issued on behalf of", meaning: "Bolt issues the invoice for the driver's company, whose name, address, registration and VAT number print below." },
      { label: "Start / Finish", meaning: "Pickup and drop-off addresses with the start time." },
      { label: "Trip Fee", meaning: "The fare for the ride." },
      { label: "VAT", meaning: "VAT at the local rate on transport." },
      { label: "Total including VAT", meaning: "The total in the local currency." },
    ],
    note: "A Bolt receipt is an invoice from the driver's business, issued by Bolt on their behalf. That is why it carries someone else's VAT number. In the EU this is the document an expense claim needs.",
    sources: [
      { title: "Bolt Support: ride receipts", url: "https://bolt.eu/en-lv/support/articles/360017382159/" },
    ],
  },
  "just-eat": {
    lines: [
      { label: "Order confirmation", meaning: "An email saying the restaurant has received the order." },
      { label: "Order number", meaning: "Just Eat's order number." },
      { label: "Restaurant + address", meaning: "The restaurant that cooked the food, under Just to confirm." },
      { label: "Deliver to", meaning: "The delivery address." },
      { label: "Dishes", meaning: "Each dish with quantity and price." },
      { label: "VAT / Total", meaning: "VAT, then the total including delivery and service charges." },
    ],
    note: "A Just Eat receipt names two businesses: Just Eat and the restaurant that made the food. The restaurant's phone number is printed in case the order is wrong.",
  },
  gopuff: {
    lines: [
      { label: "Order + delivered date", meaning: "Gopuff's order number and the delivery date." },
      { label: "Branded items", meaning: "Products by brand and size, e.g. Tide PODS Original 16ct." },
      { label: "Order fee", meaning: "A delivery fee, waived for FAM members." },
      { label: "Small order fee", meaning: "Added when the basket is under the minimum." },
      { label: "Tax / Tip / Total", meaning: "Tax and tip, then the total." },
    ],
    note: "Gopuff receipts are emailed, and the fees tell the story: order fee, small-order fee and tip sit between the items and the total.",
    sources: [
      { title: "Gopuff FAQ: fees", url: "https://gopuff.com/e/faq" },
    ],
  },
  slack: {
    lines: [
      { label: "Receipt + invoice number", meaning: "A receipt number and the invoice it pays." },
      { label: "Date paid", meaning: "When the card was charged." },
      { label: "Payment method", meaning: "Card brand and last four digits." },
      { label: "Bill to", meaning: "The company's name and billing address." },
      { label: "Billing period", meaning: "The dates the plan covers." },
      { label: "Plan line", meaning: "The plan and seats, e.g. Pro monthly plan." },
      { label: "Workspace URL", meaning: "The Slack workspace the plan belongs to, in the footer." },
    ],
    note: "A Slack receipt is a SaaS billing document: there are no items, only a plan, a billing period and the workspace it covers. The billing period is what an accountant needs.",
    sources: [
      { title: "Slack Help: vendor and remittance details", url: "https://slack.com/help/articles/115005855543-Vendor-and-remittance-details-for-Slack" },
    ],
  },
  notion: {
    lines: [
      { label: "Invoice number", meaning: "Plus a separate sequential invoice number." },
      { label: "WORKSPACE", meaning: "The workspace name and its billing email." },
      { label: "BILLED TO", meaning: "The name and address on the account." },
      { label: "STATUS", meaning: "Paid or open." },
      { label: "Plan recurring charges", meaning: "The plan, seat count and From–To billing dates, e.g. Plus Plan Monthly x 3 members." },
      { label: "Total due", meaning: "Tax and the total." },
    ],
    note: "Notion invoices name the workspace as well as the person billed, and price the plan per member. A team plan shows the seat count on the line.",
    sources: [
      { title: "Notion Help: invoices", url: "https://www.notion.com/en-gb/help/invoices" },
    ],
  },
  canva: {
    lines: [
      { label: "Tax Invoice", meaning: "Canva's heading, because Canva is an Australian company." },
      { label: "Invoice no.", meaning: "The invoice number." },
      { label: "To", meaning: "The account holder's name and email." },
      { label: "Subscription line", meaning: "The plan and term, e.g. Canva Pro (yearly)." },
      { label: "Includes tax", meaning: "Tax is shown as included in the price, not added on." },
      { label: "Total charged", meaning: "The amount charged to the card." },
    ],
    note: "Canva's receipt is headed Tax Invoice and shows tax as included in the price, following its Australian origin. The seller named on it depends on your country.",
    sources: [
      { title: "Canva Help: finding and reading invoices", url: "https://www.canva.com/help/find-read-invoices/" },
    ],
  },
  patreon: {
    lines: [
      { label: "Receipt #", meaning: "Patreon's receipt number." },
      { label: "Provided by", meaning: "Patreon's own name and San Francisco address." },
      { label: "Provided to", meaning: "The patron's name and email." },
      { label: "Creator + tier", meaning: "One line per membership, naming the creator and tier." },
      { label: "Tax", meaning: "Sales tax or VAT as an extra line where it applies." },
      { label: "Total", meaning: "The total charged that billing date." },
    ],
    note: "A Patreon receipt can bundle several creators in one charge, each as a creator-and-tier line. Patreon is the seller of record, so its name and address appear, not the creator's.",
    sources: [
      { title: "Patreon Help: finding your billing history", url: "https://support.patreon.com/hc/en-us/articles/115002958303-Where-do-I-find-my-billing-history" },
    ],
  },
  ups: {
    lines: [
      { label: "The UPS Store #", meaning: "The franchise store number in the header." },
      { label: "Associate + Trans #", meaning: "The associate's name and transaction number." },
      { label: "Service line", meaning: "The shipping service, e.g. UPS Ground." },
      { label: "Packing", meaning: "Boxes and pack-and-ship services as their own lines." },
      { label: "Tracking number", meaning: "Printed with the shipment, starting 1Z." },
      { label: "Card + AUTH", meaning: "Masked card and authorisation code." },
    ],
    note: "A UPS Store receipt is also the shipping record: the tracking number is on it, and boxes and packing are charged apart from postage.",
  },
  cinemark: {
    lines: [
      { label: "Transaction Details", meaning: "An emailed purchase confirmation." },
      { label: "Order + confirmation number", meaning: "The order number and a long confirmation number." },
      { label: "Film + rating", meaning: "The film title and its rating." },
      { label: "Showtime + seats", meaning: "The date, time and reserved seats, e.g. H7, H8." },
      { label: "Ticket type", meaning: "Format and admission, e.g. XD General Admission." },
      { label: "Concessions", meaning: "Pre-ordered popcorn and drinks as their own lines." },
      { label: "Purchase Total", meaning: "The total and when the card was charged." },
    ],
    note: "Cinemark's receipt is a booking confirmation, so the showtime and seats matter as much as the price. Concessions bought with the tickets print on the same receipt.",
    sources: [
      { title: "Cinemark: tickets, purchases and refunds FAQ", url: "https://cinemark.com/faq-tickets-purchases-refunds" },
    ],
  },
  "wendy-s": {
    lines: [
      { label: "Restaurant #", meaning: "The restaurant number, which the survey asks for." },
      { label: "Cashier", meaning: "The name of the crew member who took the order." },
      { label: "DRIVE THRU", meaning: "The order type, printed with the order number such as ORDER 66." },
      { label: "Combo lines", meaning: "A combo prints as one priced line, with its side and drink listed underneath, e.g. Dave's Single Combo." },
      { label: "Size first", meaning: "Fries, drinks and Frostys lead with a size, e.g. Med Chocolate Frosty." },
      { label: "Card + auth", meaning: "The masked card number and authorization code." },
      { label: "Survey + Validation Code", meaning: "A wendyswantstoknow.com survey prompt with a blank line for the validation code." },
    ],
    note: "The Wendy's footer is what people keep the receipt for: the survey asks for the restaurant number, date and time printed above, then gives a validation code to write on the blank line. Combos print as a single price with the side and drink listed under it.",
    sources: [
      { title: "Wendy's customer survey", url: "https://www.wendyswantstoknow.com/" },
    ],
  },
  "tim-hortons": {
    lines: [
      { label: "Store #", meaning: "The store number prints in the header with the street address." },
      { label: "Order # · Take Out", meaning: "The order number and order type on one line." },
      { label: "Cashier", meaning: "The team member's first name." },
      { label: "Size first", meaning: "Coffee leads with a size, e.g. Lg Original Blend." },
      { label: "Coffee order", meaning: "Cream and sugar print under the coffee, e.g. Double Double." },
      { label: "Timbits count", meaning: "Timbits print with how many are in the box, e.g. 20 Timbits." },
      { label: "HST", meaning: "In Ontario the tax line is HST, the combined federal and provincial sales tax, and prices are in Canadian dollars." },
      { label: "Survey code + GUEST COPY", meaning: "A long code for the Tell Tims survey at telltims.ca, then GUEST COPY." },
    ],
    note: "A Tim Hortons receipt is Canadian first: prices in CAD and an HST line instead of a US sales tax. The coffee order is spelled out under each cup, and the survey code at the bottom is what Tell Tims asks for.",
    sources: [
      { title: "Tim Hortons Help: redeeming a Tell Tims survey offer", url: "https://help.timhortons.ca/hc/en-ca/articles/33456675818395-How-do-I-redeem-my-Tell-Tims-Survey-offer" },
    ],
  },
  nordstrom: {
    lines: [
      { label: "STORE REG TRANS", meaning: "Store, register and transaction number on one line under the header." },
      { label: "Salesperson", meaning: "The ID number of the salesperson who rang up the sale." },
      { label: "Item + number", meaning: "Each item prints in caps with the brand first, e.g. ZELLA LIVE IN HIGH WAIST LEGGING, plus a 12-digit item number." },
      { label: "Sales Tax", meaning: "One sales-tax line before the total." },
      { label: "Card block", meaning: "Card brand and masked number, ENTRY (such as CHIP) and AUTH code." },
      { label: "THE NORDY CLUB", meaning: "The masked member number of the Nordy Club loyalty account." },
      { label: "Returns line", meaning: "A note that returns are handled case by case, with a pointer to nordstrom.com." },
    ],
    note: "Nordstrom sells many outside brands, so each line leads with the brand name. Two things are Nordstrom's own: the salesperson ID near the top and the Nordy Club member line after the payment. The return note gives no fixed number of days.",
  },
  "playstation-store": {
    lines: [
      { label: "Thank you for your purchase", meaning: "An emailed confirmation, not a till receipt." },
      { label: "Online ID", meaning: "The PlayStation Network account the content was bought on." },
      { label: "Order Number", meaning: "The order number for the purchase." },
      { label: "Date and Time of Purchase", meaning: "When the order was placed." },
      { label: "Item / Price", meaning: "Games and subscriptions by name, e.g. PlayStation Plus Essential: 12 Month Subscription." },
      { label: "Payment", meaning: "The card brand and last four digits on one line." },
      { label: "Current Wallet Amount", meaning: "The PSN wallet balance left after the purchase." },
      { label: "Right to cancel", meaning: "A notice that cancelling may not apply once a download or stream has started." },
    ],
    note: "A PlayStation Store receipt identifies the buyer by Online ID rather than by name or address, and it reports the wallet balance after the purchase. It is sent on behalf of Sony Interactive Entertainment LLC from a send-only address.",
  },
  "southwest-airlines": {
    lines: [
      { label: "Confirmation #", meaning: "The six-character booking code." },
      { label: "Passenger + Rapid Rewards #", meaning: "The traveler's name and loyalty number." },
      { label: "Ticket #", meaning: "The 13-digit ticket number." },
      { label: "Flight sections", meaning: "One block per flight with date, flight number, Nonstop or connecting, and departure and arrival with airport codes." },
      { label: "Fare", meaning: "The fare type bought for each flight, e.g. Choice." },
      { label: "Base Fare", meaning: "The fare before government charges, under a heading with the confirmation code." },
      { label: "Taxes and fees", meaning: "U.S. Transportation Tax, 9/11 Security Fee, Flight Segment Tax and Passenger Facility Charge, each on its own line." },
      { label: "Fare Rules", meaning: "A note that leftover travel funds can be used by the passenger named on the ticket." },
    ],
    note: "Southwest emails the itinerary and the trip receipt together, so the flights come first and the money second. Each flight shows its own fare type, and the fare rules say any remaining travel funds stay with the named passenger.",
  },
  "h-m": {
    lines: [
      { label: "Store number", meaning: "The store number prints in the header with the address." },
      { label: "Till + cashier", meaning: "The till number and the cashier's first name." },
      { label: "Article / Price", meaning: "H&M heads the item column Article." },
      { label: "Article lines", meaning: "Each item prints with fit, color and size, e.g. Regular Fit T-shirt Black M, plus a 10-digit article number." },
      { label: "Member discount", meaning: "The H&M Member welcome discount is noted in the footer." },
      { label: "Sales Tax", meaning: "One sales-tax line before the total." },
      { label: "Card + auth", meaning: "The masked card number and authorization code." },
      { label: "Return terms", meaning: "Returns within 30 days with the receipt and tags attached; in-store returns are free." },
    ],
    note: "H&M calls its items articles, and each one prints with its color and size in the name, and carries a 10-digit article number. The return terms ask for the tags to still be attached, not just the receipt.",
    sources: [
      { title: "H&M customer service: returns", url: "https://www2.hm.com/en_us/customer-service/return-link.html" },
    ],
  },
  "jimmy-john-s": {
    lines: [
      { label: "Store #", meaning: "The store number." },
      { label: "Order Type", meaning: "Pickup or delivery." },
      { label: "Name", meaning: "The name the order was placed under, in caps." },
      { label: "ORDER number", meaning: "The order number called out at the counter." },
      { label: "Numbered sandwiches", meaning: "Sandwiches print by menu number and length, e.g. #9 Italian Night Club 8\"." },
      { label: "Changes", meaning: "Edits such as No Onion or Add Hot Peppers print under the sandwich." },
      { label: "Sides", meaning: "Jimmy Chips, pickles and drinks print as their own priced lines." },
      { label: "Card + Auth", meaning: "The card brand, masked number and authorization code." },
    ],
    note: "Jimmy John's sandwiches print by their menu number, so a #4 or #9 on the line is the sandwich itself, followed by its length and any changes. The footer points to Freaky Fast Rewards in the app.",
  },
  "white-castle": {
    lines: [
      { label: "GUEST SATISFACTION SURVEY", meaning: "A survey block at the top offering two free sliders for completing it at survey.whitecastle.com." },
      { label: "White Castle # + Sale #", meaning: "The restaurant number and the sale number the survey asks for." },
      { label: "Enter Validation Code Here", meaning: "A blank line for the code, with coupon terms: it expires three weeks after the receipt date." },
      { label: "Team Member #", meaning: "The number of the team member who took the order." },
      { label: "*** To Go *** + Register #", meaning: "The order type and register number." },
      { label: "Short item codes", meaning: "Items print as abbreviated codes, e.g. ORIG SLIDER, with the quantity in a column." },
      { label: "Grand Total", meaning: "Tax, then a Grand Total, with no separate subtotal line." },
      { label: "Customer #", meaning: "The order number called at pickup." },
    ],
    note: "White Castle puts the survey before the food: the free-slider offer, the restaurant and sale numbers and a blank for the validation code take up the top half of the slip, with a line saying the survey is available in Spanish. The order follows in short codes below.",
  },
  "church-s-chicken": {
    lines: [
      { label: "Restaurant #", meaning: "The restaurant number under the Church's Texas Chicken header." },
      { label: "Check + Drive-Thru", meaning: "The check number and order type." },
      { label: "Combo lines", meaning: "A combo prints as one priced line, e.g. Combo 2PC Spicy Mix, with each piece, the Honey-Butter Biscuit, side and drink listed under it." },
      { label: "Upgrades", meaning: "A side swap such as Baked Mac & Cheese adds a small priced line under the combo." },
      { label: "Sales Tax", meaning: "One sales-tax line before the total." },
      { label: "Visa Tendered", meaning: "The tender line naming how the order was paid." },
      { label: "Card block", meaning: "Card Type, masked Card Number, Authorization, Entry Mode, Application Label and AID." },
    ],
    note: "Church's combos spell out every piece of chicken, dark or white, along with the biscuit, side and drink, so the line under one combo can run five rows deep. The card details print as a labelled list rather than a single line.",
  },
  "h-e-b": {
    lines: [
      { label: "H-E-B # + Lane", meaning: "The store number in the header and the checkout lane under it." },
      { label: "Item names", meaning: "Short names in caps, with HEB marking the house brand, e.g. HEB WHOLE MILK GAL." },
      { label: "Weighed items", meaning: "Produce and meat print with the weight in pounds and the price per pound, e.g. BANANAS." },
      { label: "Untaxed groceries", meaning: "Food lines carry no tax; household items such as paper towels do." },
      { label: "Item discount", meaning: "A sale price prints as a discount under the item it applies to." },
      { label: "SALES TAX / TOTAL", meaning: "One sales-tax line, then the total." },
      { label: "YOU SAVED", meaning: "The total of the discounts on the order." },
      { label: "AUTH + ENTRY", meaning: "The authorization code and how the card was presented, e.g. CONTACTLESS." },
    ],
    note: "An H-E-B receipt mixes taxed and untaxed lines, because Texas does not tax most groceries, and weighed produce and meat print with their pounds and price per pound. The footer gives a 90-day return window with the receipt.",
    sources: [
      { title: "H-E-B refund policy", url: "https://images.heb.com/is/content/HEBGrocery/PDF/heb-refund-policy.pdf" },
    ],
  },
  "banana-republic": {
    lines: [
      { label: "Barcode at the top", meaning: "A barcode prints above the transaction details, not at the bottom." },
      { label: "Trans. / Store / Reg.", meaning: "Transaction, store and register numbers, each on its own line." },
      { label: "Valid No. + Cashier", meaning: "A validation number and the cashier's ID number." },
      { label: "Style number", meaning: "Each item prints by name with a style number and a four-digit code, e.g. 791034 0002." },
      { label: "Item Discount", meaning: "A percentage markdown prints under each item it applies to." },
      { label: "T flag", meaning: "A T after the price marks the item as taxable." },
      { label: "T1 Tax", meaning: "The tax line names the rate code and percentage, e.g. T1 (8.625%) Tax." },
      { label: "Total Discount / You Saved", meaning: "The sum of the markdowns on the order." },
    ],
    note: "Banana Republic prints its barcode at the top and lists a percentage discount under each item, so a sale receipt shows the original price and the markdown line by line. The card block ends with the Application Label and AID from the terminal.",
  },
  adidas: {
    lines: [
      { label: "Store number + name", meaning: "The store's number and name in the header, e.g. 0417 - Chicago Michigan Ave." },
      { label: "Sales Receipt", meaning: "The heading above the items." },
      { label: "Item / Selling Price", meaning: "The column headings for the item list." },
      { label: "Article number first", meaning: "Each line leads with the six-character article code, e.g. B75806." },
      { label: "Name, color, size", meaning: "The product name followed by a color code and size, e.g. Samba OG M FTWWHT ,10." },
      { label: "Total tax", meaning: "One tax line before the total." },
      { label: "Card block", meaning: "Pref. name (such as VISA CREDIT), Auth. code and the masked card." },
      { label: "ORIGINAL + REFUND POLICY", meaning: "Marks the receipt as the original, and gives a 30-day return window with a link to adidas.com/storereturns." },
    ],
    note: "An adidas receipt leads every line with the six-character article code, then the product name with a color code and size, so the exact colorway and size bought are on the slip. The footer marks it ORIGINAL above a 30-day refund policy.",
  },
  "academy-sports": {
    lines: [
      { label: "Store name + phone", meaning: "The store's name in caps with its phone number, e.g. ACADEMY KATY FREEWAY." },
      { label: "SALE line", meaning: "A row of reference numbers with the word SALE." },
      { label: "Item + SKU", meaning: "Each description is followed by a slash and the SKU, e.g. MAGELLAN 30 OZ TUMBLER / 110230018." },
      { label: "MARKDOWN", meaning: "A price reduction prints under the item it applies to." },
      { label: "8.25% SALES TAX", meaning: "The tax line carries the rate in its label." },
      { label: "ITEM COUNT", meaning: "The number of items in the basket." },
      { label: "TOTAL USD$", meaning: "Academy's label for the total." },
      { label: "Card block", meaning: "MID, TID, RRN, PIN or chip verification, sequence, AUTH, mode and AID from the terminal." },
    ],
    note: "Academy prints one of the longer card blocks of any retailer, with merchant, terminal and reference numbers listed out. The footer invites feedback within 72 hours at academyfeedback.com.",
    sources: [
      { title: "Academy Sports + Outdoors customer survey", url: "https://www.academyfeedback.com/Survey.aspx?c=592316" },
    ],
  },
  "tiffany-co": {
    lines: [
      { label: "TIFFANY & CO. + store", meaning: "The store prints by location in caps, e.g. SHORT HILLS." },
      { label: "Sales Professional", meaning: "The name of the person who made the sale." },
      { label: "STORE / REG / TRAN", meaning: "Store, register and transaction numbers on one line." },
      { label: "Item lines", meaning: "Abbreviated descriptions with the metal, e.g. SS for sterling silver or 18K RG for rose gold, and a long item number." },
      { label: "Size", meaning: "Bracelets and rings print their size under the item, e.g. SIZE MEDIUM." },
      { label: "Tax line", meaning: "The tax prints with a jurisdiction code and the rate instead of the word Tax." },
      { label: "VISA CHARGE", meaning: "The card type, masked account number and AUTH code." },
      { label: "CUSTOMER COPY", meaning: "Followed by a note that the terms and conditions of sale are on the reverse." },
    ],
    note: "A Tiffany & Co. receipt is a plain thermal slip despite the price of what is on it. Each line spells out the metal in abbreviations next to a long item number, sizes print under the piece, and the terms of sale are on the back.",
    sources: [
      { title: "Tiffany & Co. return policy", url: "https://www.tiffany.com/policy/return-policy/" },
    ],
  },
  "kay-jewelers": {
    lines: [
      { label: "Store # + mall", meaning: "The store number and the mall it is in." },
      { label: "Sales Associate + Reg", meaning: "The associate's name and register number." },
      { label: "Item number first", meaning: "Each line leads with the item number, then the description." },
      { label: "Carat and metal", meaning: "Jewelry prints with total carat weight and metal, e.g. 1/4 ct tw Diamond Hoop Earrings 10K Yellow Gold." },
      { label: "Lifetime Protection Plan", meaning: "The protection plan prints as its own priced line." },
      { label: "Gift box", meaning: "Packaging prints as a line at no charge." },
      { label: "Card + auth", meaning: "The masked card number and authorization code." },
      { label: "Signature line", meaning: "A line for the customer's signature at the bottom." },
    ],
    note: "A Kay receipt doubles as the service record: the footer asks you to bring it with the jewelry for Lifetime Protection Plan service, and notes that the diamond guarantee needs an inspection at a Kay store every six months.",
    sources: [
      { title: "Kay: Lifetime Protection Plan", url: "https://www.kay.com/lifetime-protection-plan" },
      { title: "Kay: jewelry and engagement ring warranty", url: "https://www.kay.com/warranty-for-jewelry-engagement-rings" },
    ],
  },
  jetblue: {
    lines: [
      { label: "This is not your boarding pass", meaning: "The trip receipt is an email, and it says so at the top." },
      { label: "Confirmation code", meaning: "The six-letter booking code." },
      { label: "Date of request", meaning: "When the receipt was requested or issued." },
      { label: "Flight sections", meaning: "One block per flight with the B6 flight number, route with airport codes, times, fare (e.g. Blue) and seat." },
      { label: "Traveler", meaning: "The name as SURNAME/FIRST, the ticket number and the masked TrueBlue number." },
      { label: "YOUR PAYMENT", meaning: "Fare, extras such as an Even More Space seat, and each tax or fee on its own line." },
      { label: "Total paid + Form of payment", meaning: "The total and the card it was charged to." },
    ],
    note: "JetBlue's receipt lists extras bought with the booking, such as an Even More Space seat, as their own lines next to the fare. Flights are numbered with JetBlue's B6 code, and the footer states that the total covers fare, taxes, fees and extras.",
    sources: [
      { title: "JetBlue Help: receipts and itineraries", url: "https://www.jetblue.com/help/receipts-and-itineraries" },
    ],
  },
  "ritz-carlton": {
    lines: [
      { label: "GUEST FOLIO", meaning: "The checkout statement is a folio, not a till receipt." },
      { label: "ROOM / NAME / RATE", meaning: "Room number, the guest as SURNAME/INITIAL, and the nightly rate." },
      { label: "ARRIVE / DEPART", meaning: "Check-in and check-out dates." },
      { label: "FOLIO", meaning: "The folio number for the stay." },
      { label: "MARRIOTT BONVOY #", meaning: "The masked member number; The Ritz-Carlton is part of Marriott Bonvoy." },
      { label: "DESCRIPTION / CHARGES", meaning: "Room nights, then charges such as in-room dining and valet parking." },
      { label: "ROOM TAX", meaning: "Tax on the room charge." },
      { label: "BALANCE", meaning: "The card the folio was settled to, then a balance of .00." },
    ],
    note: "A Ritz-Carlton folio follows the Marriott layout, since the hotels share Marriott Bonvoy, but the charges reflect a full-service stay: in-room dining and valet parking post next to the room nights. The footer states that the statement is the only receipt.",
  },
  alamo: {
    lines: [
      { label: "Alamo Rental Receipt", meaning: "An emailed receipt sent after the car is returned." },
      { label: "Rental Agreement #", meaning: "The agreement number that identifies the rental." },
      { label: "PICK-UP / RETURN", meaning: "The location, date and time at each end of the rental." },
      { label: "Vehicle", meaning: "The car class, odometer readings out and in, and fuel level." },
      { label: "RENTAL RATE", meaning: "TIME & DISTANCE as days × daily rate, plus a line confirming unlimited mileage." },
      { label: "TAXES AND FEES", meaning: "Each fee with its basis, e.g. Concession Recovery Fee as a percentage and Customer Facility Charge per day." },
      { label: "Local taxes", meaning: "State or county taxes on separate lines, which differ by rental location." },
      { label: "Charged to + Amount Due", meaning: "The card charged and a balance of 0.00." },
    ],
    note: "Alamo splits its receipt into two headings, RENTAL RATE and TAXES AND FEES, and prints the rate or per-day amount inside each fee's name. The footer notes that charges are subject to audit.",
    sources: [
      { title: "Alamo: taxes, surcharges and fees", url: "https://www.alamo.com/en_US/car-rental-faqs/taxes-surcharges-fees.html" },
      { title: "Alamo: understanding your rental agreement", url: "https://tour.alamo.com/en_US/car-rental/travel-tools/rental-agreement.html" },
    ],
  },
  sixt: {
    lines: [
      { label: "Doc. no.", meaning: "The invoice number, issued by Sixt Rent a Car, LLC." },
      { label: "Pick-up / Return", meaning: "Date, time and branch for each end of the rental." },
      { label: "Customer no. / Debtor ID", meaning: "Sixt's account numbers for the renter." },
      { label: "Driver's name + Vehicle category", meaning: "The driver and a four-letter vehicle class code, e.g. IFAR." },
      { label: "Res. no. / RA no.", meaning: "The reservation number and the rental agreement number." },
      { label: "Tax codes", meaning: "Each charge carries a code such as A0, A1 or A3 that says which taxes apply to it." },
      { label: "Total net / Total gross amount", meaning: "The total before and after tax, with the taxes listed by code in between." },
      { label: "Outstanding amount", meaning: "What is still owed, normally 0.00." },
    ],
    note: "Sixt issues a formal invoice rather than a slip, and a final one only after the car is returned. Each charge is tagged with a tax code, so you can see which fees carry rental-car tax and which carry none. The rental agreement number is the reference to quote.",
    sources: [
      { title: "Sixt Help Center: invoices and receipts", url: "https://www.sixt.com/help-center/sections/invoices-and-receipts/" },
      { title: "Sixt Help Center: reading your rental agreement", url: "https://www.sixt.com/help-center/articles/how-do-i-read-my-sixt-rental-agreement/" },
    ],
  },
  roblox: {
    lines: [
      { label: "Receipt from Roblox", meaning: "An emailed receipt, not a store slip." },
      { label: "Receipt #", meaning: "The receipt number in groups of four digits." },
      { label: "DATE PAID", meaning: "When the card was charged." },
      { label: "SUMMARY", meaning: "What was bought, usually a Robux bundle, e.g. 1,000 Robux." },
      { label: "Sales tax", meaning: "Tax with the state named and the rate shown, where it applies." },
      { label: "Amount paid", meaning: "The total charged." },
      { label: "PAYMENT METHOD", meaning: "Card brand and last four digits." },
    ],
    note: "What Roblox charges a card for is usually a Robux bundle, so the receipt often has a single line. The email notes that Roblox uses Stripe for invoicing and payment processing, and the tax line names the buyer's state.",
  },
  gnc: {
    lines: [
      { label: "GNC # + store", meaning: "The store number and location in the header." },
      { label: "Assoc + Reg", meaning: "The associate's number and the register." },
      { label: "Item names", meaning: "Abbreviated in caps with the size or count, e.g. GNC MEGA MEN 90CT." },
      { label: "PRO ACCESS Price", meaning: "The member discount prints under each item it applies to." },
      { label: "Sales Tax", meaning: "Printed with its rate." },
      { label: "You Saved", meaning: "The total of the member discounts." },
      { label: "ACCT + AUTH", meaning: "The masked card number and authorization code." },
      { label: "myGNC Rewards", meaning: "The masked member number and membership status." },
    ],
    note: "A GNC receipt shows the member price item by item, with a PRO ACCESS line under each discounted product and a myGNC Rewards block after the payment. Supplements print with their count or serving size in the name.",
    sources: [
      { title: "GNC: myGNC Rewards terms and conditions", url: "https://www.gnc.com/my-rewards/terms-conditions.html" },
    ],
  },
  "quest-diagnostics": {
    lines: [
      { label: "Payment confirmation", meaning: "Issued by Quest's patient billing when a lab bill is paid online, not at the lab." },
      { label: "Invoice Number", meaning: "The number from the bill being paid." },
      { label: "Lab Code + Patient ID", meaning: "The lab that ran the tests and the patient's account ID." },
      { label: "Date of Service", meaning: "The day the sample was taken, often weeks before the payment." },
      { label: "Ordering Physician", meaning: "The doctor who ordered the tests." },
      { label: "Test lines", meaning: "Each test leads with its five-digit procedure code, e.g. 80061 Lipid Panel." },
      { label: "Insurance Payment / Contractual Adjustment", meaning: "Negative lines for what insurance paid and the discount it negotiated." },
      { label: "Amount Paid + Confirmation #", meaning: "What the patient paid and the confirmation number for it." },
    ],
    note: "Quest bills after the visit, so this is a confirmation of paying an invoice rather than a point-of-sale receipt. The insurance payment and contractual adjustment lines explain why the amount paid is lower than the total charges.",
  },
  "regal-cinemas": {
    lines: [
      { label: "Theater name", meaning: "The header names the theater, e.g. Brandermill Crossing 12, rather than Regal." },
      { label: "SALES RECEIPT", meaning: "The heading above the items." },
      { label: "Concession lines", meaning: "Food and drinks with size, e.g. FTN - Large Coca-Cola for a fountain drink." },
      { label: "Ticket lines", meaning: "Admission type and film, e.g. Adult with the title, and the number of tickets." },
      { label: "Trans # / Cashier / Register", meaning: "Printed after the payment, not at the top." },
      { label: "Not valid for admission", meaning: "A boxed line saying the receipt is not a ticket." },
      { label: "Survey Access Code", meaning: "A code for the talktoregal.com survey, valid for 7 days." },
      { label: "Credit Claim Code", meaning: "A code to claim Regal Crown Club credits in the app within 7 days." },
    ],
    note: "A Regal receipt carries two codes after the payment: a survey access code and a Crown Club credit claim code, each valid for seven days. A boxed line above them states that the receipt is not valid for admission.",
  },
  "panda-express": {
    lines: [
      { label: "Store number", meaning: "The restaurant's number prints with the name, e.g. Panda Express #1342." },
      { label: "TO GO + order number", meaning: "Whether the order was for here or to go, and the order number called at the counter." },
      { label: "Cashier", meaning: "The first name of the person who rang up the order." },
      { label: "Plate / Bowl", meaning: "The meal size prints as the item, with the chosen entrees and side listed underneath it." },
      { label: "Tax / Total", meaning: "Tax at the local rate, then the total." },
      { label: "Survey Code", meaning: "A long code for the PandaGuestExperience.com survey at the bottom." },
    ],
    note: "On a Panda Express receipt the price belongs to the meal size, not to each dish: a Plate or Bowl is one line, and the entrees and side picked for it print beneath it without their own prices. Anything ordered on its own, like rangoons or a drink, gets a separate priced line.",
    sources: [
      { title: "Panda Express guest survey", url: "https://www.pandaguestexperience.com/" },
    ],
  },
  "longhorn-steakhouse": {
    lines: [
      { label: "LongHorn + store number", meaning: "The restaurant prints as LongHorn followed by its four-digit store number." },
      { label: "Check #", meaning: "The check number for the table." },
      { label: "Table + server", meaning: "The table number and the server's name on their own lines." },
      { label: "Gst", meaning: "The number of guests at the table." },
      { label: "Guest No. headings", meaning: "Items are grouped under Guest No.1, Guest No.2 and so on, by who ordered them." },
      { label: "Sales Tax / Total", meaning: "Sales tax on the food and drink, then the total." },
      { label: "Card block", meaning: "Card type, masked number and an Auth code from the payment." },
    ],
    note: "A LongHorn check groups the order by seat, so each guest's steak, sides and drinks sit under their own Guest No. heading. That makes it easy to see who had what when the bill is split or one person's meal is claimed as an expense.",
  },
  "j-crew": {
    lines: [
      { label: "Store number", meaning: "The store's number prints in the address line, e.g. Store 0417." },
      { label: "Associate + register", meaning: "The sales associate's name and the register number." },
      { label: "SKU first", meaning: "Each item starts with its five-character style code, e.g. BV481, before the name." },
      { label: "Color + size", meaning: "The item name carries the color and size, e.g. WHITE M or KHAKI 32x32." },
      { label: "Sales Tax", meaning: "Tax applies only to the items that are taxable where the store is." },
      { label: "Card + barcode", meaning: "The masked card number with its authorization, then a barcode for returns." },
      { label: "Return line", meaning: "Store purchases can be returned to any J.Crew store with proof of purchase." },
    ],
    note: "J.Crew prints the style code ahead of each item and spells out color and size, which is what a return or exchange is matched against. In New York, clothing under $110 an item is exempt from sales tax, so on the template only the $148 sweater is taxed.",
    sources: [
      { title: "J.Crew returns", url: "https://www.jcrew.com/footie/returns.jsp" },
      { title: "New York State: clothing and footwear exemption", url: "https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/clothing_and_footwear.htm" },
    ],
  },
  "holiday-inn": {
    lines: [
      { label: "GUEST FOLIO", meaning: "A hotel folio rather than a till receipt, with the hotel's name and address at the top." },
      { label: "Room No / Folio No", meaning: "The room number, the folio number and the confirmation number of the booking." },
      { label: "Arrival / Departure", meaning: "Check-in and check-out dates, with the adult and child count." },
      { label: "Rate", meaning: "The nightly room rate." },
      { label: "IHG One Rewards #", meaning: "The masked loyalty number, when the guest is a member." },
      { label: "GUEST ROOM lines", meaning: "One charge per night at the room rate, with any per-night hotel fee on its own line." },
      { label: "Tax lines", meaning: "State/local sales tax and a city hotel/motel tax, each on a separate line." },
      { label: "BALANCE 0.00", meaning: "Shows the folio is settled at checkout." },
    ],
    note: "A Holiday Inn folio charges each night separately and splits the taxes by authority, which is what travel and expense teams check. Georgia adds a flat hotel fee per night, so the Atlanta template carries a GA HOTEL FEE line next to the room charges.",
  },
  careem: {
    lines: [
      { label: "Emailed receipt", meaning: "The receipt arrives by email after the trip, addressed to the rider by name." },
      { label: "Ride fare", meaning: "The fare for the trip itself." },
      { label: "Salik (toll)", meaning: "Dubai road tolls passed through on the trip, on their own line." },
      { label: "Booking fee", meaning: "The fee Careem adds for the booking, on its own line." },
      { label: "VAT included", meaning: "UAE VAT at 5% is included in the total and shown on its own line." },
      { label: "Total in AED", meaning: "The total in dirhams, with the card used." },
      { label: "Trip details", meaning: "Captain's name, car type, distance and time, and the pickup and drop-off points with times." },
    ],
    note: "A Careem receipt reads like an email, not a till slip. It breaks the price into fare, Salik tolls and the booking fee, states the VAT already included, and ends with the captain, route and times: the details an expense claim for a ride usually asks for.",
    sources: [
      { title: "Careem Help: getting a trip receipt", url: "https://help.careem.com/hc/en-us/articles/360001592268-How-can-I-get-my-trip-receipt" },
    ],
  },
  // 2026-11-28: the five brands among the 22 with real buyer-search demand
  // (Search Console, Oct 28–Nov 24) that had no section here. Lines follow
  // lib/brand-specs.ts; every outside fact is from the page under `sources`,
  // read 2026-11-27/28.
  stockx: {
    lines: [
      { label: "Order Confirmed", meaning: "StockX confirms a purchase by email; there is no till slip." },
      { label: "Order Number + Order Date", meaning: "The reference for the purchase and the day it was placed." },
      { label: "Style ID, Size, Condition", meaning: "The item is identified by the maker's style code and the size bought, not by a barcode." },
      { label: "Purchase Price", meaning: "The price of the item itself, before fees. It stands where a store receipt prints a subtotal." },
      { label: "Processing Fee", meaning: "A buyer fee added on top of the price. StockX says it depends on the item price, location and market conditions." },
      { label: "Shipping", meaning: "Charged as its own line." },
      { label: "Sales Tax + Total", meaning: "Tax where it applies, then the amount charged." },
    ],
    note: "A StockX receipt is an order confirmation for one item bought through a marketplace, so the fees matter as much as the price: the total is the purchase price plus the processing fee, shipping and sales tax. The template keeps each as a separate line.",
    sources: [
      { title: "StockX Help: fees for buyers", url: "https://stockx.com/help/articles/what-are-stockx-fees-for-buyers" },
    ],
  },
  doordash: {
    lines: [
      { label: "Thanks for your order", meaning: "An emailed receipt that opens with the customer's first name." },
      { label: "Order details", meaning: "The order number with the times it was placed and delivered." },
      { label: "Delivered to / Ordered from", meaning: "The delivery address and the restaurant's, as two blocks." },
      { label: "Subtotal", meaning: "The food at menu prices, before any DoorDash charge." },
      { label: "Delivery Fee", meaning: "A DoorDash charge per order; DoorDash says it varies by merchant." },
      { label: "Service Fee", meaning: "A second, separate charge; DoorDash says it varies with factors like distance and order size." },
      { label: "Estimated Tax", meaning: "Tax on the order." },
      { label: "Dasher Tip", meaning: "The tip for the driver, on its own line." },
      { label: "Total", meaning: "What the card was charged." },
    ],
    note: "A DoorDash receipt separates the restaurant's food from DoorDash's own charges. Besides the delivery and service fees, DoorDash lists a small order fee and a long distance fee that appear on some orders. The template keeps the fees and the tip apart from the subtotal, the way the email does.",
    sources: [
      { title: "DoorDash Help: what fees do I pay", url: "https://help.doordash.com/consumers/s/article/What-fees-do-I-pay" },
    ],
  },
  "chick-fil-a": {
    lines: [
      { label: "Restaurant name", meaning: "Each restaurant prints its own location name, address and phone at the top." },
      { label: "CARRY OUT", meaning: "The order type, printed in capitals." },
      { label: "Name + ORDER number", meaning: "The guest's first name and the order number, above the items." },
      { label: "Meal lines", meaning: "A numbered meal is one priced line, with its side and drink indented beneath it." },
      { label: "Tax + Total", meaning: "Tax, then the total and the card used." },
      { label: "Survey line + Serial #", meaning: "Some receipts end with an invitation to mycfavisit.com and a serial number to enter there." },
    ],
    note: "A Chick-fil-A receipt puts the guest's name and order number ahead of the food, and prints a meal as one line with its parts beneath. The survey serial number at the bottom is the other distinctive line. Chick-fil-A says not every receipt carries one, and the survey has to be taken within two days.",
    sources: [
      { title: "Chick-fil-A: where to find the Customer Experience Survey", url: "https://www.chick-fil-a.com/customer-support/events-and-promotions/receipt-survey/where-can-i-find-the-customer-experience-survey" },
    ],
  },
  "dollar-tree": {
    lines: [
      { label: "DOLLAR TREE + store number", meaning: "The store's number, address and phone under the name." },
      { label: "Item lines", meaning: "Quantity, a short all-caps item name and the price." },
      { label: "SUBTOTAL + TAX", meaning: "The subtotal, then tax, then the total." },
      { label: "Card block", meaning: "For a card payment, the terminal's approval details print under the total." },
      { label: "Barcode", meaning: "A barcode at the foot of the slip." },
      { label: "THANK YOU FOR SHOPPING AT DOLLAR TREE", meaning: "The closing line." },
    ],
    note: "A Dollar Tree receipt is a short thermal slip, and the store's return policy turns on it. Dollar Tree says that with a receipt an item can be exchanged or refunded in the original form of payment; without one, it can only be exchanged at the current scanned price.",
    sources: [
      { title: "Dollar Tree: return policy", url: "https://www.dollartree.com/company-faq-return-policy" },
    ],
  },
  // 2026-12-04, Phase 1 of the Google recovery plan: the top brands by past
  // impressions that had no brand-specific section. Researched from official
  // or neutral pages only; printed labels nobody could source are described,
  // not quoted.
  "food-lion": {
    lines: [
      { label: "Item lines", meaning: "Each product prints with its price, in the order it was scanned." },
      { label: "MVP Card", meaning: "Shoppers scan their Food Lion MVP card at checkout; Shop & Earn offers and rewards are tied to that card." },
      { label: "Subtotal", meaning: "The basket before tax." },
      { label: "Two tax amounts (North Carolina)", meaning: "Qualifying groceries carry a 2% local food rate, while soft drinks, candy, prepared food and non-food items pay the full state and local rate, so a North Carolina receipt can show tax at two rates." },
      { label: "Total + card block", meaning: "The amount due, then the card type and a masked card number from the payment terminal." },
      { label: "Reward notice", meaning: "When a Shop & Earn reward is earned, Food Lion says so in its app and on the receipt, and loads the reward to the MVP card." },
    ],
    note: "A Food Lion receipt is a grocery till slip built around the MVP card: the card is scanned at checkout, and Shop & Earn rewards are announced on the receipt as well as in the app. In North Carolina, where Food Lion is based, groceries are taxed at a lower rate than soft drinks and household goods, so the tax section can show two rates. The template keeps the MVP card block and the separate food and general tax lines.",
    sources: [
      { title: "Supermarket News: Food Lion launches MVP Shop & Earn rewards program", url: "https://www.supermarketnews.com/grocery-marketing/food-lion-launches-mvp-shop-earn-rewards-program" },
      { title: "The Shelby Report: Food Lion MVP customers save with Shop & Earn", url: "https://theshelbyreport.com/2020/02/11/food-lion-mvp-customers-save-millions-with-shop-earn/" },
      { title: "NC Department of Revenue: food and non-qualifying food", url: "https://www.ncdor.gov/taxes-forms/sales-and-use-tax/taxable-items/food-non-qualifying-food-and-prepaid-meal-plans" },
    ],
  },
  "youtube-premium": {
    lines: [
      { label: "Email receipt from YouTube", meaning: "YouTube emails a receipt once a charge is actually processed; a pending authorisation hold does not get one." },
      { label: "Total", meaning: "The amount billed for the membership." },
      { label: "Date and time", meaning: "When the charge was made. Members are charged at the start of each billing cycle until they cancel." },
      { label: "Status", meaning: "Whether the transaction went through." },
      { label: "Payment method", meaning: "Which card or account was charged." },
      { label: "Tax", meaning: "Set by the tax law where the member is located, which is why a monthly charge can shift slightly when a local rate changes." },
    ],
    note: "A YouTube Premium receipt has no store, register or items. It records one recurring charge; the full history sits in the Google payments center, and the price and next billing date are shown under Manage membership. On a card statement the charge appears as GOOGLE*YouTube. The template lays the receipt out as an email with the amount, tax, total and payment method.",
    sources: [
      { title: "YouTube Help: check your YouTube Premium billing details", url: "https://support.google.com/youtube/answer/10217125" },
      { title: "YouTube Help: understand unexpected billing charges", url: "https://support.google.com/youtube/answer/9971763" },
      { title: "YouTube Help: fix YouTube Premium billing issues", url: "https://support.google.com/youtube/answer/9972274" },
    ],
  },
  "golden-corral": {
    lines: [
      { label: "Buffet lines", meaning: "Golden Corral is an all-you-can-eat buffet, so the main lines charge for each guest's buffet rather than for individual dishes." },
      { label: "Subtotal, Tax, Total", meaning: "The meal before tax, the tax, then the amount due." },
      { label: "Card block", meaning: "Card type, a masked card number and the approval details from the payment terminal." },
      { label: "Rewards code", meaning: "The Golden Corral app scans a code or the receipt itself to add Good as Gold Rewards points for the visit." },
      { label: "Survey invitation", meaning: "Specially marked receipts carry guest-survey details pointing to mygcexperience.com." },
      { label: "16-digit survey code", meaning: "The code the survey site asks for; each one can be entered only once." },
    ],
    note: "A Golden Corral receipt is mostly about the buffet and what comes after the meal: the lines charge per guest rather than per dish, and a marked receipt carries a 16-digit code for the guest survey at mygcexperience.com, while the app can scan a code for rewards points. The template keeps the buffet lines, the card block and both the rewards and survey blocks.",
    sources: [
      { title: "Golden Corral Guest Experience Survey", url: "https://www.mygcexperience.com/" },
      { title: "Golden Corral app (App Store, Golden Corral Corporation)", url: "https://apps.apple.com/us/app/id1552332865" },
    ],
  },
  morrisons: {
    lines: [
      { label: "Store + VAT No.", meaning: "The store's name and address with Morrisons' VAT registration number, which a UK retailer's simplified VAT receipt has to show." },
      { label: "Item lines", meaning: "Each product with its price in pounds; most food is zero-rated for VAT, while non-food items such as cleaning products carry the standard rate." },
      { label: "More Card Price", meaning: "A lower member price on selected items, applied only when a More Card or the app was scanned at the till." },
      { label: "Total", meaning: "The amount paid in pounds; UK shelf prices already include VAT, so no tax is added on top." },
      { label: "VAT summary", meaning: "The total broken down by VAT rate, so the VAT-inclusive amount at each rate can be read off the slip." },
      { label: "Card block", meaning: "For a card payment, the card type, a masked card number and the terminal's authorisation details." },
      { label: "More Points balance", meaning: "Morrisons says the More Points balance prints at the bottom of receipts from its stores; pay-at-pump receipts at its petrol stations leave it off." },
      { label: "Fiver", meaning: "For customers who don't use the app or website, a £5 voucher prints with the receipt on the shop where they reach 5,000 points, or the next one." },
    ],
    note: "A Morrisons receipt is a UK till receipt: prices are in pounds with VAT already included, so instead of a sales-tax line it breaks the total down by VAT rate. The parts that are Morrisons' own are the More Card Price savings and the More Points balance at the foot, which pay-at-pump receipts leave out. The template keeps the VAT number, the More Card Price lines and the points block.",
    sources: [
      { title: "Morrisons Help: More Points", url: "https://www.morrisons.com/help/more-card/more-points-and-fivers/more-points" },
      { title: "Morrisons Help: More Card Prices", url: "https://www.morrisons.com/help/more-card/more-offers-and-promotions/more-card-prices" },
      { title: "HMRC: retailers' less detailed VAT invoices (VATREC16042)", url: "https://www.gov.uk/hmrc-internal-manuals/vat-trader-records/vatrec16042" },
    ],
  },
  speedway: {
    lines: [
      { label: "Speedway + store number", meaning: "The store header; Speedway's FAQ says its receipts carry a 7-digit store number." },
      { label: "Date + transaction number", meaning: "The date and a transaction number, which together with the store number identify the sale." },
      { label: "Fuel line", meaning: "The fuel grade, gallons pumped and price per gallon, with the fuel total." },
      { label: "TOTAL", meaning: "The amount charged for the fuel and any items bought inside." },
      { label: "Card block", meaning: "For a card payment, the card type, a masked card number and the terminal's approval details." },
      { label: "Speedy Rewards points", meaning: "Speedway says the member's updated Speedy Rewards points balance prints at the bottom of the receipt." },
    ],
    note: "A Speedway pump receipt is short: one fuel line rather than a basket, and it prints only if you answer yes at the pump's RECEIPT YES/NO? prompt. What it adds is the Speedy Rewards points balance at the bottom. Speedway is run by 7-Eleven, Inc. and keeps Speedy Rewards alongside 7Rewards. The template keeps the store and transaction numbers, the fuel line and the rewards block.",
    sources: [
      { title: "Speedway: frequently asked questions", url: "https://www.speedway.com/about/faq" },
      { title: "7-Eleven, Inc. press release, January 8, 2025", url: "https://corp.7-eleven.com/corp-press-releases/7-eleven-rewards-customers-with-the-chance-to-win-5-000-every-single-day-in-2025" },
    ],
  },
  "five-guys": {
    lines: [
      { label: "STORE #", meaning: "The store number, a state abbreviation and four digits such as VA-0175, printed under the Five Guys name and address." },
      { label: "Order number", meaning: "The number for this order; older tills print it in large type near the top." },
      { label: "Order Id / Chk / Trans Seq No", meaning: "The transaction reference, named differently by till: an alphanumeric Order Id on newer receipts, a check or sequence number on older ones." },
      { label: "Employee", meaning: "The staff member who rang up the order." },
      { label: "Burger + toppings", meaning: "Each burger or hot dog prints on one line, with the toppings chosen listed beneath it." },
      { label: "Sub Total / Tax / Total", meaning: "The food total, the sales tax, then the amount due." },
      { label: "Payment", meaning: "Cash tendered and change, or the card type with a masked card number." },
    ],
    note: "Five Guys receipts vary by till: the chain's own survey page shows an older layout with an Order Number and Trans Seq No and a newer one with an alphanumeric Order Id and the employee's name. All of them print the store number as a state code plus digits and list the toppings under each burger, since all 15 toppings are free. The template follows the newer Order Id layout.",
    sources: [
      { title: "Five Guys: frequently asked questions", url: "https://www.fiveguys.com/support-hub/faqs/" },
      { title: "Five Guys customer experience survey", url: "https://www.fiveguys.com/survey" },
    ],
  },
  "casey-s": {
    lines: [
      { label: "Casey's General Store #", meaning: "The store number with the street address beneath it." },
      { label: "Date / Time", meaning: "The date and time of the sale, each on its own labelled line." },
      { label: "Masked card number", meaning: "The card used, printed as hash marks with only the last four digits showing." },
      { label: "Pump / Gallons / Price", meaning: "The pump number, the gallons pumped to three decimals and the price per gallon, in one row." },
      { label: "Product / Amount", meaning: "The fuel grade code and the dollar amount for that fuel." },
      { label: "Total Sale", meaning: "The total charged." },
      { label: "Auth # / Seq #", meaning: "The card authorization code with the card brand, and a sequence number for the transaction." },
      { label: "Survey invitation", meaning: "An invitation to a short guest survey at caseys.com/survey, which enters a monthly gift-card draw." },
    ],
    note: "A Casey's pump receipt reads more like a fuel record than a till slip: there are no item lines, the pump, gallons and price per gallon share one row, and the fuel grade and amount sit below it. Casey's Rewards points are collected by scanning the app at checkout rather than printed as an item. The template follows the pump receipt's order.",
    sources: [
      { title: "Casey's: guest satisfaction survey sweepstakes, official rules", url: "https://assets.caseys.com/m/1fda1ae9d6a87058/original/Sweepstakes-Official-Rules-Guest-Satisfaction-Survey.pdf" },
      { title: "Casey's investor news: Casey's Rewards app", url: "https://investor.caseys.com/news-releases/news-release-details/caseys-enhances-loyalty-program-refreshed-app-and-special" },
    ],
  },
  // 2026-12-22: the seven brand pages with real Google clicks (Sep–Dec 2026)
  // that were still mostly shared copy (~180–220 words, about half shared
  // with other brand pages). Every claim about the company comes from its own
  // pages or a regulator's, read on 2026-12-22; KFC, Taco Bell and Exxon reuse the facts
  // checked for their store guides on 2026-12-05 (lib/store-guides.ts).
  kfc: {
    lines: [
      { label: "KFC # + address", meaning: "The restaurant's number and address. KFC's terms say many KFC restaurants are owned and operated by franchisees, and that an online order is placed directly with a participating restaurant." },
      { label: "Cashier / CARRY OUT", meaning: "Who rang up the order, and whether it was eaten in or taken away." },
      { label: "Meal + sides", meaning: "On the template a meal prints as one priced line, with the recipe, sides and biscuits listed beneath it." },
      { label: "Tax / Total", meaning: "One tax line, then the amount charged." },
      { label: "Card", meaning: "The card type and a masked number. KFC's terms say its charges may appear on a card statement with the prefix KFC before the store information." },
      { label: "ORDER", meaning: "The order number. For website and app orders, KFC's terms say the receipt is electronic, sent by email, as a notification in the app, or both." },
    ],
    note: "A counter receipt from KFC is short: a meal is one line with its sides listed under it, so a bucket for four still fits in a few lines. App and website orders work differently. KFC's terms say they get an electronic receipt, and its US Rewards terms say points accrue only when a member is logged in to the app or website when buying, with no step for adding them later from a paper receipt. The template follows the counter receipt.",
    sources: [
      { title: "KFC: Terms of Use", url: "https://www.kfc.com/terms-of-use" },
      { title: "KFC: KFC Rewards Terms and Conditions", url: "https://www.kfc.com/kfc-rewards-terms-of-use" },
    ],
  },
  "taco-bell": {
    lines: [
      { label: "Taco Bell + store number", meaning: "The restaurant's number, address and phone number, centred at the top." },
      { label: "Order / Cashier", meaning: "The order reference and the name of the person at the register." },
      { label: "Item + modifier", meaning: "Each item with its quantity and price; a change such as No Tomato prints on the line beneath it." },
      { label: "SubTotal / Tax / Total", meaning: "The food total, the sales tax and the amount charged." },
      { label: "Card block", meaning: "The masked account number, approval code and entry mode (for example Contactless), then the chip-card data the terminal prints: application label, application ID (AID) and verification results (TVR, TSI, CVM)." },
      { label: "Order Number / Total Items", meaning: "An order number, and a count of the items in the order." },
      { label: "Rewards barcode", meaning: "Taco Bell says an in-store receipt can be added to Taco Bell Rewards by scanning its barcode, or entering its numeric code, in the Rewards tab of the app within 5 days of purchase. Points should appear within 48 hours." },
    ],
    note: "Most of a Taco Bell receipt's length is the payment block, which prints the chip-card data line by line, and the rewards barcode at the foot. Taco Bell says app and online orders also get an emailed order receipt and are listed under My Orders in the app, so the paper slip matters most for counter and drive-thru orders. The template keeps that order, with an invented barcode and code.",
    sources: [
      { title: "Taco Bell Help: Can I still earn points if I didn't order in the app?", url: "https://help.tacobell.com/s/faq/can-i-still-earn-points-if-i-didnt-order-in-the-app" },
      { title: "Taco Bell Help: How do I check my order history?", url: "https://help.tacobell.com/s/faq/how-do-i-check-my-order-history" },
      { title: "Taco Bell Help: How can I stop receiving notifications or marketing emails?", url: "https://help.tacobell.com/s/faq/how-can-i-stop-receiving-notifications-or-marketing-emails" },
    ],
  },
  petsmart: {
    lines: [
      { label: "PetSmart # + address", meaning: "The store number, address and phone number." },
      { label: "REG / TRANS / CASHIER", meaning: "The register, the transaction number and the associate who rang up the sale." },
      { label: "Item lines", meaning: "Each product in capitals with its size, such as 18LB or 35LB, then its price." },
      { label: "SUBTOTAL / TAX / TOTAL", meaning: "The product total, the sales tax and the amount charged." },
      { label: "Card block", meaning: "The card type, a masked number and the authorization code." },
      { label: "TREATS MEMBER / POINTS", meaning: "PetSmart's Treats Rewards terms say that for in-store purchases, the points in your account, including those just earned, are shown on the receipt. PetSmart says members earn ten points for every dollar spent on products and services." },
      { label: "Points value", meaning: "PetSmart says every 1,000 points equals $2 off, redeemed in $2 steps, and its terms say each point generally expires at the end of the twelfth month after it was earned." },
    ],
    note: "What sets a PetSmart receipt apart is the Treats Rewards block at the foot: a masked member number, the points from this purchase and the new balance. PetSmart says points are tracked when you give your email or phone number at checkout, with no physical card needed. On the template, $125.95 of products earns 1,260 points at ten a dollar; the member number and balance are invented.",
    sources: [
      { title: "PetSmart: Treats Rewards terms", url: "https://www.petsmart.com/help/H0016b_treats_rewards_terms.html" },
      { title: "PetSmart: How to earn Treats Rewards points", url: "https://www.petsmart.com/learning-center/treats-rewards/how-to-earn-petsmart-treats-rewards" },
      { title: "PetSmart: Redeeming Treats Rewards points", url: "https://www.petsmart.com/learning-center/treats-rewards/redeeming-treats-rewards-points-a-step-by-step-guide" },
    ],
  },
  dhl: {
    lines: [
      { label: "Waybill No.", meaning: "The shipment's tracking number. DHL says the waybill for its Time Definite (Express) shipments is a 10-digit number." },
      { label: "Product", meaning: "The DHL Express service bought, such as Express Worldwide." },
      { label: "From / To", meaning: "The origin and destination of the shipment." },
      { label: "Pieces / Weight", meaning: "The number of packages and the weight charged, with the dimensional weight beside it. DHL says declared weights and dimensions can be verified by re-weighing, and differences may change the bill." },
      { label: "Contents / Declared value", meaning: "What is inside and the value declared for it." },
      { label: "Fuel surcharge", meaning: "A percentage added to the transport charge. DHL describes it as variable: it may rise, fall or be removed in line with fuel prices." },
      { label: "Duties and taxes", meaning: "DHL says that unless the shipper selects Duties & Taxes Paid (DTP), the receiver pays duties and taxes, and a shipment with no indication is treated as Duties & Taxes Unpaid (DTU)." },
    ],
    note: "A DHL Express receipt is a shipping document rather than a till slip: the waybill number and the route come first, and the charges are the transport price plus surcharges, of which the fuel surcharge changes with fuel prices. It does not include import duties unless DTP was chosen. The template follows that order with an invented waybill number and sample rates.",
    sources: [
      { title: "DHL Express UK: Surcharges", url: "https://www.dhl.com/gb-en/home/express/products-and-solutions/products-and-services-overview/surcharges.html" },
      { title: "DHL Express: tracking help (waybill format)", url: "https://www.dhl.com/gb-en/home/tracking/tracking-content-injection/express/unknown.html" },
      { title: "DHL Express: Understand your air waybill", url: "https://express-resource.dhl.com/onboarding-understand-your-awb.html" },
    ],
  },
  hermes: {
    lines: [
      { label: "HERMÈS PARIS + boutique", meaning: "The house name, then the boutique's address and phone number." },
      { label: "Vendeur / Caisse", meaning: "The sales associate (vendeur) and the till number (caisse)." },
      { label: "Item + reference", meaning: "Each piece named in French, such as Carré 90 en twill de soie, with its reference code and price." },
      { label: "TVA 20%", meaning: "The VAT contained in the prices. On this receipt prices include tax, so the line shows the share of the total that is VAT rather than adding to it." },
      { label: "Total TTC", meaning: "The total toutes taxes comprises: everything included." },
      { label: "Paiement / Carte bancaire", meaning: "How it was paid, with a masked card number." },
    ],
    note: "The template follows French conventions rather than US ones: dates run day-month-year, euros take a comma for decimals, and the tax is already inside each price, so the total does not grow at the bottom. Since 1 August 2023, French rules say a shop hands over the till receipt (ticket de caisse) at the customer's request instead of printing it every time, except in certain cases. The template is in French with invented sample prices.",
    sources: [
      { title: "DGCCRF (economie.gouv.fr): Impression des tickets de caisse à la demande des clients", url: "https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/impression-des-tickets-de-caisse-et-autres-la-demande-des-clients" },
    ],
  },
  exxon: {
    lines: [
      { label: "EXXON + station address", meaning: "The station's address under the Exxon name." },
      { label: "PUMP # / PRODUCT", meaning: "The pump used and the fuel grade." },
      { label: "GALLONS / PRICE/GAL", meaning: "Gallons to three decimals and the price per gallon; the fuel total is one times the other (13.942 × $2.759 = $38.47 on the template)." },
      { label: "CAR WASH / CODE", meaning: "On the template, a wash bought with the fuel prints its own block with the code to enter at the wash." },
      { label: "TOTAL", meaning: "The amount of the sale. ExxonMobil says a bank may place a hold for several days when you pay at the pump by card, possibly in addition to the purchase amount, so the first figure on a statement may not match this total." },
      { label: "Card block", meaning: "The card type, a masked number and the authorization code." },
      { label: "Rewards+ line", meaning: "A reminder about Exxon Mobil Rewards+. ExxonMobil says not every Exxon or Mobil station takes part, and purchases at those that do not earn no points." },
    ],
    note: "An Exxon pump receipt is built around one fuel line, worked out from gallons and price per gallon, rather than a basket of items. ExxonMobil says purchases paid with the Exxon Mobil Rewards+ app come with an e-receipt in the app, and email receipts can be turned on in its settings. The template follows the paper pump receipt.",
    sources: [
      { title: "ExxonMobil: Exxon Mobil Rewards+ App FAQs", url: "https://www.exxonmobilfuels.com/en/rewards/faqs/app-faqs" },
      { title: "ExxonMobil: Exxon Gas Station and Fuels FAQs", url: "https://www.exxonmobilfuels.com/en/exxon/exxongas/station-and-fuel-faqs" },
      { title: "ExxonMobil: Exxon Mobil Rewards+ Program FAQs", url: "https://www.exxonmobilfuels.com/en/rewards/faqs" },
    ],
  },
  "delta-airlines": {
    lines: [
      { label: "Confirmation #", meaning: "The booking code. With it and the passenger's name, Delta says a receipt can be emailed from My Trips within 24 hours of the last flight." },
      { label: "Ticket Number", meaning: "Delta says its ticket numbers have 13 digits and start with 006; bag receipt numbers start with 00682." },
      { label: "Flight lines", meaning: "Flight number, date, route and times, then the cabin, fare class and seat for each flight." },
      { label: "Base Fare", meaning: "The fare before taxes and fees." },
      { label: "AY: September 11th Security Fee", meaning: "TSA says this fee is $5.60 per one-way trip starting at a US airport, capped at $11.20 per round trip." },
      { label: "XF: Passenger Facility Charge", meaning: "The FAA says airports may charge up to $4.50 per flight segment, at most two on a one-way trip and four on a round trip ($18 at most)." },
      { label: "US / ZP", meaning: "The federal transportation tax and flight segment tax, each listed by its two-letter code." },
      { label: "Total Price", meaning: "Fare plus every tax and fee, and the card it was paid with." },
    ],
    note: "A Delta receipt is an emailed document, not a printed slip, and most of it is the breakdown of taxes and fees under the fare. On the template's nonstop round trip, the security fee is the $11.20 round-trip cap and the facility charge is two segments at $4.50. Delta says receipts for purchases on delta.com from the past 24 months are in My Receipts for account holders. The confirmation and ticket numbers on the template are invented.",
    sources: [
      { title: "Delta Air Lines: Other Helpful Information (receipts)", url: "https://www.delta.com/us/en/need-help/support-other-information" },
      { title: "TSA: Security fees", url: "https://www.tsa.gov/for-industry/security-fees" },
      { title: "FAA: Passenger Facility Charge Program", url: "https://www.faa.gov/airports/pfc" },
    ],
  },
  // 2026-12-22 (2): Grab, Planet Fitness and Uber Eats, the last of the 20
  // most-clicked brand pages without a "How to read" section. Grab and Planet
  // Fitness were read on their own sites on 2026-12-22; Uber Eats reuses the
  // facts checked for its store guide on 2026-12-05 plus Uber's fee guide.
  grab: {
    lines: [
      { label: "Booking ID", meaning: "The ride's booking reference, at the top of the ride details." },
      { label: "Ride type", meaning: "The kind of ride booked, such as JustGrab." },
      { label: "Distance", meaning: "Kilometres travelled and minutes taken." },
      { label: "Pick-up / Drop-off", meaning: "Where the ride started and ended." },
      { label: "Driver", meaning: "The driver-partner's name and the car's registration plate." },
      { label: "Fare", meaning: "The ride fare in Singapore dollars, before fees and discounts." },
      { label: "Platform Fee", meaning: "Grab says it levies a fee on each ride, sometimes known as a service fee, which it reinvests in the app, and that it is separate from the commission driver-partners pay Grab." },
      { label: "ERP / Tolls", meaning: "Road pricing (ERP) and tolls for the route, on a line of their own." },
      { label: "Promotion", meaning: "A promo or voucher, printed as a minus amount." },
      { label: "Total Paid", meaning: "The amount charged and how it was paid, such as the GrabPay Wallet or a card." },
    ],
    note: "A Grab receipt is an email, not a printed slip, and it reads like a trip record: booking reference, route, driver and car first, then the fare and each fee. Grab says ride receipts arrive by email automatically after each trip once the email address in your profile is verified, and it cannot send e-receipts to an unverified address. The template is a Singapore ride in SGD: $15.60 fare, $0.90 platform fee and $1.00 ERP, less a $2.00 promotion, comes to $15.50.",
    sources: [
      { title: "Grab SG Help Centre: Request email copy of receipt", url: "https://help.grab.com/passenger/en-sg/360021981271" },
      { title: "Grab: The Grab platform fee goes into making a better product", url: "https://www.grab.com/inside-grab/stories/the-grab-platform-fee-goes-into-making-a-better-product/" },
    ],
  },
  "planet-fitness": {
    lines: [
      { label: "Membership Payment Receipt", meaning: "The heading: this records a dues payment, not a sale at a counter." },
      { label: "Member / Member #", meaning: "The member's name and membership number." },
      { label: "Plan", meaning: "Classic or PF Black Card. Planet Fitness says Classic memberships begin at $15 and PF Black Card memberships at $24.99, billed monthly, at participating locations." },
      { label: "Home club", meaning: "The club that holds the membership. Planet Fitness's pricing page sends members to their home club for details." },
      { label: "Billing date", meaning: "The day of the month the dues are charged." },
      { label: "Monthly Dues", meaning: "One line for the month's dues. Planet Fitness says state and local taxes may apply; the sample shows none." },
      { label: "Annual fee note", meaning: "Planet Fitness says memberships are subject to an annual fee of $49. On the template it is a note, because it is charged on its own date rather than with the monthly dues." },
    ],
    note: "A Planet Fitness receipt records a recurring payment, so it has one line for the dues and a block about the membership instead of a basket of items. Planet Fitness says a membership may include a 12-month commitment, the minimum number of months you will be billed; cancelling before then may mean a buyout fee, while a no-commitment membership can be cancelled at any time without one. The template shows a Black Card month at $24.99 with an invented member number.",
    sources: [
      { title: "Planet Fitness: Gym memberships", url: "https://www.planetfitness.com/gym-memberships" },
    ],
  },
  "uber-eats": {
    lines: [
      { label: "Thanks for ordering + restaurant", meaning: "The greeting names the customer and the restaurant. Uber says the name on a receipt is the account name, so it changes when the account is updated." },
      { label: "Delivered to / Courier / Order", meaning: "The delivery address, the courier's first name and the order reference." },
      { label: "Items + options", meaning: "Each dish with its quantity and price; choices such as a spice level print beneath it." },
      { label: "Subtotal", meaning: "The food total before fees, taxes and tip." },
      { label: "Delivery Fee", meaning: "Uber describes it as a fee paid by the customer to cover the delivery cost." },
      { label: "Service Fee", meaning: "A separate fee on the order; the template's amount is a placeholder." },
      { label: "Taxes", meaning: "Tax on the order." },
      { label: "Tip", meaning: "The tip for the courier, on its own line." },
      { label: "Total + card", meaning: "The amount charged and the card or wallet used." },
    ],
    note: "An Uber Eats receipt is an email that lists each fee separately below the food, so the total is noticeably more than the dishes. Uber says the receipt is sent to the account's email address as soon as the order is completed, and is kept with the order in the app and on the web, where it can be downloaded. On the template, $33.40 of food plus $3.34 tax, a $2.49 delivery fee, a $4.15 service fee and a $5.00 tip makes $48.38.",
    sources: [
      { title: "Uber Help: How do I review and download a receipt?", url: "https://help.uber.com/en/ubereats/stores/article/how-do-i-review-and-download-a-receipt?nodeId=a683b199-2e7a-46a0-a525-6ca21dfb9c3f" },
      { title: "Uber Help: How to check and download receipts", url: "https://help.uber.com/en/ubereats/restaurants/article/how-to-check-and-download-receipts?nodeId=8a0ddeab-b2f0-44f3-af77-bf2ecf0afb99" },
      { title: "Uber: Grocery delivery fees, pricing and membership guide", url: "https://www.uber.com/us/en/blog/grocery-delivery-cost/" },
    ],
  },
  // 2026-12-22 (3): Asda, Deliveroo, Balenciaga and Wawa, the next brand pages
  // by Sep–Dec Google clicks without a "How to read" section. Every fact was
  // read on 2026-12-22 on the company's own site or a government page.
  asda: {
    lines: [
      { label: "Store + VAT No.", meaning: "The store's name and address, then the VAT registration number. The number on the template is invented." },
      { label: "Till / Op", meaning: "The till number and the operator who served you." },
      { label: "Items", meaning: "One product a line, in capitals, priced in pounds." },
      { label: "Items sold", meaning: "A count of the lines above." },
      { label: "Subtotal / TOTAL", meaning: "On the template VAT is included in the prices, so the total equals the subtotal." },
      { label: "VAT @ 20%", meaning: "GOV.UK lists 20% as the standard rate for most goods and services and a zero rate for most food. In the sample only the washing-up liquid and kitchen roll carry VAT: £2.75 that includes £0.46 of VAT." },
      { label: "Card lines", meaning: "Card type, the last four digits, how the card was read and the approval." },
      { label: "Asda Rewards", meaning: "Asda's terms say that in store you earn by scanning the Asda Rewards barcode from the app during checkout. Rewards build up in a Cashpot, which Asda says you convert into vouchers to spend in store and online." },
    ],
    note: "An Asda receipt is a thermal till slip with VAT shown inside the prices rather than added on top, so the VAT line tells you how much of the total was tax. That is why a basket of mostly food can show a small VAT figure: food is mostly zero-rated, and only the household items carry the 20% rate. The template's eight items come to £14.03.",
    sources: [
      { title: "GOV.UK: VAT rates", url: "https://www.gov.uk/vat-rates" },
      { title: "Asda Rewards terms and conditions", url: "https://www.asda.com/terms/rewards" },
      { title: "Asda Rewards", url: "https://www.asda.com/rewards" },
    ],
  },
  deliveroo: {
    lines: [
      { label: "Order number / Order date", meaning: "The order reference and the day it was placed." },
      { label: "Recipient", meaning: "The name the order was placed for." },
      { label: "Restaurant", meaning: "The restaurant and its address." },
      { label: "Delivery address", meaning: "Where the order was taken." },
      { label: "Dishes", meaning: "Quantity first, then each dish, with any add-on such as extra rice beside it." },
      { label: "Restaurant subtotal", meaning: "The food total before Deliveroo's fees and the tip." },
      { label: "Service Fee", meaning: "Deliveroo says the service fee funds new app features, a wider choice of restaurants and 24-hour customer support." },
      { label: "Delivery fee", meaning: "Deliveroo says it is based on your location and varies with your distance from the restaurant." },
      { label: "Rider tip", meaning: "The tip for the rider, on its own line." },
      { label: "Company footer", meaning: "The template's footer names Roofoods Limited, company number 08167130. Companies House lists that company as active, with its registered office at 1 Cousin Lane, London EC4R 3TE." },
    ],
    note: "A Deliveroo receipt lists the food first and Deliveroo's charges after it. Deliveroo says you will generally see up to four fees: a delivery fee, an extended delivery fee for long-distance orders, a service fee, and a small order fee when the basket is under the restaurant's minimum spend. The template uses two of them: £21.65 of food plus a £1.99 service fee, a £2.99 delivery fee and a £1.00 tip makes £27.63.",
    sources: [
      { title: "Deliveroo: Frequently asked questions", url: "https://deliveroo.co.uk/faq" },
      { title: "Companies House: Roofoods Ltd (08167130)", url: "https://find-and-update.company-information.service.gov.uk/company/08167130" },
    ],
  },
  balenciaga: {
    lines: [
      { label: "Style number + description", meaning: "A style number before each item, then the item name, with the material and colour beneath it. The numbers on the template are invented." },
      { label: "Size", meaning: "Written into the item name, as with the size 42 sneaker." },
      { label: "Sales Tax", meaning: "New York City's Department of Finance gives a combined 8.875%: 4.5% city, 4% state and a 0.375% transportation surcharge. Clothing and footwear under $110 an item is exempt from city and state tax; the sample's items are well above that, so $4,400 is taxed $390.50." },
      { label: "Card rows", meaning: "The card brand and masked number, the authorisation code and how the card was read." },
      { label: "Sales Associate / Client", meaning: "The associate who made the sale and the client's name." },
      { label: "Returns line", meaning: "Balenciaga's US return policy says in-store purchases can be returned to a directly operated Balenciaga store, not a department store, for merchandise credit only within 30 days, and that in-store purchases are not refunded." },
    ],
    note: "A Balenciaga boutique receipt reads like a luxury-store sale record: a style number on every line, the associate and client named under the payment, and the store's returns terms at the foot. Balenciaga's policy treats in-store and online purchases differently, so the returns line on the template describes the in-store terms. The sample is a Madison Avenue sale taxed at New York City's 8.875%.",
    sources: [
      { title: "Balenciaga US: Return policy", url: "https://www.balenciaga.com/en-us/legal/return-policy/return-policy.html" },
      { title: "NYC Department of Finance: New York State sales tax", url: "https://www.nyc.gov/site/finance/business/business-nys-sales-tax.page" },
    ],
  },
  wawa: {
    lines: [
      { label: "Store # + address", meaning: "The store number and where the store is." },
      { label: "Order # / Cashier", meaning: "The order number for built-to-order food and the cashier's name." },
      { label: "Built-to-order item", meaning: "A hoagie or other made-to-order item, with each choice printed beneath it: the roll, the cheese, the toppings." },
      { label: "Items", meaning: "Drinks and snacks, one a line." },
      { label: "PA Sales Tax", meaning: "Pennsylvania's Department of Revenue gives the state sales tax rate as 6 percent. The template taxes the whole basket at 6%; which items are taxable depends on the product, so adjust it to match." },
      { label: "Card lines", meaning: "Card type, the last four digits, how the card was read and the approval." },
      { label: "Survey line", meaning: "An invitation to a customer survey, with a survey code and the store number." },
    ],
    note: "A Wawa receipt is a short thermal slip built around made-to-order food, so the choices for each item print under it. Wawa says points are earned only if you scan your registered Rewards Card (in the Wawa app, Apple Wallet or Google Wallet) before the transaction is paid, and that it cannot add points after you have paid. On the template, $13.36 of food and drink plus $0.80 tax comes to $14.16.",
    sources: [
      { title: "Wawa FAQs: Earning and redeeming rewards", url: "https://www.wawa.com/faqs/wawa-rewards/earnings-and-redeeming-rewards" },
      { title: "Pennsylvania Department of Revenue: Sales, use and hotel occupancy tax", url: "https://www.pa.gov/agencies/revenue/resources/tax-types-and-information/sales-use-and-hotel-occupancy-tax" },
    ],
  },
  // 2026-12-22 (4): Dick's Sporting Goods, Chevron and Epic Games, the next
  // brand pages by Sep–Dec Google clicks. Facts read on each company's own site
  // on 2026-12-22.
  "dick-s-sporting-goods": {
    lines: [
      { label: "Store + address", meaning: "The store number with its address. The store on the template is invented." },
      { label: "STR / REG / TRN / TEAMMATE", meaning: "Store, register, transaction and the number of the employee (teammate) who rang the sale." },
      { label: "Item number + description", meaning: "A long item number before each product, then the product in capitals." },
      { label: "Discount", meaning: "A markdown printed under the item it applies to, as on the two T-shirts in the sample." },
      { label: "YOU SAVED", meaning: "The total of the discounts on the receipt." },
      { label: "Sales Tax", meaning: "Tax on the total after discounts. The sample uses 8%: $174.94 taxed $14.00." },
      { label: "Card rows", meaning: "Card brand and masked number, how the card was read, the authorisation code and the chip's application ID (AID)." },
      { label: "ScoreCard", meaning: "The loyalty block with a masked member number. DICK'S says ScoreCard earns one point for every $1 and a $10 Reward for every 300 points." },
      { label: "Survey code", meaning: "An invitation to rate the visit, with a code built from the store and transaction numbers." },
    ],
    note: "A DICK'S receipt is a thermal till slip that leads each line with an item number and prints the transaction's store, register and teammate numbers on one line at the top. The template's four items come to $184.94; a $10 discount on the T-shirts and 8% tax make $188.94.",
    sources: [
      { title: "DICK'S Sporting Goods: ScoreCard", url: "https://www.dickssportinggoods.com/s/scorecard" },
    ],
  },
  chevron: {
    lines: [
      { label: "Station name + number", meaning: "The name printed at the top with the station number. The template uses an operator's name with the station number after it, as on the pump receipts it was modelled on." },
      { label: "Pump#", meaning: "The pump that was used." },
      { label: "STN / Invoice# / Auth#", meaning: "The station ID, the receipt's invoice number and the card authorisation code." },
      { label: "Fuel line", meaning: "Grade and service (Regular/Self), the gallons pumped and the price per gallon. 11.405 gallons at $4.899 is $55.87." },
      { label: "Tax", meaning: "Set to 0% on the template, so the fuel line is the total. Set a rate if your receipt shows sales tax on store items." },
      { label: "Card", meaning: "The card used, with its last four digits." },
      { label: "Rewards line", meaning: "A note about Chevron Texaco Rewards. Chevron says members earn 5 points per gallon with its everyday fuel offer at participating stations." },
    ],
    note: "A Chevron pump receipt is short: no list of items, just one fuel line with the gallons and the price per gallon, and the price is quoted to three decimals ($4.899), so the total rounds from the multiplication. Store purchases such as snacks are added as separate lines under the fuel.",
    sources: [
      { title: "Chevron Texaco Rewards", url: "https://www.chevrontexacorewards.com/" },
    ],
  },
  "epic-games": {
    lines: [
      { label: "Invoice ID / Order ID", meaning: "The reference for the purchase and for the order inside it." },
      { label: "Bill To", meaning: "The email address of the Epic Games account. The one on the template is invented." },
      { label: "Order Date / Source", meaning: "When the order was placed and where, such as the Epic Games Store." },
      { label: "Description / Publisher", meaning: "Each game on one line with its publisher under the title." },
      { label: "Discounts", meaning: "A sale price or coupon, shown against the game it applies to." },
      { label: "Tax", meaning: "Sales tax on the order after discounts. The sample uses 8.25%: $47.98 taxed $3.96." },
      { label: "Payment", meaning: "The card used, with its last four digits." },
      { label: "Refund line", meaning: "Epic's refund policy says PC and Mac products marked refundable can be refunded within 14 days of purchase if played for less than two hours; mobile purchases have two hours from purchase." },
    ],
    note: "An Epic Games Store receipt is an email, and it reads like an invoice: an invoice ID, an order ID and the account's email before the games, with each game's publisher listed under it. Epic's policy says purchases containing virtual currency or other consumables are not refundable. On the template, $49.98 of games less a $2.00 discount plus 8.25% tax comes to $51.94.",
    sources: [
      { title: "Epic Games Store refund policy", url: "https://legal.epicgames.com/store/refund-policy" },
    ],
  },
  // 2026-12-22 (5): Guitar Center, O'Reilly Auto Parts, Panera Bread, Peet's
  // Coffee and Xbox Store. Facts read on each company's own site that day.
  // O'Reilly's site refused automated reading, so its entry describes the
  // template only.
  "guitar-center": {
    lines: [
      { label: "Store address", meaning: "The store's address and phone number at the top. The phone number on the template is invented." },
      { label: "STORE / REG / TRANS", meaning: "Store number, register and transaction number on one line, the reference used to find the sale later." },
      { label: "Sales Associate", meaning: "The employee who helped with the sale." },
      { label: "Item lines", meaning: "Each product in capitals, with brand and model, and a quantity column. The strings on the template are two packs at $7.99." },
      { label: "SALES TAX", meaning: "Tax on the subtotal, with the rate shown. The sample uses 9.5%: $146.95 taxed $13.96 makes $160.91." },
      { label: "Card rows", meaning: "Card brand and masked number, the approval code and how the card was read." },
      { label: "Return line", meaning: "Guitar Center's return policy gives most items 45 days in original condition; recording devices, DJ equipment and workstation keyboards have 14 days, and vintage instruments 3." },
      { label: "Barcode", meaning: "A barcode at the bottom that the till scans to find the sale." },
    ],
    note: "A Guitar Center receipt is a till slip for gear and accessories: product names in capitals with the brand first, and a store, register and transaction line near the top. Guitar Center says clearance, discontinued and non-returnable items cannot be returned.",
    sources: [
      { title: "Guitar Center: Return Policy", url: "https://www.guitarcenter.com/pages/return-policy" },
    ],
  },
  "o-reilly-auto-parts": {
    lines: [
      { label: "Store name + number", meaning: "The store name with its number, then the address. The store on the template is invented." },
      { label: "INVOICE #", meaning: "The sale's reference number, starting with the store number." },
      { label: "COUNTERPERSON / REG", meaning: "The employee at the parts counter and the register used." },
      { label: "Part number + description", meaning: "A line code and part number before each item, then the part in capitals." },
      { label: "CORE CHARGE", meaning: "A separate line added to a part, such as a battery, whose old unit can be brought back. The template prices it at $22.00 under the battery." },
      { label: "TAX", meaning: "Sales tax on the order. The template uses 8.1%; change it to the rate where the store is." },
      { label: "Card rows", meaning: "Debit or credit, the masked card number, the approval code and how the card was read." },
      { label: "Rewards member", meaning: "The loyalty number, masked, printed after the payment." },
    ],
    note: "An auto-parts receipt reads like an invoice: an invoice number, the counter employee and a part number on every line. On the template the battery has its core charge on the next line, so the deposit shows as its own amount rather than being folded into the battery's price.",
  },
  "panera-bread": {
    lines: [
      { label: "Accuracy note", meaning: "A short message at the top asking you to tell an associate if the order is wrong." },
      { label: "Cafe number", meaning: "The cafe number and town in place of a street address." },
      { label: "Check Number / Cashier", meaning: "The check number for the order and the cashier's first name." },
      { label: "Item + modifiers", meaning: "Each item with its choices indented under it. The template's You Pick 2 lists the half sandwich, the change to it, the soup and the side." },
      { label: "SubTotal / Tax / Total", meaning: "The sample uses 9.238%: $19.27 taxed $1.78 makes $21.05." },
      { label: "MyPanera", meaning: "The member number, masked. Panera says members earn 10 points for every $1 spent on food and beverages and can redeem from 250 points." },
      { label: "Rapid Pick-Up", meaning: "For an order placed ahead: the order number and the name to collect it under." },
    ],
    note: "A Panera receipt is laid out around the order: each item's choices are printed under it, and a pick-up order ends with the order number and the customer's name. MyPanera works on points, so the template's footer shows the points rate rather than a count of visits.",
    sources: [
      { title: "Panera Bread: MyPanera FAQ", url: "https://www.panerabread.com/en-us/mypanera/points/frequently-asked-questions.html" },
    ],
  },
  "peet-s-coffee": {
    lines: [
      { label: "Store address", meaning: "The coffeebar's street address. The template uses a Berkeley address." },
      { label: "Order # / Barista", meaning: "The order number called out at the bar, and the barista's first name." },
      { label: "Order for", meaning: "The name the drink is made for." },
      { label: "Drink + size", meaning: "Each drink with its size in ounces, and any change, such as oat milk, with its price under it." },
      { label: "Tax", meaning: "Set to 0% on the template. Set the rate that applies where you are if tax was charged." },
      { label: "Payment", meaning: "How it was paid; the template shows a mobile payment." },
      { label: "Rewards line", meaning: "Peet's says Peetnik Rewards members earn 1 point for every $1 when they scan the app's QR code at checkout, at participating Peet's coffeebars." },
      { label: "QR code + barcode", meaning: "Codes at the bottom of the slip." },
    ],
    note: "A Peet's receipt is a short coffeebar slip: an order number, the name the order is for, and each drink with its size. Peet's says points are not earned on Peets.com orders, at licensed partner locations such as grocery stores and airports, or on DoorDash orders.",
    sources: [
      { title: "Peet's Coffee: Earning & Tracking Points", url: "https://faq.peets.com/hc/en-us/articles/53930296219540-Earning-Tracking-Points" },
    ],
  },
  "xbox-store": {
    lines: [
      { label: "Thanks for your order", meaning: "The opening line of the order email." },
      { label: "Order number", meaning: "The number Microsoft uses to find the order in your order history." },
      { label: "Order date", meaning: "The day the purchase was made." },
      { label: "Microsoft account", meaning: "The email address of the account that bought it. The one on the template is invented." },
      { label: "Product + type", meaning: "Each item with what kind of purchase it is under it, such as a subscription or a game for Xbox Series X|S." },
      { label: "Tax / Total", meaning: "Tax on the order. The sample uses 10.1%: $99.98 taxed $10.10 makes $110.08." },
      { label: "Payment", meaning: "The card used, with its last four digits, on the same line." },
      { label: "Order history", meaning: "Microsoft says you can see past orders by signing in at account.microsoft.com/billing and choosing Order history, and print an invoice from Order details." },
    ],
    note: "An Xbox purchase receipt is an email from the Microsoft Store, not a till slip: an order number, the date and the Microsoft account at the top, then each game or subscription with its type. The footer gives Microsoft's address in Redmond, Washington.",
    sources: [
      { title: "Microsoft Support: View your Microsoft Store order history", url: "https://support.microsoft.com/en-us/accounts-billing/view-your-microsoft-store-order-history" },
    ],
  },
  // 2026-12-22 (6): Booking.com, Jack in the Box, Sheetz, Albert Heijn, Coach
  // and Ulta Beauty. Facts read that day on the company's or the government's
  // own page. coach.com (redirects by country) and ah.nl (blocked) could not be
  // read, so those entries describe the template and cite only the tax office.
  "booking-com": {
    lines: [
      { label: "Your booking is confirmed", meaning: "The opening line of the confirmation email." },
      { label: "Property + address", meaning: "The hotel you are staying at. The hotel on the template is invented." },
      { label: "Confirmation number / PIN", meaning: "The reference for the booking and the PIN used with it to manage the reservation." },
      { label: "Check-in / Check-out", meaning: "The dates of the stay, with the number of nights and rooms and the guest's name." },
      { label: "Room line", meaning: "The room type, the price per night and the number of nights. Three nights at €189 make €567." },
      { label: "Includes VAT 10%", meaning: "The VAT inside the total. France's business portal says hotel stays of up to 30 nights are taxed at 10%, so €567 includes €51.55." },
      { label: "Excluded charges", meaning: "Charges not in the total, such as the city tax paid at the hotel." },
      { label: "Free cancellation until", meaning: "The last day the booking can be cancelled without charge." },
    ],
    note: "A Booking.com confirmation is an email that confirms the reservation; it is not the hotel's invoice. Booking.com's partner help says the property is responsible for issuing invoices to its guests, so a VAT invoice for the stay comes from the hotel.",
    sources: [
      { title: "Booking.com for Partners: Sending guest invoices", url: "https://partner.booking.com/en-us/help/payments-payouts-invoices/guest-payments/sending-guest-invoices" },
      { title: "Service Public Entreprendre: Taux de TVA dans le secteur de l'hébergement et de l'hôtellerie", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F37288" },
    ],
  },
  "jack-in-the-box": {
    lines: [
      { label: "Restaurant number + address", meaning: "The restaurant's number with its address. The one on the template is invented." },
      { label: "DRIVE THRU", meaning: "Where the order was taken: drive-thru, dine-in or to go." },
      { label: "Order # / Cashier", meaning: "The order number called at the window, and the cashier's first name." },
      { label: "Combo + choices", meaning: "A combo with its side and drink listed under it, as with the Jumbo Jack combo on the sample." },
      { label: "Tax / Total", meaning: "The sample uses 7.75%: $23.06 taxed $1.79 makes $24.85." },
      { label: "Card rows", meaning: "Card brand, the masked number and the authorisation code." },
      { label: "Survey block", meaning: "An invitation to rate the visit online, with the store number and a survey code." },
    ],
    note: "A Jack in the Box receipt is a fast-food slip: the order number and where it was taken (drive-thru on the sample) at the top, combos with their side and drink indented, and a survey invitation at the bottom.",
  },
  sheetz: {
    lines: [
      { label: "Store number + address", meaning: "The store number with its address. The one on the template is invented." },
      { label: "Pump", meaning: "The pump that was used." },
      { label: "Fuel line", meaning: "Grade, gallons and price per gallon on one line. 11.214 gallons at $3.299 is $37.00." },
      { label: "Sales tax", meaning: "Set to 0% on the template, so the fuel line is the total. Add a rate if your receipt has taxed store items." },
      { label: "Card + authorisation", meaning: "The card's last four digits and the approval code." },
      { label: "Rewardz line", meaning: "Sheetz says members earn 5 points for every $1 on qualifying purchases and get 3¢ off a gallon of fuel for signing up." },
    ],
    note: "A Sheetz pump receipt is one fuel line, priced to a tenth of a cent per gallon. Sheetz says points are earned on all purchases except fuel, alcohol, tobacco, gallon and half-gallon milk, lottery, the car wash and gift cards, so the template's rewards line names the fuel discount instead of points on gas.",
    sources: [
      { title: "Sheetz: My Sheetz Rewardz", url: "https://www.sheetz.com/loyalty-program" },
    ],
  },
  "albert-heijn": {
    lines: [
      { label: "Store number + address", meaning: "The store number (AH 1428 on the template) and its address in Amsterdam. Both are invented." },
      { label: "Item lines", meaning: "Products in capitals, with AH for the store's own brand. Dutch receipts use a comma for the decimal point." },
      { label: "BONUS", meaning: "A discount shown under the item it applies to. On the sample, the second bag of crisps is free and the cheese is €0,95 off." },
      { label: "SUBTOTAAL / TOTAAL", meaning: "The subtotal and the total; prices already include VAT. The sample comes to €19,05." },
      { label: "UW VOORDEEL", meaning: "Your savings: the total of the discounts, €3,64 on the sample." },
      { label: "PINNEN", meaning: "Paid by debit card, with the terminal, masked card number and authorisation code." },
      { label: "BTW 9% / 21%", meaning: "The VAT included in the total, split by rate. The Dutch tax office applies 9% to food and non-alcoholic drinks and 21% to most other goods, so the beer is at 21%." },
      { label: "BONUSKAART", meaning: "The loyalty card number, masked." },
    ],
    note: "An Albert Heijn receipt is in Dutch, and its VAT summary is the part most people check: each rate is listed separately because food and alcohol are taxed differently. On the template €11,56 of food carries €0,95 VAT at 9%, and the €7,49 beer carries €1,30 at 21%.",
    sources: [
      { title: "Belastingdienst: Btw-tarief voedingsmiddelen", url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/tarieven_en_vrijstellingen/goederen_9_btw/voedingsmiddelen/" },
    ],
  },
  coach: {
    lines: [
      { label: "Store name", meaning: "The store's name and city. The template's store and phone number are invented." },
      { label: "STORE / REG / TRANS", meaning: "Store, register and transaction numbers on one line." },
      { label: "Associate", meaning: "The sales associate who helped with the sale." },
      { label: "Style number + item", meaning: "A style number before each item, then the name, size and colour." },
      { label: "Sales Tax", meaning: "The sample uses 8.875%: $545.00 taxed $48.37 makes $593.37." },
      { label: "Card rows", meaning: "Card brand, the masked number, the authorisation code and how the card was read (contactless on the sample)." },
      { label: "Barcode", meaning: "A barcode at the bottom that the till scans to find the sale." },
    ],
    note: "A Coach store receipt is short because the items are few and expensive: each line carries a style number, the product name and its colour. Return terms differ by country and change for the holidays, so the template does not print a return policy; check coach.com for yours.",
  },
  "ulta-beauty": {
    lines: [
      { label: "Store number + address", meaning: "The store number and address. The one on the template is invented." },
      { label: "REG / TRAN / Associate", meaning: "Register, transaction number and the associate's first name." },
      { label: "Item number + product", meaning: "An item number before each product, then the brand and product in capitals." },
      { label: "Discount", meaning: "A markdown under the item it applies to, as on the shampoo." },
      { label: "Tax / Total", meaning: "The sample uses 8.75%: $120.49 taxed $10.54 makes $131.03." },
      { label: "Rewards line", meaning: "The Ulta Beauty Rewards member number, masked, with points earned and the balance." },
      { label: "Return line", meaning: "Ulta's policy gives a refund to the original payment within 30 days of purchase and a merchandise credit from 31 to 60 days." },
    ],
    note: "An Ulta Beauty receipt lists each product with its brand in capitals and ends with the rewards balance. Ulta says proof of purchase is generally needed for a return unless it can find the purchase in its system.",
    sources: [
      { title: "Ulta Beauty: Return Policy", url: "https://www.ulta.com/guestservices/faq?a=Return-Policy---id--d8QiYsNKRZ6iq7H5nLKJVw" },
    ],
  },
  // 2026-12-22 (7): United Airlines, Whataburger, Woolworths (AU), Burger
  // King, In-N-Out Burger and Menards. Facts read that day on the company's or
  // the government's own page. whataburger.com was down and the old survey
  // domain on its template does not resolve, so Whataburger is template-only.
  "united-airlines": {
    lines: [
      { label: "eTicket Itinerary and Receipt", meaning: "The subject of the email, with the six-character confirmation number." },
      { label: "Flight 1 of 2 / 2 of 2", meaning: "Each flight with its number, date, fare class in brackets, and departure and arrival times and airports." },
      { label: "Traveler Details", meaning: "The passenger's name in SURNAME/FIRST form, the 13-digit eTicket number, the seats and the MileagePlus number, masked." },
      { label: "Airfare", meaning: "The fare before taxes: $267.00 on the sample." },
      { label: "U.S. Transportation Tax", meaning: "7.5% of the fare, per the IRS: $20.03 on $267." },
      { label: "U.S. Flight Segment Tax", meaning: "$5.30 per domestic segment in 2026, per the IRS. Two flights make $10.60." },
      { label: "September 11th Security Fee", meaning: "The TSA fee, $5.60 per one-way trip. A round trip pays it twice: $11.20." },
      { label: "Passenger Facility Charge", meaning: "An airport charge of up to $4.50 per flight segment, per the FAA: $9.00 for two flights." },
      { label: "Baggage", meaning: "The allowance per bag. United lists 50 pounds (23 kg) in Economy and 62 linear inches; its bag fees depend on the ticket date and route, so the template does not print them." },
    ],
    note: "An airline receipt is mostly taxes and fees, each on its own line, and on this sample they add $50.83 to a $267 fare for a total of $317.83. The amounts follow the federal rules for a domestic round trip with one flight each way.",
    sources: [
      { title: "IRS: Instructions for Form 720 (air transportation taxes)", url: "https://www.irs.gov/instructions/i720" },
      { title: "TSA: Security fees", url: "https://www.tsa.gov/for-industry/security-fees" },
      { title: "FAA: Passenger Facility Charge program", url: "https://www.faa.gov/airports/pfc" },
      { title: "United Airlines: Checked bags", url: "https://www.united.com/en/us/fly/baggage/checked-bags.html" },
    ],
  },
  whataburger: {
    lines: [
      { label: "Restaurant number", meaning: "The restaurant's number with the general manager's name, then the address and phone number. All are invented on the template." },
      { label: "Order / Cashier", meaning: "The order number and the cashier's name on one line." },
      { label: "#1 WHATABURGER ML", meaning: "A meal (ML) by its menu number, with the fry and drink sizes indented under it." },
      { label: "Abbreviations", meaning: "Items are shortened to fit the paper, such as CHKN STRP SAND for a chicken strip sandwich." },
      { label: "Tax / Total", meaning: "The sample uses 8.25%: $23.86 taxed $1.97 makes $25.83." },
      { label: "Cash / Change", meaning: "Paid in cash: $30.00 handed over, $4.17 back." },
      { label: "1 Drive Thru", meaning: "Where the order was taken." },
      { label: "Survey block", meaning: "An invitation to rate the visit, with an entry code and a blank for the validation code." },
    ],
    note: "A Whataburger receipt is a narrow fast-food slip that puts the restaurant number and the manager's name above the address, and abbreviates nearly every item. The template's survey block gives no website or reward, because neither could be confirmed.",
  },
  "woolworths-au": {
    lines: [
      { label: "TAX INVOICE + ABN", meaning: "The heading and Woolworths Group's ABN, as an Australian tax invoice requires. The ABN on the template is Woolworths Group Limited's, from the government's ABN Lookup." },
      { label: "Store + phone", meaning: "The store name (North Strathfield on the template) and the store manager's first name." },
      { label: "* before an item", meaning: "Marks an item that includes GST. The ATO lists potato chips and prepared meals among taxable foods, so the crisps and the sandwich carry a *." },
      { label: "Weighed items", meaning: "Fruit sold by weight, with the kilograms and the price per kilogram." },
      { label: "OFFER", meaning: "A discount shown under the item, as on the pikelets." },
      { label: "Total includes GST", meaning: "The GST inside the total: one-eleventh of the $14.00 of taxed items, $1.27." },
      { label: "EFTPOS rows", meaning: "The card payment: terminal name and suburb, masked card number and authorisation code." },
      { label: "Everyday Rewards", meaning: "The rewards card, masked, and the points from this shop." },
    ],
    note: "A Woolworths receipt doubles as a tax invoice, so it prints the ABN at the top and marks which lines include GST. On the template, $20.97 of shopping includes GST on $14.00 of it; the fruit and milk are not marked.",
    sources: [
      { title: "ABN Lookup: Woolworths Group Limited", url: "https://abr.business.gov.au/ABN/View?abn=88000014675" },
      { title: "Australian Taxation Office: Taxable food", url: "https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/in-detail/your-industry/gst-and-food/taxable-food" },
    ],
  },
  "burger-king": {
    lines: [
      { label: "Restaurant number + address", meaning: "The restaurant number and address. The template's are invented." },
      { label: "Cashier / DRIVE THRU", meaning: "Who took the order and where." },
      { label: "Meal + choices", meaning: "A meal with its side, drink and any change (No Onion) indented under it." },
      { label: "Tax / Total", meaning: "The sample uses 7%: $19.28 taxed $1.35 makes $20.63." },
      { label: "Card + authorisation", meaning: "The card's last four digits and the approval code." },
      { label: "ORDER 43", meaning: "The order number called out at the window." },
      { label: "Survey invitation", meaning: "The survey site and code. Burger King's survey at mybkexperience.com gives a validation code at the end to write on the receipt." },
    ],
    note: "A Burger King receipt is a drive-thru slip with each meal's choices listed under it and a survey invitation at the bottom. The template's survey block keeps the code and the blank for the validation code, without promising a reward.",
    sources: [
      { title: "My BURGER KING Experience Survey", url: "https://www.mybkexperience.com/" },
    ],
  },
  "in-n-out-burger": {
    lines: [
      { label: "Store name", meaning: "IN-N-OUT BURGER with the city, then a line of store and register numbers." },
      { label: "Guest number", meaning: "The number called when the order is ready, printed large." },
      { label: "Cashier / Check", meaning: "The cashier's name and the check number." },
      { label: "Counter-Take Out", meaning: "How the order was placed and served." },
      { label: "Short codes", meaning: "Items are printed as codes: CHB for a cheeseburger, DblDbl for a Double-Double, FF for fries, with options as short codes under them." },
      { label: "TAX", meaning: "The sample uses 7.75%: $23.60 taxed $1.83 makes $25.43." },
      { label: "Tender / Change", meaning: "Paid in cash: $30.00 handed over, $4.57 back." },
      { label: "Customer service", meaning: "In-N-Out lists 1-800-786-1000 as its customer service number." },
    ],
    note: "An In-N-Out receipt is short and coded: a guest number at the top and abbreviations such as DblDbl and FF for the few items on the menu.",
    sources: [
      { title: "In-N-Out Burger: Contact customer service", url: "https://www.in-n-out.com/contact" },
    ],
  },
  menards: {
    lines: [
      { label: "Store city + number", meaning: "The store's city and number, then the address. The template's store is invented." },
      { label: "REG / TRANS / CASHIER", meaning: "Register, transaction and cashier numbers on one line." },
      { label: "Item lines", meaning: "Building materials in capitals, with the size and grade, such as 2X4-8 #2&BTR STUD for an eight-foot stud." },
      { label: "TAX", meaning: "Sales tax with the rate. The sample uses 5.5%: $180.74 taxed $9.94 makes $190.68." },
      { label: "Card rows", meaning: "Card brand, masked number and authorisation code." },
      { label: "Rebate receipt", meaning: "A separate slip for the mail-in rebate, with a rebate number, the store and the last date to mail it." },
    ],
    note: "A Menards receipt often comes with a second slip: the rebate receipt. Menards says you mail it with a completed rebate form, that most rebates take 6 to 8 weeks, and that rebates come as a rebate credit check valid on future in-store purchases only.",
    sources: [
      { title: "Menards: Rebate Center", url: "https://www.menards.com/main/rebates.html" },
    ],
  },
  // 2026-12-22 (8): Tractor Supply and Publix (template-only: tractorsupply.com
  // answers Access Denied and publix.com redirects this Mac to its
  // International page), TGI Fridays, Chili's, Coles, Nintendo eShop.
  "tractor-supply": {
    lines: [
      { label: "Store # + address", meaning: "The store number and address. The template's are invented." },
      { label: "Reg / Trans / Cashier", meaning: "The register, the transaction number and the cashier's first name." },
      { label: "SKU first", meaning: "Each line starts with the item number, then the description, such as feed, bedding and dog food by brand and bag size." },
      { label: "Quantity", meaning: "Two bags of pine shavings print as one line with the quantity." },
      { label: "Sales Tax", meaning: "The sample uses 9.75%: Tennessee's 7% state rate plus the 2.75% maximum local rate. $98.95 taxed $9.65 makes $108.60." },
      { label: "APPROVAL / ENTRY", meaning: "The card approval code and how the card was read (chip)." },
      { label: "Neighbor's Club", meaning: "The loyalty member number, masked." },
    ],
    note: "A Tractor Supply receipt reads like a farm-store order: item numbers first, feed and bedding by the bag, and a Neighbor's Club line after the payment. Tennessee taxes most goods at 7% state plus up to 2.75% local, which is where the sample's 9.75% comes from.",
    sources: [
      { title: "Tennessee Department of Revenue: sales and use tax rates", url: "https://revenue.support.tn.gov/hc/en-us/articles/360058139672-SUT-13-Sales-and-Use-Tax-Rates-Overview" },
    ],
  },
  "tgi-fridays": {
    lines: [
      { label: "Store # + address", meaning: "The restaurant number and address. The template's are invented." },
      { label: "Server / Table / Guests / Check", meaning: "Who served, where, for how many, and the check number." },
      { label: "Dishes + sides", meaning: "Each dish with its sides or how it was cooked (Medium) indented under it." },
      { label: "Tax / Total", meaning: "The sample uses 8.25%: $67.55 taxed $5.57 makes $73.12." },
      { label: "Card rows", meaning: "Card brand, masked number, authorisation code and Contactless entry." },
      { label: "Tip / Total / signature", meaning: "The merchant copy's blanks for the tip, the final total and the signature, with suggested tips at 15, 18 and 20%." },
      { label: "Fridays Rewards", meaning: "A line inviting the guest to join. TGI Fridays says members earn points with every dollar spent." },
    ],
    note: "A TGI Fridays receipt is a sit-down restaurant check: server, table and guest count at the top, then a signature copy where the tip is written in by hand. The total on the receipt is before tip.",
    sources: [
      { title: "TGI Fridays Rewards", url: "https://www.tgifridays.com/rewards" },
    ],
  },
  "chili-s": {
    lines: [
      { label: "Restaurant name + number", meaning: "The location name and number, then the address. The template's are invented." },
      { label: "Server / table / Guests", meaning: "The server, the table number and the guest count, then the check number." },
      { label: "Order Type", meaning: "Dine In, To Go or delivery." },
      { label: "Capitals and abbreviations", meaning: "Dishes in capitals and shortened, such as CAJUN CHKN PASTA, with combo names like TRIPLE DIPPER and 3 FOR ME." },
      { label: "Total Tax", meaning: "The sample uses 8.25%: $49.45 taxed $4.08 makes $53.53." },
      { label: "Rewards line", meaning: "An invitation to Chili's rewards. Chili's says members get free chips and salsa every visit when they spend $5 or more." },
    ],
    note: "A Chili's receipt is a sit-down check with the table number, guest count and order type at the top, dishes in shortened capitals, and a rewards invitation in the footer.",
    sources: [
      { title: "Chili's Rewards", url: "https://www.chilis.com/rewards" },
    ],
  },
  coles: {
    lines: [
      { label: "Tax Invoice + ABN", meaning: "Coles Supermarkets Australia Pty Ltd and its ABN, which the government's ABN Lookup lists as active since 2000." },
      { label: "Store / Register / Receipt", meaning: "Store number and name, the store manager's first name, the register and the receipt number. Self Checkout shows as the server." },
      { label: "% before an item", meaning: "Marks a taxable item. The ATO lists biscuits, crackers and carbonated drinks as taxable, so the shortbread, crackers and Schweppes carry a %." },
      { label: "* before an item", meaning: "Marks an item on special." },
      { label: "PERKG lines", meaning: "Fruit and vegetables sold by weight, with the kilograms and the price per kilogram." },
      { label: "Special", meaning: "The discount on a special, shown under the item." },
      { label: "GST INCLUDED IN TOTAL", meaning: "The GST inside the total: one-eleventh of the taxable items." },
      { label: "Total Savings", meaning: "What the specials saved on this shop." },
    ],
    note: "A Coles receipt is also its tax invoice, so it opens with the company name and ABN and marks taxable lines with a %. Fresh food such as fruit, milk and bacon is GST-free and carries no mark.",
    sources: [
      { title: "ABN Lookup: Coles Supermarkets Australia Pty Ltd", url: "https://abr.business.gov.au/ABN/View?abn=45004189708" },
      { title: "Australian Taxation Office: Taxable food", url: "https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/in-detail/your-industry/gst-and-food/taxable-food" },
    ],
  },
  "nintendo-eshop": {
    lines: [
      { label: "Thank you for your purchase", meaning: "The opening of the emailed receipt." },
      { label: "Nintendo Account", meaning: "The account the purchase was made on." },
      { label: "Transaction No.", meaning: "The number Nintendo support asks for about a purchase." },
      { label: "Platform", meaning: "The console the game is for, Nintendo Switch 2 on the sample." },
      { label: "Purchased Item / Price", meaning: "The game and its price. Mario Kart World lists at $79.99 on Nintendo's US store." },
      { label: "Tax", meaning: "Sales tax where it applies. The sample uses 8.25%: $6.60, for $86.59 in total." },
      { label: "Payment", meaning: "The card used, by its last four digits." },
    ],
    note: "A Nintendo eShop receipt is an email with no store address: an account, a transaction number and the platform, then the game. Nintendo says it cannot refund or exchange mistaken purchases of downloaded games.",
    sources: [
      { title: "Nintendo: Mario Kart World (US store)", url: "https://www.nintendo.com/us/store/products/mario-kart-world-switch-2/" },
      { title: "Nintendo Support: refund request for a downloaded game or DLC", url: "https://en-americas-support.nintendo.com/app/answers/detail/a_id/1981" },
    ],
  },
  publix: {
    lines: [
      { label: "Barcode at the top", meaning: "Publix prints the receipt barcode above the store name, not at the bottom." },
      { label: "Store name", meaning: "The shopping centre the store is in, then the address and phone. The template's are invented." },
      { label: "Store Manager / cashier", meaning: "The manager's name and \"Your cashier was\" with the cashier's first name." },
      { label: "Item lines", meaning: "Short capitals, with PUBLIX or PUB for the store brand and GW for GreenWise." },
      { label: "Food Tax", meaning: "A separate line for the tax on food, which is taxed differently from other goods in many states." },
      { label: "Debit rows", meaning: "Trace, reference and authorisation numbers, the masked account and how the card was read." },
      { label: "Your Savings at Publix", meaning: "A starred box with the total saved on sale items." },
    ],
    note: "Publix receipts are easy to spot: the barcode sits at the top, the store is named after its shopping centre, and the savings print in a box of asterisks.",
  },
  // 2026-12-22 (9): REWE, Rolex, Jersey Mike's, Popeyes, Wegmans, Cracker
  // Barrel. Facts read that day on the company's or the government's own page.
  rewe: {
    lines: [
      { label: "Store address between asterisks", meaning: "The market's street and town, framed by **** on each side. The template's are invented." },
      { label: "UID Nr.", meaning: "REWE Markt GmbH's VAT number, DE 812 706 034, as REWE's own imprint lists it." },
      { label: "Letter after each price", meaning: "The VAT band: B for 7%, A for 19%. German law sets 19% as the standard rate and 7% for the goods in its Annex 2, which includes most food." },
      { label: "PFAND 0,25 EURO", meaning: "The deposit on a single-use drinks container. German law sets it at 25 cents per container, so two bottles add €0.50." },
      { label: "SUMME EUR", meaning: "The total in euros, VAT included." },
      { label: "Geg. BAR / Rückgeld", meaning: "Cash handed over and change given." },
      { label: "A= 19,0% / B= 7,0%", meaning: "Below the total, the VAT is listed for each band." },
      { label: "Bon-Nr. / Markt / Kasse / Bed.", meaning: "Receipt number, market number, till number and cashier number." },
      { label: "REWE Bonus", meaning: "REWE's own rewards in the REWE app, which replaced PAYBACK at REWE on 29 December 2024." },
    ],
    note: "A REWE receipt is a German till receipt: every price carries a VAT letter, deposits get their own line, and the total is followed by a small table splitting the VAT between 7% and 19%. Older receipts mention PAYBACK; since 29 December 2024 REWE runs its own REWE Bonus instead.",
    sources: [
      { title: "REWE: Impressum (REWE Markt GmbH, VAT number)", url: "https://www.rewe.de/service/impressum/" },
      { title: "REWE: PAYBACK bei REWE (switch to REWE Bonus)", url: "https://www.rewe.de/payback/" },
      { title: "Umsatzsteuergesetz § 12: Steuersätze", url: "https://www.gesetze-im-internet.de/ustg_1980/__12.html" },
      { title: "DPG Deutsche Pfandsystem: the single-use deposit", url: "https://dpg-pfandsystem.de/de/das-einwegpfandsystem/der-dpg-einwegpfand-prozess.html" },
    ],
  },
  rolex: {
    lines: [
      { label: "Retailer name + Official Rolex Retailer", meaning: "Rolex sells new watches through its Official Retailers, so the invoice comes from the jeweller, not from Rolex. The template's jeweller is invented." },
      { label: "Sales Invoice No. / Salesperson", meaning: "The jeweller's invoice number and who made the sale." },
      { label: "Sold To", meaning: "The buyer's name and address, which a high-value sale records." },
      { label: "Timepiece", meaning: "Model, reference number (126610LN for a Submariner Date in Oystersteel), case and bracelet, and the serial number." },
      { label: "Warranty card", meaning: "Rolex's five-year international guarantee runs from the date the retailer completes on the card at the sale." },
      { label: "Price", meaning: "Rolex's US site lists the Submariner Date 126610LN at $11,350." },
      { label: "NY Sales Tax", meaning: "New York City's 8.875%: 4% state, 4.5% city and 0.375% for the Metropolitan Commuter Transportation District. $11,350 taxed $1,007.31 makes $12,357.31." },
      { label: "Customer signature", meaning: "A line for the buyer to sign." },
    ],
    note: "A Rolex receipt is a jeweller's sales invoice with the buyer's name, the watch's reference and serial number, and a reference to the warranty card issued with it. Rolex's guarantee only covers watches sold by an Official Retailer.",
    sources: [
      { title: "Rolex: the Rolex guarantee", url: "https://www.rolex.com/buying-a-rolex/the-rolex-guarantee" },
      { title: "Rolex: Submariner Date m126610ln-0001 (US)", url: "https://www.rolex.com/en-us/watches/submariner/m126610ln-0001" },
      { title: "New York State: sales tax rates", url: "https://www.tax.ny.gov/bus/st/rates.htm" },
    ],
  },
  "jersey-mike-s": {
    lines: [
      { label: "Store number + address", meaning: "The store number and address. The template's are invented." },
      { label: "CHECK / REG / CASHIER", meaning: "The check number, register and cashier on one line, then TO GO or dine in." },
      { label: "Sub number + size", meaning: "Each sub by its menu number and name with the size, such as #13 Original Italian GIANT." },
      { label: "Mike's Way", meaning: "Jersey Mike's trademarked way of dressing a sub, printed as an option under it, with changes such as No Onions." },
      { label: "Sales Tax", meaning: "New Jersey's 6.625%: $36.17 taxed $2.40 makes $38.57." },
      { label: "Card rows", meaning: "Card brand, masked number and authorisation code." },
      { label: "ORDER: name", meaning: "The name called when the order is ready." },
    ],
    note: "A Jersey Mike's receipt lists subs by number and size, with how each was dressed underneath. The sample is set in New Jersey, where the sales tax rate has been 6.625% since 2018.",
    sources: [
      { title: "New Jersey Division of Taxation: sales tax rate", url: "https://www.nj.gov/treasury/taxation/salestax.shtml" },
    ],
  },
  popeyes: {
    lines: [
      { label: "Restaurant name + number", meaning: "Popeyes Louisiana Kitchen with the restaurant number, then the address. The template's are invented." },
      { label: "DRIVE THRU / Cashier / Order", meaning: "Where the order was taken, who took it, and the order number." },
      { label: "Combos", meaning: "Each combo with its side, drink and sauce or style (Spicy) indented under it." },
      { label: "Tax", meaning: "The sample uses 9.75%: Louisiana's state rate, 5% since 1 January 2025, plus the local parish tax. $28.75 taxed $2.80 makes $31.55." },
      { label: "Card rows", meaning: "Card brand, masked number, authorisation code and Contactless entry." },
      { label: "Survey block", meaning: "The tellpopeyes.com survey, with the restaurant number and a survey code." },
    ],
    note: "A Popeyes receipt is a fast-food slip with combos broken out underneath and a survey block after the payment. Louisiana raised its state sales tax from 4.45% to 5% at the start of 2025, so older Louisiana receipts show a lower total tax.",
    sources: [
      { title: "Louisiana Department of Revenue: state sales tax rate", url: "https://revenue.louisiana.gov/tax-education-and-faqs/faqs/sales-tax-reform/what-is-the-state-sales-tax-rate/" },
      { title: "Popeyes guest survey", url: "https://www.tellpopeyes.com/" },
    ],
  },
  wegmans: {
    lines: [
      { label: "Store + OP#", meaning: "The store address and the operator (cashier) number. The template's store is invented." },
      { label: "Item lines", meaning: "Short capitals, with WEG for Wegmans' own brand." },
      { label: "SC before an item", meaning: "Marks a Shoppers Club price, with the saving shown under the item." },
      { label: "F / T after the price", meaning: "F marks a food item that is not taxed on the sample; T marks a taxed item such as sparkling water or paper towels." },
      { label: "CONTAINER DEPOSIT", meaning: "New York's bottle deposit of at least 5 cents a container: 40 cents for an 8-pack of cans." },
      { label: "TAX", meaning: "Sales tax on the T items. New York's state rate is 4%, plus the county's; the sample uses 8%." },
      { label: "**** BALANCE", meaning: "The amount to pay." },
      { label: "SHOPPERS CLUB SAVINGS", meaning: "What the Shoppers Club prices saved on this shop." },
    ],
    note: "A Wegmans receipt marks each line with F or T so you can see what was taxed, and adds the bottle deposit as its own line. Shoppers Club savings are totalled at the end.",
    sources: [
      { title: "New York State: sales tax rates", url: "https://www.tax.ny.gov/bus/st/rates.htm" },
      { title: "NYSDEC: New York's Bottle Bill", url: "https://dec.ny.gov/environmental-protection/recycling-composting/bottle-bill" },
    ],
  },
  "cracker-barrel": {
    lines: [
      { label: "Store name + number", meaning: "Cracker Barrel Old Country Store with the store number, then the address. The template's are invented." },
      { label: "Server / Table / Guests / Check #", meaning: "Who served, where, for how many, and the check number." },
      { label: "Plates + sides", meaning: "Each plate with its choices underneath, such as how the eggs were cooked and the two sides." },
      { label: "Tax", meaning: "The sample uses 9.75%: Tennessee taxes prepared food at the 7% state rate plus a local rate of up to 2.75%. $33.46 taxed $3.26 makes $36.72." },
      { label: "Card rows", meaning: "Card brand, masked number and authorisation code." },
      { label: "Survey block", meaning: "An invitation to rate the visit, with a survey code." },
    ],
    note: "A Cracker Barrel receipt is a sit-down check: server, table and guest count at the top, then each plate with its sides. Tennessee taxes restaurant food at the full rate, not the lower grocery rate.",
    sources: [
      { title: "Tennessee Department of Revenue: sales and use tax rates", url: "https://revenue.support.tn.gov/hc/en-us/articles/360058139672-SUT-13-Sales-and-Use-Tax-Rates-Overview" },
    ],
  },
  // 2026-12-22 (10): Sunoco, Advance Auto Parts (template-only:
  // advanceautoparts.com answers Access Denied), eBay, Kroger, Costa Coffee,
  // Whole Foods. Facts read that day on the company's or government's own page.
  sunoco: {
    lines: [
      { label: "FINAL RECEIPT", meaning: "The pump's receipt for a card sale: the card is charged only the total printed below." },
      { label: "Trans #", meaning: "The transaction number." },
      { label: "Grade / Pump Number", meaning: "The fuel grade with its octane, Reg. (87) on the sample, and the pump used." },
      { label: "Gallons × price", meaning: "Gallons to three decimals and the price per gallon to a tenth of a cent: 11.412 gal at $3.159 makes $36.05." },
      { label: "No tax line", meaning: "Pennsylvania's fuel tax is charged per gallon to fuel distributors, so it is already inside the pump price." },
      { label: "Card rows", meaning: "The card brand, masked number and authorisation number." },
    ],
    note: "A Sunoco pump receipt is short: the pump, the grade, gallons and price per gallon, and the card charged. Fuel taxes are built into the per-gallon price, so there is no separate tax to add.",
    sources: [
      { title: "Pennsylvania Department of Revenue: motor fuels tax", url: "https://www.pa.gov/agencies/revenue/resources/tax-types-and-information/motor-and-alternative-fuel-taxes/motor-fuels-tax" },
    ],
  },
  "advance-auto-parts": {
    lines: [
      { label: "Store # + address", meaning: "The store number and address. The template's are invented." },
      { label: "Team Member / Reg", meaning: "The team member's number and the register." },
      { label: "Part number first", meaning: "Each line starts with the part number, then the part in capitals: battery group size, oil grade and bottle size, filter number." },
      { label: "BATTERY CORE CHARGE", meaning: "A charge added with a new battery and refunded when the old one is brought back." },
      { label: "SALES TAX", meaning: "The sample uses 7.25%, Wake County's rate: North Carolina's 4.75% plus local and transit taxes." },
      { label: "SPEED PERKS", meaning: "The rewards member number, masked." },
    ],
    note: "An Advance Auto Parts receipt lists parts by number, and a battery purchase usually brings a second line: the core charge you get back when you return the old battery.",
    sources: [
      { title: "North Carolina Department of Revenue: current sales and use tax rates", url: "https://www.ncdor.gov/taxes-forms/sales-and-use-tax/sales-and-use-tax-rates/current-sales-and-use-tax-rates" },
    ],
  },
  ebay: {
    lines: [
      { label: "Your order is confirmed", meaning: "An email, not a paper receipt." },
      { label: "Buyer / Seller", meaning: "Both usernames: on eBay the item is sold by another member, not by eBay." },
      { label: "Placed on / Paid on", meaning: "When the order was placed and when payment went through." },
      { label: "Shipping address", meaning: "Where the item is going." },
      { label: "Order number", meaning: "eBay's order number, in the form 00-00000-00000." },
      { label: "Item + item number", meaning: "The listing title with its 12-digit item number in brackets." },
      { label: "Tax*", meaning: "Sales tax eBay collects for the buyer's state. The sample ships to Columbus, Ohio, where Franklin County's rate has been 8% since April 2025: $13.12 on $164." },
      { label: "Order total", meaning: "Item, shipping and tax together; shipping is free on the sample." },
    ],
    note: "An eBay receipt is an order confirmation that names both the buyer and the seller. The tax line is collected by eBay for the state the item ships to, so it follows the delivery address, not the seller's location.",
    sources: [
      { title: "Ohio Department of Taxation: sales tax rates by county, Q4 2026", url: "https://tax.ohio.gov/business/sales-and-use-tax/rate-tables/by-county-q4-2026" },
    ],
  },
  kroger: {
    lines: [
      { label: "Store address + STORE phone", meaning: "The store's address and phone. The template's are invented." },
      { label: "YOUR CASHIER WAS", meaning: "The cashier's first name." },
      { label: "KRO / SMP TRTH / PRV SEL", meaning: "Kroger's own brands, shortened: Kroger, Simple Truth and Private Selection." },
      { label: "SC under an item", meaning: "A Kroger card saving, shown as a minus under the item." },
      { label: "TAX", meaning: "Tennessee taxes food at a 4% state rate plus the local rate. Everything on the sample is groceries, taxed at 6.25%." },
      { label: "**** BALANCE", meaning: "The amount to pay." },
      { label: "KROGER SAVINGS", meaning: "The total saved with the Kroger card on this shop." },
      { label: "Fuel Points This Order", meaning: "The points this shop earned toward a fuel discount." },
      { label: "Feedback box", meaning: "An Entry ID for Kroger's survey, which gives 50 fuel points." },
    ],
    note: "A Kroger receipt is built around the loyalty card: savings under each item, a savings total, the fuel points earned and a survey invitation. In Tennessee groceries are taxed at a lower rate than other goods.",
    sources: [
      { title: "Kroger: customer satisfaction survey", url: "https://www.kroger.com/i/feedback" },
      { title: "Tennessee Department of Revenue: sales and use tax rates", url: "https://revenue.support.tn.gov/hc/en-us/articles/360058139672-SUT-13-Sales-and-Use-Tax-Rates-Overview" },
    ],
  },
  "costa-coffee": {
    lines: [
      { label: "Store + address", meaning: "The store number and address. The template's are invented." },
      { label: "Served by / Till", meaning: "Who served and which till." },
      { label: "VAT No.", meaning: "Costa Limited's VAT number, 310 0319 75, as Costa's own terms give it." },
      { label: "EAT IN", meaning: "Eating in or taking away, which can change the VAT on food." },
      { label: "Size names", meaning: "Drinks by Costa's sizes, such as Medio, with milk and syrup changes under them." },
      { label: "VAT 20%", meaning: "The VAT included in the total." },
      { label: "Card rows", meaning: "Card type, masked number and authorisation code; Contactless on the sample." },
      { label: "Costa Club", meaning: "Costa's app rewards: each scan earns Beans, and ten Beans unlock a reward." },
    ],
    note: "A Costa receipt is a UK VAT receipt: it shows Costa's VAT number and whether the order was eaten in, with the VAT included in the prices. Costa Club rewards are counted in Beans, not points.",
    sources: [
      { title: "Costa Club: terms of use (Costa Limited, VAT number, Beans)", url: "https://www.costa.co.uk/costa-club/terms-of-use" },
    ],
  },
  "whole-foods": {
    lines: [
      { label: "Store name + code + phone", meaning: "The store name, a short store code and the phone number on one line. The template's are invented." },
      { label: "365 / OG", meaning: "365 is Whole Foods' own brand; OG marks organic." },
      { label: "Weighed items", meaning: "Fish and produce sold by the pound, with the weight and price per pound." },
      { label: "Item discount", meaning: "A sale price, shown under the item and added up as Total Savings." },
      { label: "Tax", meaning: "Texas does not tax groceries but does tax flavored water, so only the lime sparkling water is taxed: $0.41 at 8.25%." },
      { label: "Total Savings", meaning: "What the sale prices saved." },
    ],
    note: "On a Texas Whole Foods receipt almost nothing is taxed: food is exempt, and tax applies only to items such as soft drinks and flavored water.",
    sources: [
      { title: "Texas Comptroller: grocery and convenience stores", url: "https://comptroller.texas.gov/taxes/publications/96-280.php" },
    ],
  },
  // 2026-12-22 (11): Zara, American Airlines, Outback Steakhouse, Tesco,
  // Hy-Vee, Einstein Bros. Bagels. Facts read that day on the company's or
  // government's own page.
  zara: {
    lines: [
      { label: "STORE / TILL / TICKET", meaning: "The store number, till and ticket number on one line." },
      { label: "Item + size", meaning: "Each garment in capitals with its size at the end: L, 32, M, 42." },
      { label: "Reference number", meaning: "Zara's product reference, in the form 0000/000/000: model, quality and colour." },
      { label: "Sales Tax", meaning: "In New York, clothing and shoes under $110 an item are exempt from the state's 4% tax, and New York City exempts them too. On the sample only the $189 coat and $119 boots are taxed, at 8.875%." },
      { label: "Card rows", meaning: "Card brand, masked number, how it was paid (contactless) and the authorisation number." },
      { label: "Returns line", meaning: "Store purchases can be returned within 30 days with the receipt or the Zara QR from the app." },
    ],
    note: "A Zara receipt lists each garment with its size and reference number. In New York, tax can fall on only some lines: clothes under $110 are exempt, so a receipt often shows tax on the coat but not the jeans.",
    sources: [
      { title: "NY Department of Taxation: clothing and footwear exemption (TB-ST-122)", url: "https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/clothing_and_footwear.htm" },
      { title: "Zara US: how to return", url: "https://www.zara.com/us/en/help-center/HowToReturn" },
    ],
  },
  "american-airlines": {
    lines: [
      { label: "Record locator", meaning: "The six-letter booking code for the whole trip." },
      { label: "Flight blocks", meaning: "Each flight with its number, departure and arrival times, cabin, seat, booking code letter and aircraft." },
      { label: "Ticket number", meaning: "13 digits starting 001, American's airline code." },
      { label: "Fare Amount", meaning: "The base fare before taxes, plus paid extras such as Preferred Seats." },
      { label: "Taxes", meaning: "U.S. taxes and fees on a domestic round trip: 7.5% of the fare, $5.30 per flight segment, the $5.60 September 11th fee each way and up to $4.50 per segment for airports. On the sample's $228.84 fare that is $47.96." },
      { label: "Carrier-Imposed Fees", meaning: "Fees the airline adds itself; $0.00 on a domestic ticket like this one." },
      { label: "Endorsements/Restrictions", meaning: "The fare rules in short, such as NONREFUNDABLE." },
    ],
    note: "An American Airlines receipt is an email that lists every flight, the 13-digit ticket number and a fare broken into base fare and taxes. The tax line is a set of fixed U.S. charges, so it can be checked against the fare.",
    sources: [
      { title: "IRS: Instructions for Form 720 (air transportation taxes)", url: "https://www.irs.gov/instructions/i720" },
      { title: "TSA: Security fees", url: "https://www.tsa.gov/for-industry/security-fees" },
      { title: "FAA: Passenger Facility Charge program", url: "https://www.faa.gov/airports/pfc" },
    ],
  },
  "outback-steakhouse": {
    lines: [
      { label: "EAT-EARN-REDEEM", meaning: "The Dine Rewards line: Outback's rewards, shared with Carrabba's, Bonefish Grill and Fleming's." },
      { label: "Check line", meaning: "Check number, table and party size, then the server and the time." },
      { label: "Menu shorthand", meaning: "Dishes as the kitchen calls them: BLOOM for the Bloomin' Onion, 6 SIRLOIN for a 6 oz sirloin." },
      { label: "TAX", meaning: "Florida's 6% plus Hillsborough County's surtax: 7.5% on the Tampa sample." },
      { label: "Tip guide", meaning: "Suggested tips worked out on the check." },
    ],
    note: "An Outback check uses kitchen shorthand for the menu and invites you to Dine Rewards, which gives 5 points per qualifying dollar on food and soft drinks and a $5 reward every 350 points.",
    sources: [
      { title: "Dine Rewards (Bloomin' Brands): how it works", url: "https://www.dine-rewards.com/" },
    ],
  },
  tesco: {
    lines: [
      { label: "Store + VAT No.", meaning: "The store and Tesco's VAT number, GB 220 4302 31, as Tesco's own terms give it." },
      { label: "Item names", meaning: "Products in capitals with brand and size; TESCO marks own-label lines." },
      { label: "Your Clubcard Price", meaning: "The lower price for Clubcard members, shown as a saving under the item." },
      { label: "VAT @ 20%", meaning: "The VAT inside the total. Most food is zero-rated, so only household goods such as washing-up liquid and toilet roll carry it: £1.42 of the £8.50 here." },
      { label: "Card rows", meaning: "Masked card number, the card's application ID (AID), authorisation code and contactless." },
      { label: "CLUBCARD STATEMENT", meaning: "Points from this shop and the running total: 1 point per £1 spent, so £21.95 earns 21." },
    ],
    note: "A Tesco receipt shows Clubcard Prices under each item and a Clubcard statement at the end. VAT is included and applies only to the non-food lines, because most food in the UK is zero-rated.",
    sources: [
      { title: "Tesco: Clubcard terms and conditions", url: "https://www.tesco.com/shop/en-GB/zone/clubcard-terms-and-conditions" },
      { title: "Tesco: Clubcard Plus terms (company and VAT number)", url: "https://www.tesco.com/groceries/en-GB/zone/clubcard-plus-terms-and-conditions" },
    ],
  },
  "hy-vee": {
    lines: [
      { label: "STORE / LANE / TRANS / CASHIER", meaning: "Store number, checkout lane, transaction and cashier on one line." },
      { label: "HY-VEE items", meaning: "Hy-Vee's own brand, shortened, with size." },
      { label: "T flag", meaning: "Marks the taxable lines. Iowa does not tax groceries, so only paper towels and detergent are taxed." },
      { label: "TAX", meaning: "Iowa's 6% plus West Des Moines' 1% local option tax: 7%." },
      { label: "Card rows", meaning: "Card type, masked number, chip entry, approval code and the card's application ID." },
      { label: "FUEL SAVER", meaning: "Cents off per gallon earned on certain items. Hy-Vee's terms say each discount expires 30 days after the purchase that earned it." },
      { label: "HY-VEE PERKS", meaning: "The free loyalty membership number, masked." },
    ],
    note: "A Hy-Vee receipt marks taxable lines with a T: in Iowa groceries are tax-free and household goods are taxed. Fuel Saver discounts earned on the shop are listed at the end with their 30-day expiry.",
    sources: [
      { title: "Hy-Vee: PERKS program terms (fuel discount rewards)", url: "https://www.hy-vee.com/corporate/policy/perks-program-terms-and-conditions/" },
      { title: "Iowa Department of Revenue: sales and use tax guide", url: "https://revenue.iowa.gov/taxes/tax-guidance/sales-use-excise-tax/sales-use-tax-guide" },
    ],
  },
  "einstein-bros-bagels": {
    lines: [
      { label: "CHK / TERM / SERVER", meaning: "Check number, terminal and who took the order." },
      { label: "FOR HERE", meaning: "Eating in or to go." },
      { label: "Bagel lines", meaning: "Each item with its bagel and shmear choices underneath, and paid extras such as avocado." },
      { label: "Tax", meaning: "Lakewood, Colorado's combined 7.5%: city 3%, state 2.9%, Jefferson County 0.5%, RTD 1% and the 0.1% cultural tax." },
      { label: "ORDER", meaning: "The number called when the order is ready." },
      { label: "Receipt Visit Code", meaning: "Typed into an Einstein Bros. Rewards account to add the visit's points." },
      { label: "Survey line", meaning: "The BagelExperience.com guest survey, which asks for the code on the receipt." },
    ],
    note: "An Einstein Bros. receipt carries a Receipt Visit Code for adding points to a rewards account after the visit, and an invitation to the guest survey.",
    sources: [
      { title: "City of Lakewood: sales and use tax", url: "https://www.lakewoodco.gov/Local-Government/Departments/Finance/Business-Licensing-Tax/Sales-Use-Tax" },
    ],
  },
  // 2026-12-22 (12): Buffalo Wild Wings, GOAT, Papa John's, RaceTrac,
  // Instacart, World Market. Facts read that day on the company's or
  // government's own page.
  "buffalo-wild-wings": {
    lines: [
      { label: "Grill and Bar #", meaning: "The restaurant number, then its address and phone." },
      { label: "Server / Table / Guests", meaning: "Who served, the table and seat, how many guests and the check number." },
      { label: "Wing lines", meaning: "Count and style (10 BONELESS, 6 TRADITIONAL) with the sauce underneath and paid add-ons." },
      { label: "Tax", meaning: "Springfield, Illinois: the city's 9.75% plus the 0.5% Sangamon County public safety tax added on July 1, 2026, making 10.25%." },
      { label: "EMV block", meaning: "Chip-card data the terminal prints: entry method, app label, AID, TVR, TSI and approval code." },
      { label: "Claim Number + QR", meaning: "For rewards points if you didn't sign in: in the BWW app, Rewards, Missing Points?, then scan the QR or type the claim number." },
      { label: "+ Tips", meaning: "A blank tip line with a suggested-tip guide." },
    ],
    note: "A Buffalo Wild Wings check lists wings by count and sauce, prints the full chip-card data, and ends with a claim number for adding the visit to Buffalo Wild Wings Rewards (10 points per $1).",
    sources: [
      { title: "Buffalo Wild Wings Rewards: how it works and FAQs", url: "https://www.buffalowildwings.com/rewards/" },
      { title: "Illinois Department of Revenue: rate changes effective July 1, 2026", url: "https://tax.illinois.gov/research/publications/bulletins/fy-2026-26.html" },
      { title: "Illinois Department of Revenue: rate changes effective January 1, 2024 (Springfield)", url: "https://taxarchive.illinois.gov/research/dated-publications/informational-bulletins-archive/fy-2024-09.html" },
    ],
  },
  goat: {
    lines: [
      { label: "Order #", meaning: "GOAT's order number, used for tracking and returns." },
      { label: "Shipping address", meaning: "Where the pair is going." },
      { label: "Item", meaning: "The model and colourway in capitals, with its nickname in quotes." },
      { label: "Shipping", meaning: "$14, GOAT's US standard shipping since its terms of November 27, 2026." },
      { label: "Sales Tax", meaning: "Charged for the delivery address: 10.25% in the City of Los Angeles, per California's rate table." },
    ],
    note: "A GOAT receipt is an order email: order number, address, the sneaker with its colourway nickname, shipping and sales tax for the address it ships to.",
    sources: [
      { title: "GOAT: shipping, purchases and returns", url: "https://www.goat.com/returns" },
      { title: "CDTFA: California city and county sales tax rates", url: "https://www.cdtfa.ca.gov/taxes-and-fees/rates.aspx" },
    ],
  },
  "papa-john-s": {
    lines: [
      { label: "Store # / Order # / Order Type", meaning: "The store, the order number and whether it is delivery or carryout." },
      { label: "Pizza lines", meaning: "Size and crust first: LG Original, LG Thin." },
      { label: "Special Garlic Sauce", meaning: "The dipping cups, charged per cup." },
      { label: "Delivery Fee", meaning: "Printed as a line before tax: Kentucky taxes delivery charges as part of the sale. It is not the driver's tip." },
      { label: "Tax", meaning: "Kentucky's 6%; the state has no local sales tax." },
      { label: "Driver Tip", meaning: "The tip for the driver, added after tax." },
      { label: "Better Ingredients. Better Pizza.", meaning: "Papa John's slogan." },
    ],
    note: "A Papa John's delivery receipt separates the delivery fee from the driver tip. In Kentucky the delivery fee is taxed with the food at 6%; the tip is not.",
    sources: [
      { title: "Kentucky Department of Revenue: sales and use tax", url: "https://revenue.ky.gov/Business/Sales-Use-Tax/Pages/default.aspx" },
      { title: "Papa John's: Better Ingredients, Better Pizza", url: "https://www.papajohns.com/company/how-we-make-better-pizza.html" },
    ],
  },
  racetrac: {
    lines: [
      { label: "Store # + address", meaning: "The store number and address. The template's are invented." },
      { label: "Pump #", meaning: "The pump used." },
      { label: "Gallons × price", meaning: "Gallons to three decimals and price per gallon: 11.204 gal at $2.899 makes $32.48." },
      { label: "No added tax", meaning: "Georgia's fuel taxes are paid by distributors per gallon and are inside the pump price. The state suspended its excise tax from September 29 to December 30, 2026; the local prepaid tax still applied." },
      { label: "Card rows", meaning: "Card brand, masked number, authorisation number and chip entry." },
      { label: "RACETRAC REWARDS", meaning: "Member number and points balance: 1 point per gallon and 4 per qualifying $1 inside, expiring a year after they are earned." },
    ],
    note: "A RaceTrac pump receipt shows gallons, price per gallon and the card. Fuel taxes are built into the price, and a rewards block shows the points balance.",
    sources: [
      { title: "RaceTrac Rewards: how it works", url: "https://www.racetrac.com/rewards/racetrac-rewards" },
      { title: "Georgia DOR: prepaid local tax on motor fuel", url: "https://dor.georgia.gov/sales-tax-rates-prepaid-local-tax-motor-fuel-highway-use" },
      { title: "Georgia DOR: 2026 motor fuel tax suspension FAQs", url: "https://dor.georgia.gov/2026-suspension-georgia-motor-fuel-taxes-faqs" },
    ],
  },
  instacart: {
    lines: [
      { label: "Shopped at / Delivered to", meaning: "The store the shopper bought from and the delivery address." },
      { label: "Shopper", meaning: "The shopper's first name and initial." },
      { label: "Store heading + items", meaning: "Items under the store's name, at the prices charged in the app." },
      { label: "Sales Tax", meaning: "San Francisco's 8.625%, charged only on taxable items: groceries are exempt in California, paper towels are not." },
      { label: "Service fee", meaning: "Instacart's platform fee. It isn't a tip and doesn't go to the shopper." },
      { label: "Delivery fee", meaning: "Varies with the store, delivery window and order total." },
      { label: "Shopper tip", meaning: "Separate from the fees: Instacart says 100% of the tip goes to the shopper." },
    ],
    note: "An Instacart receipt is an email sent after delivery with the final charges: items, tax, a service fee, a delivery fee and the shopper tip, each on its own line.",
    sources: [
      { title: "Instacart Help: fees and taxes", url: "https://www.instacart.com/help/section/360007902791/360039164252" },
      { title: "CDTFA: California city and county sales tax rates", url: "https://www.cdtfa.ca.gov/taxes-and-fees/rates.aspx" },
    ],
  },
  "world-market": {
    lines: [
      { label: "Store # + address", meaning: "The store number and address. The template's are invented." },
      { label: "Cashier / Reg", meaning: "The cashier's name and the register." },
      { label: "Item lines", meaning: "Products in capitals, with a sale price shown as a saving under the item." },
      { label: "TAX", meaning: "Austin's 8.25%. Texas taxes candy and soft drinks, so the chocolate bars and the soda are taxed along with the homewares." },
      { label: "YOU SAVED", meaning: "The total of the sale savings." },
      { label: "World Market Rewards", meaning: "The 10-digit Member ID, masked: 5 points per $1, and a $5 Shopper Reward at 500 points." },
    ],
    note: "A World Market receipt mixes homewares and imported food. In Texas the snacks on it are often taxed too: candy and soft drinks don't get the grocery exemption.",
    sources: [
      { title: "World Market Rewards: program rules", url: "https://www.worldmarket.com/customer-service/world-market-rewards-rules.html" },
      { title: "Texas Comptroller: grocery and convenience stores", url: "https://comptroller.texas.gov/taxes/publications/96-280.php" },
    ],
  },
  // 2026-12-24: the last 21 kept stores without a section.
  "shake-shack": {
    lines: [
      { label: "ORDER 47", meaning: "The pickup number, printed large. It is a short daily number, so it is useful at the counter and little use later." },
      { label: "Kiosk 3", meaning: "Where the order was taken. A kiosk prints its own number in place of a cashier's name." },
      { label: "Name / Order Type", meaning: "The first name typed at the kiosk, and Dine In or To Go." },
      { label: "Item lines", meaning: "Burgers, fries and shakes one by one. There are no combo prices, so a meal is always several lines." },
      { label: "Tax", meaning: "New York City's 8.875%, which applies to restaurant food whether you eat in or take it away." },
      { label: "VISA / Auth / Entry", meaning: "The masked card, the bank's approval code and how it was read: Contactless means tapped." },
    ],
    note: "A Shake Shack receipt from a kiosk has no cashier: the order number, your name and the order type do that job, and the text message about your order goes to the phone number you typed.",
    sources: [
      { title: "Shake Shack FAQ", url: "https://shakeshack.com/faq" },
    ],
  },
  "dutch-bros": {
    lines: [
      { label: "DB742", meaning: "The shop's own code. The one on the template is invented." },
      { label: "employee + LINE-BUSTER", meaning: "The broista who took the order and the handheld they used. Orders are often taken in the car line, not at the window." },
      { label: "Order #", meaning: "The number for that visit. Attach a copy of the receipt if you message Dutch Bros about missing points." },
      { label: "Drink lines", meaning: "Size first, then the drink. Extra shots or flavors change the price." },
      { label: "Tax", meaning: "The sample uses 8.1%. Dutch Bros says points are not earned on taxes, tips or gift cards." },
      { label: "Total", meaning: "Dutch Bros gives 3 points per $1 on qualifying purchases, and points expire 180 days after you earn them." },
    ],
    note: "A Dutch Bros receipt is short: a shop code, the broista, an order number and the drinks. It matters most for points, because Dutch Bros asks for a copy of the receipt when you forgot to scan.",
    sources: [
      { title: "Dutch Bros support: how points work", url: "https://www.dutchbros.com/support/articles/how-do-points-work/" },
    ],
  },
  "aldi": {
    lines: [
      { label: "Number before each item", meaning: "ALDI's item number, printed ahead of a shortened name such as Wide Pan Wheat Brd." },
      { label: "Bananas, 2.43 lb", meaning: "Loose produce prints as weight times the price per pound." },
      { label: "B:Taxable", meaning: "The tax line. The sample applies one rate to the whole basket; Tennessee has a 4% state rate for food and 7% for most other goods, plus local tax, so set the rate for your own shop." },
      { label: "T O T A L", meaning: "The amount paid, with the letters spaced out." },
      { label: "PIN / Ref / Auth / AID", meaning: "The debit card record: masked number, reference, approval code and the chip's application ID." },
      { label: "Tell ALDI", meaning: "The survey invitation, which prints under the payment." },
    ],
    note: "An ALDI receipt is plain: item numbers, short names, one spaced-out total and a long card block. ALDI asks for the receipt when you want a refund to the card you paid with; without it you get store credit.",
    sources: [
      { title: "ALDI Help Center", url: "https://help.aldi.us/" },
      { title: "Tennessee Department of Revenue: sales tax rates", url: "https://revenue.support.tn.gov/hc/en-us/articles/360058139672-SUT-13-Sales-and-Use-Tax-Rates-Overview" },
    ],
  },
  "netflix": {
    lines: [
      { label: "Invoice No.", meaning: "The number of that month's invoice. Each charge has its own." },
      { label: "Email address", meaning: "The account the plan belongs to. There is no postal address for the customer." },
      { label: "Service Period", meaning: "The month paid for, from the billing date to the day before the next one." },
      { label: "Streaming Service", meaning: "One line for the plan. An ad-free or extra-member charge changes this line, not the layout." },
      { label: "TAX TOTAL", meaning: "Netflix says sales tax isn't in the advertised price and is listed separately on the invoice. It depends on your billing zip code." },
      { label: "Payment Date / Reference ID", meaning: "When the card was charged and the payment's own reference." },
    ],
    note: "A Netflix receipt is an invoice you open from Payment History, not an email you have to keep. Netflix shows one year of charges, so print older months before they drop off.",
    sources: [
      { title: "Netflix Help: payment history and invoices", url: "https://help.netflix.com/en/node/23551" },
      { title: "Netflix Help: taxes on your membership", url: "https://help.netflix.com/en/node/50068" },
    ],
  },
  "google-play": {
    lines: [
      { label: "You've made a purchase from…", meaning: "The developer who sold the app or item. Google Play took the payment." },
      { label: "Order number: GPA.…", meaning: "Google Play order numbers start with GPA. This is the number support asks for." },
      { label: "Your account", meaning: "The Google Account that paid. Google sends the email to that address, so check it first if you have several." },
      { label: "Item (App name)", meaning: "What was bought, with the app it belongs to in brackets. That is how you tell two games' coins apart." },
      { label: "Tax", meaning: "Added for your location and included in the total under it." },
      { label: "Payment method", meaning: "The card's name and last four digits, or your Google Play balance." },
    ],
    note: "A Google Play receipt is an email, and the seller named in it is the app's developer. Google says every order also stays in your order history on Google Play and at payments.google.com.",
    sources: [
      { title: "Google Play Help: review your order history", url: "https://support.google.com/googleplay/answer/2850369?hl=en" },
    ],
  },
  "airbnb": {
    lines: [
      { label: "Receipt ID", meaning: "The number of this receipt. Airbnb issues another one if a payment or refund follows, so a stay can have several." },
      { label: "Confirmation code", meaning: "The reservation's code, starting with HM on the sample. It stays the same across all its receipts." },
      { label: "$142.00 x 3 nights", meaning: "The nightly price times the nights, before any fee." },
      { label: "Cleaning fee", meaning: "Set by the host and charged once per stay, not per night." },
      { label: "Service fee", meaning: "Airbnb's own charge. Where a host uses the single-fee structure, Airbnb says guests pay none, and the line is missing." },
      { label: "Occupancy taxes and fees", meaning: "Local taxes for the place where the home is, on one line. Set your own rate." },
      { label: "Amount paid", meaning: "What has been charged so far. It is lower than the total when a stay is paid in parts." },
    ],
    note: "An Airbnb receipt separates what goes to the host, what Airbnb keeps and what is tax. For trips with a date change, check the receipt ID: the newest one has the final price.",
    sources: [
      { title: "Airbnb Help: how pricing works for homes", url: "https://www.airbnb.com/help/article/125" },
    ],
  },
  "enterprise": {
    lines: [
      { label: "Rental Agreement #", meaning: "The number that identifies the rental. It is on the contract you signed at pickup as well." },
      { label: "Pickup / Return", meaning: "Both branches with date and address. They differ on a one-way rental." },
      { label: "Class Driven / Class Charged", meaning: "The car you had and the class you paid for. They differ after a free upgrade." },
      { label: "Odometer and Fuel", meaning: "Miles out and in, and the tank in eighths. The sample returns with 7/8, one eighth less than it left with." },
      { label: "Time & Distance", meaning: "Days and weeks at their own rate: here one week at $225 plus two days at $45." },
      { label: "FL Surcharge Recovery", meaning: "Florida puts a $2.00 a day surcharge on rental cars for the first 30 days." },
      { label: "Vehicle License Fee Recovery", meaning: "A daily charge Enterprise uses to recover the cost of registering and licensing its cars." },
      { label: "Subject to audit / Amount Due", meaning: "The bill can still be corrected after return. $0.00 due means the card covered it all." },
    ],
    note: "An Enterprise receipt is the closed rental agreement: the car, miles and fuel first, then the time charge, then each fee by the day. Check the days first, since most of the fees multiply by them.",
    sources: [
      { title: "Florida Department of Revenue: rental car surcharge", url: "https://floridarevenue.com/taxes/taxesfees/Pages/solid_waste.aspx" },
    ],
  },
  "quiktrip": {
    lines: [
      { label: "QuikTrip # + address", meaning: "The store number. The one on the template is a placeholder." },
      { label: "Cashier / Reg", meaning: "The till and the person, by number." },
      { label: "QT KITCHENS items", meaning: "Food made in the store's own kitchen, listed in capitals with packaged snacks." },
      { label: "TAX", meaning: "One rate on the sample's basket. Whether snacks and drinks are taxed depends on the state, so check yours." },
      { label: "Card + approval", meaning: "The masked debit card and its approval code." },
      { label: "Barcode", meaning: "Identifies the transaction when a clerk scans it." },
    ],
    note: "This is a receipt from inside a QuikTrip store. A pump receipt is laid out differently, with the pump, grade, gallons and price per gallon; use the gas station template for that one.",
  },
  "amc-theatres": {
    lines: [
      { label: "Movie / Showtime / Auditorium", meaning: "The showing you booked, with the premium format in the auditorium name, such as IMAX." },
      { label: "Seats", meaning: "The reserved seats. There is one ticket for each." },
      { label: "Adult Ticket", meaning: "The price per person, before the online fee." },
      { label: "Convenience Fee", meaning: "Charged per ticket on online orders. AMC says it isn't refundable, and that A-List and Premiere members don't pay it." },
      { label: "Popcorn and drinks", meaning: "Food ordered ahead is on the same receipt as the tickets." },
      { label: "Order # / AMC Stubs", meaning: "The order number and the masked member number, where the tickets are also saved." },
      { label: "QR code", meaning: "What the usher scans at the door." },
    ],
    note: "An AMC order confirmation is both the receipt and the ticket. AMC says online orders can be refunded before the printed showtime from your account or the confirmation email; tickets bought at the theatre go back in person.",
    sources: [
      { title: "AMC FAQ: tickets and convenience fee", url: "https://www.amctheatres.com/faqs/tickets-and-passes/ticketing/what-is-the-convenience-fee-for-and-can-it-be-refu" },
      { title: "AMC FAQ: movie tickets", url: "https://www.amctheatres.com/faqs/movie-tickets" },
    ],
  },
  "qdoba": {
    lines: [
      { label: "TM… / Host / Check #", meaning: "The terminal, who rang it up and the check number." },
      { label: "Entrée first, protein second", meaning: "Burrito Chicken and Bowl Beef Brisket: the dish, then the filling, because the filling sets the price." },
      { label: "Complete Your Meal", meaning: "The add-on that turns an entrée into a meal, charged as its own line." },
      { label: "Loyalty Reward", meaning: "A reward redeemed on this order. It comes off before the subtotal, so tax is worked out on the lower amount." },
      { label: "TO GO Total", meaning: "The total with the order type in its name." },
      { label: "Claim code", meaning: "On a restaurant receipt QDOBA prints a rewards code at the bottom. If you forgot to scan, type it under Claim your points in the app. The template leaves it out." },
    ],
    note: "A QDOBA receipt is worth keeping until your points show up: the code at the bottom is how you claim them afterwards. QDOBA says catering receipts don't carry one, so those go by email.",
    sources: [
      { title: "QDOBA Rewards FAQ", url: "https://www.qdoba.com/rewards-faq" },
    ],
  },
  "bojangles": {
    lines: [
      { label: "Drive Thru", meaning: "The order type, printed first." },
      { label: "Cashier / Check", meaning: "The person at the window and the check number." },
      { label: "Bo- items", meaning: "House names: a 2-piece combo, the Cajun Filet Biscuit and the Bo-Berry Biscuit." },
      { label: "Tax", meaning: "The sample uses 8.25%. Set the rate for your own town." },
      { label: "Cash Tender / Change", meaning: "The cash handed over and what came back. A card order shows the card instead." },
      { label: "Survey Code", meaning: "19 digits in five groups. The survey site asks for them, so the invitation is useless without the receipt." },
    ],
    note: "The survey text takes up half of a Bojangles receipt. For points, the receipt doesn't help: Bojangles says only orders placed signed in on its site or app earn them, and receipts can't be sent in later.",
    sources: [
      { title: "Bojangles guest survey", url: "https://www.bojangleslistens.com/" },
      { title: "Bojangles terms of use", url: "https://bojangles.com/terms-of-use/" },
    ],
  },
  "blaze-pizza": {
    lines: [
      { label: "Order + Name", meaning: "The number and the first name called when the pizza leaves the oven." },
      { label: "Dine In", meaning: "The order type." },
      { label: "Build Your Own Pizza", meaning: "One flat line. The toppings you pick don't print or add up one by one." },
      { label: "Red Vine Pizza", meaning: "A signature pizza, listed by name instead of as a build-your-own." },
      { label: "Tax", meaning: "Pasadena's rate on the sample, 10.25%. Change it to yours." },
      { label: "Card Type / Entry / Auth", meaning: "The card network, how it was read, and the approval code." },
    ],
    note: "A Blaze receipt is shorter than the order was, because toppings don't get lines. Blaze Rewards credits orders made in the app or with a registered card; for any other payment you upload the receipt in the app.",
    sources: [
      { title: "Blaze Rewards", url: "https://www.blazepizza.com/rewards" },
    ],
  },
  "stop-shop": {
    lines: [
      { label: "SS and NP", meaning: "Store brands: SS for Stop & Shop and NP for Nature's Promise." },
      { label: "Weight lines", meaning: "Produce prints as pounds times the price per pound." },
      { label: "BOTTLE DEPOSIT", meaning: "5 cents a can, charged apart from the drink: 12 cans add $0.60." },
      { label: "T", meaning: "Marks a taxable item. Massachusetts taxes the paper towels and detergent at 6.25% and leaves groceries untaxed." },
      { label: "Card savings", meaning: "The sale price given with the store card, taken off under the item." },
      { label: "TAX 6.25%", meaning: "Worked out on the two T items only, not on the whole basket." },
      { label: "GO Rewards", meaning: "The points program. Stop & Shop says points can go toward groceries or gas and expire at the end of the following month." },
    ],
    note: "On a Stop & Shop receipt, add up only the T lines to check the tax. Keep it for 30 days: Stop & Shop says a refund with the receipt goes back to how you paid, and one with no receipt becomes store credit.",
    sources: [
      { title: "Stop & Shop: money-back guarantee", url: "https://stopandshop.com/pages/money-back-guarantee" },
      { title: "Stop & Shop GO Rewards", url: "https://stopandshop.com/rewards" },
      { title: "Massachusetts: sales and use tax", url: "https://www.mass.gov/guides/sales-and-use-tax" },
    ],
  },
  "dollar-general": {
    lines: [
      { label: "STORE # / REG / CASHIER", meaning: "Which store, till and person. The store number is what customer service asks for first." },
      { label: "DG HOME, CLOVER VALLEY", meaning: "Dollar General's own brands, mixed in with names such as Clorox and Lay's." },
      { label: "T", meaning: "Marks a taxed item." },
      { label: "TAX", meaning: "The sample charges one 9.75% rate on every line. Tennessee has a lower state rate for food, 4% against 7%, so a real basket there splits in two." },
      { label: "CASH / CHANGE", meaning: "Two twenties given, and the change." },
      { label: "Barcode", meaning: "Scanned to pull up the sale. For app orders, Dollar General says the barcode in your order details can be used as the receipt." },
    ],
    note: "A Dollar General receipt is a plain till slip with the store number doing most of the work. DoorDash orders are different: Dollar General says its stores can't refund against a DoorDash receipt.",
    sources: [
      { title: "Dollar General: DG brands and refunds", url: "https://www.dollargeneral.com/c/dg-brands" },
      { title: "Tennessee Department of Revenue: sales tax rates", url: "https://revenue.support.tn.gov/hc/en-us/articles/360058139672-SUT-13-Sales-and-Use-Tax-Rates-Overview" },
    ],
  },
  "burlington": {
    lines: [
      { label: "Barcode at the top", meaning: "The sale's barcode comes before the items, where most stores put it last." },
      { label: "Trans. / Store / Reg.", meaning: "The three numbers that identify the sale, plus the cashier." },
      { label: "Number first, then item", meaning: "The style number comes ahead of a short, cut-down description." },
      { label: "Store Coupon 20.00%", meaning: "Taken off under each item, then added up as Total Discount." },
      { label: "Subtotal", meaning: "Already after the coupon, so it is less than the shelf prices add up to." },
      { label: "CVM / Entry", meaning: "How the card was checked and read: here a PIN and a contactless tap (CTLS)." },
      { label: "Items sold", meaning: "The count of pieces, handy for checking the bag." },
    ],
    note: "Burlington's short descriptions make the style number the part to match to a tag. Burlington's return page asks for the original receipt within 30 days; after that a return with a receipt becomes a merchandise credit.",
    sources: [
      { title: "Burlington: return policy", url: "https://www.burlington.com/helpcenter/return-policy" },
    ],
  },
  "harbor-freight": {
    lines: [
      { label: "Five-digit number", meaning: "The item number, printed before the name. It finds the same tool in the manual and on the website." },
      { label: "PITTSBURGH, HERCULES", meaning: "Harbor Freight's own brands, listed like any other maker." },
      { label: "COUPON SAVINGS", meaning: "A coupon under the tool it applies to." },
      { label: "SALES TAX", meaning: "Worked out after the coupons." },
      { label: "YOU SAVED", meaning: "All the coupon savings added together." },
      { label: "Store / Reg / Cashier", meaning: "The till details used to look up the sale." },
    ],
    note: "A Harbor Freight receipt is worth filing with the manual. Harbor Freight gives 90 days for returns, may charge a 20% restocking fee on some, and says its hand tools are guaranteed for life to the original buyer.",
    sources: [
      { title: "Harbor Freight: returns and exchanges", url: "https://m.harborfreight.com/customer-service-return-exchange.html" },
      { title: "Harbor Freight: terms and conditions", url: "https://www.harborfreight.com/terms-and-conditions" },
    ],
  },
  "circle-k": {
    lines: [
      { label: "Order Number", meaning: "The sale's number, at the very top." },
      { label: "Circle K + 7 digits", meaning: "The site number, which identifies the store." },
      { label: "Register:1 + name", meaning: "The till, then the clerk's last initial and first name." },
      { label: "POLAR POP, HOT PKT", meaning: "The fountain drink and shortened product names. CK marks Circle K's own brand." },
      { label: "Sub. Total / Tax / TOTAL", meaning: "The sum, with 8.1% tax on the sample. Food and drinks are taxed differently by state." },
      { label: "Use Fuel Rate $.18", meaning: "A fuel message in dollars per gallon. Circle K's Inner Circle members get a per-gallon discount that depends on their status." },
    ],
    note: "This Circle K sample is a store sale with no fuel on it, so there are no gallons or pump number. For a fill-up, use the gas station template, which has those lines.",
    sources: [
      { title: "Circle K: Inner Circle terms", url: "https://www.circlek.com/inner-circle/terms-and-conditions" },
    ],
  },
  "motel-6": {
    lines: [
      { label: "Guest Folio", meaning: "The hotel word for the bill of one room." },
      { label: "Room / Confirmation #", meaning: "The room you had and the reservation number. You need the second to find the stay online." },
      { label: "Arrival / Departure / Nights", meaning: "The nights are what is charged, not the days: two days apart is two nights." },
      { label: "Room Charge", meaning: "The nightly rate times the nights." },
      { label: "State Occupancy Tax", meaning: "Texas charges 6% on hotel rooms." },
      { label: "City Occupancy Tax", meaning: "Local hotel tax on top, generally up to 7% in Texas. The sample uses the full 7%." },
      { label: "Balance Due", meaning: "$0.00 once the card has been charged." },
    ],
    note: "A Motel 6 folio is short because there is little to add to the room. Motel 6 says receipts are available online through its reservation lookup, using your name with the confirmation or card number.",
    sources: [
      { title: "Motel 6: find a reservation", url: "https://www.motel6.com/pages/find-reservation/" },
      { title: "Texas Comptroller: hotel occupancy tax", url: "https://comptroller.texas.gov/taxes/hotel/" },
    ],
  },
  "hampton-inn": {
    lines: [
      { label: "Room No 312/K1", meaning: "The room and its type: K1 is one king bed." },
      { label: "Adult/Child", meaning: "Guests registered in the room, 1/0 for one adult." },
      { label: "HH #", meaning: "The Hilton Honors number. If it is missing or wrong, the stay won't show up in your account." },
      { label: "Folio No", meaning: "The bill's own number. The letter at the end tells apart several folios for one stay." },
      { label: "GUEST ROOM", meaning: "The nightly rate, once for each night." },
      { label: "Two tax lines", meaning: "Sales tax and the city's occupancy tax are listed apart. Both are worked out on the room rate." },
      { label: "**BALANCE** / APPR CODE", meaning: "Zero after payment, with the card's approval code below." },
    ],
    note: "A Hampton Inn receipt is a Hilton folio. Hilton says you can open past receipts for up to 12 months in your account or the app; guests who aren't members ask the hotel.",
    sources: [
      { title: "Hilton Help: get a copy of your stay receipt", url: "https://www.hilton.com/en/help-center/reservations/how-to-get-a-copy-of-your-stay-receipt/" },
    ],
  },
  "vrbo": {
    lines: [
      { label: "Reservation ID", meaning: "Starts with HA on the sample. It is the number to quote to Vrbo or the host." },
      { label: "Property ID", meaning: "The listing's number, which stays the same for every guest." },
      { label: "Nightly rate", meaning: "Three nights at $189, before fees." },
      { label: "Cleaning fee", meaning: "A one-time charge set by the host." },
      { label: "Service fee", meaning: "The part paid to Vrbo itself. Vrbo has a separate invoice for it to download." },
      { label: "Taxes", meaning: "Lodging taxes for the property's location." },
      { label: "Amount paid", meaning: "What has been charged so far on this reservation." },
    ],
    note: "A Vrbo receipt covers two sellers: the host for the stay and Vrbo for the service fee. Vrbo says it can invoice only its own fee, so ask the host if you need an invoice for the rent.",
    sources: [
      { title: "Vrbo Help: view reservation receipt", url: "https://help.vrbo.com/articles/How-can-I-get-a-receipt-for-my-reservation" },
    ],
  },
  "didi": {
    lines: [
      { label: "Servicio", meaning: "The type of ride, here DiDi Express." },
      { label: "Origen / Destino", meaning: "Where the trip started and ended, by neighborhood." },
      { label: "Distancia / Duración", meaning: "The kilometres and minutes the fare is worked out from." },
      { label: "Tarifa base", meaning: "The base fare, the same for a short or a long trip." },
      { label: "Costo por kilómetro", meaning: "The distance times the price per kilometre: 9.2 km on the sample." },
      { label: "Costo por duración", meaning: "The minutes times the price per minute, so slow traffic costs more." },
      { label: "Cuota de solicitud", meaning: "The booking fee." },
      { label: "Método de pago", meaning: "Cash or the card's last four digits." },
    ],
    note: "A DiDi receipt from Mexico is in Spanish and in pesos. DiDi says fares come from the distance, the time and a base fare; the per-kilometre and per-minute prices on the template are examples, as they change by city.",
    sources: [
      { title: "DiDi México: how fares are calculated (Spanish)", url: "https://web.didiglobal.com/mx/centro-de-ayuda/como-se-calculan-las-tarifas/" },
    ],
  },
};
