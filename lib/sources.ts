/**
 * Central registry of the external authorities the site cites.
 *
 * Why a registry instead of links scattered through the pages:
 *  - verification dates get bumped in one place, not 400
 *  - JSON-LD `citation` entries are generated from the same data the page renders
 *  - `scripts/check-sources.mjs` can HEAD every URL in one pass (link rot on a
 *    .gov citation is worse than having no citation at all)
 *  - the same source is reused across dozens of pages without duplication
 *
 * Citing regulations is not legal advice — see /editorial-policy.
 */

export interface Source {
  /** Stable key used by <Cite id="…"> and by the per-page source lists. */
  id: string;
  /** Document title as the publisher writes it. */
  title: string;
  /** Issuing body — shown inline so the authority is visible without a click. */
  publisher: string;
  url: string;
  /** Which rules this belongs to, when the claim is jurisdiction-specific. */
  jurisdiction?: "US" | "US-CA" | "US-NY" | "US-WA" | "US-MA" | "US-TX" | "US-FL" | "US-IA" | "EU" | "UK" | "AU" | "CA" | "CA-ON" | "IN" | "NZ" | "SG" | "ZA" | "PH";
  /** ISO date the URL was last checked and confirmed to say what we claim. */
  verifiedAt: string;
  /** Some legislature and standards sites reject automated requests (403 or a
   *  refused connection) while serving humans normally. Flagged sources are
   *  warned about, not failed, by scripts/check-sources.mjs — verify them by
   *  hand in a browser when bumping `verifiedAt`. */
  botBlocked?: boolean;
  /** The specific claim this source backs. Keeps citations honest and lets a
   *  reviewer tell at a glance whether a page is citing the right document. */
  supports: string;
}

const S = <T extends Record<string, Source>>(x: T) => x;

