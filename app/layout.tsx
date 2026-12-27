import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { fontVariables } from "./fonts";
import "./globals.css";
import { SITE } from "@/lib/site";
import { SITE_DESCRIPTION } from "@/lib/counts";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/chat/ChatWidget";
import ConsentGate from "@/components/analytics/ConsentGate";
import AuthEventBeacon from "@/components/analytics/AuthEventBeacon";
import WelcomeSheet from "@/components/WelcomeSheet";
import ScrollDepthTracker from "@/components/analytics/ScrollDepthTracker";
import VisitTracker from "@/components/analytics/VisitTracker";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.tagline,
    template: `%s | ${SITE.name}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE.name,
  keywords: [
    "receipt maker",
    "receipt generator",
    "free receipt maker",
    "create receipt online",
    "receipt template",
    "pdf receipt generator",
    "custom receipt",
  ],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.tagline,
    description: SITE_DESCRIPTION,
    url: SITE.url,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.tagline,
    description: SITE_DESCRIPTION,
  },
  // Proves host ownership to the platforms that need it: Bing Webmaster Tools,
  // which is also what feeds Microsoft Copilot's citations, and Pinterest, which
  // needs a claimed domain before Pins can carry our attribution, plus a business
  // profile listing (business-profile-verification). All are public
  // by design — they identify the site, they do not grant access to it.
  verification: {
    other: {
      "msvalidate.01": "3A3CD96A324801E10FE17EF579BD3073",
      "p:domain_verify": "429322499f78d824d1e5358ab7923c5e",
      "business-profile-verification": "AtuOmxAaJLGF4ICnyGqKkykVTE5vS8Biw2z1_sEWP4o",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  legalName: SITE.legal.entity,
  url: SITE.url,
  logo: `${SITE.url}/logo-1024.png`,
  email: SITE.email,
  contactPoint: [
    {
      "@type": "ContactPoint",
      email: SITE.email,
      contactType: "customer support",
    },
  ],
  sameAs: [`https://x.com/${SITE.twitter.replace("@", "")}`],
};

const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  description: SITE_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontVariables} h-full`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />
        {/* GA4 + Clarity set cookies, so they load behind the consent banner.
            Vercel Analytics is cookieless and can always run. */}
        {/* Runs during HTML parse, before the consent banner below is
            painted: a visitor who already chose gets data-consent-set on
            <html>, which hides the server-rendered banner (globals.css) so it
            never flashes before ConsentGate hydrates and removes it. The key
            is CONSENT_KEY in lib/consent.ts, typed out because that module is
            "use client" and its exports are client references here. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var c=localStorage.getItem("rc_cookie_consent");if(c==="granted"||c==="denied")document.documentElement.setAttribute("data-consent-set","")}catch(e){}`,
          }}
        />
        <ConsentGate />
        {/* Auth that finishes on the server redirects here with a flag; this
            turns it into the login / sign_up event. Any page can be the
            destination, which is why it sits in the layout. */}
        <AuthEventBeacon />
        <WelcomeSheet />
        <Analytics />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
        <ScrollDepthTracker />
        <VisitTracker />
      </body>
    </html>
  );
}
