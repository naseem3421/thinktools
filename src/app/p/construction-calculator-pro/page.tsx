"use client";

import React, { useState } from "react";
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
  Check
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import dynamic from "next/dynamic";

const ReelPreviewModal = dynamic(() => import("@/components/ReelPreviewModal"), {
  ssr: false,
});

const SheetCatalogModal = dynamic(() => import("@/components/SheetCatalogModal"), {
  ssr: false,
});

export default function ConstructionCalculatorGatewayPage() {
  const product = PRODUCTS["construction-calculator-pro"];
  const [isReelModalOpen, setIsReelModalOpen] = useState(false);
  const [isSheetModalOpen, setIsSheetModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-amber-500 selection:text-slate-950 font-sans">
      {/* Focused Navigation Header */}
      <Header
        isFocusMode={true}
        productTitle="Construction Calculator Pro"
        price={299}
      />

      {/* Top Launch Offer Ribbon */}
      <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 py-1.5 px-3 text-center text-[11px] sm:text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 shadow-xs">
        <Sparkles className="w-3.5 h-3.5 fill-current shrink-0" />
        <span>SPECIAL LAUNCH OFFER: ₹299/- (Regular ₹999/-) • 40 MASTER CONNECTED EXCEL SHEETS</span>
      </div>

      <main className="flex-1 pt-2.5 pb-8 sm:pt-6 sm:pb-14 px-3 sm:px-6">
        <div className="max-w-5xl mx-auto w-full">
          
          {/* Engineering Authority Badge & Compact Header */}
          <div className="text-center mb-3 sm:mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-[10px] sm:text-xs font-bold text-amber-950 mb-1.5 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              <span>Built by a Senior Civil Engineer • 10+ Years On-Site Experience</span>
            </div>

            {/* Page Heading */}
            <h1 className="text-xl min-[360px]:text-2xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight leading-tight">
              Choose Your Project Path
            </h1>
            <p className="text-[11px] min-[360px]:text-xs sm:text-sm text-slate-600 mt-1 max-w-lg mx-auto leading-snug">
              40 connected sheets calibrated for Indian site realities. Select your role to get tailored templates:
            </p>
          </div>

          {/* THE 2 RICH INTERACTIVE ROLE CARDS (Side-by-Side on Mobile & Desktop — 100% Above the Fold Without Scrolling) */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-6 mb-6 sm:mb-10">
            
            {/* ROLE 1: HOMEOWNER */}
            <div className="relative rounded-2xl sm:rounded-3xl bg-white border-2 border-amber-400 hover:border-amber-500 shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col justify-between overflow-hidden group min-w-0">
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
                    Building or Renovating My Dream Home
                  </h2>
                  <p className="text-[10px] sm:text-sm text-slate-600 mt-1 sm:mt-2 leading-tight sm:leading-relaxed break-words">
                    Protect your savings, estimate bags &amp; verify contractor bills.
                  </p>

                  {/* Feature checklist */}
                  <div className="mt-2 sm:mt-5 pt-2 sm:pt-4 border-t border-slate-100 space-y-1 sm:space-y-2 text-[9.5px] min-[360px]:text-[10px] sm:text-xs text-slate-700">
                    <div className="flex items-start gap-1 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>4 Starter Plans</strong> (2BHK, 3BHK, Villa in 60s)</span>
                    </div>
                    <div className="flex items-start gap-1 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>5% Overcharge Check</strong> (Audit contractor bills)</span>
                    </div>
                    <div className="flex items-start gap-1 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Exact Quantities</strong> (Cement, steel &amp; tiles)</span>
                    </div>
                    <div className="hidden sm:flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>10-Stage Payment Plan</strong> &amp; checklists</span>
                    </div>
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="mt-2.5 sm:mt-6 pt-0">
                  <Link
                    href="/p/construction-calculator-pro/homeowner"
                    className="w-full py-2 sm:py-3 px-2 sm:px-5 rounded-xl sm:rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[10px] min-[360px]:text-[11px] sm:text-sm flex items-center justify-center sm:justify-between shadow-md shadow-amber-500/20 group-hover:scale-[1.01] transition-all cursor-pointer text-center leading-tight"
                  >
                    <span className="flex items-center justify-center gap-1 sm:gap-2">
                      <Home className="w-3 h-3 sm:w-4 sm:h-4 stroke-[2.5] hidden min-[380px]:inline shrink-0" />
                      <span>Continue as Homeowner</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[3] ml-1 shrink-0 hidden sm:inline" />
                  </Link>
                </div>
              </div>
            </div>

            {/* ROLE 2: CONTRACTOR / CIVIL ENGINEER */}
            <div className="relative rounded-2xl sm:rounded-3xl bg-slate-950 border-2 border-slate-800 hover:border-amber-400 shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col justify-between text-white overflow-hidden group min-w-0">
              <div className="p-2.5 min-[360px]:p-3 sm:p-6 flex flex-col h-full justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-2 sm:mb-4">
                    <div className="w-7 h-7 min-[360px]:w-8 min-[360px]:h-8 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-slate-900 border border-slate-700 text-base min-[360px]:text-lg sm:text-2xl flex items-center justify-center shadow-xs shrink-0">
                      👷
                    </div>
                    <span className="px-1.5 sm:px-2.5 py-0.5 rounded-full bg-slate-800 text-amber-400 border border-amber-500/30 text-[8px] min-[360px]:text-[9px] sm:text-[10px] font-black uppercase tracking-wider">
                      Contractor
                    </span>
                  </div>

                  <h2 className="text-[11px] min-[360px]:text-xs min-[420px]:text-sm sm:text-2xl font-black text-white tracking-tight leading-tight sm:leading-snug break-words">
                    Civil Engineers, Builders &amp; Contractors
                  </h2>
                  <p className="text-[10px] sm:text-sm text-slate-300 mt-1 sm:mt-2 leading-tight sm:leading-relaxed break-words">
                    Quote itemized BOQs, track rebar wastage &amp; protect site profit.
                  </p>

                  {/* Feature checklist */}
                  <div className="mt-2 sm:mt-5 pt-2 sm:pt-4 border-t border-slate-800/80 space-y-1 sm:space-y-2 text-[9.5px] min-[360px]:text-[10px] sm:text-xs text-slate-300">
                    <div className="flex items-start gap-1 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>Client BOQ Generator</strong> (Branded proposals)</span>
                    </div>
                    <div className="flex items-start gap-1 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>9-City Rate Master</strong> (Global recalculation)</span>
                    </div>
                    <div className="flex items-start gap-1 sm:gap-2">
                      <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>3–5% Wastage Buffers</strong> (Rebar &amp; tiles)</span>
                    </div>
                    <div className="hidden sm:flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span><strong>Additional Works Ledger</strong> &amp; variations</span>
                    </div>
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="mt-2.5 sm:mt-6 pt-0">
                  <Link
                    href="/p/construction-calculator-pro/contractor"
                    className="w-full py-2 sm:py-3 px-2 sm:px-5 rounded-xl sm:rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[10px] min-[360px]:text-[11px] sm:text-sm flex items-center justify-center sm:justify-between shadow-md shadow-amber-500/20 group-hover:scale-[1.01] transition-all cursor-pointer text-center leading-tight"
                  >
                    <span className="flex items-center justify-center gap-1 sm:gap-2">
                      <Building2 className="w-3 h-3 sm:w-4 sm:h-4 stroke-[2.5] hidden min-[380px]:inline shrink-0" />
                      <span>Continue as Contractor</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[3] ml-1 shrink-0 hidden sm:inline" />
                  </Link>
                </div>
              </div>
            </div>

          </div>

          {/* 5-MINUTE VIDEO SPOTLIGHT BANNER */}
          <div className="mb-10 p-4 sm:p-6 rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mx-auto sm:mx-0">
                <Play className="w-5 h-5 fill-amber-400 ml-0.5" />
              </div>
              <div>
                <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 text-[10px] font-black uppercase">
                  5-Min Full Demo
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white mt-1">
                  Want to see the sheets in action before picking your path?
                </h3>
                <p className="text-xs text-slate-400">
                  Watch all 40 connected worksheets, starter blueprints, and rate masters in 4m 54s.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0">
              <button
                type="button"
                onClick={() => setIsReelModalOpen(true)}
                className="animate-blink-glow flex-1 sm:flex-none py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-amber-500/25 transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-slate-950" />
                <span>Watch 5-Min Walkthrough</span>
              </button>
              <button
                type="button"
                onClick={() => setIsSheetModalOpen(true)}
                className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                title="Inspect all 40 sheets"
              >
                <Search className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Inspect 40 Sheets</span>
              </button>
            </div>
          </div>

          {/* THE 4 PILLARS OF THE TOOLKIT */}
          <div className="mb-12">
            <div className="text-center mb-6">
              <span className="text-[10px] sm:text-xs uppercase font-extrabold tracking-wider text-amber-800 bg-amber-100/70 border border-amber-200 px-3 py-1 rounded-full">
                Everything Included for ₹299
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 mt-2">
                Inside The Complete Construction Toolkit
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center">
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="w-10 h-10 mx-auto rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-2.5">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-slate-950">40 Sheets</div>
                <div className="text-xs text-slate-600 mt-1">Foundation to Handover connected formulas</div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="w-10 h-10 mx-auto rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2.5">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-slate-950">4 Starter Plans</div>
                <div className="text-xs text-slate-600 mt-1">2BHK, 3BHK, Villa &amp; Remodel in 60s</div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="w-10 h-10 mx-auto rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-2.5">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-slate-950">13 PDF Guides</div>
                <div className="text-xs text-slate-600 mt-1">Step-by-step manuals, checklists &amp; IS norms</div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="w-10 h-10 mx-auto rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-2.5">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-slate-950">7 Bonuses</div>
                <div className="text-xs text-slate-600 mt-1">Bill auditing kit, handover &amp; scripts</div>
              </div>
            </div>
          </div>

          {/* VISUAL DASHBOARD PREVIEW CARD */}
          <div className="mb-12 rounded-3xl bg-slate-900 border border-slate-800 p-5 sm:p-8 text-white shadow-xl overflow-hidden relative">
            <div className="max-w-2xl mx-auto text-center mb-6">
              <span className="text-[10px] sm:text-xs uppercase font-extrabold tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                Native Microsoft Excel (.xlsx)
              </span>
              <h3 className="text-lg sm:text-2xl font-black text-white mt-2">
                Executive Dashboard &amp; Live Project Summary
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
                Yellow input cells for dimensions, locked green cells for formulas. Clean, unbreakable, and calibrated for Indian construction standards.
              </p>
            </div>

            <div className="relative mx-auto max-w-3xl rounded-2xl overflow-hidden border-2 border-slate-700 shadow-2xl bg-black">
              <Image
                src="/screenshots/02_dashboard.png"
                alt="Construction Calculator Pro Executive Dashboard preview"
                width={1200}
                height={675}
                className="w-full h-auto object-cover"
                priority
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
                <span>Works on Windows &amp; Mac Excel</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
                <span>1-Click Switch: Feet/Inches &amp; Metres</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
                <span>Zero Macros • Instant Download</span>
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
              Trusted by 250+ Homeowners, Civil Engineers &amp; Contractors across India
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-1 font-semibold text-slate-800">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Instant Email Delivery</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1 font-semibold text-slate-800">
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>100% Unlocked Excel (.xlsx)</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1 font-semibold text-slate-800">
                <Zap className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Lifetime Access (No Subscriptions)</span>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />

      {/* 5-Min Walkthrough Video Modal */}
      <ReelPreviewModal
        isOpen={isReelModalOpen}
        onClose={() => setIsReelModalOpen(false)}
        activeReelId="main-calculator"
        onSelectReel={() => {}}
        selectedAddonIds={[]}
        onToggleAddon={() => {}}
        onOpenCheckout={() => {}}
      />

      {/* 40-Tab Detailed Inspection Modal */}
      <SheetCatalogModal
        isOpen={isSheetModalOpen}
        onClose={() => setIsSheetModalOpen(false)}
        onOpenCheckout={() => {}}
        sheets={product.workbookSheets}
        price={product.price}
      />
    </div>
  );
}
