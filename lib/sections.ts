import type {
  FontFamily,
  FontScale,
  ItemColumns,
  ItemStyle,
  LayoutVariant,
  LetterSpacingPreset,
  LineItem,
  LineSpacing,
  PaperFinish,
  ReceiptData,
  ReceiptProfile,
  ReceiptRow,
  RuleStyle,
  TaxLine,
  TextWeight,
} from "./types";
import { addDaysISO, formatDisplayDate, itemGross, resolveItems, taxLineAmounts, todayISO, nowHHMM, randomReceiptNumber, uid } from "./format";

// ---------------------------------------------------------------------------
// Section-based document model. A receipt is an ordered list of sections the
// user can add / remove / reorder / restyle. The flat ReceiptData model still
// powers the static brand/template previews; `docFromReceiptData` bridges the
// two so every template loads as editable sections.
// ---------------------------------------------------------------------------

export type SectionAlign = "left" | "center" | "right";

export type SectionType =
  | "header"
  | "datetime"
  | "twocol"
  | "items"
  | "payment"
  | "message"
  | "footer"
  | "barcode"
  | "qr"
  | "image"
  | "signature"
  | "spacer";

export interface BaseSection {
  id: string;
  type: SectionType;
  align?: SectionAlign;
  divider?: RuleStyle; // "none" = no divider at bottom
}

export interface HeaderSection extends BaseSection {
  type: "header";
  logoDataUrl?: string;
  logoText?: string;
  title?: string; // small label above the name, e.g. "TRIP RECEIPT"
  storeName: string;
  address: string; // newline-separated
  phone?: string;
  website?: string;
  // Business identifiers (all optional).
  taxId?: string; // Tax ID / VAT / GST number
  branch?: string; // branch / store number
  cashier?: string;
  registerId?: string;
}
export interface DateTimeSection extends BaseSection {
  type: "datetime";
  date: string;
  time: string;
  receiptNumber?: string;
  // Optional reference identifiers.
  timezone?: string; // e.g. "EST", "UTC+1"
  orderId?: string;
  transactionId?: string;
  invoiceId?: string;
  invoiceLabel?: string; // printed before invoiceId; defaults to "Invoice"
  customerId?: string;
  dateOrder?: "dmy"; // day-first display; the stored date stays ISO
}
export interface TwoColSection extends BaseSection {
  type: "twocol";
  title?: string;
  rows: ReceiptRow[];
  flow?: boolean;
}
export interface ItemsSection extends BaseSection {
  type: "items";
  items: LineItem[];
  itemStyle?: ItemStyle;
  itemHeader?: { left: string; right: string };
  columns?: ItemColumns; // custom table column names
  taxLabel: string;
  taxRate: number;
  taxLines?: TaxLine[]; // multiple tax lines; overrides taxLabel/taxRate when present
  discount: number;
  discountPercent?: boolean; // treat `discount` as a % of subtotal
  serviceFee?: number;
  serviceFeePercent?: boolean; // treat `serviceFee` as a % of the taxable amount
  deliveryFee?: number;
  tip: number;
  rounding?: number; // signed cash-rounding adjustment (e.g. -0.02)
  amountPaid?: number; // amount paid → drives the "Change" line
  grandTotalLabel?: string;
  totalsDivider?: RuleStyle;
  showItemsSold?: boolean; // "Items sold: N" line (grocery / warehouse)
  skuFirst?: boolean; // print each item's SKU/UPC before its name, as tills do
  hideSubtotal?: boolean; // fuel slips and Kroger print no subtotal
  taxIncluded?: boolean; // prices include the tax (VAT/GST): the lines show it, the total doesn't add it
  subtotalNet?: boolean; // Subtotal printed after item discounts, with no separate discounts line
  hideTaxFlags?: boolean; // tax flags route items to rates without printing
  tipSuggestions?: number[]; // "15%  $8.40" lines after the total
  tipOnTotal?: boolean; // tips suggested on the total incl. tax, not the pre-tax amount
  unitDecimals?: 3; // unit prices to 3 decimals ($2.799); line totals stay in cents
  showSavings?: boolean; // "You saved $x" after the total, from item + order discounts
}
export type PaymentMethodKind = "Cash" | "Card" | "Mobile" | "Gift Card";
export interface PaymentSplit {
  method: string;
  amount: number;
}
export interface PaymentSection extends BaseSection {
  type: "payment";
  method: PaymentMethodKind;
  cardType?: string; // Credit / Debit / Mobile …
  cardLastFour?: string;
  authCode?: string;
  entryMode?: "Chip" | "Tap" | "Swipe" | "Manual"; // card entry method
  amountTendered?: number;
  showCardAuth?: boolean;
  inline?: boolean;
  splits?: PaymentSplit[]; // split payment across methods
  methodName?: string; // the tender as printed when it is not Cash/Card: "Wire transfer", "GrabPay", "DEBIT TEND"
  extraRows?: ReceiptRow[]; // the terminal's own lines: APPROVAL #, AID, TC, "DEBIT TEND"
}
export interface MessageSection extends BaseSection {
  type: "message";
  text: string;
  size?: "normal" | "large"; // large = the big "ORDER 47" of a counter ticket
}
export interface FooterSection extends BaseSection {
  type: "footer";
  returnPolicy?: string;
  warranty?: string;
  loyaltyPoints?: string; // e.g. "You earned 120 points · Balance: 2,430"
  surveyUrl?: string; // survey / feedback link
}
export interface BarcodeSection extends BaseSection {
  type: "barcode";
  value: string;
  customValue?: boolean; // typed by hand, so it stops following the receipt number
  showText?: boolean;
}
export interface QrSection extends BaseSection {
  type: "qr";
  value: string;
}
export interface ImageSection extends BaseSection {
  type: "image";
  src: string; // data URL
  widthPct?: number;
}
export interface SignatureSection extends BaseSection {
  type: "signature";
  label: string;
}
export interface SpacerSection extends BaseSection {
  type: "spacer";
  size?: number; // px
}

