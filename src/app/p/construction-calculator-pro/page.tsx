"use client";

import React, { useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Home, HardHat, ArrowRight, Lock } from "lucide-react";
import { GATEWAY_ROLE_STORAGE_KEY } from "@/config/landingConfig";
import { trackEvent } from "@/components/TrackingScripts";
import Footer from "@/components/Footer";

function GatewayContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isBundleMode = searchParams.get("bundle") === "true";

  // Build destination URL while preserving all tracking/query parameters (utm_*, fbclid, etc.)
  const buildRoleHref = (role: "homeowner" | "contractor", includeBundle: boolean) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("for");
    if (includeBundle) {
      params.set("bundle", "true");
    } else {
      params.delete("bundle");
    }
    const qs = params.toString();
    return `/p/construction-calculator-pro/${role}${qs ? `?${qs}` : ""}`;
  };

  // Build URL that removes ?bundle while keeping utm_*, fbclid, etc.
  const buildCalculatorOnlyHref = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("bundle");
    const qs = params.toString();
    return `/p/construction-calculator-pro${qs ? `?${qs}` : ""}`;
  };

  // Respect explicit ?for=homeowner or ?for=contractor link parameter
  useEffect(() => {
    const forParam = searchParams.get("for");
    if (forParam === "homeowner" || forParam === "contractor") {
      try {
        localStorage.setItem(GATEWAY_ROLE_STORAGE_KEY, forParam);
      } catch {
        // Ignore storage restrictions
      }
      trackEvent("gateway_choice", { role: forParam, source: "query_param" });
      const params = new URLSearchParams(searchParams.toString());
      params.delete("for");
      const qs = params.toString();
      router.replace(`/p/construction-calculator-pro/${forParam}${qs ? `?${qs}` : ""}`);
    }
  }, [searchParams, router]);

  const handleRoleSelect = (role: "homeowner" | "contractor") => {
    try {
      localStorage.setItem(GATEWAY_ROLE_STORAGE_KEY, role);
    } catch {
      // Ignore storage restrictions
    }
    trackEvent("gateway_choice", {
      role,
      source: isBundleMode ? "gateway_bundle_row" : "gateway_row",
    });
  };

  return (
    <div
      className="min-h-[100dvh] w-full overflow-x-hidden bg-slate-50 text-slate-900 flex flex-col selection:bg-amber-500 selection:text-slate-950"
      style={{ fontFamily: "var(--font-heading)" }}
    >
      {/* 1. Centered ThinkTools Logo Only (Matching Landing Page Header Navy #011c37) */}
      <header className="w-full bg-[#011c37] border-b border-slate-800/80 shadow-md shrink-0">
        <div className="max-w-[520px] mx-auto px-4 h-13 sm:h-14 flex items-center justify-center">
          <Link href="/" className="inline-flex items-center">
            <Image
              src="/logo.png"
              alt="ThinkTools"
              width={170}
              height={42}
              priority
              className="h-7 sm:h-8.5 w-auto object-contain"
            />
          </Link>
        </div>
      </header>

      {/* First-Screen Above-the-Fold Choice Layout (Matching Landing Page Blueprint Grid) */}
      <main className="min-h-[calc(100dvh-3.25rem)] sm:min-h-[calc(100dvh-3.5rem)] w-full min-w-0 flex flex-col justify-center px-4 py-4 sm:py-6 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] bg-[size:32px_32px]">
        <div className="max-w-[520px] w-full min-w-0 mx-auto flex flex-col">
          {/* 2. Headline & Sub line */}
          <div className="text-center mb-4 sm:mb-6">
            <h1 className="text-[24px] min-[375px]:text-[26px] sm:text-[32px] font-black text-slate-950 leading-[1.18] tracking-tight break-words">
              {isBundleMode ? (
                "4-in-1 Bundle: ₹499 one-time"
              ) : (
                <>
                  Before You Spend ₹1 on Site
                  <br />
                  Know Your Exact Cost in Excel.
                </>
              )}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5 font-medium">
              Tap the one that fits you
            </p>
          </div>

          {/* 3. Two Stacked Choice Rows */}
          <div className="flex flex-col gap-3 sm:gap-3.5">
            {/* Row 1: Homeowner (Amber #f59e0b, Slate-950 text, House line icon) */}
            <Link
              href={buildRoleHref("homeowner", isBundleMode)}
              onClick={() => handleRoleSelect("homeowner")}
              className="group w-full rounded-2xl bg-amber-500 hover:bg-amber-400 active:scale-[0.99] text-slate-950 border-2 border-amber-400 px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 shadow-md shadow-amber-500/20 transition-all"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-950/10 flex items-center justify-center shrink-0">
                  <Home className="w-5 h-5 sm:w-6 sm:h-6 text-slate-950 stroke-[2.2]" />
                </div>
                <div className="min-w-0">
                  <div className="text-base sm:text-lg font-extrabold leading-snug">
                    {isBundleMode ? "Homeowner bundle" : "I'm building my house"}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-900/85 leading-snug mt-0.5">
                    {isBundleMode
                      ? "Calculator + Budget, Payment and Quality tools"
                      : "Plan the budget and check bills"}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-950 shrink-0 stroke-[2.5] group-hover:translate-x-0.5 transition-transform" />
            </Link>

            {/* Row 2: Contractor (White, Slate-950 text, Blue #1d4ed8 HardHat icon) */}
            <Link
              href={buildRoleHref("contractor", isBundleMode)}
              onClick={() => handleRoleSelect("contractor")}
              className="group w-full rounded-2xl bg-white hover:bg-blue-50/40 active:scale-[0.99] text-slate-950 border-2 border-blue-500/80 px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                  <HardHat className="w-5 h-5 sm:w-6 sm:h-6 text-[#1d4ed8] stroke-[2.2]" />
                </div>
                <div className="min-w-0">
                  <div className="text-base sm:text-lg font-extrabold leading-snug">
                    {isBundleMode ? "Contractor bundle" : "I'm a contractor"}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600 leading-snug mt-0.5">
                    {isBundleMode
                      ? "Calculator + Expense, Wage and Collection tools"
                      : "Quote clients and track margin"}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-950 shrink-0 stroke-[2.5] group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Bundle mode small link to switch back to ₹299 calculator only */}
          {isBundleMode && (
            <div className="text-center mt-2.5">
              <Link
                href={buildCalculatorOnlyHref()}
                className="text-xs text-slate-600 hover:text-slate-950 underline underline-offset-4 transition-colors font-medium"
              >
                Only need the calculator? Get it for ₹299
              </Link>
            </div>
          )}

          {/* Simple Yellow-to-Green Reassurance Strip */}
          <div className="mt-3 sm:mt-4 rounded-xl bg-emerald-50 border border-emerald-300 px-3 py-2 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-center sm:text-left">
            <p className="text-[11px] sm:text-xs font-bold text-emerald-950 leading-snug">
              No Excel skills needed — type in yellow, you get the result
            </p>
            <div className="inline-flex items-center gap-1 text-[10px] font-mono shrink-0">
              <span className="px-1.5 py-0.5 rounded bg-amber-200 border border-amber-400 text-slate-950 font-bold">
                12 ft
              </span>
              <span className="text-slate-500 font-bold">×</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-200 border border-amber-400 text-slate-950 font-bold">
                10 ft
              </span>
              <span className="text-emerald-700 font-black">→</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-600 text-white font-bold inline-flex items-center gap-1">
                <Lock className="w-2.5 h-2.5" />
                <span>120 sq.ft</span>
              </span>
            </div>
          </div>

          {/* 4. Thin Divider + Price & Experience */}
          <div className="border-t border-slate-200 mt-4 sm:mt-6 pt-3.5 sm:pt-4 text-center space-y-1">
            <div className="text-base sm:text-lg font-extrabold text-emerald-700">
              {isBundleMode ? "₹499 one-time" : "₹299 one-time"}
            </div>
            <p className="text-xs sm:text-[13px] text-slate-600">
              No subscription · Sent to your email · Needs Microsoft Excel
            </p>
            <p className="text-xs sm:text-sm font-bold text-slate-900 pt-0.5">
              Designed with Experience of 10+ Years in Construction
            </p>
          </div>

        </div>
      </main>

      {/* Footer below the first screen */}
      <Footer />
    </div>
  );
}

export default function ConstructionCalculatorGatewayPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <GatewayContent />
    </Suspense>
  );
}
