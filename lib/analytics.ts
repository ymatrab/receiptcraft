"use client";

import { BOT_UA, isMirroredEvent } from "@/lib/analytics-events";
import { isSellPath, normalizeLandingPath } from "@/lib/landing-paths";

/**
 * Lightweight analytics dispatcher. Fires a custom event to GA4 (gtag),
 * Microsoft Clarity (as a Clarity event + smart tags for segmentation), and
 * our own `events` table via /api/events. Safe to call anywhere on the client
 * — it no-ops on the server and when the trackers haven't loaded yet.
 *
 * The first-party copy is what the admin dashboard reads. GA4 and Clarity
 * answer "how many"; only our own table can answer "which member", because it
 * is the one store where an event sits next to the account that produced it.
 */

type EventParams = Record<string, string | number | boolean | undefined | null>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    /** Microsoft Advertising UET queue: an array until bat.js loads, then the UET object. */
    uetq?: { push: (...args: unknown[]) => unknown };
  }
}

/**
 * Which AI assistant, if any, sent this visitor.
 *
 * Hostname suffixes rather than exact matches, so regional and app subdomains
 * (`www.perplexity.ai`, `ios.chat.openai.com`) classify correctly. Ordered
 * most-specific first: google.com must be tested for its AI surfaces before any
 * broader google rule would swallow them.
 */
const AI_REFERRERS: [RegExp, string][] = [
  [/(^|\.)chatgpt\.com$/i, "chatgpt"],
  [/(^|\.)chat\.openai\.com$/i, "chatgpt"],
  [/(^|\.)openai\.com$/i, "chatgpt"],
  [/(^|\.)perplexity\.ai$/i, "perplexity"],
  [/(^|\.)gemini\.google\.com$/i, "gemini"],
  [/(^|\.)bard\.google\.com$/i, "gemini"],
  [/(^|\.)copilot\.microsoft\.com$/i, "copilot"],
  [/(^|\.)claude\.ai$/i, "claude"],
  [/(^|\.)you\.com$/i, "you"],
  [/(^|\.)phind\.com$/i, "phind"],
];

/** Classify a referrer URL into an AI surface, or null if it isn't one. */
export function aiSourceFromReferrer(referrer: string | null | undefined): string | null {
  if (!referrer) return null;
  try {
    const host = new URL(referrer).hostname;
    for (const [pattern, name] of AI_REFERRERS) {
      if (pattern.test(host)) return name;
    }
  } catch {
    // Malformed referrer — treat as unknown rather than throwing inside track().
  }
  return null;
}

const AI_SOURCE_KEY = "mkc_ai_source";

/**
 * The AI surface that started this session, remembered for its duration.
 *
 * `document.referrer` is only populated on the landing page — after one
 * client-side navigation it is gone. Without persisting it, an AI visitor would
 * be attributed on their first pageview and appear organic for every event that
 * actually matters (download, upgrade), which is precisely the join this task
 * exists to make.
 *
 * "none" is stored explicitly so a non-AI session is not re-classified later,
 * when a same-tab navigation could make an internal page look like the referrer.
 */
function sessionAiSource(): string | null {
  try {
    const stored = sessionStorage.getItem(AI_SOURCE_KEY);
    if (stored) return stored === "none" ? null : stored;
    const detected = aiSourceFromReferrer(document.referrer);
    sessionStorage.setItem(AI_SOURCE_KEY, detected ?? "none");
    return detected;
  } catch {
    // Private mode / storage disabled — fall back to a best-effort read.
    return aiSourceFromReferrer(document.referrer);
  }
}

/* -------------------------------------------------------------------------
 * Visitor and session identity
 *
 * Two random values, so the events table can answer questions about people
 * instead of only about rows. Until these existed every funnel figure was a
 * raw event count: "139 builder opens" could have been 139 visitors or one
 * visitor and a stuck component, and nothing in the data could tell the
 * difference. `user_id` does not help — building and previewing need no
 * account, so it is null for the whole top of the funnel.
 *
 * Neither identifies a person. They are random, minted in the browser, never
 * derived from anything about the visitor, and never sent anywhere but our own
 * ingest. No email, no receipt contents.
 * ---------------------------------------------------------------------------- */