export const SOURCES = S({
  // ── US federal: recordkeeping & substantiation ──────────────────────────
  "irs-pub-463": {
    id: "irs-pub-463",
    title: "Publication 463: Travel, Gift, and Car Expenses",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/publications/p463",
    jurisdiction: "US",
    verifiedAt: "2026-12-17",
    supports:
      "What a receipt must show to substantiate a business expense: amount, date, place and the nature of the expense.",
  },
  "irs-pub-503": {
    id: "irs-pub-503",
    title: "Publication 503: Child and Dependent Care Expenses",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/publications/p503",
    jurisdiction: "US",
    verifiedAt: "2026-12-17",
    supports:
      "The care provider identification test: the provider's name, address and taxpayer identification number (or 'Tax-Exempt'), Form W-10, and due diligence.",
  },
  "irs-pub-583": {
    id: "irs-pub-583",
    title: "Publication 583: Starting a Business and Keeping Records",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/publications/p583",
    jurisdiction: "US",
    verifiedAt: "2026-12-17",
    supports:
      "Which sales and purchase records a business is expected to keep, and that receipts are supporting documents for gross receipts.",
  },
  "irs-pub-1771": {
    id: "irs-pub-1771",
    title: "Publication 1771: Charitable Contributions — Substantiation and Disclosure Requirements",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/pub/irs-pdf/p1771.pdf",
    jurisdiction: "US",
    verifiedAt: "2026-12-17",
    supports:
      "The $250 written-acknowledgement threshold, and the statement about whether any goods or services were provided in return for the gift.",
  },
  "irs-pub-527": {
    id: "irs-pub-527",
    title: "Publication 527: Residential Rental Property",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/publications/p527",
    jurisdiction: "US",
    verifiedAt: "2026-12-17",
    supports: "The rental income and expense records a landlord is expected to keep.",
  },
  "ftc-auto-warranties": {
    id: "ftc-auto-warranties",
    title: "Auto Warranties and Auto Service Contracts",
    publisher: "Federal Trade Commission",
    url: "https://consumer.ftc.gov/articles/auto-warranties-and-auto-service-contracts",
    jurisdiction: "US",
    verifiedAt: "2026-12-17",
    supports:
      "A dealer cannot deny warranty coverage because routine maintenance was done elsewhere; owners should keep records and receipts of oil changes and other maintenance.",
  },
  "epa-section-608": {
    id: "epa-section-608",
    title: "Section 608 Technician Certification",
    publisher: "U.S. Environmental Protection Agency",
    url: "https://www.epa.gov/section608/section-608-technician-certification",
    jurisdiction: "US",
    verifiedAt: "2026-12-17",
    supports:
      "Technicians who maintain, service, repair or dispose of equipment that could release refrigerants must be certified, including for most substitute refrigerants such as HFCs since 2018.",
  },
  "cbic-gst-tax-invoice": {
    id: "cbic-gst-tax-invoice",
    title: "Tax Invoice and other such instruments in GST",
    publisher: "Central Board of Indirect Taxes & Customs (CBIC)",
    url: "https://www.gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Tax_Invoice_and_other_new.pdf",
    jurisdiction: "IN",
    // CBIC's taxpayer-services flyer, hosted by the GST Council. It restates
    // rule 46 of the CGST Rules. The rule page itself on
    // taxinformation.cbic.gov.in fails TLS from automated fetches.
    verifiedAt: "2026-12-17",
    supports:
      "The particulars a GST tax invoice must contain (supplier GSTIN, a serial number of up to sixteen characters unique for the financial year, date, recipient details, HSN code, description, quantity, taxable value, rate and amount of each tax, place of supply with State for inter-State supplies, reverse charge, signature); that composition dealers and suppliers of only exempt supplies issue a bill of supply instead; and the triplicate (goods) and duplicate (services) copies.",
  },
  "ato-tax-invoices": {
    id: "ato-tax-invoices",
    title: "What your tax invoice needs to include",
    publisher: "Australian Taxation Office",
    // 2026-12-17: the old /gst/tax-invoices address is now a short hub; the
    // details moved to this page and to "When and how to issue tax invoices"
    // (ato-tax-invoices-when). Read in Chrome; the page says "Last updated
    // 15 December 2026". The site returns 403 to scripted fetches.
    url: "https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/tax-invoices/what-your-invoice-needs-to-include",
    jurisdiction: "AU",
    verifiedAt: "2026-12-17",
    botBlocked: true,
    supports:
      "The 7 details a tax invoice for a sale under $1,000 must show (intended as a tax invoice, seller's identity and ABN, date, description with quantity and price, GST — or 'Total price includes GST' when it is exactly one-eleventh of the total — and the extent each sale is taxable), and that from $1,000 it must also show the buyer's identity or ABN.",
  },
  "ato-tax-invoices-when": {
    id: "ato-tax-invoices-when",
    title: "When and how to issue tax invoices",
    publisher: "Australian Taxation Office",
    url: "https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/tax-invoices/when-and-how-to-issue-tax-invoices",
    jurisdiction: "AU",
    verifiedAt: "2026-12-17",
    botBlocked: true,
    supports:
      "If a customer asks for a tax invoice it must be provided within 28 days, unless the sale was $82.50 (including GST) or less.",
  },
  "on-rta-s109": {
    id: "on-rta-s109",
    title: "Residential Tenancies Act, 2006, s. 109",
    publisher: "Government of Ontario",
    url: "https://www.ontario.ca/laws/statute/06r17",
    jurisdiction: "CA-ON",
    // e-Laws renders the statute with JavaScript, so automated checks see an
    // empty page; the text was confirmed through secondary legal sources.
    verifiedAt: "2026-12-17",
    botBlocked: true,
    supports:
      "A landlord must give a tenant or former tenant a receipt for rent and other payments free of charge on request; a former tenant may ask within 12 months after the tenancy ends.",
  },
  "on-reg-516-06": {
    id: "on-reg-516-06",
    title: "O. Reg. 516/06: General, s. 9",
    publisher: "Government of Ontario",
    url: "https://www.ontario.ca/laws/regulation/060516",
    jurisdiction: "CA-ON",
    verifiedAt: "2026-12-17",
    botBlocked: true,
    supports:
      "A receipt under s. 109 must include at minimum the rental unit address, the tenant names, the amount and date of each payment and what it was for, the landlord's name, and the signature of the landlord or an authorized agent.",
  },
  "irs-pub-531": {
    id: "irs-pub-531",
    title: "Publication 531: Reporting Tip Income",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/publications/p531",
    jurisdiction: "US",
    verifiedAt: "2026-12-17",
    supports: "How tips are treated and reported, as distinct from employer-set service charges.",
  },
  "irs-rr-2012-18": {
    id: "irs-rr-2012-18",
    title: "Revenue Ruling 2012-18",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/pub/irs-drop/rr-12-18.pdf",
    jurisdiction: "US",
    verifiedAt: "2026-12-17",
    supports:
      "An automatic gratuity added by the restaurant is a service charge, not a tip — the distinction shown on large-party checks.",
  },

  // ── US federal: card data on the printed receipt ────────────────────────
  "fcra-1681c-g": {
    id: "fcra-1681c-g",
    title: "15 U.S.C. § 1681c(g) — Truncation of credit card and debit card numbers",
    publisher: "U.S. Code (Cornell Legal Information Institute)",
    url: "https://www.law.cornell.edu/uscode/text/15/1681c",
    jurisdiction: "US",
    verifiedAt: "2026-12-17",
    supports:
      "The FACTA truncation rule: an electronically printed receipt may show no more than the last 5 digits of the card number, and must not show the expiration date.",
  },
  "pci-dss": {
    id: "pci-dss",
    title: "Payment Card Industry Data Security Standard",
    publisher: "PCI Security Standards Council",
    url: "https://www.pcisecuritystandards.org/standards/pci-dss/",
    verifiedAt: "2026-08-19",
    supports:
      "Masking of the primary account number (PAN) when displayed, which is why receipts print only the last four digits.",
  },
  "emvco-specs": {
    id: "emvco-specs",
    title: "EMV Integrated Circuit Card Specifications for Payment Systems (Book 3)",
    publisher: "EMVCo",
    url: "https://www.emvco.com/specifications/",
    verifiedAt: "2026-08-19",
    supports:
      "The chip-transaction data elements printed on card receipts — Application Identifier (AID), Terminal Verification Results (TVR) and Transaction Status Information (TSI).",
  },

  // ── Non-US invoicing rules ─────────────────────────────────────────────
  "eu-vat-directive-226": {
    id: "eu-vat-directive-226",
    title: "Council Directive 2006/112/EC, Article 226 — details required on an invoice",
    publisher: "EUR-Lex, Publications Office of the European Union",
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32006L0112",
    jurisdiction: "EU",
    verifiedAt: "2026-12-17",
    supports: "The particulars an EU VAT invoice must carry, including the VAT identification number and the rate applied.",
  },
  "hmrc-vat-notice-700": {
    id: "hmrc-vat-notice-700",
    title: "VAT guide (VAT Notice 700)",
    publisher: "HM Revenue & Customs",
    url: "https://www.gov.uk/guidance/vat-guide-notice-700",
    jurisdiction: "UK",
    verifiedAt: "2026-12-17",
    supports: "What a UK VAT invoice must contain, and when a simplified (less-detailed) VAT invoice is allowed.",
  },
  "hmrc-vat-700-pro-forma": {
    id: "hmrc-vat-700-pro-forma",
    title: "VAT guide (VAT Notice 700), section 17.3 — Pro-forma invoices",
    publisher: "HM Revenue & Customs",
    url: "https://www.gov.uk/guidance/vat-guide-notice-700#pro-forma-invoices",
    jurisdiction: "UK",
    verifiedAt: "2026-12-17",
    supports: "A pro forma invoice cannot be used to reclaim VAT, should be marked 'this is not a VAT invoice', and must be followed by a proper VAT invoice once the goods are supplied or payment is received.",
  },
  "hmrc-vat-700-credit-notes": {
    id: "hmrc-vat-700-credit-notes",
    title: "VAT guide (VAT Notice 700), section 18.2.3 — Valid credit notes",
    publisher: "HM Revenue & Customs",
    url: "https://www.gov.uk/guidance/vat-guide-notice-700#valid-credit-debit-note",
    jurisdiction: "UK",
    verifiedAt: "2026-12-17",
    supports: "A valid credit note reflects a genuine mistake, overcharge or agreed reduction, is issued within 14 days of the refund, and shows its own number and date, both parties' details, what is credited with quantities and amounts, the VAT rate and amount credited, and the number and date of the original invoice.",
  },

  // ── US state: rent receipts ────────────────────────────────────────────
  "ca-civ-1499": {
    id: "ca-civ-1499",
    title: "California Civil Code § 1499",
    publisher: "California Legislative Information",
    url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1499",
    jurisdiction: "US-CA",
    verifiedAt: "2026-12-17",
    // 2026-12-17: the section reads "A debtor has a right to require from his
    // creditor a written receipt for any property delivered in performance of
    // an obligation." The old summary ("anyone paying money") was broader.
    supports: "A debtor has the right to require a written receipt from the creditor for anything delivered in performance of an obligation, such as a payment.",
  },
  "ny-rpl-235-e": {
    id: "ny-rpl-235-e",
    botBlocked: true,
    title: "NY Real Property Law § 235-e — Duty of landlord to provide written receipt",
    publisher: "New York State Senate",
    url: "https://www.nysenate.gov/legislation/laws/RPP/235-E",
    jurisdiction: "US-NY",
    verifiedAt: "2026-12-17",
    supports:
      "A landlord must give a written rent receipt when rent is paid by any means other than the tenant's personal check, and what that receipt must state.",
  },
  "wa-rcw-59-18-063": {
    id: "wa-rcw-59-18-063",
    title: "RCW 59.18.063 — Landlord must provide receipt for payments",
    publisher: "Washington State Legislature",
    url: "https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.063",
    jurisdiction: "US-WA",
    verifiedAt: "2026-12-17",
    supports: "A landlord must provide a receipt for any payment made in cash, and on request for other payment methods.",
  },
  "ma-mgl-186-15b": {
    id: "ma-mgl-186-15b",
    botBlocked: true,
    title: "Massachusetts General Laws c.186 § 15B",
    publisher: "Massachusetts General Court",
    url: "https://malegislature.gov/Laws/GeneralLaws/PartII/TitleI/Chapter186/Section15B",
    jurisdiction: "US-MA",
    verifiedAt: "2026-08-19",
    supports: "The receipt a landlord must give for a security deposit or last month's rent, and what it has to contain.",
  },
  // ── Receipt and tax-invoice rules by country (/guides/receipt-requirements-by-country)
  // Each read on the publisher's own page on 2026-12-22.
  "hmrc-vat-700-invoice-contents": {
    id: "hmrc-vat-700-invoice-contents",
    title: "VAT guide (VAT Notice 700), section 16 — VAT invoices",
    publisher: "HM Revenue & Customs",
    url: "https://www.gov.uk/guidance/vat-guide-notice-700#section16",
    jurisdiction: "UK",
    verifiedAt: "2026-12-22",
    supports:
      "The details a full VAT invoice must show (16.3.1), and that a simplified or retailer's VAT invoice is allowed for £250 or less and must show the seller's name, address and VAT number, the tax point, a description, and for each VAT rate the total including VAT and the rate (16.6).",
  },
  "eu-vat-directive-simplified": {
    id: "eu-vat-directive-simplified",
    title: "Council Directive 2006/112/EC (consolidated text), Articles 220a, 222, 226b and 229",
    publisher: "EUR-Lex, Publications Office of the European Union",
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02006L0112-20250101",
    jurisdiction: "EU",
    verifiedAt: "2026-12-22",
    supports:
      "Member states must allow a simplified invoice where the amount is not higher than EUR 100 (220a); a simplified invoice needs at least the date, the supplier's identity, the type of goods or services and the VAT amount or the information to calculate it (226b); invoices for intra-EU supplies of goods and reverse-charge services are due by the 15th day of the following month (222); member states may not require invoices to be signed (229).",
  },
  "cra-itc-information": {
    id: "cra-itc-information",
    title: "Input tax credits — Records you need to support your claim",
    publisher: "Canada Revenue Agency",
    url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/calculate-prepare-report/input-tax-credit.html",
    jurisdiction: "CA",
    verifiedAt: "2026-12-22",
    supports:
      "What a receipt or invoice must show for the buyer to claim an input tax credit, in three tiers: under $100 (supplier name, date, total), $100 to $499.99 (adds the GST/HST charged or a tax-included statement, the status of each supply when taxable and exempt are mixed, and the supplier's GST/HST number), and $500 or more (adds the buyer's name, a brief description and the terms of payment).",
  },
  "ird-taxable-supply-information": {
    id: "ird-taxable-supply-information",
    title: "How taxable supply information for GST works",
    publisher: "Inland Revenue (Te Tari Taake)",
    url: "https://www.ird.govt.nz/gst/tax-invoices-for-gst/how-tax-invoices-for-gst-work",
    jurisdiction: "NZ",
    verifiedAt: "2026-12-22",
    supports:
      "The taxable supply information required at $200 or less (seller's name, date, description, amount), over $200 to $1,000 (adds the seller's GST number and either the GST-exclusive, GST and GST-inclusive amounts or the GST-inclusive amount with a statement that GST is included), and over $1,000 (adds the buyer's name and one identifier when the buyer is GST-registered); and that it must be given to a GST-registered buyer within 28 days of a request for supplies over $200.",
  },
  "iras-invoicing-customers": {
    id: "iras-invoicing-customers",
    title: "Invoicing customers",
    publisher: "Inland Revenue Authority of Singapore (IRAS)",
    url: "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/basics-of-gst/invoicing-price-display-and-record-keeping/invoicing-customers",
    jurisdiction: "SG",
    verifiedAt: "2026-12-22",
    supports:
      "When to issue a tax invoice (to GST-registered customers, within 30 days), a simplified tax invoice (up to $1,000 including GST) or a receipt (to customers who are not GST-registered), what each must show, and that a receipt must be serially printed and a duplicate kept.",
  },
  "sars-tax-invoices": {
    id: "sars-tax-invoices",
    title: "Tax Invoices",
    publisher: "South African Revenue Service (SARS)",
    url: "https://www.sars.gov.za/businesses-and-employers/government/tax-invoices/",
    jurisdiction: "ZA",
    verifiedAt: "2026-12-22",
    supports:
      "A tax invoice is due within 21 days of the supply; a full tax invoice is required above R5,000 and an abridged one may be issued at R5,000 or less; none is required at R50 or less, though a till slip showing the VAT is still needed; and the details a valid tax invoice must show since 8 January 2016.",
  },
  // ── Added 2026-12-24 with the rewritten receipt templates ───────────────
  "irs-pub-510": {
    id: "irs-pub-510",
    title: "Publication 510: Excise Taxes",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/publications/p510",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "The 7.5% tax on air transportation, which includes seat selection but not excess baggage, and the $5.30 domestic segment tax for 2026.",
  },
  "faa-pfc": {
    id: "faa-pfc",
    title: "Passenger Facility Charge (PFC) Program",
    publisher: "Federal Aviation Administration",
    url: "https://www.faa.gov/airports/pfc",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "Facility charges are capped at $4.50 per flight segment, two on a one-way trip and four ($18) on a round trip.",
  },
  "tsa-security-fee": {
    id: "tsa-security-fee",
    title: "Security Fees",
    publisher: "Transportation Security Administration",
    url: "https://www.tsa.gov/for-industry/security-fees",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "The September 11 Security Fee is $5.60 per one-way trip and at most $11.20 per round trip.",
  },
  "irs-form-8300": {
    id: "irs-form-8300",
    title: "Form 8300 and reporting cash payments of over $10,000",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/businesses/small-businesses-self-employed/form-8300-and-reporting-cash-payments-of-over-10000",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "A business that receives more than $10,000 in cash must file Form 8300 within 15 days and send a statement to the payer by January 31.",
  },
  "irs-wellness-faq": {
    id: "irs-wellness-faq",
    title: "FAQs about medical expenses related to nutrition, wellness and general health",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/individuals/frequently-asked-questions-about-medical-expenses-related-to-nutrition-wellness-and-general-health",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "When a gym membership is, and is not, a medical expense.",
  },
  "ftc-fees-rule": {
    id: "ftc-fees-rule",
    title: "16 CFR Part 464: Rule on Unfair or Deceptive Fees",
    publisher: "Federal Trade Commission (Cornell Legal Information Institute)",
    url: "https://www.law.cornell.edu/cfr/text/16/464.2",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "Advertised prices for short-term lodging must show the total price, including mandatory fees.",
  },
  "tx-tdlr-towing": {
    id: "tx-tdlr-towing",
    title: "Consumer Information about Towing",
    publisher: "Texas Department of Licensing and Regulation",
    url: "https://www.tdlr.texas.gov/towing/consumerinfo.Htm",
    jurisdiction: "US-TX",
    verifiedAt: "2026-12-24",
    supports:
      "What a tow ticket must show for a nonconsent tow, and what an impoundment fee must state on the bill.",
  },
  "tx-grocery-tax": {
    id: "tx-grocery-tax",
    title: "Grocery and Convenience Stores",
    publisher: "Texas Comptroller of Public Accounts",
    url: "https://comptroller.texas.gov/taxes/publications/96-280.php",
    jurisdiction: "US-TX",
    verifiedAt: "2026-12-24",
    supports:
      "Coffee is taxable when sold hot or in a cup; beans, ground coffee and pods are not.",
  },
  "ca-bar-wir": {
    id: "ca-bar-wir",
    title: "Write It Right: Documentation and authorization requirements for automotive repair dealers",
    publisher: "California Bureau of Automotive Repair",
    url: "https://www.bar.ca.gov/wir",
    jurisdiction: "US-CA",
    verifiedAt: "2026-12-24",
    supports:
      "What a repair invoice must contain, the ban on generic shop-supply charges, and the separate document for towing fees.",
  },
  "ca-ccr-3356": {
    id: "ca-ccr-3356",
    title: "16 CCR § 3356: Invoice Requirements",
    publisher: "California Code of Regulations (Cornell Legal Information Institute)",
    url: "https://www.law.cornell.edu/regulations/california/16-CCR-3356",
    jurisdiction: "US-CA",
    verifiedAt: "2026-12-24",
    supports:
      "Services and parts itemized with prices, the condition of each part, and separate subtotals for labor and parts.",
  },
  "ca-cslb-license": {
    id: "ca-cslb-license",
    title: "Before Applying for a License",
    publisher: "California Contractors State License Board",
    url: "https://www.cslb.ca.gov/Contractors/Applicants/Contractors_License/Exam_Application/Before_Applying_For_License.aspx",
    jurisdiction: "US-CA",
    verifiedAt: "2026-12-24",
    supports:
      "A contractor license is needed at $1,000 or more in labor and materials, when a permit is required, or when workers are used.",
  },
  "fl-cleaning-rule": {
    id: "fl-cleaning-rule",
    title: "Fla. Admin. Code R. 12A-1.0091: Cleaning Services",
    publisher: "Florida Administrative Code (Cornell Legal Information Institute)",
    url: "https://www.law.cornell.edu/regulations/florida/Fla-Admin-Code-Ann-R-12A-1-0091",
    jurisdiction: "US-FL",
    verifiedAt: "2026-12-24",
    supports:
      "Nonresidential interior cleaning is taxable; residential cleaning is not.",
  },
  "iowa-bottle-deposit": {
    id: "iowa-bottle-deposit",
    title: "Bottle Deposit Law",
    publisher: "Iowa Department of Natural Resources",
    url: "https://www.iowadnr.gov/environmental-protection/land-quality/waste-planning-recycling/bottle-deposit-law",
    jurisdiction: "US-IA",
    verifiedAt: "2026-12-24",
    supports:
      "A five-cent refundable deposit on carbonated and alcoholic beverage containers.",
  },
  "san-diego-tot": {
    id: "san-diego-tot",
    title: "Transient Occupancy Tax",
    publisher: "City of San Diego, Office of the City Treasurer",
    url: "https://www.sandiego.gov/treasurer/taxesfees/tot",
    jurisdiction: "US-CA",
    verifiedAt: "2026-12-24",
    supports:
      "Three lodging tax zones since May 1, 2025 (11.75%, 12.75%, 13.75%) and the rule that the tourism assessment is a separate folio line.",
  },
  "nyc-tlc-fares": {
    id: "nyc-tlc-fares",
    title: "Taxi Fare",
    publisher: "New York City Taxi and Limousine Commission",
    url: "https://www.nyc.gov/site/tlc/passengers/taxi-fare.page",
    jurisdiction: "US-NY",
    verifiedAt: "2026-12-24",
    supports:
      "The metered rate ($3.00 initial charge, 70 cents per 1/5 mile or 60 seconds in slow traffic) and each surcharge.",
  },
  "irs-written-ack": {
    id: "irs-written-ack",
    title: "Charitable contributions: Written acknowledgments",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-contributions-written-acknowledgments",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "What an acknowledgment for a gift of $250 or more must contain, including a description but not value of non-cash gifts.",
  },
  "irs-quid-pro-quo": {
    id: "irs-quid-pro-quo",
    title: "Charitable contributions: Quid pro quo contributions",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-contributions-quid-pro-quo-contributions",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "The disclosure required when a donor pays more than $75 and receives something in return, and the $10 penalty per contribution up to $5,000.",
  },
  "irs-pub-526": {
    id: "irs-pub-526",
    title: "Publication 526: Charitable Contributions",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/publications/p526",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "The records a donor must keep, the good used condition rule, and when an acknowledgment counts as on time.",
  },
  "irs-pub-502": {
    id: "irs-pub-502",
    title: "Publication 502: Medical and Dental Expenses",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/publications/p502",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "Veterinary fees are generally not medical expenses; the care of a guide dog or other service animal can be.",
  },
  "nationwide-pet-claims": {
    id: "nationwide-pet-claims",
    title: "Submit a claim",
    publisher: "Nationwide Pet Insurance",
    url: "https://www.petinsurance.com/submit-claim/",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "All claims require legible paid invoices, and a missing diagnosis or itemized invoice sends a claim back.",
  },
  "irs-gift-tax-faq": {
    id: "irs-gift-tax-faq",
    title: "Frequently asked questions on gift taxes",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/businesses/small-businesses-self-employed/frequently-asked-questions-on-gift-taxes",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "The $19,000 annual exclusion for 2025 and 2026, and that an interest-free loan may be a gift.",
  },
  "govuk-invoices": {
    id: "govuk-invoices",
    title: "Invoices: what they must include",
    publisher: "GOV.UK",
    url: "https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include",
    jurisdiction: "UK",
    verifiedAt: "2026-12-24",
    supports:
      "The list every UK invoice must carry, and the extra details for sole traders and limited companies.",
  },
  "govuk-cis": {
    id: "govuk-cis",
    title: "What you must do as a CIS subcontractor",
    publisher: "GOV.UK",
    url: "https://www.gov.uk/what-you-must-do-as-a-cis-subcontractor/invoice-contractors-for-your-work",
    jurisdiction: "UK",
    verifiedAt: "2026-12-24",
    supports:
      "Contractors deduct 20% from registered subcontractors and 30% from unregistered ones, as advance payments towards tax and National Insurance.",
  },
  "ita-commercial-invoice": {
    id: "ita-commercial-invoice",
    title: "Commercial Invoice",
    publisher: "International Trade Administration",
    url: "https://www.trade.gov/commercial-invoice",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "The commercial invoice is required for export and import clearance, and most countries accept the seller's own version.",
  },

  // ── Guides, 2026-12-24 ──────────────────────────────────────────────────
  "cfpb-cash-back": {
    id: "cfpb-cash-back",
    title: "CFPB report finds large retail chains charging cash-back fees",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/about-us/newsroom/cfpb-report-finds-large-retail-chains-charging-cash-back-fees-to-customers-using-debit-and-prepaid-cards/",
    jurisdiction: "US",
    verifiedAt: "2026-12-17",
    botBlocked: true,
    supports:
      "Of eight large retailers sampled in 2024, Dollar General, Dollar Tree/Family Dollar and Kroger charged a fee for cash back on a debit purchase.",
  },
  "fre-803": {
    id: "fre-803",
    title: "Federal Rules of Evidence, Rule 803(6): Records of a Regularly Conducted Activity",
    publisher: "Legal Information Institute, Cornell Law School",
    url: "https://www.law.cornell.edu/rules/fre/rule_803",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "A record made at or near the time by someone with knowledge, and kept as a regular practice of a business, is an exception to the hearsay rule.",
  },
  "fre-1003": {
    id: "fre-1003",
    title: "Federal Rules of Evidence, Rule 1003: Admissibility of Duplicates",
    publisher: "Legal Information Institute, Cornell Law School",
    url: "https://www.law.cornell.edu/rules/fre/rule_1003",
    jurisdiction: "US",
    verifiedAt: "2026-12-24",
    supports:
      "A duplicate is admissible to the same extent as the original unless a genuine question is raised about the original's authenticity or it would be unfair to admit it.",
  },
  "ph-ra-11976": {
    id: "ph-ra-11976",
    title: "Republic Act No. 11976 (Ease of Paying Taxes Act), section 237",
    publisher: "The Lawphil Project",
    url: "https://lawphil.net/statutes/repacts/ra2024/ra_11976_2024.html",
    jurisdiction: "PH",
    verifiedAt: "2026-12-24",
    supports:
      "Sellers of goods and of services issue registered sale or commercial invoices for sales of 500 pesos or more, or for any amount when the buyer asks.",
  },
});

export type SourceId = keyof typeof SOURCES;

/** Resolve ids to Source objects, skipping unknown ids rather than throwing —
 *  a typo in one page must not take the page down. */
export function getSources(ids: readonly SourceId[]): Source[] {
  return ids.map((id) => SOURCES[id]).filter(Boolean);
}

/** Most recent verification date across a set — what a page shows as
 *  "sources last checked". */
export function lastVerified(ids: readonly SourceId[]): string {
  const dates = getSources(ids).map((s) => s.verifiedAt).sort();
  return dates[dates.length - 1] ?? "";
}

/** schema.org `citation` entries for a page's JSON-LD block. */
export function citationJsonLd(ids: readonly SourceId[]) {
  return getSources(ids).map((s) => ({
    "@type": "CreativeWork" as const,
    name: s.title,
    url: s.url,
    publisher: { "@type": "Organization" as const, name: s.publisher },
  }));
}