export type Section =
  | HeaderSection
  | DateTimeSection
  | TwoColSection
  | ItemsSection
  | PaymentSection
  | MessageSection
  | FooterSection
  | BarcodeSection
  | QrSection
  | ImageSection
  | SignatureSection
  | SpacerSection;

export interface DocSettings {
  font: FontFamily;
  widthPx: number;
  accent: string;
  currency: string;
  style?: "paper" | "card"; // card = rounded chrome + accent bar (digital brands)
  // Typography & layout controls (all optional → existing docs fall back to the
  // sensible defaults applied in ReceiptDocPaper).
  fontScale?: FontScale; // small / normal / large
  lineSpacing?: LineSpacing; // compact / normal / airy
  letterSpacing?: LetterSpacingPreset; // tight / normal / wide
  weight?: TextWeight; // base text weight
  paper?: PaperFinish; // thermal / clean / invoice / email
  // Spacing controls (px). Optional → sensible defaults applied in the renderer.
  contentPadding?: number; // inner padding of the receipt (default 24)
  sectionGap?: number; // extra vertical gap between sections (default 0)
  itemGap?: number; // vertical gap between line items (default 4)
  /** The receipt's own wording for the fixed lines — see RECEIPT_LABELS. */
  labels?: ReceiptLabels;
  /** How amounts print, e.g. "de-DE" for 1,99 € (default en-US). */
  numberLocale?: string;
  /** Print the rate after each tax label, "Tax (9.5%)". Default true. */
  showTaxRate?: boolean;
}

/**
 * Every word the renderer prints on its own, with its default.
 *
 * These were hard-coded, so no receipt could say "SUBTOTAL", "CHANGE DUE",
 * "APPROVAL #" or "Debit Tend" the way the real one does — and anyone matching
 * a specific receipt hit a line they could not change. Each one is now the
 * user's to rename in the builder's "Receipt wording" panel.
 */
export const RECEIPT_LABELS = {
  subtotal: "Subtotal",
  itemDiscounts: "Item discounts",
  discount: "Discount",
  serviceFee: "Service fee",
  deliveryFee: "Delivery fee",
  tip: "Tip",
  rounding: "Rounding",
  amountPaid: "Amount paid",
  change: "Change",
  itemsSold: "Items sold:",
  paymentMethod: "Payment Method",
  amountTendered: "Amount Tendered",
  splitPayment: "Split payment",
  cardNumber: "Card number",
  cardType: "Card type",
  cardEntry: "Card entry",
  reference: "Reference #",
  status: "Status",
  approved: "APPROVED",
  feedback: "We value your feedback:",
  tipSuggestions: "Suggested gratuity",
  itemDiscount: "item discount",
  savings: "You saved",
} as const;
export type ReceiptLabelKey = keyof typeof RECEIPT_LABELS;
export type ReceiptLabels = Partial<Record<ReceiptLabelKey, string>>;

/** The receipt's wording for one fixed line, falling back to the default. */
export function receiptLabel(labels: ReceiptLabels | undefined, key: ReceiptLabelKey): string {
  return labels?.[key] || RECEIPT_LABELS[key];
}

/** Spacing defaults, in px — single source of truth for renderer + builder. */
export const SPACING_DEFAULTS = { contentPadding: 24, sectionGap: 0, itemGap: 4 } as const;

/** Named paper-width presets surfaced as quick buttons in the builder. */
export const WIDTH_PRESETS: { id: string; label: string; px: number }[] = [
  { id: "58mm", label: "58mm", px: 219 },
  { id: "80mm", label: "80mm", px: 302 },
  { id: "email", label: "Email", px: 420 },
  { id: "a4", label: "A4", px: 794 },
];

export interface ReceiptDoc {
  /**
   * Stable identifier for this working receipt, used for download-quota
   * accounting (historically: free accounts got a fixed number of watermark-free receipts,
   * counted per unique id). Assigned lazily by the builder; persisted through
   * autosave and saved-receipt data so re-downloads reuse the same credit.
   */
  id?: string;
  /**
   * How this receipt was started. Rides along on download and paywall events so
   * "do AI receipts get paid for" is a query rather than a reconstruction —
   * and survives autosave, because a draft restored tomorrow is still the AI
   * receipt it was today. Absent on drafts saved before it existed.
   */
  origin?: "ai" | "template" | "blank" | "preset";
  settings: DocSettings;
  sections: Section[];
}