const VISITOR_KEY = "mkc_aid";
const SESSION_KEY = "mkc_sid";
/**
 * Idle gap that ends a session. 30 minutes, matching GA4, so our own session
 * count and the GA4 one are comparable rather than two different numbers that
 * both claim to be sessions.
 */
const SESSION_IDLE_MS = 30 * 60_000;

/** A random id. `randomUUID` needs a secure context and older Safari lacks it. */
function randomId(): string {
  try {
    if (crypto?.randomUUID) return crypto.randomUUID();
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  }
}

/**
 * Ids for a browser where storage cannot be written — private mode, or a
 * browser set to block site data.
 *
 * Held for the life of the page instead. That degrades honestly: the events
 * still group together within one page view, they just cannot be joined across
 * navigations, so such a visitor reads as several short sessions rather than
 * being silently dropped or, worse, merged with everyone else under one shared
 * id.
 */
let fallbackVisitor: string | null = null;
let fallbackSession: string | null = null;

/** Stable per browser, for as long as the visitor keeps their local storage. */
function visitorId(): string {
  try {
    const existing = localStorage.getItem(VISITOR_KEY);
    if (existing) return existing;
    const fresh = randomId();
    localStorage.setItem(VISITOR_KEY, fresh);
    return fresh;
  } catch {
    return (fallbackVisitor ??= randomId());
  }
}

/**
 * The current session, rotated after SESSION_IDLE_MS of inactivity.
 *
 * localStorage rather than sessionStorage, deliberately: sessionStorage is
 * per-tab and dies with it, so someone who opens a receipt in a second tab
 * would count as two sessions, and closing the tab for two minutes would start
 * a third. The stored timestamp is what actually ends a session, which is both
 * the GA4 definition and the one that makes "did they come back?" answerable.
 */
function currentSessionId(): string {
  const now = Date.now();
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) {
      const [id, seenAt] = raw.split(":");
      if (id && now - Number(seenAt) < SESSION_IDLE_MS) {
        localStorage.setItem(SESSION_KEY, `${id}:${now}`);
        return id;
      }
    }
    const fresh = randomId();
    localStorage.setItem(SESSION_KEY, `${fresh}:${now}`);
    return fresh;
  } catch {
    return (fallbackSession ??= randomId());
  }
}

/**
 * The current visitor and session ids, for the server routes that write to
 * `events` themselves rather than through track().
 *
 * app/api/downloads/track records the confirmed download — the one event that
 * has to be right, because it is the only one written after the file actually
 * left. It cannot mint these itself: they live in the browser. Without them
 * that row would be the single most important event in the funnel and the only
 * one that could not be grouped with the session that produced it.
 */
export function eventIdentity(): { anonymous_id: string; session_id: string } {
  return { anonymous_id: visitorId(), session_id: currentSessionId() };
}

/* -------------------------------------------------------------------------
 * Traffic source and visits
 *
 * The admin overview splits the funnel by where people came from, and starts
 * it one step earlier than the builder: at the visit. Both hang off the session
 * id above, so a "visit" here is exactly one session — the same 30-minute,
 * GA4-compatible definition — rather than a second, competing idea of one.
 * ---------------------------------------------------------------------------- */

/**
 * Where a visitor came from, as one short label: a search engine, an AI
 * assistant, a social network, "referral" for any other site, or "direct".
 * An explicit `utm_source` wins, so a tagged pin or newsletter link is credited
 * to the campaign rather than to whatever app opened it.
 */
