import Link from "next/link";
import CookieSettingsButton from "@/components/analytics/CookieSettingsButton";
import { SITE } from "@/lib/site";
import { TEMPLATES } from "@/lib/templates";
import NewsletterSignup from "@/components/NewsletterSignup";
import Wordmark from "./Wordmark";

// Sitewide links: every footer slot is a link from all ~1,200 pages, more than
// any page earns from body links, so the slots go to the pages that earn
// clicks. 2026-11-03: re-picked by Search Console clicks for Oct 6–31. The old
// hand-picked list left out PayPal (266 clicks, the site's top page) and Home
// Depot while Burger King, CVS and Target held slots at 0–2 clicks. Keep in
// step with POPULAR_BRAND_SLUGS in app/page.tsx; re-pick at each review.
const POPULAR_BRANDS = [
  { slug: "paypal", name: "PayPal Receipt" },
  { slug: "walmart", name: "Walmart Receipt" },
  { slug: "amazon", name: "Amazon Receipt" },
  { slug: "home-depot", name: "Home Depot Receipt" },
  { slug: "grab", name: "Grab Receipt" },
  { slug: "petsmart", name: "PetSmart Receipt" },
  { slug: "apple-store", name: "Apple Store Receipt" },
  { slug: "mcdonalds", name: "McDonald's Receipt" },
  { slug: "sephora", name: "Sephora Receipt" },
  { slug: "chick-fil-a", name: "Chick-fil-A Receipt" },
  { slug: "uber", name: "Uber Receipt" },
  { slug: "doordash", name: "DoorDash Receipt" },
];

// Same rule for templates. This was TEMPLATES.slice(0, 6), the builder chip
// order, which gave sitewide links to hotel, taxi and coffee shop instead of
// airline and pharmacy.
const POPULAR_TEMPLATE_SLUGS = [
  "airline-receipt", "gas-station", "clothing-store-receipt", "restaurant", "pharmacy", "retail-store",
];

export default function Footer() {
  const popularTemplates = POPULAR_TEMPLATE_SLUGS.flatMap((slug) => {
    const t = TEMPLATES.find((x) => x.slug === slug);
    return t ? [t] : [];
  });

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <Link prefetch={false} href="/">
              <Wordmark />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              The fastest free receipt maker online. Build, customize and
              download professional receipts as PDF or PNG with no
              sign-up.
            </p>
            <a
              // LaunchZone moved listings from /p/<slug> to /tools/<slug>; the
              // old URL 404s (verified 2026-11-16).
              href="https://launchzone.co/tools/makecepeit"
              target="_blank"
              rel="noopener"
              className="mt-6 inline-block"
            >
              <img
                src="https://launchzone.co/badge.svg"
                alt="Find us on LaunchZone"
                width={154}
                height={54}
                loading="lazy"
              />
            </a>
          </div>

          <nav aria-label="Popular templates">
            <h3 className="text-sm font-semibold text-slate-900">Popular Templates</h3>
            <ul className="mt-4 space-y-2.5">
              {popularTemplates.map((t) => (
                <li key={t.slug}>
                  <Link prefetch={false}
                    href={`/templates/${t.slug}`}
                    className="text-sm text-slate-500 transition-colors hover:text-indigo-600"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Popular brand receipts">
            <h3 className="text-sm font-semibold text-slate-900">Brand Receipts</h3>
            <ul className="mt-4 space-y-2.5">
              {POPULAR_BRANDS.map((b) => (
                <li key={b.slug}>
                  <Link prefetch={false}
                    href={`/brands/${b.slug}`}
                    className="text-sm text-slate-500 transition-colors hover:text-indigo-600"
                  >
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Product">
            <h3 className="text-sm font-semibold text-slate-900">Product</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                {/* Anchor text is deliberate: this link fires on all 1,121
                    URLs and was the largest keyword-free signal pointing at
                    /create. GSC demand is brand-qualified "<brand> receipt
                    generator", so the anchor now carries that term rather than
                    the internal product name. The header CTA keeps "Create
                    Receipt" — action clarity beats anchor text on a button. */}
                <Link prefetch={false} href="/create" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Receipt Generator
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/pricing" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Pricing
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/templates" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  All Templates
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/brands" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Brand Templates
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/examples" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Receipt Examples
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/receipt-help" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Receipt Help
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/tools" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Free Receipt Tools
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/tools/receipt-calculator" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Receipt Calculator
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/tools/split-payment-checker" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Split-Payment Checker
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/guides/receipt-anatomy" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Anatomy of a Receipt
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/guides/receipt-legality" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Is It Legal to Make a Receipt?
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/alternatives" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Compare Receipt Makers
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/#how-it-works" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  How It Works
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/#faq" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  FAQ
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="text-sm font-semibold text-slate-900">Company</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link prefetch={false} href="/about" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  About
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/contact" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Contact
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/authors" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Editorial Team
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/editorial-policy" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Editorial Policy
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/privacy" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/terms" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/cookies" className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <CookieSettingsButton className="cursor-pointer text-sm text-slate-500 transition-colors hover:text-indigo-600" />
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-10">
          <div className="max-w-md">
            <h3 className="text-sm font-semibold text-slate-900">Stay in the loop</h3>
            <NewsletterSignup source="footer" className="mt-3" />
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-8">
          <p className="text-xs leading-relaxed text-slate-500">
            © {new Date().getFullYear()} {SITE.name}, operated by{" "}
            {SITE.legal.entity}, {SITE.legal.address.slice(0, 2).join(", ")}.
            All rights reserved. Receipts created with this tool are intended
            for legitimate purposes such as personal record keeping, issuing
            receipts for your own business and design mockups. Creating receipts to defraud is illegal.
          </p>
        </div>
      </div>
    </footer>
  );
}
