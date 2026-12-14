"use client";

import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { CONSENT_KEY, useConsent, writeConsent } from "@/lib/consent";

/**
 * Where analytics cookies need an Accept click before they are set: the EEA
 * (EU 27 plus Iceland, Liechtenstein, Norway), the UK and Switzerland.
 */
const OPT_IN_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE",
  "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  "IS", "LI", "NO", "GB", "CH",
];

/**
 * Remove the _ga cookies a granted-by-default visitor already has. Denying
 * consent stops GA writing them but leaves the old ones in place. GA sets them
 * on the registrable domain (.makecepeit.com), so each name is expired there
 * and on the bare host.
 */
function clearGaCookies(): void {
  const host = window.location.hostname;
  const domains = ["", host, `.${host.split(".").slice(-2).join(".")}`];
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

/**
 * Whether this browser's clock is set to a European time zone — the client-side
 * stand-in for "in the EEA, the UK or Switzerland" for the Microsoft Advertising
 * tag. Unlike gtag, UET cannot resolve the region itself, and reading the IP
 * country on the server would make every page dynamic. Over-inclusive on
 * purpose (it also catches e.g. Turkey and Ukraine): there the tag simply waits
 * for Accept, which is the safe side to err on.
 */
function inOptInTimezone(): boolean {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    return (
      tz.startsWith("Europe/") ||
      /^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$/.test(tz) ||
      tz === "Arctic/Longyearbyen"
    );
  } catch {
    return true;
  }
}