const SEARCH_AND_SOCIAL: [RegExp, string][] = [
  [/(^|\.)bing\.com$/i, "bing"],
  [/(^|\.)duckduckgo\.com$/i, "duckduckgo"],
  [/(^|\.)yahoo\.com$/i, "yahoo"],
  [/(^|\.)yandex\./i, "yandex"],
  [/(^|\.)ecosia\.org$/i, "ecosia"],
  [/(^|\.)search\.brave\.com$/i, "brave"],
  // After the AI rules: gemini.google.com is an assistant, not a search.
  [/(^|\.)google\.[a-z.]+$/i, "google"],
  [/(^|\.)pinterest\.[a-z.]+$|(^|\.)pin\.it$/i, "pinterest"],
  [/(^|\.)facebook\.com$|(^|\.)fb\.com$|(^|\.)instagram\.com$/i, "meta"],
  [/(^|\.)reddit\.com$/i, "reddit"],
  [/(^|\.)t\.co$|(^|\.)x\.com$|(^|\.)twitter\.com$/i, "x"],
  [/(^|\.)youtube\.com$|(^|\.)youtu\.be$/i, "youtube"],
  [/(^|\.)tiktok\.com$/i, "tiktok"],
  [/(^|\.)linkedin\.com$|(^|\.)lnkd\.in$/i, "linkedin"],
];

export function trafficSource(referrer: string | null | undefined, utmSource?: string | null): string {
  const utm = utmSource?.trim().toLowerCase().replace(/[^a-z0-9_.-]/g, "").slice(0, 30);
  if (utm) return utm;
  const ai = aiSourceFromReferrer(referrer);
  if (ai) return ai;
  if (!referrer) return "direct";
  try {
    const host = new URL(referrer).hostname;
    // Our own pages (www, apex, the shop) are a navigation, not a source.
    if (/(^|\.)makecepeit\.com$/i.test(host) || host === window.location.hostname) return "direct";
    for (const [pattern, name] of SEARCH_AND_SOCIAL) {
      if (pattern.test(host)) return name;
    }
    return "referral";
  } catch {
    return "direct";
  }
}

const SOURCE_KEY = "mkc_src";
const LAST_SOURCE_KEY = "mkc_last_src";
const VISITED_KEY = "mkc_visited";
/** How long a real source keeps the credit for a later direct return. */
const LAST_SOURCE_TTL = 7 * 864e5;

/**
 * The source of the current session, worked out once when the session starts.
 *
 * A session that arrives direct inherits the last real source seen in the past
 * week (last non-direct click, the model GA4 uses), so someone who found us on
 * Google and came back by typing the address is still Google's — as is a
 * sign-up confirmed from an emailed link, which opens with no referrer.
 */
function sessionSource(sessionId: string): string {
  try {
    const stored = JSON.parse(localStorage.getItem(SOURCE_KEY) ?? "null") as { sid: string; src: string } | null;
    if (stored?.sid === sessionId) return stored.src;

    const utm = new URLSearchParams(window.location.search).get("utm_source");
    let src = trafficSource(document.referrer, utm);
    if (src === "direct") {
      const last = JSON.parse(localStorage.getItem(LAST_SOURCE_KEY) ?? "null") as { src: string; at: number } | null;
      if (last && Date.now() - last.at < LAST_SOURCE_TTL) src = last.src;
    } else {
      localStorage.setItem(LAST_SOURCE_KEY, JSON.stringify({ src, at: Date.now() }));
    }
    localStorage.setItem(SOURCE_KEY, JSON.stringify({ sid: sessionId, src }));
    return src;
  } catch {
    return trafficSource(document.referrer);
  }
}

function isBot(): boolean {
  return navigator.webdriver === true || BOT_UA.test(navigator.userAgent);
}

/* -------------------------------------------------------------------------
 * Proof of a person
 *
 * A user-agent check only catches bots that say what they are. From 2026-10-20
 * a crawler posing as desktop Chrome — GA4 places it in Singapore, ~15–30
 * sessions a day — loaded /receipt-help/united-airlines-refund-policy and left,
 * and was 184 of the week's 1,720 "visits" here.
 *
 * So nothing reaches `events` until the browser reports real input: a pointer
 * moving or pressing, a key, a touch, a wheel. `isTrusted` is false for any
 * event a script dispatches, so a page that is loaded and never touched sends
 * nothing at all. Scroll is left out on purpose — a script's scrollTo() fires
 * a trusted scroll event. Proof is kept per browser, so a returning person
 * counts from their first page view instead of their first touch.
 *
 * The cost: someone who opens a page and leaves without moving the mouse or
 * touching the screen is no longer a visit. That is the same line GA4's
 * "engaged session" draws, and a nicer one than counting a crawler.
 * ---------------------------------------------------------------------------- */

