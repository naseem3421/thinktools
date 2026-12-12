"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X, Check } from "lucide-react";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem("thinktools_cookie_consent");
      if (!consent) {
        // Show after a brief delay so it feels smooth
        const timer = setTimeout(() => setIsVisible(true), 1500);
        return () => clearTimeout(timer);
      }
    } catch {
      // LocalStorage unavailable
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem("thinktools_cookie_consent", "accepted");
      window.dispatchEvent(new Event("thinktools_cookie_consent_accepted"));
    } catch {}
    setIsVisible(false);
  };

  const handleDismiss = () => {
    try {
      localStorage.setItem("thinktools_cookie_consent", "dismissed");
    } catch {}
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent banner"
      className="fixed bottom-2 left-2 right-2 sm:bottom-4 sm:left-auto sm:right-6 sm:max-w-md z-40 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-slate-900/95 backdrop-blur-md text-white border border-slate-700/80 shadow-xl animate-in fade-in slide-in-from-bottom-2 duration-300 font-sans"
    >
      <div className="flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Cookie className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <p className="text-[11px] sm:text-xs text-slate-200 truncate sm:whitespace-normal">
            We use cookies for checkout &amp; analytics.{" "}
            <Link
              href="/privacy-policy"
              className="text-amber-400 underline underline-offset-2 hover:text-amber-300 font-semibold"
            >
              Policy
            </Link>
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleAccept}
            className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
          >
            <Check className="w-3 h-3 stroke-[2.5]" />
            <span>OK</span>
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Close cookie banner"
            className="text-slate-400 hover:text-white transition-colors cursor-pointer p-1 rounded-lg hover:bg-slate-800"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