/** Remove the Microsoft Advertising (UET) cookies, like clearGaCookies. */
function clearUetCookies(): void {
  const host = window.location.hostname;
  const domains = ["", host, `.${host.split(".").slice(-2).join(".")}`];
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (!name.startsWith("_uet")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

/**
 * Cookie consent banner + analytics loader, using Google Consent Mode v2.
 *
 * GA4's default depends on where the visitor is. In the EEA, the UK and
 * Switzerland analytics cookies need opt-in, so there it starts DENIED and
 * sends only cookieless, anonymous pings until Accept. Everywhere else the law
 * allows analytics by default with an opt-out, so it starts GRANTED — before
 * 2026-10-20 it was denied worldwide, and GA4 saw roughly a quarter of the
 * visits /admin counts. Google resolves the region itself (the `region` key on
 * a consent default); a region-specific default wins over the global one.
 * Decline turns analytics off anywhere and clears the cookies GA already set.
 *
 * Microsoft Clarity records sessions, so it loads only after explicit accept.
 *
 * The Microsoft Advertising tag (UET, for Bing ads conversions) follows the GA4
 * rule: on by default outside Europe, only after Accept inside it (judged by
 * time zone, see inOptInTimezone). Decline switches its consent to denied and
 * deletes its cookies.
 * Vercel Analytics is cookieless by design and lives in the layout.
 *
 * /admin is never measured in GA or Clarity: the owner's own dashboard
 * visits would otherwise inflate traffic, pollute the funnel and fill
 * Clarity with recordings of member data.
 */
export default function ConsentGate() {
  // null until we've read localStorage, so SSR/first paint renders nothing
  // and the banner never flashes for returning visitors. The state lives in
  // lib/consent.ts because the chat launcher needs to know too — it shares this
  // corner of the screen and used to sit on top of the Decline button.
  const consent = useConsent();
  const pathname = usePathname();
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  // A direct load of /admin never renders the GA scripts below. But gtag.js
  // stays loaded after a client-side hop from a public page, and GA4's
  // enhanced measurement turns that history change into a page_view. The
  // `ga-disable-<id>` flag is Google's documented kill switch and is checked
  // on every hit. It is set during render, not in an effect, because the
  // router pushes the new URL during commit — before any effect would run.
  if (typeof window !== "undefined" && SITE.gaId) {
    (window as unknown as Record<string, unknown>)[`ga-disable-${SITE.gaId}`] =
      isAdmin;
  }

  // Clarity has no per-hit kill switch, so entering /admin with it already
  // loaded stops it outright (also during render, before the admin DOM is
  // committed and recorded). It is not restarted on the way out: only the
  // owner reaches /admin, so the rest of that session is the owner's too.
  // If the tag is still loading, the stub queues "stop" behind its "start".
  if (typeof window !== "undefined" && isAdmin) {
    window.clarity?.("stop");
  }

  const decide = (value: "granted" | "denied") => {
    writeConsent(value);
    window.gtag?.("consent", "update", { analytics_storage: value });
    window.uetq?.push("consent", "update", { ad_storage: value });
    if (value === "denied") {
      clearGaCookies();
      clearUetCookies();
    }
  };

  return (
    <>
      {SITE.gaId && !isAdmin ? (
        <>
          {/* Consent default MUST be queued before config — gtag.js replays the
              dataLayer in order, so this inline script defines the queue first. */}
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'granted'
});
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  region: ${JSON.stringify(OPT_IN_REGIONS)}
});
try {
  var choice = localStorage.getItem('${CONSENT_KEY}');
  if (choice === 'granted' || choice === 'denied') {
    gtag('consent', 'update', { analytics_storage: choice });
  }
} catch (e) {}
gtag('js', new Date());
gtag('config', '${SITE.gaId}');`}
          </Script>
          {/* Load the ~160 KB gtag.js off the critical path (after window load)
              so it doesn't compete with LCP on slow mobile. The inline script
              above already queues consent + config in the dataLayer, which
              gtag.js replays in order once it loads. */}
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`}
            strategy="lazyOnload"
          />
        </>
      ) : null}

      {SITE.uetId &&
      !isAdmin &&
      (consent === "granted" || (consent === "unset" && !inOptInTimezone())) ? (
        <Script id="uet-init" strategy="lazyOnload">
          {`window.uetq = window.uetq || [];
window.uetq.push('consent', 'default', { ad_storage: 'granted' });
(function(w, d, t, u, o) {
  w[u] = w[u] || [], o.ts = (new Date).getTime();
  var n = d.createElement(t);
  n.src = "https://bat.bing.net/bat.js?ti=" + o.ti + ("uetq" != u ? "&q=" + u : ""),
  n.async = 1, n.onload = n.onreadystatechange = function() {
    var s = this.readyState;
    s && "loaded" !== s && "complete" !== s ||
    (o.q = w[u], w[u] = new UET(o), w[u].push("pageLoad"),
    n.onload = n.onreadystatechange = null)
  };
  var i = d.getElementsByTagName(t)[0];
  i.parentNode.insertBefore(n, i);
})(window, document, "script", "uetq", { ti: "${SITE.uetId}", enableAutoSpaTracking: true });`}
        </Script>
      ) : null}

      {consent === "granted" && SITE.clarityId && !isAdmin ? (
        <Script id="clarity-init" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "${SITE.clarityId}");`}
        </Script>
      ) : null}

      {/* Rendered in the server HTML (consent is null there), not added after
          hydration. A first-time mobile visitor's largest text block was this
          banner, and painting it only once JS had run made it the LCP element
          on brand pages — LCP then measured hydration, not the page. Returning
          visitors never see it flash: the inline script in app/layout.tsx sets
          data-consent-set on <html> before first paint and globals.css hides
          [data-consent-banner] under it. data-nosnippet keeps the boilerplate
          out of search snippets now that it is in every page's HTML. */}
      {(consent === null || consent === "unset") && (
        <div
          role="dialog"
          aria-label="Cookie consent"
          data-consent-banner=""
          data-nosnippet=""
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl"
        >
          <p className="text-sm leading-relaxed text-slate-600">
            🍪 We use Google Analytics and, if you accept, Microsoft Clarity
            session recordings to understand what to improve, plus Microsoft
            Advertising&apos;s tag to see which of our Bing ads lead to a
            purchase. Decline turns them off. Essential storage
            (login, drafts) is always on. Change this anytime from Cookie
            settings in the footer.{" "}
            <Link href="/cookies" className="font-medium text-indigo-600 underline">
              Cookie policy
            </Link>
          </p>
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => decide("granted")}
              className="min-h-11 flex-1 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => decide("denied")}
              className="min-h-11 flex-1 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