const HUMAN_KEY = "mkc_human";
const HUMAN_INPUTS = ["pointermove", "pointerdown", "keydown", "touchstart", "wheel"] as const;
/** Held events per page, before proof. A real page view queues a handful. */
const MAX_HELD = 50;

let humanSeen = false;
let held: (() => void)[] = [];
let listening = false;

function provenHuman(): boolean {
  if (humanSeen) return true;
  try {
    humanSeen = localStorage.getItem(HUMAN_KEY) === "1";
  } catch {
    /* storage blocked: proof lasts for this page only */
  }
  return humanSeen;
}

function onHumanInput(e: Event): void {
  if (!e.isTrusted) return;
  humanSeen = true;
  try {
    localStorage.setItem(HUMAN_KEY, "1");
  } catch {
    /* proof still holds for this page */
  }
  for (const type of HUMAN_INPUTS) window.removeEventListener(type, onHumanInput, true);
  // In order, so the visit lands before the events that followed it.
  const queued = held;
  held = [];
  for (const send of queued) send();
}

/** Run now if a person is confirmed; otherwise hold until one is, or drop. */
function whenHuman(send: () => void): void {
  if (provenHuman()) return send();
  if (held.length < MAX_HELD) held.push(send);
  if (listening) return;
  listening = true;
  for (const type of HUMAN_INPUTS) {
    window.addEventListener(type, onHumanInput, { capture: true, passive: true });
  }
}

/** The session whose visit this page has already sent or is holding. */
let visitSession: string | null = null;

/**
 * Record the start of a session — the dashboard's "visits" — if this session
 * has not been recorded yet. Safe to call on every page and before every event.
 *
 * First-party only. GA4 counts sessions itself and reserves the name
 * `session_start`; sending ours too would only add a duplicate custom event.
 * Fires after the page has hydrated, and is held until the visitor proves to
 * be a person (see above), so the gap between a search engine's clicks and
 * these visits is the people who left before the page loaded or without
 * touching it (plus script blockers).
 */
export function recordVisit(landing: string): void {
  if (typeof window === "undefined" || isBot()) return;
  const sessionId = currentSessionId();
  if (visitSession === sessionId) return;
  try {
    if (localStorage.getItem(VISITED_KEY) === sessionId) return;
  } catch {
    // Storage blocked: the session id is per page anyway, so one visit per
    // page load is the honest count.
  }
  visitSession = sessionId;
  rememberLanding(sessionId, landing);

  let ref = "";
  try {
    ref = document.referrer ? new URL(document.referrer).hostname : "";
  } catch {
    /* malformed referrer */
  }
  const props: Record<string, string> = {
    src: sessionSource(sessionId),
    landing: landing.slice(0, 120),
    device: window.matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop",
  };
  if (ref) props.ref = ref;
  // Marked visited only once a person is confirmed. A held visit that is
  // dropped leaves the session open, so if they touch the next page instead,
  // that page records it.
  whenHuman(() => {
    try {
      localStorage.setItem(VISITED_KEY, sessionId);
    } catch {
      /* see above */
    }
  });
  sendFirstParty("visit", props);
}

/* -------------------------------------------------------------------------
 * Hand-off to a sell page
 *
 * Every page has a job, and the job of a /receipt-help or /blog page is to send
 * its visitor on to a page that sells (lib/landing-paths.ts). `visit` records
 * only where a session started, so without this nothing showed whether a
 * visitor who landed on a guide ever saw a brand page afterwards — only the
 * ones who went as far as the builder were visible. One `sell_reached` per
 * session, at most: the landings metric (lib/landing-metrics.ts) needs to know
 * that it happened, not every page after it.
 * ---------------------------------------------------------------------------- */

const LANDING_KEY = "mkc_landing";
const SELL_KEY = "mkc_sell";
let landingMemo: string | null = null;
let sellSession: string | null = null;

function rememberLanding(sessionId: string, landing: string): void {
  landingMemo = `${sessionId}|${normalizeLandingPath(landing)}`;
  try {
    localStorage.setItem(LANDING_KEY, landingMemo);
  } catch {
    /* the module copy is enough for this page */
  }
}