/** Generate a stable receipt id (used for download-quota accounting). */
export function newDocId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `r_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

export const SECTION_LABEL: Record<SectionType, string> = {
  header: "Header",
  datetime: "Date & Time",
  twocol: "Two-column info",
  items: "Items list",
  payment: "Payment & totals",
  message: "Custom message",
  footer: "Footer & policies",
  barcode: "Barcode",
  qr: "QR code",
  image: "Image",
  signature: "Signature",
  spacer: "Spacer",
};

// Effective divider per layout variant, mirrored from VARIANT_STYLES in
// ReceiptPaper so a converted template keeps its intended look.
const VARIANT_RULE: Record<LayoutVariant, RuleStyle> = {
  classic: "dashed",
  modern: "solid",
  pos: "solid",
  euro: "double",
  compact: "dotted",
  elegant: "none",
};

// Seed-picked font pools per variant, staying in-family (mono variants keep a
// thermal look, modern stays sans, elegant stays serif). Index 0 of each pool
// is the variant's historical font, so docs without a layoutSeed (blank/AI
// builder flows, seed 0) render exactly as before.
const VARIANT_FONT_POOL: Record<LayoutVariant, FontFamily[]> = {
  classic: ["mono", "courier", "roboto-mono", "inconsolata", "anonymous-pro", "cutive-mono", "space-mono"],
  modern: ["sans", "inter", "roboto", "work-sans", "lato", "mulish", "open-sans"],
  pos: ["mono", "share-tech-mono", "fira-mono", "ubuntu-mono", "dm-mono", "oxygen-mono", "vt323"],
  euro: ["mono", "ibm-plex-mono", "space-mono", "noto-sans-mono", "source-code-pro", "courier", "roboto-mono"],
  compact: ["mono", "inconsolata", "source-code-pro", "dm-mono", "noto-sans-mono", "oxygen-mono", "fira-mono"],
  elegant: ["serif", "playfair", "montserrat", "playfair", "serif", "montserrat", "playfair"],
};
// Service (card-style) receipts read like app/email receipts → sans family.
const SERVICE_FONT_POOL: FontFamily[] = [
  "sans", "inter", "roboto", "open-sans", "lato", "montserrat", "work-sans", "noto-sans",
];

// Paper width per profile (px), seed-picked. Narrow thermal for coffee/fuel,
// mid for grocery/retail, wide email/invoice widths for service receipts.
// `retail` index 0 stays 380 so seedless docs keep the historical width.
const WIDTH_POOL: Partial<Record<ReceiptProfile, number[]>> = {
  coffee: [302, 280, 219, 302],
  restaurant: [302, 280, 302, 219],
  fuel: [280, 302, 260, 280],
  grocery: [340, 302, 320, 360],
  warehouse: [360, 340, 380, 340],
  pharmacy: [320, 302, 340, 302],
  retail: [380, 340, 302, 360],
  electronics: [340, 380, 302, 360],
  fashion: [340, 302, 380, 320],
  beauty: [320, 302, 340, 280],
  home: [340, 360, 302, 380],
  pet: [320, 340, 302, 360],
  auto: [340, 320, 360, 302],
  sporting: [340, 360, 320, 380],
  ride: [400, 380, 420, 400],
  delivery: [400, 420, 380, 400],
  digital: [420, 400, 440, 420],
  travel: [420, 440, 400, 420],
  airline: [440, 420, 460, 440],
  hotel: [420, 440, 400, 460],
  rental: [420, 400, 440, 420],
};

const RECEIPT_TITLE: Record<ReceiptProfile, string> = {
  airline: "E-TICKET RECEIPT",
  auto: "AUTO PARTS RECEIPT",
  beauty: "BEAUTY RECEIPT",
  coffee: "CAFE ORDER",
  delivery: "DELIVERY RECEIPT",
  digital: "DIGITAL INVOICE",
  electronics: "SALES RECEIPT",
  fashion: "STORE RECEIPT",
  fuel: "FUEL RECEIPT",
  grocery: "GROCERY RECEIPT",
  home: "HOME & GARDEN RECEIPT",
  hotel: "GUEST FOLIO",
  pet: "PET STORE RECEIPT",
  pharmacy: "PHARMACY RECEIPT",
  rental: "RENTAL AGREEMENT",
  restaurant: "ORDER RECEIPT",
  retail: "SALES RECEIPT",
  ride: "TRIP RECEIPT",
  sporting: "SPORTING GOODS RECEIPT",
  travel: "BOOKING RECEIPT",
  warehouse: "MEMBER RECEIPT",
};

const SERVICE_PROFILES: ReceiptProfile[] = [
  "ride",
  "delivery",
  "digital",
  "travel",
  "airline",
  "hotel",
  "rental",
];

/** Build a fresh, generic receipt document for "start from scratch". */
export function blankDoc(): ReceiptDoc {
  return buildBlank(todayISO(), nowHHMM(), randomReceiptNumber());
}

/**
 * Deterministic seed for the builder's very first render (SSR + hydration).
 * The date, time and random receipt numbers are the only non-deterministic
 * parts of a blank doc, so they start empty here — that guarantees the server
 * and client render identical HTML and avoids the React hydration mismatch
 * (#418) the audit flagged. SectionBuilder swaps in a real blankDoc() on mount
 * to fill these in on the client.
 */
export function blankDocSeed(): ReceiptDoc {
  return buildBlank("", "", "");
}

function buildBlank(
  date: string,
  time: string,
  receiptNumber: string
): ReceiptDoc {
  const d: RuleStyle = "dashed";
  return {
    settings: { font: "mono", widthPx: 380, accent: "#4f46e5", currency: "USD" },
    sections: [
      {
        id: uid(),
        type: "header",
        align: "center",
        divider: d,
        storeName: "The Generic Store",
        address: "123 Commerce Blvd\nCityville, ST 12345",
        phone: "(555) 123-4567",
        website: "www.genericstore.com",
      },
      { id: uid(), type: "datetime", align: "left", divider: d, date, time, receiptNumber },
      {
        id: uid(),
        type: "items",
        divider: d,
        items: [
          { id: uid(), name: "Widget A", quantity: 2, price: 19.99 },
          { id: uid(), name: "Gadget B", quantity: 1, price: 49.5 },
          { id: uid(), name: "Service Fee", quantity: 1, price: 5 },
        ],
        itemStyle: "table",
        taxLabel: "Sales Tax",
        taxRate: 8.5,
        discount: 0,
        tip: 0,
        totalsDivider: d,
      },
      { id: uid(), type: "payment", divider: d, method: "Card", cardType: "Credit", cardLastFour: "1234", showCardAuth: true },
      { id: uid(), type: "message", align: "center", text: "Thank you for your business!" },
      { id: uid(), type: "barcode", align: "center", value: receiptNumber, showText: true },
    ],
  };
}

export const PRESETS = [
  { id: "blank", label: "Blank" },
  { id: "retail", label: "🛍️ Retail" },
  { id: "restaurant", label: "🍽️ Restaurant" },
  { id: "gas", label: "⛽ Gas" },
  { id: "hotel", label: "🏨 Hotel" },
  { id: "taxi", label: "🚕 Taxi / rideshare" },
  { id: "rent", label: "🏠 Rent" },
  { id: "donation", label: "❤️ Donation" },
  { id: "service", label: "🔧 Service" },
  { id: "invoice", label: "🧾 Paid invoice" },
] as const;
export type PresetId = (typeof PRESETS)[number]["id"];

/** The receipt number printed on the receipt, if it has a date & time section with one. */
export function receiptNumberOf(sections: Section[]): string | undefined {
  for (const s of sections) {
    if (s.type === "datetime" && s.receiptNumber !== undefined) return s.receiptNumber;
  }
  return undefined;
}

/** Barcodes carry the receipt number, unless their value was typed by hand. */
export function syncBarcodes(sections: Section[]): Section[] {
  const value = receiptNumberOf(sections);
  if (value === undefined) return sections;
  return sections.map((s) => (s.type === "barcode" && !s.customValue ? { ...s, value } : s));
}

/** Generic, non-brand starting layouts for the builder. */
export function presetDoc(id: PresetId): ReceiptDoc {
  const base: DocSettings = {
    font: "mono",
    widthPx: 380,
    accent: "#4f46e5",
    currency: "USD",
    style: "paper",
  };
  const dash: RuleStyle = "dashed";

  if (id === "blank") return blankDoc();

  if (id === "service") {
    return {
      settings: { ...base, font: "sans" },
      sections: [
        { id: uid(), type: "header", align: "left", divider: "solid", title: "INVOICE", storeName: "Your Business", address: "123 Main St\nCity, ST 00000", phone: "(555) 000-0000", website: "" },
        { id: uid(), type: "twocol", divider: "solid", rows: [{ label: "Bill to", value: "Client name" }, { label: "Invoice #", value: randomReceiptNumber() }, { label: "Date", value: todayISO() }] },
        {
          id: uid(),
          type: "items",
          divider: "solid",
          items: [
            { id: uid(), name: "Consulting (hrs)", quantity: 4, price: 75 },
            { id: uid(), name: "Materials", quantity: 1, price: 50 },
          ],
          itemStyle: "table",
          columns: { item: "Description", qty: "Hrs/Qty", price: "Rate", total: "Amount" },
          taxLabel: "Tax",
          taxRate: 0,
          discount: 0,
          discountPercent: true,
          tip: 0,
          totalsDivider: "solid",
        },
        { id: uid(), type: "payment", divider: "solid", method: "Card", cardType: "Credit", cardLastFour: "" },
        { id: uid(), type: "signature", align: "center", divider: "none", label: "Authorized signature" },
        { id: uid(), type: "message", align: "center", text: "Payment due within 30 days. Thank you!" },
      ],
    };
  }

  if (id === "retail") {
    const receiptNumber = randomReceiptNumber();
    return {
      settings: base,
      sections: [
        { id: uid(), type: "header", align: "center", divider: dash, storeName: "Your Store", address: "123 Market St\nCity, ST 00000", phone: "(555) 123-4567" },
        { id: uid(), type: "datetime", align: "left", divider: dash, date: todayISO(), time: nowHHMM(), receiptNumber },
        { id: uid(), type: "twocol", divider: "none", flow: true, rows: [{ label: "Store #", value: "1042" }, { label: "Reg", value: "3" }, { label: "Cashier", value: "Alex" }] },
        {
          id: uid(),
          type: "items",
          divider: dash,
          items: [
            { id: uid(), name: "Item A", quantity: 1, price: 12.99 },
            { id: uid(), name: "Item B", quantity: 2, price: 4.5 },
          ],
          itemStyle: "table",
          taxLabel: "Sales Tax",
          taxRate: 8.25,
          discount: 0,
          discountPercent: true,
          tip: 0,
          totalsDivider: dash,
        },
        { id: uid(), type: "payment", divider: dash, method: "Card", cardType: "Credit", cardLastFour: "4821", showCardAuth: true },
        { id: uid(), type: "message", align: "center", divider: "none", text: "Thank you for shopping with us!" },
        { id: uid(), type: "barcode", align: "center", divider: "none", value: receiptNumber, showText: true },
      ],
    };
  }

  if (id === "restaurant") {
    return {
      settings: base,
      sections: [
        { id: uid(), type: "header", align: "center", divider: dash, storeName: "The Bistro", address: "88 Dining Ave\nCity, ST 00000", phone: "(555) 222-7788" },
        { id: uid(), type: "datetime", align: "left", divider: dash, date: todayISO(), time: nowHHMM(), receiptNumber: randomReceiptNumber() },
        { id: uid(), type: "twocol", divider: dash, flow: true, rows: [{ label: "Table", value: "12" }, { label: "Server", value: "Jamie" }, { label: "Guests", value: "2" }] },
        {
          id: uid(),
          type: "items",
          divider: dash,
          items: [
            { id: uid(), name: "Grilled Salmon", quantity: 1, price: 24.0 },
            { id: uid(), name: "Pasta Primavera", quantity: 1, price: 18.5 },
            { id: uid(), name: "Service Fee (18%)", quantity: 1, price: 7.65 },
          ],
          itemStyle: "stacked",
          taxLabel: "Sales Tax",
          taxRate: 7,
          discount: 0,
          tip: 8,
          grandTotalLabel: "TOTAL",
          totalsDivider: dash,
        },
        { id: uid(), type: "payment", divider: dash, method: "Card", cardType: "Credit", cardLastFour: "1199" },
        { id: uid(), type: "message", align: "center", divider: "none", text: "Thanks for dining with us!" },
      ],
    };
  }

  if (id === "gas") {
    return {
      settings: base,
      sections: [
        { id: uid(), type: "header", align: "center", divider: dash, title: "FUEL RECEIPT", storeName: "Fuel Station", address: "500 Highway Rd\nCity, ST 00000", phone: "" },
        { id: uid(), type: "datetime", align: "left", divider: dash, date: todayISO(), time: nowHHMM(), receiptNumber: randomReceiptNumber() },
        { id: uid(), type: "twocol", divider: dash, rows: [{ label: "Pump", value: "04" }, { label: "Grade", value: "Unleaded" }, { label: "Price/gal", value: "$3.499" }] },
        {
          id: uid(),
          type: "items",
          divider: dash,
          items: [{ id: uid(), name: "Unleaded (gal)", quantity: 10.2, price: 3.499 }],
          itemStyle: "lined",
          itemHeader: { left: "Fuel", right: "Amount" },
          taxLabel: "Tax",
          taxRate: 0,
          discount: 0,
          tip: 0,
          grandTotalLabel: "TOTAL",
          totalsDivider: dash,
        },
        { id: uid(), type: "payment", divider: dash, method: "Card", cardType: "Credit", cardLastFour: "7745" },
        { id: uid(), type: "message", align: "center", divider: "none", text: "Thank you — drive safely!" },
      ],
    };
  }

  if (id === "hotel") {
    return {
      settings: base,
      sections: [
        { id: uid(), type: "header", align: "left", divider: "solid", title: "GUEST FOLIO", storeName: "Grand Hotel", address: "1 Park Plaza\nCity, ST 00000", phone: "(555) 900-1000" },
        { id: uid(), type: "twocol", divider: "solid", rows: [{ label: "Guest", value: "J. Doe" }, { label: "Room", value: "412" }, { label: "Check-in", value: todayISO() }, { label: "Check-out", value: todayISO() }, { label: "Nights", value: "2" }] },
        {
          id: uid(),
          type: "items",
          divider: "solid",
          items: [
            { id: uid(), name: "Room charge (per night)", quantity: 2, price: 149.0 },
            { id: uid(), name: "Resort fee", quantity: 2, price: 25.0 },
          ],
          itemStyle: "table",
          columns: { item: "Description", qty: "Qty", price: "Rate", total: "Amount" },
          taxLabel: "Occupancy Tax",
          taxRate: 12,
          discount: 0,
          tip: 0,
          grandTotalLabel: "Balance due",
          totalsDivider: "solid",
        },
        { id: uid(), type: "twocol", divider: "solid", rows: [{ label: "Deposit on file", value: "$100.00" }] },
        { id: uid(), type: "payment", divider: "solid", method: "Card", cardType: "Credit", cardLastFour: "3321" },
        { id: uid(), type: "message", align: "center", divider: "none", text: "Thank you for staying with us." },
      ],
    };
  }

  if (id === "taxi") {
    return {
      settings: { ...base, style: "card", accent: "#111827" },
      sections: [
        { id: uid(), type: "header", align: "center", divider: "solid", title: "TRIP RECEIPT", storeName: "City Rides", address: "", phone: "" },
        { id: uid(), type: "datetime", align: "left", divider: "solid", date: todayISO(), time: nowHHMM(), receiptNumber: randomReceiptNumber() },
        { id: uid(), type: "twocol", divider: "solid", rows: [{ label: "Distance", value: "6.4 mi" }, { label: "Duration", value: "18 min" }, { label: "Driver", value: "Sam" }] },
        {
          id: uid(),
          type: "items",
          divider: "solid",
          items: [
            { id: uid(), name: "Base fare", quantity: 1, price: 2.5 },
            { id: uid(), name: "Distance charge", quantity: 1, price: 8.96 },
            { id: uid(), name: "Time charge", quantity: 1, price: 3.6 },
          ],
          itemStyle: "lined",
          taxLabel: "Tax",
          taxRate: 0,
          discount: 0,
          tip: 3,
          grandTotalLabel: "Total charged",
          totalsDivider: "solid",
        },
        { id: uid(), type: "payment", divider: "solid", method: "Card", cardType: "Credit", cardLastFour: "0042", inline: true },
        { id: uid(), type: "message", align: "center", divider: "none", text: "Thanks for riding with City Rides!" },
      ],
    };
  }

  if (id === "rent") {
    return {
      settings: { ...base, font: "sans" },
      sections: [
        { id: uid(), type: "header", align: "left", divider: "solid", title: "RENT RECEIPT", storeName: "Property Management", address: "", phone: "" },
        { id: uid(), type: "datetime", align: "left", divider: "solid", date: todayISO(), time: nowHHMM(), receiptNumber: randomReceiptNumber() },
        { id: uid(), type: "twocol", divider: "solid", rows: [{ label: "Tenant", value: "Tenant name" }, { label: "Property", value: "123 Rental St, Unit 4" }, { label: "Rental period", value: "Jun 1 – Jun 30" }, { label: "Paid by", value: "Bank transfer" }] },
        {
          id: uid(),
          type: "items",
          divider: "solid",
          items: [{ id: uid(), name: "Monthly rent", quantity: 1, price: 1450.0 }],
          itemStyle: "lined",
          taxLabel: "Tax",
          taxRate: 0,
          discount: 0,
          tip: 0,
          grandTotalLabel: "Amount paid",
          totalsDivider: "solid",
        },
        { id: uid(), type: "signature", align: "left", divider: "none", label: "Received by" },
        { id: uid(), type: "message", align: "left", divider: "none", text: "Rent received with thanks. Keep this receipt for your records." },
      ],
    };
  }

  if (id === "invoice") {
    return {
      settings: { ...base, font: "sans", style: "card" },
      sections: [
        { id: uid(), type: "header", align: "left", divider: "solid", title: "INVOICE · PAID", storeName: "Your Business", address: "123 Main St\nCity, ST 00000", phone: "(555) 000-0000", website: "you@business.com" },
        { id: uid(), type: "twocol", divider: "solid", rows: [{ label: "Bill to", value: "Client name" }, { label: "Invoice #", value: randomReceiptNumber() }, { label: "Date", value: todayISO() }, { label: "Status", value: "PAID" }] },
        {
          id: uid(),
          type: "items",
          divider: "solid",
          items: [
            { id: uid(), name: "Professional services", quantity: 10, price: 85 },
            { id: uid(), name: "Materials", quantity: 1, price: 120 },
          ],
          itemStyle: "table",
          columns: { item: "Description", qty: "Qty", price: "Rate", total: "Amount" },
          taxLabel: "Tax",
          taxRate: 0,
          discount: 0,
          discountPercent: true,
          tip: 0,
          grandTotalLabel: "Amount paid",
          totalsDivider: "solid",
        },
        { id: uid(), type: "payment", divider: "solid", method: "Card", cardType: "Credit", cardLastFour: "" },
        { id: uid(), type: "message", align: "center", divider: "none", text: "Paid in full — thank you for your business!" },
      ],
    };
  }

  // donation (also the fallback for any unhandled id)
  return {
    settings: { ...base, font: "serif" },
    sections: [
      { id: uid(), type: "header", align: "center", divider: dash, title: "DONATION RECEIPT", storeName: "Charity Name", address: "Tax ID: 00-0000000", phone: "" },
      { id: uid(), type: "datetime", align: "left", divider: dash, date: todayISO(), time: nowHHMM(), receiptNumber: randomReceiptNumber() },
      { id: uid(), type: "twocol", divider: dash, rows: [{ label: "Donor", value: "Donor name" }, { label: "Method", value: "Credit card" }] },
      {
        id: uid(),
        type: "items",
        divider: dash,
        items: [{ id: uid(), name: "Charitable donation", quantity: 1, price: 100 }],
        itemStyle: "lined",
        taxLabel: "Tax",
        taxRate: 0,
        discount: 0,
        tip: 0,
        grandTotalLabel: "Total donated",
        totalsDivider: "none",
      },
      { id: uid(), type: "message", align: "center", text: "No goods or services were provided in exchange for this contribution. This receipt may be used for tax purposes." },
    ],
  };
}

/**
 * Template rows may hold "{{date+30}}": a date that many days after the
 * receipt's own, so a sample invoice shows a real due date rather than
 * "30 days from invoice date".
 */
function resolveRowValue(value: string, data: ReceiptData): string {
  // Anywhere in the text: {{date}} the receipt date, {{date+14}} a return-by
  // date, {{date-3}} a date of service, {{time}} the receipt time — so
  // "Printed: {{date}} {{time}}" and "{{date}} – {{date+30}}" stay true when
  // the receipt's date is edited.
  return value
    .replace(/\{\{date([+-]\d+)?\}\}/g, (_, n) => formatDisplayDate(addDaysISO(data.date, Number(n ?? 0)), data.dateOrder))
    .replace(/\{\{time\}\}/g, data.time);
}

/**
 * Convert a flat (template) ReceiptData into an editable section document.
 * Reuses the override fields already present on brand templates.
 */
export function docFromReceiptData(data: ReceiptData): ReceiptDoc {
  const variant: LayoutVariant = data.layoutVariant ?? "classic";
  const rule: RuleStyle = data.ruleStyle ?? VARIANT_RULE[variant];
  const profile: ReceiptProfile = data.receiptProfile ?? "retail";
  const isService = SERVICE_PROFILES.includes(profile);
  const isTicket = profile === "restaurant" || profile === "coffee";
  const seed = data.layoutSeed ?? 0;
  const headerAlign: SectionAlign = isService ? "left" : data.headerAlign ?? "center";
  const minimal = data.dividers === "minimal";
  const d = (on: boolean): RuleStyle => (minimal || !on ? "none" : rule);

  const sections: Section[] = [];

  sections.push({
    id: uid(),
    type: "header",
    align: headerAlign,
    divider: d(true),
    logoDataUrl: data.logoText ? undefined : data.logoDataUrl || undefined,
    logoText: data.logoText,
    title: data.greeting || data.hideTitle ? undefined : RECEIPT_TITLE[profile],
    storeName: data.businessName,
    address: [data.addressLine1, data.addressLine2].filter(Boolean).join("\n"),
    phone: data.phone || undefined,
    website: data.website || undefined,
  });

  if (data.greeting) {
    sections.push({ id: uid(), type: "message", align: headerAlign, divider: "none", text: data.greeting });
  }

  sections.push({
    id: uid(),
    type: "datetime",
    align: "left",
    divider: d(true),
    date: data.date,
    time: data.time,
    // An invoice is a bill: labelling its number "Receipt #" says it was paid.
    receiptNumber: data.invoice ? undefined : data.receiptNumber,
    invoiceId: data.invoice ? data.receiptNumber : undefined,
    invoiceLabel: data.invoice ? data.numberLabel : undefined,
    dateOrder: data.dateOrder,
  });

  // Profile-specific detail blocks (mirrors ReceiptPaper's fuel/pharmacy/etc).
  if (!isService) {
    const storeNumber = 100 + (seed % 8900);
    const reg = 1 + (seed % 12);
    // A brand that lays out its own pump block (Shell's PUMP# / GALLONS /
    // PRICE/GAL) would otherwise print it twice, once with "Grade: Unleaded".
    const ownPumpBlock = (data.sections ?? []).some((s) => s.rows.some((r) => /pump/i.test(r.label ?? "")));
    if (profile === "fuel") {
      if (!ownPumpBlock) sections.push({
        id: uid(),
        type: "twocol",
        divider: "none",
        rows: [
          { label: "Pump", value: data.register?.replace(/[^0-9]/g, "") || "04" },
          { label: "Grade", value: data.fuelGrade || "Unleaded" },
          { label: "Auth", value: data.receiptNumber.slice(-4) },
        ],
      });
      // otherwise its own block follows with the other sections
    } else if (profile === "pharmacy") {
      sections.push({
        id: uid(),
        type: "twocol",
        divider: "none",
        rows: [
          { label: "RX #", value: String(7000000 + ((seed * 137) % 999999)) },
          { label: "Pharmacist", value: data.cashier || "On Duty" },
          { label: "Pickup", value: "Ready" },
        ],
      });
    } else if (profile === "warehouse") {
      sections.push({
        id: uid(),
        type: "twocol",
        divider: "none",
        rows: [{ label: "Member", value: `111${String(100000 + ((seed * 9301) % 899999))}` }],
      });
    } else if (!data.hideStoreLine) {
      // `register` and `cashier` used to be read nowhere outside the fuel and
      // pharmacy blocks: "REG #03", "Window #2" and every cashier a template or
      // the AI set were silently dropped. Both values carry their own wording
      // ("Bartender: Mike"), so they print as given — only a bare name is
      // labelled.
      const rows: ReceiptRow[] = data.register
        ? [{ value: data.register }]
        : isTicket
          ? []
          : [
              { label: "Store #", value: String(storeNumber) },
              { label: "Reg", value: String(reg) },
            ];
      if (data.cashier) rows.push(data.cashier.includes(":") ? { value: data.cashier } : { label: "Cashier", value: data.cashier });
      if (rows.length > 0) sections.push({ id: uid(), type: "twocol", divider: "none", flow: true, rows });
    }
  }

  const extra = data.sections ?? [];
  extra.forEach((s, i) => {
    sections.push({
      id: uid(),
      type: "twocol",
      // A rule after the last block, so its rows do not run straight into the
      // item column headers.
      divider: i === extra.length - 1 && !data.hideItems ? d(true) : "none",
      title: s.title,
      rows: s.rows.map((r) => ({ ...r, value: resolveRowValue(r.value, data) })),
      flow: data.sectionStyle === "flow",
    });
  });

  if (!data.hideItems) {
    sections.push({
      id: uid(),
      type: "items",
      divider: d(true),
      items: data.items.map((i) => ({ ...i, id: uid() })),
      itemStyle: data.itemStyle,
      itemHeader: data.itemHeader,
      taxLabel: data.taxLabel,
      taxRate: data.taxRate,
      discount: data.discount,
      tip: data.tip,
      grandTotalLabel: data.grandTotalLabel,
      totalsDivider: d(true),
      showItemsSold: data.showItemsSold ?? (profile === "grocery" || profile === "warehouse"),
      ...(data.skuFirst && { skuFirst: true }),
      ...(data.itemColumns && { columns: data.itemColumns }),
      ...(data.taxLines?.length && { taxLines: data.taxLines }),
      ...(data.hideSubtotal && { hideSubtotal: true }),
      ...(data.taxIncluded && { taxIncluded: true }),
      ...(data.subtotalNet && { subtotalNet: true }),
      ...(data.tipSuggestions?.length && { tipSuggestions: data.tipSuggestions }),
      ...(data.hideTaxFlags && { hideTaxFlags: true }),
      ...(data.tipOnTotal && { tipOnTotal: true }),
      ...(data.deliveryFee && { deliveryFee: data.deliveryFee }),
      ...(data.serviceFee && { serviceFee: data.serviceFee }),
      ...(data.unitDecimals && { unitDecimals: data.unitDecimals }),
      ...(data.showSavings && { showSavings: true }),
    });
  }

  if (!data.hideTotals) {
    sections.push({
      id: uid(),
      type: "payment",
      divider: d(true),
      method: data.paymentMethod === "Cash" ? "Cash" : "Card",
      cardType:
        data.paymentMethod === "Credit Card"
          ? "Credit"
          : data.paymentMethod === "Debit Card"
            ? "Debit"
            : data.paymentMethod,
      cardLastFour: data.cardLastFour,
      amountTendered: data.amountTendered,
      showCardAuth: data.showCardAuth,
      inline: data.paymentInline,
      ...(data.cardRows?.length && {
        extraRows: data.cardRows.map((r) => ({ ...r, value: resolveRowValue(r.value, data) })),
      }),
      ...(data.paymentName && { methodName: data.paymentName }),
    });
  }

  // What a real receipt prints after the tender: TC#, survey code, pager.
  (data.afterPayment ?? []).forEach((s) => {
    sections.push({
      id: uid(),
      type: "twocol",
      divider: "none",
      title: s.title,
      rows: s.rows.map((r) => ({ ...r, value: resolveRowValue(r.value, data) })),
      flow: data.sectionStyle === "flow",
    });
  });
  if (data.orderNumber) {
    sections.push({ id: uid(), type: "message", align: "center", divider: "none", text: data.orderNumber, size: "large" });
  }

  if (data.footerMessage) {
    sections.push({ id: uid(), type: "message", align: "center", divider: "none", text: data.footerMessage });
  }
  if (data.policyText) {
    sections.push({ id: uid(), type: "message", align: "center", divider: "none", text: data.policyText });
  }
  if (data.manager) {
    sections.push({ id: uid(), type: "message", align: "center", divider: "none", text: data.manager });
  }

  if (data.showBarcode) {
    sections.push(
      data.qrCode
        ? { id: uid(), type: "qr", align: "center", divider: "none", value: data.receiptNumber }
        : {
            id: uid(),
            type: "barcode",
            align: "center",
            divider: "none",
            value: data.receiptNumber,
            showText: true,
          }
    );
  }

  // Derive the visual settings from the layout seed so every template, brand
  // and example gets its own font / width / typography combination while
  // staying plausible for its category. Seed 0 (blank/AI docs) reproduces the
  // historical defaults exactly.
  const font: FontFamily =
    data.fontFamily ??
    (isService
      ? SERVICE_FONT_POOL[seed % SERVICE_FONT_POOL.length]
      : VARIANT_FONT_POOL[variant][seed % VARIANT_FONT_POOL[variant].length]);
  const widthPx = WIDTH_POOL[profile]?.[seed % 4] ?? 380;
  const fontScale: FontScale | undefined =
    variant === "compact" || profile === "grocery" || profile === "warehouse" ? "small" : undefined;
  const lineSpacing: LineSpacing | undefined =
    variant === "compact" || variant === "pos"
      ? "compact"
      : variant === "elegant"
        ? "airy"
        : seed % 5 === 3
          ? "compact"
          : undefined;
  const letterSpacing: LetterSpacingPreset | undefined =
    variant === "elegant" || profile === "fashion"
      ? "wide"
      : variant === "compact"
        ? "tight"
        : undefined;
  const weight: TextWeight | undefined =
    !isService && variant === "pos" && seed % 3 === 1 ? "medium" : undefined;
  const paper: PaperFinish | undefined = isService
    ? undefined
    : variant === "elegant"
      ? "clean"
      : variant === "modern" && seed % 2 === 1
        ? "clean"
        : undefined;

  return {
    settings: {
      font,
      widthPx,
      accent: data.brandAccent ?? "#4f46e5",
      currency: data.currency,
      style: isService ? "card" : "paper",
      ...(fontScale && { fontScale }),
      ...(lineSpacing && { lineSpacing }),
      ...(letterSpacing && { letterSpacing }),
      ...(weight && { weight }),
      ...((data.paperFinish ?? paper) && { paper: data.paperFinish ?? paper }),
      ...(data.labels && { labels: data.labels }),
      ...(data.numberLocale && { numberLocale: data.numberLocale }),
      ...(data.showTaxRate === false && { showTaxRate: false }),
    },
    sections,
  };
}

/** Totals for an items section. Handles per-item discounts, a section discount
 *  (flat or %), one or more tax lines, service/delivery fees, tip, cash rounding
 *  and an "amount paid → change" line. All extras are optional and default to 0
 *  so older docs keep their previous totals. `total` stays the canonical key. */
export function itemsTotals(sec: ItemsSection) {
  // Percentage fees priced from the other lines first (resolveItems).
  const s = { ...sec, items: resolveItems(sec.items) };
  let subtotal = 0; // gross, before per-item discounts
  let itemDiscount = 0;
  for (const i of s.items) {
    const gross = itemGross(i);
    subtotal += gross;
    itemDiscount += Math.min(Math.max(i.discount || 0, 0), Math.max(gross, 0));
  }
  const afterItemDisc = subtotal - itemDiscount;

  const rawDiscount = s.discountPercent
    ? afterItemDisc * (Math.max(s.discount || 0, 0) / 100)
    : Math.max(s.discount || 0, 0);
  const discount = Math.min(rawDiscount, afterItemDisc);
  const taxable = afterItemDisc - discount;

  // One or more tax lines (several override the single taxLabel/taxRate).
  // Tax falls only on taxed items — a grocery receipt taxes the soap, not the
  // milk — and a line can be limited to one tax flag, so groceries can carry
  // their own rate. An order-level discount lowers every base pro rata.
  const lines = s.taxLines && s.taxLines.length > 0
    ? s.taxLines
    : s.taxRate > 0
      ? [{ label: s.taxLabel || "Tax", rate: s.taxRate }]
      : [];
  const taxLines = taxLineAmounts(s.items, lines, afterItemDisc > 0 ? 1 - discount / afterItemDisc : 0, s.taxIncluded);
  const tax = taxLines.reduce((sum, l) => sum + l.amount, 0);

  const serviceFee = s.serviceFeePercent
    ? taxable * (Math.max(s.serviceFee || 0, 0) / 100)
    : Math.max(s.serviceFee || 0, 0);
  const deliveryFee = Math.max(s.deliveryFee || 0, 0);
  const tip = Math.max(s.tip || 0, 0);
  const rounding = s.rounding || 0;

  // Included tax (VAT in the price) is shown on its line but is already in
  // `taxable`, so adding it again would charge it twice.
  const total = taxable + (s.taxIncluded ? 0 : tax) + serviceFee + deliveryFee + tip + rounding;
  const amountPaid = Math.max(s.amountPaid || 0, 0);
  const change = amountPaid > total ? amountPaid - total : 0;

  return {
    subtotal,
    itemDiscount,
    discount,
    taxLines,
    tax,
    serviceFee,
    deliveryFee,
    tip,
    rounding,
    total,
    taxable, // after discounts, before tax — the base for suggested tips
    amountPaid,
    change,
  };
}

/** A new section of the given type, with sensible defaults. */
export function newSection(type: SectionType, currency = "USD"): Section {
  void currency;
  const base = { id: uid(), divider: "dashed" as RuleStyle };
  switch (type) {
    case "header":
      return { ...base, type, align: "center", storeName: "Store Name", address: "", phone: "", website: "" };
    case "datetime":
      return { ...base, type, align: "left", date: todayISO(), time: nowHHMM(), receiptNumber: randomReceiptNumber() };
    case "twocol":
      return { ...base, type, divider: "none", rows: [{ label: "Label", value: "Value" }] };
    case "items":
      return {
        ...base,
        type,
        items: [{ id: uid(), name: "Item", quantity: 1, price: 0 }],
        itemStyle: "table",
        taxLabel: "Sales Tax",
        taxRate: 0,
        discount: 0,
        discountPercent: true,
        tip: 0,
        totalsDivider: "dashed",
      };
    case "payment":
      return { ...base, type, method: "Card", cardType: "Credit", cardLastFour: "", showCardAuth: true };
    case "message":
      return { ...base, type, align: "center", divider: "none", text: "Thank you!" };
    case "footer":
      return {
        ...base,
        type,
        align: "center",
        divider: "none",
        returnPolicy: "Returns accepted within 30 days with receipt.",
        warranty: "",
        loyaltyPoints: "",
        surveyUrl: "",
      };
    case "barcode":
      return { ...base, type, align: "center", divider: "none", value: randomReceiptNumber(), showText: true };
    case "qr":
      return { ...base, type, align: "center", divider: "none", value: randomReceiptNumber() };
    case "image":
      return { ...base, type, align: "center", divider: "none", src: "", widthPct: 50 };
    case "signature":
      return { ...base, type, align: "center", divider: "none", label: "Signature" };
    case "spacer":
      return { ...base, type, divider: "none", size: 24 };
  }
}
