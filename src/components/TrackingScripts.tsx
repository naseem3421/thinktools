"use client";

import React, { useEffect, useRef, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { getStoredHashes, getVisitorId } from "@/lib/visitorIdentity";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clientParamBuilder?: {
      processAndCollectAllParams: (url: string, getIpFn?: () => Promise<string>) => Promise<Record<string, string>>;
      getFbc: () => string;
      getFbp: () => string;
      getClientIpAddress: () => string;
      getNormalizedAndHashedPII: (value: string, dataType: string) => string;
    };
  }
}

async function fetchClientIpForParamBuilder(): Promise<string> {
  try {
    const res = await fetch("/api/client-ip", { cache: "no-store" });
    if (!res.ok) return "";
    return (await res.text()).trim();
  } catch {
    return "";
  }
}

function runClientParamBuilder() {
  if (typeof window === "undefined") return;
  try {
    if (localStorage.getItem("thinktools_cookie_consent") === "dismissed") return;
  } catch {}
  const builder = window.clientParamBuilder;
  if (!builder || typeof builder.processAndCollectAllParams !== "function") return;
  builder.processAndCollectAllParams(window.location.href, fetchClientIpForParamBuilder).catch(() => {});
}

export type TrackingEventName =
  | "PageView"
  | "ViewContent"
  | "InitiateCheckout"
  | "Purchase"
  | "gateway_choice"
  | "buy_button_click"
  | "tier_select";

const STANDARD_META_EVENTS: ReadonlySet<TrackingEventName> = new Set([
  "PageView",
  "ViewContent",
  "InitiateCheckout",
  "Purchase",
]);

export interface TrackingEventParams {
  content_name?: string;
  content_ids?: string[];
  content_type?: string;
  value?: number;
  currency?: string;
  transaction_id?: string;
  [key: string]: unknown;
}

export interface TrackingEventOptions {
  eventID?: string;
}

// Browsing events mirrored to our own Conversions API endpoint (/api/track).
// InitiateCheckout and Purchase are sent server-side by create-order / verify-payment instead.
const SERVER_MIRRORED_EVENTS: ReadonlySet<TrackingEventName> = new Set(["PageView", "ViewContent"]);