/**
 * Record that this session has reached a sell page, the first time it views
 * one that is not the page it landed on. Safe to call on every navigation.
 */
export function recordSellReached(path: string): void {
  if (typeof window === "undefined" || isBot() || !isSellPath(path)) return;
  const sessionId = currentSessionId();
  if (sellSession === sessionId) return;
  let landing = landingMemo;
  try {
    if (localStorage.getItem(SELL_KEY) === sessionId) return;
    landing = localStorage.getItem(LANDING_KEY) ?? landing;
  } catch {
    /* fall back to the module copies */
  }
  // The session's visit has not been sent yet: this page is the landing page,
  // or the visit is still waiting for proof of a person. Either way the visit
  // row (which carries the landing) says it, and a later page will check again.
  if (!landing || !landing.startsWith(`${sessionId}|`)) return;
  const here = normalizeLandingPath(path);
  // Still on the landing page: nothing has been handed on yet.
  if (landing === `${sessionId}|${here}`) return;

  sellSession = sessionId;
  try {
    localStorage.setItem(SELL_KEY, sessionId);
  } catch {
    /* see above */
  }
  // First party only, like `visit`: GA4 already reports page paths.
  sendFirstParty("sell_reached", { path: here });
}

/**
 * Copy one event into our own `events` table.
 *
 * sendBeacon rather than fetch: it is queued by the browser and survives the
 * page being unloaded, which matters for the events that fire on a click that
 * navigates away (upgrade_click, begin_checkout, download_click). A plain
 * fetch from a page that is already tearing down is routinely cancelled, and
 * the events lost would be precisely the ones at the decision points.
 *
 * Entirely best-effort. Analytics must never break a page, so every failure
 * path here is a silent no-op.
 */
function sendFirstParty(event: string, params: Record<string, string | number | boolean>): void {
  // Events a server route already records are skipped here to avoid storing
  // the same action twice — see lib/analytics-events.ts.
  if (!isMirroredEvent(event)) return;
  if (isBot()) return;

  try {
    // The three ids travel as top-level fields, not inside props: they become
    // real columns the dashboard groups by, and props is jsonb that gets
    // truncated to twelve keys. An identifier that can be dropped by a prop cap
    // is not an identifier.
    const body = JSON.stringify({
      name: event,
      props: params,
      anonymous_id: visitorId(),
      session_id: currentSessionId(),
      // Only the events that are about a particular receipt carry one.
      receipt_id: typeof params.receipt_id === "string" ? params.receipt_id : undefined,
    });
    // Built now, sent once a person is confirmed — so a held event keeps the
    // session it happened in.
    whenHuman(() => transmit(body));
  } catch {
    /* never let a measurement failure surface to the user */
  }
}

function transmit(body: string): void {
  try {
    const blob = new Blob([body], { type: "application/json" });
    if (navigator.sendBeacon?.("/api/events", blob)) return;

    // sendBeacon refuses when its queue is full (and doesn't exist on older
    // Safari). keepalive gives the fetch the same survive-unload behaviour.
    void fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* never let a measurement failure surface to the user */
  }
}

/**
 * Properties that must not leave for a third party.
 *
 * `receipt_id` is unique per receipt, and sending it to GA4 is wrong twice
 * over.
 *
 * The privacy reason: /privacy says the identifiers we mint stay with us, and a
 * per-document id handed to Google is exactly the kind of thing that sentence
 * exists to rule out.
 *
 * The measurement reason, which bites even if you do not care about the first:
 * GA4 custom dimensions have a cardinality ceiling, and a dimension with a new
 * value on every event blows straight through it. Google's response is to bucket
 * the overflow into a row literally labelled "(other)" — and it does that at the
 * *property* level, degrading unrelated reports. A high-cardinality id is the
 * one thing you should never register as a custom dimension.
 *
 * It stays in the first-party payload, where it is a real column with an index
 * and answers "did they make a second, different receipt".
 */
// `src` too: GA4 attributes traffic itself, and a second, differently-defined
// source dimension there would only disagree with it.
const FIRST_PARTY_ONLY = new Set(["receipt_id", "src"]);

