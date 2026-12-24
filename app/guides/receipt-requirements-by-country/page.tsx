import type { Metadata } from "next";
import Link from "next/link";
import { SITE, absoluteUrl } from "@/lib/site";
import { CitedSentence, SourceList } from "@/components/Sources";
import { citationJsonLd, type SourceId } from "@/lib/sources";
import Reviewed from "@/components/Reviewed";
import { GUIDES_BY_COUNTRY_UPDATED } from "@/lib/content-dates";

/**
 * What a receipt or tax invoice must show, country by country.
 *
 * Added 2026-12-22 as the site's first reference page meant to be cited
 * rather than only read: the competitor comparison of that day
 * (docs/competitor-comparison-2026-12-22.md) found the one rival that ranks
 * earns its links with data pages. This one is written for the person issuing
 * a receipt for their own business, so it stays on the creation side of the
 * intent gate in AGENTS.md.
 *
 * Every rule below was read on the tax authority's own page; the date is in
 * lib/sources.ts. Japan was left out on purpose: the National Tax Agency
 * publishes its English invoice rules only as image PDFs we could not read
 * as text, and a rule we have not read is not one we print.
 */

const PATH = "/guides/receipt-requirements-by-country";

const PAGE_SOURCES: SourceId[] = [
  "irs-pub-463",
  "hmrc-vat-700-invoice-contents",
  "eu-vat-directive-226",
  "eu-vat-directive-simplified",
  "cra-itc-information",
  "ato-tax-invoices",
  "ato-tax-invoices-when",
  "ird-taxable-supply-information",
  "iras-invoicing-customers",
  "cbic-gst-tax-invoice",
  "sars-tax-invoices",
];

const TITLE = "What a Receipt Must Show: Rules in 9 Countries";
const DESCRIPTION =
  "The details a receipt or tax invoice has to carry in the US, UK, EU, Canada, Australia, New Zealand, Singapore, India and South Africa, from each tax authority's own rules.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    url: absoluteUrl(PATH),
    siteName: SITE.name,
    images: [absoluteUrl("/opengraph-image")],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [absoluteUrl("/opengraph-image")],
  },
};

interface Row {
  id: string;
  place: string;
  tax: string;
  shortForm: string;
  buyerNamed: string;
  deadline: string;
}

/** The at-a-glance table. Every cell restates a rule cited in the country
 *  section below it, so the table never says more than the sources do. */
const TABLE: Row[] = [
  { id: "us", place: "United States", tax: "Sales tax (state)", shortForm: "No national format", buyerNamed: "Not required", deadline: "No national rule" },
  { id: "uk", place: "United Kingdom", tax: "VAT", shortForm: "Simplified VAT invoice, £250 or less", buyerNamed: "On a full VAT invoice", deadline: "Not covered here" },
  { id: "eu", place: "European Union", tax: "VAT", shortForm: "Simplified invoice, at least up to €100", buyerNamed: "On a full invoice", deadline: "15th of next month for intra-EU goods and reverse charge" },
  { id: "canada", place: "Canada", tax: "GST/HST", shortForm: "Under $100: name, date, total", buyerNamed: "From $500", deadline: "Not covered here" },
  { id: "australia", place: "Australia", tax: "GST", shortForm: "Under $1,000: no buyer details", buyerNamed: "From $1,000", deadline: "28 days after a request, above $82.50" },
  { id: "new-zealand", place: "New Zealand", tax: "GST", shortForm: "$200 or less: no GST number", buyerNamed: "Over $1,000, if GST-registered", deadline: "28 days after a request, over $200" },
  { id: "singapore", place: "Singapore", tax: "GST", shortForm: "Simplified tax invoice up to $1,000; a receipt for unregistered customers", buyerNamed: "On a full tax invoice", deadline: "30 days, for a tax invoice" },
  { id: "india", place: "India", tax: "GST", shortForm: "Bill of supply for composition and exempt-only suppliers", buyerNamed: "On a tax invoice", deadline: "Not covered here" },
  { id: "south-africa", place: "South Africa", tax: "VAT", shortForm: "Abridged tax invoice, R5,000 or less; none at R50 or less", buyerNamed: "On a full tax invoice", deadline: "21 days" },
];

