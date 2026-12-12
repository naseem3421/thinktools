"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  Mail,
  ArrowLeft,
  ExternalLink,
  ShieldCheck,
  ShieldAlert,
  Clock,
  HelpCircle,
  Download,
  FileSpreadsheet,
  Lock,
  ArrowRight
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ADDON_PRODUCTS, AddonProduct } from "@/data/products";

function DownloadContent() {
  const searchParams = useSearchParams();
  const rawOrderId = searchParams.get("order_id");
  const urlOrderId = rawOrderId || "";
  const addonsParam = searchParams.get("addons") || "";
  const token = searchParams.get("token") || "";
  const amountParam = searchParams.get("amount") || "";

  const [verifyState, setVerifyState] = useState<"checking" | "verified" | "invalid">(
    token ? "checking" : "invalid"
  );
  const [verifiedOrderId, setVerifiedOrderId] = useState<string>(urlOrderId);
  const [verifiedAddonIds, setVerifiedAddonIds] = useState<string[]>([]);

  useEffect(() => {
    if (!token) {
      setVerifyState("invalid");
      return;
    }
    let cancelled = false;
    fetch(`/api/verify-token?token=${encodeURIComponent(token)}`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        if (data?.valid) {
          setVerifiedOrderId(String(data.order_id || urlOrderId || ""));
          setVerifiedAddonIds(Array.isArray(data.addon_ids) ? data.addon_ids : []);
          setVerifyState("verified");
        } else {
          setVerifyState("invalid");
        }
      })
      .catch(() => {
        if (!cancelled) setVerifyState("invalid");
      });
    return () => {
      cancelled = true;
    };
  }, [token, urlOrderId]);

  const orderId = verifiedOrderId || urlOrderId;

  // Strictly require server-verified download token before showing downloads or firing Purchase
  const isAuthorized = verifyState === "verified";

  const effectiveAddonIds = verifiedAddonIds.length > 0
    ? verifiedAddonIds
    : addonsParam
    ? addonsParam.split(",").map((id) => id.trim()).filter(Boolean)
    : [];

  const purchasedAddons: AddonProduct[] = effectiveAddonIds
    .map((id) => ADDON_PRODUCTS[id])
    .filter(Boolean);

  // Compute authoritative order value
  const rawAmount = parseFloat(amountParam);
  const calculatedBase = 299;
  const calculatedAddons = purchasedAddons.reduce((sum, a) => sum + a.price, 0);
  const calculatedDiscount = purchasedAddons.length >= 6 ? 194 : purchasedAddons.length >= 3 ? 97 : 0;
  const defaultAmount = calculatedBase + calculatedAddons - calculatedDiscount;
  const purchaseValue = !isNaN(rawAmount) && rawAmount > 0 ? rawAmount : defaultAmount;

  // Exactly ONE browser-side Purchase event with matching eventID = "purchase_" + orderId
  // Fired ONLY when server-verified token is confirmed; protected against reloads
  const purchaseFiredRef = useRef(false);

  useEffect(() => {
    if (verifyState !== "verified") return;
    if (!orderId || orderId === "TT-839201") return;
    if (purchaseFiredRef.current) return;

    const storageKey = `thinktools_purchased_${orderId}`;
    try {
      if (window.sessionStorage?.getItem(storageKey) || window.localStorage?.getItem(storageKey)) {
        purchaseFiredRef.current = true;
        return;
      }
    } catch {
      // Ignore storage restrictions in private browsing modes
    }

    const eventId = `purchase_${String(orderId).trim()}`;
    const productSlug = "construction-calculator-pro";
    const contentIds = [productSlug, ...purchasedAddons.map((a) => a.id)];
    const numItems = 1 + purchasedAddons.length;

    // The Meta Pixel loads lazily, so fbq may not exist yet when this runs.
    // Only mark the order as tracked once the event has really been sent.
    const tryFire = (): boolean => {
      if (typeof window.fbq !== "function") return false;
      if (purchaseFiredRef.current) return true;
      purchaseFiredRef.current = true;
      try {
        window.sessionStorage?.setItem(storageKey, "1");
        window.localStorage?.setItem(storageKey, "1");
      } catch {
        // Ignore storage restrictions in private browsing modes
      }

      // 1. Meta Pixel Purchase with the same eventID the server (CAPI) uses, so Meta dedupes
      window.fbq(
        "track",
        "Purchase",
        {
          value: purchaseValue,
          currency: "INR",
          content_ids: contentIds,
          content_type: "product",
          num_items: numItems,
        },
        { eventID: eventId }
      );

      // 2. GA4 purchase for consistency
      if (typeof window.gtag === "function") {
        window.gtag("event", "purchase", {
          transaction_id: String(orderId),
          value: purchaseValue,
          currency: "INR",
          items: [
            { item_id: productSlug, item_name: "Construction Calculator Pro" },
            ...purchasedAddons.map((a) => ({ item_id: a.id, item_name: a.title })),
          ],
        });
      }
      return true;
    };

    if (tryFire()) return;
    let attempts = 0;
    const timer = setInterval(() => {
      attempts += 1;
      if (tryFire() || attempts >= 40) clearInterval(timer);
    }, 500);
    return () => clearInterval(timer);
  }, [verifyState, orderId, purchaseValue, addonsParam]);

  if (verifyState === "checking") {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center text-slate-600 text-sm">
        Verifying your purchase...
      </div>
    );
  }

  // If unauthorized, render the verification-required block immediately
  if (!isAuthorized) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center">
        <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950 text-white p-7 sm:p-12 border-2 border-amber-500/40 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/15 rounded-full blur-[90px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-400/40 text-amber-400 flex items-center justify-center shadow-inner">
              <Lock className="w-8 h-8" />
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              <span>Order Verification Required</span>
            </div>

            <div className="space-y-3 max-w-lg">
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                No Active Purchase Found
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                No active purchase found. If you have already purchased, please open the access link sent to your email. Otherwise, get your license below.
              </p>
            </div>

            <div className="w-full pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/p/construction-calculator-pro"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/25 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Get Construction Calculator Pro (₹299 / ₹499)</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </Link>
            </div>

            <div className="pt-4 border-t border-white/10 w-full text-xs text-slate-400 space-y-1">
              <p>
                Already paid? Check your inbox (or spam folder) for an email from{" "}
                <strong className="text-slate-200">orders@thinktools.in</strong>.
              </p>
              <p>
                Need assistance? Contact{" "}
                <a href="mailto:orders@thinktools.in" className="text-amber-400 underline font-semibold">
                  orders@thinktools.in
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-slate-600 hover:text-slate-900 font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Thinktools Homepage</span>
          </Link>
        </div>
      </div>
    );
  }

  // Authorized path: Construct download URLs with signed token
  const mainDownloadUrl = `/api/download?file=main&token=${encodeURIComponent(token)}${orderId ? `&order_id=${encodeURIComponent(orderId)}` : ""}`;

  const displayGreeting = "Valued Builder";
  const displayEmail = "your registered email address";
  const emailClientUrl = "mailto:";

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      {/* Success Badge */}
      <div className="text-center space-y-3 mb-8 sm:mb-10">
        <div className="w-16 h-16 rounded-3xl bg-emerald-100 border border-emerald-300 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <span className="inline-block text-xs uppercase font-bold tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-1 rounded-full">
          Payment Confirmed • Digital Files Dispatched
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Check Your Email, {displayGreeting}!
        </h1>
        <p className="text-slate-600 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
          Your complete <strong className="text-slate-900">Construction Calculator Pro Package</strong> has been sent directly to:
          <br />
          <span className="inline-block mt-1 font-mono font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-lg text-sm sm:text-base">
            {displayEmail}
          </span>
        </p>
      </div>

      <div className="space-y-6">
        {/* EMAIL DISPATCH CONFIRMATION CARD */}
        <div className="relative rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950 text-white p-6 sm:p-9 border-2 border-amber-500/50 shadow-2xl overflow-hidden">
          {/* Decorative ambient background accents */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/15 rounded-full blur-[90px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>Direct Attachment Inside Your Email</span>
            </div>

            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Toolkit Delivered to Your Inbox
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                For security and permanent offline access, your files are attached directly to your confirmation email as a single master archive:
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 w-full max-w-lg text-left space-y-2 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-white/10">
                <span className="text-slate-400 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  Attached File:
                </span>
                <span className="font-mono font-bold text-amber-300">
                  Construction_Calculator_Pro_Excel.zip (2.3 MB)
                </span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-white/10">
                <span className="text-slate-400 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  Sent From:
                </span>
                <span className="font-mono text-slate-200">orders@thinktools.in</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-400 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                  Delivery Status:
                </span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Dispatched (Arrives in 1–2 mins)
                </span>
              </div>
            </div>

            <div className="w-full sm:w-auto pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                id="btn-direct-download"
                href={mainDownloadUrl}
                download="Construction_Calculator_Pro_Excel.zip"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-base shadow-xl shadow-amber-500/25 transition-all transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Download className="w-5 h-5 text-slate-950 stroke-[2.5]" />
                <span>Download Files Now (.zip)</span>
              </a>

              <a
                id="btn-open-email"
                href={emailClientUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/20 transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4 text-amber-400" />
                <span>Open Email</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

            <p className="text-xs text-slate-400 font-mono">
              Order Reference: <strong className="text-slate-300">#{orderId}</strong>
            </p>
          </div>
        </div>

        {/* PURCHASED ADD-ON TOOLS */}
        {purchasedAddons.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <FileSpreadsheet className="w-4.5 h-4.5 text-amber-600" />
                <span>Your Companion Add-On Tools ({purchasedAddons.length})</span>
              </div>
              <span className="text-[11px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                Verified Included
              </span>
            </div>
            <div className="space-y-3">
              {purchasedAddons.map((addon) => (
                <div
                  key={addon.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                >
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{addon.title}</h4>
                    <p className="text-slate-600 mt-0.5">{addon.description}</p>
                    <span className="inline-block mt-1 text-[10px] text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded font-mono font-semibold">
                      Format: {addon.fileFormat}
                    </span>
                  </div>
                  <div className="text-left sm:text-right shrink-0 pt-2 sm:pt-0 flex flex-wrap items-center gap-2">
                    <a
                      href={token ? `/api/download?file=${addon.id}&token=${encodeURIComponent(token)}&order_id=${encodeURIComponent(orderId)}` : `/api/download?file=${addon.id}&order_id=${encodeURIComponent(orderId)}`}
                      download={`${addon.id}.zip`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm transition-all cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Download (.zip)</span>
                    </a>
                    <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold bg-emerald-100/70 px-2.5 py-1 rounded-lg text-xs">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      In Email
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HOW TO OPEN .ZIP ON PHONE / LAPTOP */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <FileSpreadsheet className="w-4.5 h-4.5 text-emerald-600" />
            <span>How to Unzip &amp; Open in Microsoft Excel</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <strong className="text-slate-900 block mb-1">1. Android Phone</strong>
              <span>Open your <strong>Files</strong> app &rarr; Downloads &rarr; tap the <code>.zip</code> &rarr; tap <strong>Extract</strong>, then open the <code>.xlsx</code> file in the free Microsoft Excel app.</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <strong className="text-slate-900 block mb-1">2. iPhone / iPad</strong>
              <span>Open the <strong>Files</strong> app &rarr; tap the <code>.zip</code> once to unzip automatically &rarr; open the folder and tap <code>Construction_Calculator_Pro.xlsx</code>.</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <strong className="text-slate-900 block mb-1">3. Windows / Mac</strong>
              <span>Right-click the downloaded <code>.zip</code> &rarr; <strong>Extract All</strong> (or double-click on Mac), then open the <code>.xlsx</code> file in Microsoft Excel.</span>
            </div>
          </div>
        </div>

        {/* HELPFUL TIPS CARD */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <HelpCircle className="w-4.5 h-4.5 text-amber-600" />
            <span>Don&apos;t see the email yet?</span>
          </div>
          <ul className="text-xs text-slate-600 space-y-2 leading-relaxed list-disc list-inside">
            <li>
              Please check your <strong>Spam / Junk</strong> folder or the <strong>Promotions / Updates</strong> tab in your email provider.
            </li>
            <li>
              Search for subject: <strong className="text-slate-800">&quot;Your Construction Calculator Pro Package&quot;</strong> or sender <strong className="text-slate-800">orders@thinktools.in</strong>.
            </li>
            <li>
              In rare cases, email providers take 2–3 minutes to scan attachments before showing them in your inbox.
            </li>
            <li>
              Need immediate help or manual re-dispatch? Reply or email us anytime at <a href="mailto:support@thinktools.in" className="text-amber-700 underline font-semibold">support@thinktools.in</a> with your Order ID <strong className="text-slate-800">#{orderId}</strong>.
            </li>
          </ul>
          <div className="pt-2">
            <a
              href={`https://wa.me/918838742062?text=${encodeURIComponent(
                `Hi Thinktools! I need help opening my Construction Calculator Pro files (Order ID: ${orderId || "N/A"}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs shadow-xs transition-colors"
            >
              <span>Need help opening the file? Message on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Back Link */}
        <div className="border border-slate-200 bg-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 shadow-sm text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span>Official Digital Goods Receipt • Thinktools.in</span>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-amber-800 hover:text-amber-900 font-semibold transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Thinktools Store</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Header isFocusMode={false} />
      <main className="flex-1">
        <Suspense fallback={<div className="text-center py-20 text-slate-500">Loading order details...</div>}>
          <DownloadContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