/** The subset of an event's properties we are willing to send off-site. */
function shareable(params: Record<string, string | number | boolean>) {
  const out: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) {
    if (!FIRST_PARTY_ONLY.has(k)) out[k] = v;
  }
  return out;
}

export function track(event: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;

  // Strip null/undefined so we don't send empty values.
  const clean: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null) clean[k] = v;
  }

  // Stamp every event with the AI surface that started the session, so
  // downloads and upgrades can be split by AI source rather than only pageviews.
  const aiSource = sessionAiSource();
  if (aiSource) clean.ai_source = aiSource;

  // A session that rotated mid-page (30 minutes idle) gets its visit row before
  // its first event, so no session reaches a later stage without one.
  recordVisit(window.location.pathname);
  try {
    clean.src = sessionSource(currentSessionId());
  } catch {
    /* source is a nice-to-have on an event */
  }

  // Our own table first — it is the only sink that can be joined to a member,
  // and the only one that keeps working when a visitor declines cookies.
  sendFirstParty(event, clean);

  // GA4 and Clarity get everything except the identifiers. See shareable().
  const external = shareable(clean);

  // GA4 custom event.
  window.gtag?.("event", event, external);

  // Clarity: record the event and tag the session for filtering/segmentation.
  window.clarity?.("event", event);
  for (const [k, v] of Object.entries(external)) {
    window.clarity?.("set", k, String(v));
  }
}

/**
 * Tell Microsoft Advertising (UET) that a Stripe checkout was paid, so Bing ads
 * can be judged on sales rather than clicks. Called from /pro-activating only
 * when the server confirmed the session is paid. Once per checkout session:
 * a reload of the thank-you page must not count a second sale.
 *
 * Queued on `window.uetq` whether or not the tag has loaded yet; bat.js replays
 * the queue. If the visitor declined (or is in Europe and has not accepted), the
 * tag never loads and the queued event goes nowhere.
 */
export function reportAdPurchase(sessionId: string, value: number, currency: string): void {
  if (typeof window === "undefined") return;
  const key = `rc_uet_purchase_${sessionId}`;
  try {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, "1");
  } catch {
    /* storage blocked: report anyway, a duplicate beats a lost sale */
  }
  const uetq = window.uetq || ([] as unknown[]);
  window.uetq = uetq;
  uetq.push("event", "purchase", { revenue_value: value, currency });
}