/** Written to stand on their own when quoted. */
const FAQS = [
  {
    q: "Does a receipt need the seller's tax number?",
    a: "In most of the countries here it does once the sale passes a small amount. Canada asks for the supplier's GST/HST number from $100, New Zealand asks for the seller's GST number above $200, and Singapore, the UK, Australia and India ask for it on every tax invoice. In the US there is no national sales-tax number to print.",
  },
  {
    q: "Does an invoice have to be signed?",
    a: "Not in the EU: Article 229 of the VAT Directive says member states may not require invoices to be signed. India is the exception in this list, where the GST tax invoice rules include the signature of the supplier.",
  },
  {
    q: "What is the difference between a receipt and a tax invoice?",
    a: "A receipt records that a payment was made. A tax invoice is the document a registered business buyer needs to reclaim the tax it paid, so it carries more: the seller's tax number, the tax amount or rate, and above a set amount the buyer's details. Singapore draws the line plainly: a receipt for customers who are not GST-registered, a tax invoice for those who are.",
  },
  {
    q: "What does a receipt need to show for a US business expense?",
    a: "IRS Publication 463 treats documentary evidence as adequate when it shows the amount, the date, the place and the essential character of the expense. It is needed for any lodging expense and for any other expense of $75 or more.",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  url: absoluteUrl(PATH),
  datePublished: "2026-12-22",
  dateModified: GUIDES_BY_COUNTRY_UPDATED,
  author: { "@type": "Organization", name: SITE.name, url: SITE.url },
  publisher: {
    "@type": "Organization",
    name: SITE.name,
    logo: { "@type": "ImageObject", url: `${SITE.url}/logo-1024.png` },
  },
  citation: citationJsonLd(PAGE_SOURCES),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  dateModified: GUIDES_BY_COUNTRY_UPDATED,
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: TITLE, item: absoluteUrl(PATH) },
  ],
};

const h2 = "text-2xl font-bold text-slate-900";
const p = "mt-4 leading-relaxed text-slate-600";
const ul = "mt-4 list-disc space-y-1.5 pl-5 leading-relaxed text-slate-600";
const link = "font-medium text-indigo-600 hover:underline";

function Country({
  id,
  name,
  children,
}: {
  id: string;
  name: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-12 scroll-mt-24" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className={h2}>
        {name}
      </h2>
      {children}
    </section>
  );
}

export default function ReceiptRequirementsByCountryPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([articleJsonLd, faqJsonLd, breadcrumbJsonLd]),
        }}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-indigo-600">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-slate-900">{TITLE}</li>
        </ol>
      </nav>

      <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{TITLE}</h1>

      <p className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5 text-lg leading-relaxed text-slate-800">
        If you sell to other businesses, the receipt you hand over is often the
        document they need to reclaim tax, and each country sets what it must
        say. Below are the rules for nine places, each read on the tax
        authority&apos;s own page and linked so you can check it. Most follow the
        same pattern: a short form for small sales, and more detail, including
        the buyer&apos;s name, once the amount is large.
      </p>

      <section className="mt-12" aria-labelledby="table-heading">
        <h2 id="table-heading" className={h2}>
          The rules at a glance
        </h2>
        <p className={p}>
          Amounts are in each country&apos;s own currency and include tax where the
          authority says so. The sections after the table give the full list of
          details for each one.
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-slate-900">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Country</th>
                <th scope="col" className="px-4 py-3 font-semibold">Tax</th>
                <th scope="col" className="px-4 py-3 font-semibold">Short form allowed</th>
                <th scope="col" className="px-4 py-3 font-semibold">Buyer named</th>
                <th scope="col" className="px-4 py-3 font-semibold">Deadline to issue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
              {TABLE.map((r) => (
                <tr key={r.id}>
                  <th scope="row" className="px-4 py-3 font-medium text-slate-900">
                    <a href={`#${r.id}`} className="hover:text-indigo-600">
                      {r.place}
                    </a>
                  </th>
                  <td className="px-4 py-3">{r.tax}</td>
                  <td className="px-4 py-3">{r.shortForm}</td>
                  <td className="px-4 py-3">{r.buyerNamed}</td>
                  <td className="px-4 py-3">{r.deadline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Country id="us" name="United States">
        <p className={p}>
          There is no national sales tax, so there is no federal list of what a
          receipt must print; states and cities set their own rules. What the
          IRS sets is what a receipt has to show to back up a business expense.
        </p>
        <p className={p}>
          <CitedSentence
            id="irs-pub-463"
            sentence="{source} treats documentary evidence as adequate when it shows the amount, the date, the place and the essential character of the expense, and requires it for any lodging expense and for any other expense of $75 or more."
          />{" "}
          For a business meal it asks for the restaurant&apos;s name and location,
          the number of people served, and the date and amount.
        </p>
        <ul className={ul}>
          <li>Seller&apos;s name and location</li>
          <li>Date</li>
          <li>Amount</li>
          <li>What was bought: the essential character of the expense</li>
        </ul>
        <p className={p}>
          For a checklist of every element, see{" "}
          <Link href="/blog/what-makes-a-receipt-valid" className={link}>
            what makes a receipt valid
          </Link>
          .
        </p>
      </Country>

      <Country id="uk" name="United Kingdom">
        <p className={p}>
          <CitedSentence
            id="hmrc-vat-700-invoice-contents"
            sentence="{source} lists what a full VAT invoice must show:"
          />
        </p>
        <ul className={ul}>
          <li>A sequential number that identifies the invoice</li>
          <li>The time of supply (tax point), and the date of issue if different</li>
          <li>The seller&apos;s name, address and VAT registration number</li>
          <li>The customer&apos;s name and address</li>
          <li>A description of what was supplied, with the quantity, the VAT rate and the amount excluding VAT for each item</li>
          <li>The total excluding VAT, the rate of any cash discount, and the total VAT in sterling</li>
          <li>The unit price, for countable goods or services</li>
        </ul>
        <p className={p}>
          For a supply of £250 or less, a seller can issue a simplified VAT
          invoice if the customer agrees, and a shop can issue a retailer&apos;s VAT
          invoice. Both need only the seller&apos;s name, address and VAT number,
          the tax point, a description, and for each VAT rate the total
          including VAT and the rate. A retailer&apos;s VAT invoice cannot include
          exempt items.
        </p>
        <p className={p}>
          HMRC&apos;s rules are covered in more detail in{" "}
          <Link href="/blog/vat-invoice-requirements-uk" className={link}>
            VAT invoice requirements in the UK
          </Link>
          . To make one,{" "}
          <Link href="/templates/vat-receipt" className={link}>
            use the VAT receipt template
          </Link>
          .
        </p>
      </Country>

      <Country id="eu" name="European Union">
        <p className={p}>
          The VAT Directive sets the list for all member states, and each
          country writes it into its own law.{" "}
          <CitedSentence
            id="eu-vat-directive-226"
            sentence="The list for a full invoice is in {source}:"
          />
        </p>
        <ul className={ul}>
          <li>The date of issue and a sequential number that uniquely identifies it</li>
          <li>The seller&apos;s VAT identification number, and the customer&apos;s where the customer is liable for the VAT or receives an intra-EU supply of goods</li>
          <li>The full name and address of both seller and customer</li>
          <li>The quantity and nature of the goods or services</li>
          <li>The date of supply, where it differs from the invoice date</li>
          <li>The taxable amount per rate, the unit price excluding VAT, and any discounts not in the unit price</li>
          <li>The VAT rate and the VAT amount payable</li>
          <li>Notes such as &quot;Reverse charge&quot; or &quot;Self-billing&quot; where they apply</li>
        </ul>
        <p className={p}>
          <CitedSentence
            id="eu-vat-directive-simplified"
            sentence="{source} require member states to allow a simplified invoice where the amount is €100 or less. It needs at least the date, the seller's identity, the type of goods or services, and the VAT amount or what is needed to work it out. Member states may not require an invoice to be signed."
          />
        </p>
      </Country>

      <Country id="canada" name="Canada">
        <p className={p}>
          <CitedSentence
            id="cra-itc-information"
            sentence="The {source} page from the Canada Revenue Agency sets out what a buyer needs on a receipt or invoice to claim back GST/HST, in three steps by the size of the sale:"
          />
        </p>
        <ul className={ul}>
          <li><strong className="font-semibold text-slate-800">Under $100:</strong> the supplier&apos;s business or trading name, the invoice date, and the total paid or payable</li>
          <li><strong className="font-semibold text-slate-800">$100 to $499.99:</strong> also the GST/HST charged, or a statement that the price includes it; the supplier&apos;s GST/HST number; and the status of each item when taxable and exempt items are mixed</li>
          <li><strong className="font-semibold text-slate-800">$500 or more:</strong> also the buyer&apos;s name or trading name, a brief description of what was supplied, and the terms of payment</li>
        </ul>
      </Country>

      <Country id="australia" name="Australia">
        <p className={p}>
          <CitedSentence
            id="ato-tax-invoices"
            sentence="According to {source}, a tax invoice for a sale under $1,000 has seven details:"
          />
        </p>
        <ul className={ul}>
          <li>That it is intended to be a tax invoice</li>
          <li>The seller&apos;s identity</li>
          <li>The seller&apos;s ABN</li>
          <li>The date it was issued</li>
          <li>A description of each item, with the quantity and price</li>
          <li>The GST amount, or &quot;Total price includes GST&quot; when the GST is exactly one-eleventh of the total</li>
          <li>The extent to which each sale is taxable</li>
        </ul>
        <p className={p}>
          From $1,000 it must also show the buyer&apos;s identity or ABN.{" "}
          <CitedSentence
            id="ato-tax-invoices-when"
            sentence="{source} adds that if a customer asks for one it must be provided within 28 days, unless the sale was $82.50 or less including GST."
          />
        </p>
        <p className={p}>
          To make one,{" "}
          <Link href="/templates/invoice" className={link}>
            open the invoice template
          </Link>
          , rename the heading to TAX INVOICE and add your ABN.
        </p>
      </Country>

      <Country id="new-zealand" name="New Zealand">
        <p className={p}>
          In the past this had to be a single document, such as a tax invoice.
          The rules now ask for &quot;taxable supply information&quot; instead.{" "}
          <CitedSentence
            id="ird-taxable-supply-information"
            sentence="{source} from Inland Revenue sets three levels:"
          />
        </p>
        <ul className={ul}>
          <li><strong className="font-semibold text-slate-800">$200 or less:</strong> the seller&apos;s name or trade name, the date, a description, and the amount</li>
          <li><strong className="font-semibold text-slate-800">Over $200 to $1,000:</strong> also the seller&apos;s GST number, and either the amounts excluding GST, the GST and including GST, or the GST-inclusive amount with a statement that GST is included</li>
          <li><strong className="font-semibold text-slate-800">Over $1,000:</strong> also the buyer&apos;s name and one identifier, such as an address, phone number, email or NZBN, when the buyer is GST-registered</li>
        </ul>
        <p className={p}>
          For supplies over $200, a GST-registered buyer who asks must get it
          within 28 days.
        </p>
      </Country>

      <Country id="singapore" name="Singapore">
        <p className={p}>
          <CitedSentence
            id="iras-invoicing-customers"
            sentence="Singapore uses three documents, and {source} from IRAS says which one to give:"
          />
        </p>
        <ul className={ul}>
          <li><strong className="font-semibold text-slate-800">Receipt</strong>, for customers who are not GST-registered: serially printed, with the date, the supplier&apos;s name and GST registration number, the total including GST, and a statement that the price includes GST</li>
          <li><strong className="font-semibold text-slate-800">Simplified tax invoice</strong>, for up to $1,000 including GST: the receipt&apos;s details plus the supplier&apos;s address, an invoice number and a description of what was supplied</li>
          <li><strong className="font-semibold text-slate-800">Tax invoice</strong>, for GST-registered customers within 30 days of the supply: the words &quot;Tax Invoice&quot;, the customer&apos;s name and address, the GST rate, and the totals excluding GST, the GST, and including GST</li>
        </ul>
        <p className={p}>
          A business that issues receipts must keep a duplicate of each one.
        </p>
      </Country>

      <Country id="india" name="India">
        <p className={p}>
          <CitedSentence
            id="cbic-gst-tax-invoice"
            sentence="Under GST, {source} from CBIC lists what a tax invoice must contain:"
          />
        </p>
        <ul className={ul}>
          <li>The supplier&apos;s GSTIN</li>
          <li>A serial number of up to sixteen characters, unique for the financial year, and the date</li>
          <li>The recipient&apos;s details</li>
          <li>The HSN code, a description and the quantity</li>
          <li>The taxable value, and the rate and amount of each tax</li>
          <li>The place of supply, with the state for inter-state supplies</li>
          <li>Whether tax is payable on reverse charge</li>
          <li>The supplier&apos;s signature</li>
        </ul>
        <p className={p}>
          A composition dealer, or a supplier of only exempt goods or services,
          issues a bill of supply instead of a tax invoice.
        </p>
      </Country>

      <Country id="south-africa" name="South Africa">
        <p className={p}>
          <CitedSentence
            id="sars-tax-invoices"
            sentence="According to {source} from SARS, a tax invoice is due within 21 days of the supply. Above R5,000 it must be a full tax invoice; at R5,000 or less the seller may issue an abridged one; and at R50 or less none is needed, though a till slip showing the VAT charged is still required to support the buyer's claim."
          />{" "}
          A full tax invoice shows:
        </p>
        <ul className={ul}>
          <li>The words &quot;Tax Invoice&quot;, &quot;VAT Invoice&quot; or &quot;Invoice&quot;</li>
          <li>The supplier&apos;s name, address and VAT registration number</li>
          <li>The recipient&apos;s name and address, and VAT number if the recipient is a vendor</li>
          <li>A serial number and the date of issue</li>
          <li>A description of the goods or services, noting second-hand goods</li>
          <li>The quantity or volume</li>
          <li>The value of the supply, the tax charged, and the total</li>
        </ul>
      </Country>

      <section className="mt-12" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className={h2}>
          Common questions
        </h2>
        <dl className="mt-6 space-y-6">
          {FAQS.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-slate-900">{f.q}</dt>
              <dd className="mt-2 leading-relaxed text-slate-600">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <SourceList
        ids={PAGE_SOURCES}
        note="Each rule on this page comes from one of these documents, read on the publisher's own site. Rules change, so check the source before you rely on one."
      />

      <p className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-600">
        This page summarises published rules and links every one of them. It is
        not legal or tax advice, and a few countries have special cases, such as
        second-hand goods or exports, that it does not cover. Our{" "}
        <Link href="/editorial-policy" className={link}>
          editorial policy
        </Link>{" "}
        sets out how these pages are written and checked.
      </p>

      <Reviewed date={GUIDES_BY_COUNTRY_UPDATED} />

      <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-8">
        <h2 className="text-xl font-bold text-slate-900">Issuing receipts for your business?</h2>
        <p className="mt-3 leading-relaxed text-slate-600">
          Add your business name, tax number, what you sold, the tax and how it
          was paid, then download it as a PDF to send or print.
        </p>
        <Link
          href="/create"
          className="mt-6 inline-block rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Open the receipt builder
        </Link>
      </section>
    </div>
  );
}
