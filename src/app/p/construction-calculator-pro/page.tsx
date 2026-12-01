"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  FileSpreadsheet,
  Zap,
  Play,
  Search,
  CheckCircle2,
  Layers,
  FileText,
  Star,
  Building2,
  Home,
  Check,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { BUYERS_COUNT, GATEWAY_ROLE_STORAGE_KEY } from "@/config/landingConfig";
import { trackEvent } from "@/components/TrackingScripts";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import dynamic from "next/dynamic";

const CheckoutModal = dynamic(() => import("@/components/CheckoutModal"), {
  ssr: false,
});

const ReelPreviewModal = dynamic(() => import("@/components/ReelPreviewModal"), {
  ssr: false,
});

const SheetCatalogModal = dynamic(() => import("@/components/SheetCatalogModal"), {
  ssr: false,
});

function GatewayContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const product = PRODUCTS["construction-calculator-pro"];

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isReelModalOpen, setIsReelModalOpen] = useState(false);
  const [isSheetModalOpen, setIsSheetModalOpen] = useState(false);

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
      router.replace(`/p/construction-calculator-pro/${forParam}`);
    }
  }, [searchParams, router]);

  const handleRoleSelect = (role: "homeowner" | "contractor") => {
    try {
      localStorage.setItem(GATEWAY_ROLE_STORAGE_KEY, role);
    } catch {
      // Ignore storage restrictions
    }
    trackEvent("gateway_choice", { role, source: "gateway_card" });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-amber-500 selection:text-slate-950 font-sans">
      {/* Focused Navigation Header */}
      <Header
        isFocusMode={true}
        productTitle="Construction Calculator Pro"
        price={299}
        onCtaClick={() => setIsCheckoutOpen(true)}
      />

      {/* Top Launch Offer Ribbon */}
      <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 py-1.5 px-3 text-center text-[11px] sm:text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 shadow-xs">
        <Sparkles className="w-3.5 h-3.5 fill-current shrink-0" />
        <span>SPECIAL LAUNCH OFFER: ₹299/- • 40 MASTER CONNECTED EXCEL SHEETS • MADE FOR HOME OWNERS AND BUILDERS</span>
      </div>

      <main className="flex-1 pt-2.5 pb-20 sm:pt-6 sm:pb-24 px-3 sm:px-6">
        <div className="max-w-5xl mx-auto w-full">

          {/* Engineering Authority Badge & Compact Header */}
          <div className="text-center mb-3 sm:mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-[10px] sm:text-xs font-bold text-amber-950 mb-1.5 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              <span>Built by a Senior Civil Engineer • 10+ Years On-Site Experience</span>
            </div>

            {/* Page Heading */}
            <h1 className="text-xl min-[360px]:text-2xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight leading-tight">
              Know Your House Construction Cost in Excel — Before You Start Building.
            </h1>
            <p className="text-[11px] min-[360px]:text-xs sm:text-sm text-slate-600 mt-1 max-w-lg mx-auto leading-snug">
              Pick who you are below so we can show you the right tools:
            </p>
          </div>

          {/* THE 2 RICH INTERACTIVE ROLE CARDS (Side-by-Side) */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-6 mb-3 sm:mb-4">

            {/* ROLE 1: HOMEOWNER (Entire Card Clickable) */}
            <Link
              href="/p/construction-calculator-pro/homeowner"
              onClick={() => handleRoleSelect("homeowner")}
              className="relative rounded-2xl sm:rounded-3xl bg-white border-2 border-amber-400 hover:border-amber-500 shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col justify-between overflow-hidden group min-w-0 cursor-pointer"
            >
              <div className="p-2.5 min-[360px]:p-3 sm:p-6 flex flex-col h-full justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-2 sm:mb-4">
                    <div className="w-7 h-7 min-[360px]:w-8 min-[360px]:h-8 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-amber-50 border border-amber-200 text-base min-[360px]:text-lg sm:text-2xl flex items-center justify-center shadow-xs shrink-0">
                      🏡
                    </div>
                    <span className="px-1.5 sm:px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[8px] min-[360px]:text-[9px] sm:text-[10px] font-black uppercase tracking-wider">
                      Homeowner
                    </span>
                  </div>

                  <h2 className="text-[11px] min-[360px]:text-xs min-[420px]:text-sm sm:text-2xl font-black text-slate-950 tracking-tight leading-tight sm:leading-snug break-words">
                    I&apos;m building my own house
                  </h2>
                  <p className="text-[10px] sm:text-sm text-slate-600 mt-1 sm:mt-2 leading-tight sm:leading-relaxed break-words">
                    Know exact material costs and check contractor bills so you never overpay.
                  </p>

                  {/* 3 Short Feature Bullets */}
                  <div className="mt-2 sm:mt-5 pt-2 sm:pt-4 border-t border-slate-100 space-y-1 sm:space-y-2 text-[9.5px] min-[360px]:text-[10px] sm:text-xs text-slate-700">
                    <div className="flex items-start gap-1 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>4 Ready House Plans</strong></span>
                    </div>
                    <div className="flex items-start gap-1 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Check Contractor Bills</strong></span>
                    </div>
                    <div className="flex items-start gap-1 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Exact Material Counts</strong></span>
                    </div>
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="mt-2.5 sm:mt-6 pt-0">
                  <div className="w-full py-2 sm:py-3 px-2 sm:px-5 rounded-xl sm:rounded-2xl bg-amber-500 group-hover:bg-amber-400 text-slate-950 font-black text-[10px] min-[360px]:text-[11px] sm:text-sm flex items-center justify-center sm:justify-between shadow-md shadow-amber-500/20 group-hover:scale-[1.01] transition-all text-center leading-tight">
                    <span className="flex items-center justify-center gap-1 sm:gap-2">
                      <Home className="w-3 h-3 sm:w-4 sm:h-4 stroke-[2.5] hidden min-[380px]:inline shrink-0" />
                      <span>I am a Homeowner</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[3] ml-1 shrink-0 hidden sm:inline" />
                  </div>
                </div>
              </div>
            </Link>

            {/* ROLE 2: CONTRACTOR / CIVIL ENGINEER (Entire Card Clickable) */}
            <Link
              href="/p/construction-calculator-pro/contractor"
              onClick={() => handleRoleSelect("contractor")}
              className="relative rounded-2xl sm:rounded-3xl bg-white border-2 border-blue-400 hover:border-blue-600 shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col justify-between text-slate-900 overflow-hidden group min-w-0 cursor-pointer"
            >
              <div className="p-2.5 min-[360px]:p-3 sm:p-6 flex flex-col h-full justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-2 sm:mb-4">
                    <div className="w-7 h-7 min-[360px]:w-8 min-[360px]:h-8 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-blue-50 border border-blue-200 text-base min-[360px]:text-lg sm:text-2xl flex items-center justify-center shadow-xs shrink-0">
                      👷
                    </div>
                    <span className="px-1.5 sm:px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 text-[8px] min-[360px]:text-[9px] sm:text-[10px] font-black uppercase tracking-wider">
                      Contractor
                    </span>
                  </div>

                  <h2 className="text-[11px] min-[360px]:text-xs min-[420px]:text-sm sm:text-2xl font-black text-slate-950 tracking-tight leading-tight sm:leading-snug break-words">
                    I&apos;m a contractor / engineer
                  </h2>
                  <p className="text-[10px] sm:text-sm text-slate-600 mt-1 sm:mt-2 leading-tight sm:leading-relaxed break-words">
                    Make neat client quotes fast, count material waste, and protect your profit.
                  </p>

                  {/* 3 Short Feature Bullets */}
                  <div className="mt-2 sm:mt-5 pt-2 sm:pt-4 border-t border-slate-100 space-y-1 sm:space-y-2 text-[9.5px] min-[360px]:text-[10px] sm:text-xs text-slate-700">
                    <div className="flex items-start gap-1 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>Ready Client BOQs</strong></span>
                    </div>
                    <div className="flex items-start gap-1 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>9-City Rate List</strong></span>
                    </div>
                    <div className="flex items-start gap-1 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span><strong>Wastage Included</strong></span>
                    </div>
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="mt-2.5 sm:mt-6 pt-0">
                  <div className="w-full py-2 sm:py-3 px-2 sm:px-5 rounded-xl sm:rounded-2xl bg-blue-600 group-hover:bg-blue-700 text-white font-black text-[10px] min-[360px]:text-[11px] sm:text-sm flex items-center justify-center sm:justify-between shadow-md shadow-blue-600/20 group-hover:scale-[1.01] transition-all text-center leading-tight">
                    <span className="flex items-center justify-center gap-1 sm:gap-2">
                      <Building2 className="w-3 h-3 sm:w-4 sm:h-4 stroke-[2.5] hidden min-[380px]:inline shrink-0" />
                      <span>I am a Contractor</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[3] ml-1 shrink-0 hidden sm:inline" />
                  </div>
                </div>
              </div>
            </Link>

          </div>

          {/* NOT SURE? QUICK HELPER STRIP */}
          <div className="mb-5 sm:mb-7 text-center text-[11px] sm:text-xs text-slate-600 px-2">
            <span>Not sure which one to pick? </span>
            <Link
              href="/p/construction-calculator-pro/homeowner"
              onClick={() => handleRoleSelect("homeowner")}
              className="font-bold text-amber-800 underline hover:text-amber-600"
            >
              Building for yourself &rarr; Tap Homeowner
            </Link>
            <span className="mx-1.5 text-slate-400">|</span>
            <Link
              href="/p/construction-calculator-pro/contractor"
              onClick={() => handleRoleSelect("contractor")}
              className="font-bold text-slate-900 underline hover:text-amber-600"
            >
              Building for clients &rarr; Tap Contractor
            </Link>
          </div>

          {/* HIGHLIGHTED 2-LINE EASE-OF-USE REASSURANCE + MINI VISUAL */}
          <div className="mb-6 sm:mb-8 rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="text-xs sm:text-sm leading-snug">
                <p className="font-extrabold text-emerald-950">
                  No Excel Skills Needed — Just Type Numbers in the Yellow Boxes.
                </p>
                <p className="text-emerald-900/90 mt-0.5 text-[11px] sm:text-xs">
                  All formulas stay safely locked in green so nothing can break, and <strong>4 Ready House Plans + Step-by-Step Guides</strong> help you at every step.
                </p>
              </div>
            </div>

            {/* Mini Visual Yellow -> Green Demo */}
            <div className="flex flex-wrap items-center gap-1.5 bg-white/90 border border-emerald-200 rounded-xl px-2.5 py-2 shrink-0 text-[10px] sm:text-[11px] font-mono shadow-2xs self-start sm:self-center">
              <span className="px-2 py-0.5 rounded bg-amber-200 border border-amber-400 text-slate-950 font-bold">
                12 ft
              </span>
              <span className="text-slate-400 font-bold">×</span>
              <span className="px-2 py-0.5 rounded bg-amber-200 border border-amber-400 text-slate-950 font-bold">
                10 ft
              </span>
              <span className="text-emerald-600 font-black">→</span>
              <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold flex items-center gap-1">
                <span>🔒 120 sq.ft</span>
              </span>
            </div>
          </div>

          {/* 5-MINUTE VIDEO SPOTLIGHT BANNER */}
          <div className="mb-10 p-4 sm:p-6 rounded-3xl bg-gradient-to-r from-amber-50 via-white to-amber-50/70 border-2 border-amber-300 text-slate-900 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-600 shrink-0 mx-auto sm:mx-0">
                <Play className="w-5 h-5 fill-amber-500 ml-0.5" />
              </div>
              <div>
                <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 text-[10px] font-black uppercase">
                  5-Min Demo Video
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-950 mt-1">
                  Want to see how it works before you pick?
                </h3>
                <p className="text-xs text-slate-600">
                  Watch our short 5-minute video showing all 40 sheets in simple steps.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto shrink-0">
              <button
                type="button"
                onClick={() => setIsReelModalOpen(true)}
                className="animate-blink-glow flex-1 sm:flex-none py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-amber-500/25 transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-slate-950" />
                <span>Watch 5-Min Video</span>
              </button>
              <button
                type="button"
                onClick={() => setIsSheetModalOpen(true)}
                className="py-2.5 px-3 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs border border-slate-300 transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                title="See all 40 sheets"
              >
                <Search className="w-3.5 h-3.5 text-amber-600" />
                <span className="hidden sm:inline">See All 40 Sheets</span>
              </button>
            </div>
          </div>

          {/* THE 4 PILLARS OF THE TOOLKIT */}
          <div className="mb-12">
            <div className="text-center mb-6">
              <span className="text-[10px] sm:text-xs uppercase font-extrabold tracking-wider text-amber-800 bg-amber-100/70 border border-amber-200 px-3 py-1 rounded-full">
                Everything You Get for ₹299
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 mt-2">
                What Is Inside This ₹299 Pack
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center">
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="w-10 h-10 mx-auto rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-2.5">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-slate-950">40 Easy Sheets</div>
                <div className="text-xs text-slate-600 mt-1">Covers everything from digging to final paint</div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="w-10 h-10 mx-auto rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2.5">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-slate-950">4 Ready Plans</div>
                <div className="text-xs text-slate-600 mt-1">2BHK, 3BHK, Villa &amp; Remodel in 1 minute</div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="w-10 h-10 mx-auto rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-2.5">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-slate-950">13 PDF Guides</div>
                <div className="text-xs text-slate-600 mt-1">Simple step-by-step manuals &amp; checklists</div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="w-10 h-10 mx-auto rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-2.5">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-slate-950">7 Free Bonuses</div>
                <div className="text-xs text-slate-600 mt-1">Bill check guide, handover &amp; scripts</div>
              </div>
            </div>
          </div>

          {/* VISUAL DASHBOARD PREVIEW CARD */}
          <div className="mb-12 rounded-3xl bg-slate-900 border border-slate-800 p-5 sm:p-8 text-white shadow-xl overflow-hidden relative">
            <div className="max-w-2xl mx-auto text-center mb-6">
              <span className="text-[10px] sm:text-xs uppercase font-extrabold tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                Works in Microsoft Excel
              </span>
              <h3 className="text-lg sm:text-2xl font-black text-white mt-2">
                See Your Full Construction Estimate &amp; Material Counts Clearly
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                One clean Excel workbook for homeowners and builders.
              </p>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-2xl max-w-4xl mx-auto">
              <Image
                src="/screenshots/all_sheets/01_Start_Here.png?v=2"
                alt="Construction Calculator Pro Microsoft Excel Workbook"
                width={1710}
                height={1158}
                priority
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
                <span>Works on Laptop &amp; Phone Excel</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
                <span>Switch Easily: Feet/Inches &amp; Metres</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
                <span>No Macros • Instant Download</span>
              </div>
            </div>
          </div>

          {/* SOCIAL PROOF & TRUST GUARANTEES */}
          <div className="text-center pt-4 border-t border-slate-200">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
              <span className="text-xs font-black text-slate-900 ml-1.5">4.9 / 5 Rating</span>
            </div>
            <p className="text-xs text-slate-600 mb-4">
              Trusted by {BUYERS_COUNT} Homeowners &amp; Builders Across India · Made for Home Owners and Builders
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-1 font-semibold text-slate-800">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Instant Email Download</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1 font-semibold text-slate-800">
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>100% Unlocked Excel File</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1 font-semibold text-slate-800">
                <Zap className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Pay Once, Use Forever</span>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />

      {/* STICKY BOTTOM ROLE-PICKER BAR (Always Keeps Both Options Within Reach While Scrolling) */}
      <div className="fixed bottom-0 inset-x-0 z-30 p-2 sm:p-2.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
          <span className="hidden sm:inline text-xs font-bold text-slate-700 shrink-0">
            Pick one to continue:
          </span>
          <div className="flex-1 grid grid-cols-2 gap-2">
            <Link
              href="/p/construction-calculator-pro/homeowner"
              onClick={() => handleRoleSelect("homeowner")}
              className="py-2 px-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[11px] sm:text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all text-center leading-tight"
            >
              <span>🏡</span>
              <span>I am a Homeowner</span>
            </Link>
            <Link
              href="/p/construction-calculator-pro/contractor"
              onClick={() => handleRoleSelect("contractor")}
              className="py-2 px-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-[11px] sm:text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all text-center leading-tight"
            >
              <span>👷</span>
              <span>I am a Contractor</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Checkout Drawer / Modal */}
      <CheckoutModal
        product={product}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        selectedAddonIds={[]}
        onRemoveAddon={() => {}}
        onWatchDemo={() => setIsReelModalOpen(true)}
        allowRoleSwitch={true}
      />

      {/* 5-Min Walkthrough Video Modal */}
      <ReelPreviewModal
        isOpen={isReelModalOpen}
        onClose={() => setIsReelModalOpen(false)}
        activeReelId="main-calculator"
        onSelectReel={() => {}}
        selectedAddonIds={[]}
        onToggleAddon={() => {}}
        onOpenCheckout={() => {
          setIsReelModalOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* 40-Tab Detailed Inspection Modal */}
      <SheetCatalogModal
        isOpen={isSheetModalOpen}
        onClose={() => setIsSheetModalOpen(false)}
        onOpenCheckout={() => {
          setIsSheetModalOpen(false);
          setIsCheckoutOpen(true);
        }}
        sheets={product.workbookSheets}
        price={product.price}
      />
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