/** Named helpers for the key funnel events, so call sites stay consistent. */
export const analytics = {
  receiptGenerated: (method: "manual" | "ai", template?: string) =>
    track("receipt_generated", { method, template }),
  aiGenerate: (status: "start" | "success" | "error", template?: string) =>
    track("ai_generate", { status, template }),
  receiptDownloaded: (format: "pdf" | "png" | "jpg", template?: string, pro?: boolean) =>
    track("download_receipt", { format, template, pro }),
  beginCheckout: (plan: "weekly" | "monthly" | "yearly", location?: string) =>
    track("begin_checkout", { plan, location }),
  // Buyer came back from checkout. Paired with begin_checkout this is the first
  // honest read on how many started checkouts actually complete — client-side,
  // so it survives fulfilment being manual.
  purchaseLanded: () => track("purchase_landed", {}),
  // Entitlement actually appeared. `seconds` is how long the buyer waited on the
  // activation page — with fulfilment done by hand, this is the only measure of
  // how long that actually takes.
  proActivated: (seconds: number) => track("pro_activated", { seconds }),
  // The post-signup welcome sheet was shown. Currently unreachable: since
  // 2026-09-01 every new account goes to /pricing instead, so nothing sets the
  // `welcome=1` flag this depends on. Kept so the sheet can be put back — see
  // lib/new-account.ts — but expect a flat zero until then.
  welcomeShown: () => track("welcome_shown", {}),
  // A new account landed on /pricing. Since 2026-09-01 this is every sign-up,
  // gated or not, so it should track sign_up one for one — a gap between them
  // means the redirect is losing people.
  newAccountPricingShown: () => track("new_account_pricing_shown", {}),
  // ...and walked past the plans, back to whatever they were doing. Its own
  // event because it used to fire upgrade_click, which counted everyone who
  // declined as someone who showed buying intent.
  newAccountPricingSkip: (dest: string) => track("new_account_pricing_skip", { dest }),
  // Which worked example a visitor opened. Tells us whether the hero demo is
  // doing any work now that AI itself needs an account.
  aiDemoOpened: (example: string) => track("ai_demo_opened", { example }),
  /**
   * Someone clicked something that asks for money.
   *
   * The one number that says whether pricing works, which is why what does
   * *not* belong in it matters as much as what does. Three call sites were
   * firing this for things nobody chose: declining the plans on /pricing, being
   * refused a Pro-only template, and clicking "log in" at the download gate.
   * All three are now their own events below. A gate closing on someone is not
   * them reaching for their card, and counting it that way makes the funnel
   * look healthiest exactly where it is failing.
   */
  upgradeClick: (location: string) => track("upgrade_click", { location }),
  /**
   * The plans were seen. Once per session, so it is a denominator rather than
   * a count of how often people refresh.
   *
   * Nothing recorded a /pricing view in our own table before this, so "reached
   * the plans and chose nothing" — the largest group on the page, and the one
   * worth understanding — could not be counted at all.
   */
  pricingViewed: (source: string) => track("pricing_viewed", { source }),
  // pro_template_blocked is retired: since 2026-10-24 every template is free to
  // build, so nothing refuses one. The name stays in lib/analytics-events.ts so
  // its history still shows on the dashboard.
  /**
   * The download paywall opened: a non-Pro visitor pressed Download.
   *
   * The denominator for the paywall's own CTA, upgrade_click{download_paywall},
   * and for "Download with watermark". `state` is free (logged in) or anon.
   */
  paywallShown: (format: string, state: "free" | "anon", receiptId?: string, origin?: string) =>
    track("paywall_shown", { format, state, receipt_id: receiptId, ...(origin ? { origin } : {}) }),
  /**
   * A clean download was asked for and refused, and why.
   *
   * Since 2026-10-24 every non-Pro download is watermarked, so `watermark` is
   * the normal reason. `login`, `brand` and `unavailable` are kept in the type
   * for the dashboard's history and are no longer sent by the builder.
   */
  downloadBlocked: (
    reason: "login" | "watermark" | "brand" | "unavailable",
    format: string,
    receiptId?: string
  ) => track("download_blocked", { reason, format, receipt_id: receiptId }),
  /**
   * Left for the sign-up form, and what sent them.
   *
   * `download_gate`, `ai_gate` or a plain CTA. The pair signup_started →
   * sign_up is what answers the plan's question "does sign-up fail after the
   * download gate?" — previously the download gate's own button counted as
   * upgrade_click, so a person turned away at it looked like a shopper.
   */
  signupStarted: (entry: string) => track("signup_started", { entry }),
  /**
   * The receipt is actually finished: a merchant name, at least one priced
   * item, and a total above zero.
   *
   * builder_opened and edit_started both fire for someone who typed one
   * character and left. This is the first event in the funnel that means a real
   * receipt exists, which makes it the honest denominator for every download
   * ratio. Fires once per receipt — `receipt_id` is what keeps it once.
   */
  receiptCompleted: (receiptId: string, template?: string) =>
    track("receipt_completed", {
      receipt_id: receiptId,
      template,
      template_type: template ? "brand" : "generic",
    }),
  // Took the free plan from /pricing. The counterpart to begin_checkout: with
  // every new account landing on the plans, these two and the people who leave
  // without touching either are the whole outcome of that page.
  selectFreePlan: (dest: string) => track("select_free_plan", { dest }),
  // Both fire only on a confirmed session. Google and email-confirmation links
  // resolve server-side, so app/auth/callback/route.ts marks its redirect and
  // components/AuthEventBeacon.tsx fires these from the destination — otherwise
  // a Google account never appeared in the sign-up funnel at all.
  signIn: (method: string) => track("login", { method }),
  signUp: (method: string) => track("sign_up", { method }),
  // Intent, not success. `login` used to be fired at the click for Google and
  // at the session for a password, which made the two impossible to compare and
  // silently counted everyone who abandoned at Google's account chooser.
  loginAttempt: (method: string) => track("login_attempt", { method }),
  // Why an account could not be created or entered. `reason` is a fixed code
  // from classifyAuthError, never the raw server text and never the address:
  // already_registered, invalid_email, rate_limited, weak_password,
  // signups_disabled, empty_response, other.
  //
  // These exist because sign-ups were failing in production with an empty
  // server body — the whole reason classifyAuthError was written — and nothing
  // recorded it. The funnel showed a sign-up that simply never happened.
  signUpError: (reason: string) => track("sign_up_error", { reason }),
  signInError: (reason: string) => track("login_error", { reason }),
  newsletterSignup: (source: string) => track("newsletter_signup", { source }),
  scrollDepth: (percent: number) => track("scroll_depth", { percent }),

  // ---- builder funnel: where users engage vs. drop off ----
  // How the builder was entered (blank, a chosen template, AI handoff, a
  // restored draft, or a saved/shared receipt link).
  builderOpened: (source: "blank" | "template" | "ai" | "draft" | "receipt") =>
    track("builder_opened", { source }),
  // First real edit the user makes — the key "did they actually try?" signal.
  editStarted: (template?: string) => track("edit_started", { template }),
  selectTemplate: (template: string) => track("select_template", { template }),
  saveReceipt: (target: "account" | "template") =>
    track("save_receipt", { target }),
  // A free user hit the watermark wall on download — the upgrade decision point.
  watermarkPrompt: (format: string) => track("watermark_prompt", { format }),
  // Download intent — fired on every download-button click, before the login or
  // watermark gate. `state` (pro/free/anon) lets us split the preview →
  // download-attempt drop by which gate the user then hits.
  downloadClick: (format: string, state: "pro" | "free" | "anon") =>
    track("download_click", { format, state }),
  // The export itself threw — the file never left. Without this a paid buyer
  // whose download failed looks the same as one who never pressed the button.
  // `reason` (2026-11-18): the error's name and message, so the next failure
  // can be diagnosed instead of guessed at.
  downloadFailed: (format: string, pro: boolean, reason?: string) =>
    track("download_failed", { format, pro, reason }),

  // ---- reviews ----
  // The post-download review card. shown/clicked/dismissed together give the
  // click-through rate on the ask. The reviews themselves land on a third-party
  // profile we cannot read back, so this is the only part of that funnel we can
  // measure. See components/builder/ReviewPrompt.tsx.
  reviewPromptShown: () => track("review_prompt_shown", {}),
  reviewPromptClicked: () => track("review_prompt_clicked", {}),
  reviewPromptDismissed: () => track("review_prompt_dismissed", {}),

  // ---- hand-offs from blog posts and receipt-help guides ----
  // The in-article button card. `location` is "blog_card" or
  // "receipt_help_card". Whether the click reached a sell page is already
  // recorded by `sell_reached`; this says which button sent it.
  handoffClick: (location: string) => track("handoff_click", { location }),
  // The bottom bar: shown / click / dismissed give its click-through rate and
  // how many visitors close it. `location` is "blog" or "receipt_help".
  offerBarShown: (location: string) => track("offer_bar_shown", { location }),
  offerBarClick: (location: string) => track("offer_bar_click", { location }),
  offerBarDismissed: (location: string) => track("offer_bar_dismissed", { location }),
  // Phone builder: the preview was opened. `via` is "tab" (the bar's
  // Preview button), "peek" (Full receipt on the receipt above the form) or
  // "download_bar" (the bar's Download button).
  builderPreview: (via: "tab" | "peek" | "download_bar") => track("builder_preview", { via }),
  // Once per builder page view, when it is first hidden or left. Most people
  // who open the builder and never edit send nothing else, so without this
  // row a two-second bounce and a two-minute look read the same.
  builderLeft: (p: {
    seconds: number;
    edited: boolean;
    completed: boolean;
    download_clicked: boolean;
    /** "edit" or "preview" on a phone; "desktop" where both panes show. */
    tab: string;
  }) => track("builder_left", p),
};