function createEventId(eventName: TrackingEventName): string {
  return `${eventName.toLowerCase()}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Sends the server copy of a browser event with the same event_id so Meta deduplicates them.
 */
function sendServerEvent(eventName: TrackingEventName, eventId: string, params?: TrackingEventParams) {
  try {
    getVisitorId(); // make sure the tt_eid cookie exists so the server mirror can read it
    const builder = window.clientParamBuilder;
    const payload = JSON.stringify({
      event_name: eventName,
      event_id: eventId,
      event_source_url: window.location.href,
      custom_data: params,
      user_hashes: getStoredHashes(),
      fbp: builder?.getFbp?.() || undefined,
      fbc: builder?.getFbc?.() || undefined,
      client_ip_address: builder?.getClientIpAddress?.() || undefined,
    });
    if (typeof navigator.sendBeacon === "function") {
      navigator.sendBeacon("/api/track", new Blob([payload], { type: "application/json" }));
      return;
    }
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Tracking must never break the page
  }
}

/**
 * Global telemetry dispatcher for Meta Pixel and GA4.
 * Never passes unhashed personally identifiable information (PII) to client scripts.
 */
export function trackEvent(
  eventName: TrackingEventName,
  params?: TrackingEventParams,
  options?: TrackingEventOptions
) {
  if (typeof window === "undefined") return;

  // 1. Meta Pixel (+ deduplicated server copy for browsing events)
  if (typeof window.fbq === "function") {
    const isStandard = STANDARD_META_EVENTS.has(eventName);
    const fbqMethod = isStandard ? "track" : "trackCustom";
    const isMirrored = SERVER_MIRRORED_EVENTS.has(eventName);
    const eventID = options?.eventID || (isMirrored ? createEventId(eventName) : undefined);
    if (eventID) {
      window.fbq(fbqMethod, eventName, params, { eventID });
    } else {
      window.fbq(fbqMethod, eventName, params);
    }
    if (isMirrored && eventID) {
      sendServerEvent(eventName, eventID, params);
    }
  }

  // 2. Google Analytics 4 (if configured)
  if (typeof window.gtag === "function") {
    const gaEventMap: Record<string, string> = {
      PageView: "page_view",
      ViewContent: "view_item",
      InitiateCheckout: "begin_checkout",
      Purchase: "purchase",
    };
    window.gtag("event", gaEventMap[eventName] || eventName, params);
  }
}

/**
 * Listens to Next.js App Router client-side route transitions and dispatches
 * PageView on navigation while preventing duplicate PageView on initial page load.
 */
function MetaPixelRouteTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isInitialMount = useRef(true);
  const lastTrackedUrl = useRef<string | null>(null);

  useEffect(() => {
    const query = searchParams?.toString();
    const currentUrl = pathname + (query ? `?${query}` : "");

    // Skip the initial mount because the base inline script fires PageView on initial HTML load
    if (isInitialMount.current) {
      isInitialMount.current = false;
      lastTrackedUrl.current = currentUrl;
      return;
    }

    // Only fire PageView if the URL actually changed during client-side navigation
    if (lastTrackedUrl.current !== currentUrl) {
      lastTrackedUrl.current = currentUrl;
      runClientParamBuilder();

      if (typeof window !== "undefined" && typeof window.fbq === "function") {
        const eventID = createEventId("PageView");
        window.fbq("track", "PageView", {}, { eventID });
        sendServerEvent("PageView", eventID);
      }

      const activeGaId = process.env.NEXT_PUBLIC_GA4_ID || "G-E8KZSPYVY1";
      if (
        typeof window !== "undefined" &&
        typeof window.gtag === "function" &&
        activeGaId
      ) {
        window.gtag("config", activeGaId, {
          page_path: currentUrl,
        });
      }
    }
  }, [pathname, searchParams]);

  return null;
}

/**
 * Root tracking component mounted once in RootLayout.
 * Reads NEXT_PUBLIC_META_PIXEL_ID and NEXT_PUBLIC_GA4_ID safely.
 */
export default function TrackingScripts() {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const gaId = process.env.NEXT_PUBLIC_GA4_ID || "G-E8KZSPYVY1";

  // Development warning if Pixel ID is not configured
  useEffect(() => {
    if (!pixelId && process.env.NODE_ENV === "development") {
      console.warn(
        "[Thinktools Tracking] NEXT_PUBLIC_META_PIXEL_ID is not configured in environment variables. Meta Pixel tracking is safely disabled."
      );
    }
  }, [pixelId]);

  useEffect(() => {
    const onConsent = () => runClientParamBuilder();
    window.addEventListener("thinktools_cookie_consent_accepted", onConsent);
    return () => window.removeEventListener("thinktools_cookie_consent_accepted", onConsent);
  }, []);

  return (
    <>
      {/* Meta Client-Side Parameter Builder SDK */}
      <Script
        id="meta-client-param-builder"
        src="/vendor/clientParamBuilder.bundle.js"
        strategy="afterInteractive"
        onLoad={runClientParamBuilder}
      />
      {/* Client-side route change tracker for App Router (wrapped in Suspense for useSearchParams) */}
      {(pixelId || gaId) && (
        <Suspense fallback={null}>
          <MetaPixelRouteTracker />
        </Suspense>
      )}

      {/* Meta Pixel Base Script */}
      {pixelId && (
        <>
          <Script
            id="meta-pixel"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                var um = {};
                try {
                  var eid = null;
                  var m = document.cookie.match(/(?:^|; )tt_eid=([^;]*)/);
                  eid = m ? decodeURIComponent(m[1]) : null;
                  if (!eid) {
                    eid = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
                    document.cookie = 'tt_eid=' + encodeURIComponent(eid) + ';path=/;max-age=63072000;SameSite=Lax' + (location.protocol === 'https:' ? ';Secure' : '');
                  }
                  var saved = JSON.parse(localStorage.getItem('tt_um') || '{}') || {};
                  ['em','ph','fn','ln'].forEach(function(k){ if (typeof saved[k] === 'string' && /^[a-f0-9]{64}$/.test(saved[k])) um[k] = saved[k]; });
                } catch (e) {}
                var ud = {};
                if (eid) ud.external_id = eid;
                for (var k in um) ud[k] = um[k];
                fbq('init', '${pixelId}', ud);
                (function(){
                  var id = 'pageview_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10);
                  fbq('track', 'PageView', {}, { eventID: id });
                  try {
                    var payload = JSON.stringify({ event_name: 'PageView', event_id: id, event_source_url: window.location.href, user_hashes: um });
                    if (navigator.sendBeacon) {
                      navigator.sendBeacon('/api/track', new Blob([payload], { type: 'application/json' }));
                    } else {
                      fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(function(){});
                    }
                  } catch (e) {}
                })();
              `,
            }}
          />
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        </>
      )}

      {/* Google Analytics 4 Script (optional) */}
      {gaId && (
        <>
          <Script
            strategy="lazyOnload"
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          />
          <Script
            id="ga4-init"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                });
              `,
            }}
          />
        </>
      )}
    </>
  );
}
