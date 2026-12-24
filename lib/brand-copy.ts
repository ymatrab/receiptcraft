/**
 * Own intro and meta description for store pages that used to draw both from
 * the shared pools in lib/brands.ts, where only the store's name changed.
 * Each names what is on that store's sample receipt (lib/brand-specs.ts).
 */
export const BRAND_COPY: Record<string, { intro?: string; seoDescription?: string }> = {
  "qdoba": {
    intro: "Edit a QDOBA to-go check: host and check number at the top, the entrée and sides, a loyalty reward taken off, and the TO GO total.",
    seoDescription: "Make a QDOBA-style receipt with a check number, burrito, bowl, sides, a loyalty reward and tax. Edit every line and download a PDF or PNG.",
  },
  "bojangles": {
    intro: "Edit a Bojangles drive-thru receipt: cashier and check number, a chicken combo and biscuits, cash and change, and the long survey invitation at the bottom.",
    seoDescription: "Bojangles receipt maker with a drive-thru sample: combo, biscuits, tax, cash tendered, change and survey code. Edit it and download a PDF or PNG.",
  },
  "blaze-pizza": {
    intro: "Edit a Blaze Pizza order slip with the order number and name called at the counter, build-your-own and signature pizzas, drinks, tax and the card line.",
    seoDescription: "Blaze Pizza receipt maker: order number, name, build-your-own pizza, drinks, tax and card details. Edit the sample and download a PDF or PNG.",
  },
  "chili-s": {
    intro: "Edit a Chili's table check: server, table and guest count, dishes in the restaurant's shortened capitals, total tax and the rewards line.",
    seoDescription: "Chili's receipt maker with a sit-down check: server, table, guests, Triple Dipper, 3 For Me, tax and total. Edit it and download a PDF or PNG.",
  },
  "tgi-fridays": {
    intro: "Edit a TGI Fridays check with the server and table, appetizers, ribs, a burger and drinks, then the blank tip and total lines a guest fills in by hand.",
    seoDescription: "TGI Fridays receipt maker: server, table, check number, ribs, burger, drinks, tax and a tip line to sign. Edit it and download a PDF or PNG.",
  },
  "cracker-barrel": {
    intro: "Edit a Cracker Barrel check: store number, server and table, breakfast and dinner plates with their sides, Tennessee tax and the survey block.",
    seoDescription: "Cracker Barrel receipt maker: server, table, Momma's Pancake Breakfast, Chicken n' Dumplins, tax and total. Edit it and download a PDF or PNG.",
  },
  "wegmans": {
    intro: "Edit a Wegmans grocery receipt where each price carries a tax letter, the bottle deposit has its own line and Shoppers Club savings are added up at the end.",
    seoDescription: "Wegmans receipt maker with F and T tax letters, a container deposit, Shoppers Club savings and the balance. Edit it and download a PDF or PNG.",
  },
  "food-lion": {
    intro: "Edit a Food Lion receipt built around the MVP card, with groceries and household goods taxed at two different North Carolina rates.",
    seoDescription: "Food Lion receipt maker: MVP card, milk, eggs, bananas, two North Carolina tax lines and the card block. Edit it and download a PDF or PNG.",
  },
  "hy-vee": {
    intro: "Edit a Hy-Vee receipt with the lane and cashier, a T beside each taxable item, and the Fuel Saver discount earned on the shop printed at the end.",
    seoDescription: "Hy-Vee receipt maker: store and lane, groceries, T-marked taxable items, Fuel Saver and Perks lines. Edit it and download a PDF or PNG.",
  },
  "morrisons": {
    intro: "Edit a Morrisons till receipt in pounds, with More Card prices, VAT split out by rate and the More Points balance at the foot.",
    seoDescription: "Morrisons receipt maker in pounds: More Card prices, VAT summary, card block and More Points balance. Edit it and download a PDF or PNG.",
  },
  "stop-shop": {
    intro: "Edit a Stop & Shop receipt from a Massachusetts shop: untaxed groceries, 5-cent bottle deposits, card savings, and tax only on the household items.",
    seoDescription: "Stop & Shop receipt maker: groceries, bottle deposit, card savings, T-marked taxable items and 6.25% tax. Edit it and download a PDF or PNG.",
  },
  "tesco": {
    intro: "Edit a Tesco receipt in pounds with the Clubcard price under each offer, VAT on the non-food items only, and the Clubcard statement at the end.",
    seoDescription: "Tesco receipt maker in pounds: Clubcard prices, VAT at 20% on non-food items and a Clubcard statement. Edit it and download a PDF or PNG.",
  },
  "rewe": {
    intro: "Edit a REWE Kassenbon: a VAT letter after every price, the Pfand on its own line, SUMME EUR, and the 7% and 19% VAT table below it.",
    seoDescription: "REWE receipt maker (Kassenbon): VAT letters, Pfand, SUMME EUR, cash and change, and the 7% and 19% VAT table. Download a PDF or PNG.",
  },
  "coles": {
    intro: "Edit a Coles tax invoice in Australian dollars: the ABN, a % beside each taxable item, produce sold per kilo, specials and the GST included in the total.",
    seoDescription: "Coles receipt maker: tax invoice with ABN, % marks on taxable items, per-kilo produce, specials and GST. Edit it and download a PDF or PNG.",
  },
  "dollar-general": {
    intro: "Edit a Dollar General receipt with the store and register number, a short basket of cleaning goods and snacks, tax, cash and change.",
    seoDescription: "Dollar General receipt maker: store number, cashier, bleach, paper towels, snacks, tax, cash and change. Edit it and download a PDF or PNG.",
  },
  "burlington": {
    intro: "Edit a Burlington receipt with the barcode at the top, the item number ahead of each short description, and a store coupon taken off line by line.",
    seoDescription: "Burlington receipt maker: transaction, store and register, item numbers, a 20% store coupon, sales tax and items sold. Download a PDF or PNG.",
  },
  "harbor-freight": {
    intro: "Edit a Harbor Freight receipt with the item number before each tool, coupon savings under the line they apply to, and the total saved at the end.",
    seoDescription: "Harbor Freight receipt maker: item numbers, tools, coupon savings, sales tax and the amount saved. Edit it and download a PDF or PNG.",
  },
  "menards": {
    intro: "Edit a Menards receipt for a lumber and paint run, with the register and transaction line, tax, the card rows and the separate rebate receipt.",
    seoDescription: "Menards receipt maker: studs, deck screws, a tape measure, paint, tax and the rebate receipt. Edit every line and download a PDF or PNG.",
  },
  "guitar-center": {
    intro: "Edit a Guitar Center receipt for small gear: the sales associate, a tuner pedal, strings, a cable and picks, then tax, the card rows and the return line.",
    seoDescription: "Guitar Center receipt maker: sales associate, pedal, strings, cable, picks, sales tax and card rows. Edit it and download a PDF or PNG.",
  },
  "circle-k": {
    intro: "Edit a Circle K store receipt: order number and register, a Polar Pop, hot food and water, tax, the debit line and the fuel offer at the bottom.",
    seoDescription: "Circle K receipt maker: order number, Polar Pop, snacks, tax, debit card and the fuel offer line. Edit the sample and download a PDF or PNG.",
  },
  "spirit-airlines": {
    intro: "Edit a Spirit itinerary receipt with the flight, each government tax and carrier charge on its own line, then bags, seats and the total paid.",
    seoDescription: "Spirit Airlines receipt maker: confirmation code, flight, taxes and carrier charges, bags, seats and total. Edit it and download a PDF or PNG.",
  },
  "motel-6": {
    intro: "Edit a Motel 6 guest folio: room, arrival and departure, the nightly charge, state and city occupancy tax, and a zero balance after payment.",
    seoDescription: "Motel 6 receipt maker: guest folio with room, nights, room charge, state and city occupancy tax and balance due. Download a PDF or PNG.",
  },
  "hampton-inn": {
    intro: "Edit a Hampton Inn folio with the room number, arrival and departure times, rate, Hilton Honors number, two taxes and the zero balance at checkout.",
    seoDescription: "Hampton Inn receipt maker: folio number, room, dates, room rate, sales and occupancy tax, card detail and balance. Download a PDF or PNG.",
  },
  "vrbo": {
    intro: "Edit a Vrbo payment receipt with the reservation and property IDs, the nights, cleaning fee, service fee, taxes and the amount paid.",
    seoDescription: "Vrbo receipt maker: reservation ID, property ID, nightly rate, cleaning fee, service fee, taxes and amount paid. Download a PDF or PNG.",
  },
  "nintendo-eshop": {
    intro: "Edit a Nintendo eShop purchase email: the Nintendo Account, transaction number and platform, then the game, its price, tax and how it was paid.",
    seoDescription: "Nintendo eShop receipt maker: account, transaction number, platform, game, price, tax and payment. Edit it and download a PDF or PNG.",
  },
  "ups": {
    intro: "Edit a UPS Store receipt that doubles as the shipping record: the service, box and packing charges, and the tracking number.",
    seoDescription: "UPS Store receipt maker: associate, UPS Ground, box, packing service, tracking number and card line. Edit it and download a PDF or PNG.",
  },
  "dhl": {
    intro: "Edit a DHL Express receipt with the waybill number, sender and receiver, weight, transport price, fuel surcharge and shipment insurance.",
    seoDescription: "DHL receipt maker: waybill number, from and to, pieces and weight, transport price, fuel surcharge and insurance. Download a PDF or PNG.",
  },
  "just-eat": {
    intro: "Edit a Just Eat order receipt in pounds: the order number, the restaurant, where it was delivered, each dish, and the VAT and total.",
    seoDescription: "Just Eat receipt maker: order number, restaurant, delivery address, curry, rice, naan, VAT and total in pounds. Edit it and download a PDF or PNG.",
  },
  "youtube-premium": {
    intro: "Edit a YouTube Premium receipt email: the monthly membership, date and time, payment status, card, tax and total.",
    seoDescription: "YouTube Premium receipt maker: monthly membership, date, status, payment method, tax and total. Edit every line and download a PDF or PNG.",
  },
};
