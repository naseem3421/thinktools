"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  CheckCircle2,
  Play,
  Layers,
  MessageCircle,
  ShieldCheck,
  ArrowRight,
  Plus,
  Sparkles,
  Home,
  HardHat,
  FileSpreadsheet,
} from "lucide-react";
import {
  PRODUCTS,
  ADDON_PRODUCTS,
  HOMEOWNER_ADDON_IDS,
  CONTRACTOR_ADDON_IDS,
} from "@/data/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SimpleGallery from "@/components/SimpleGallery";
import { trackEvent } from "@/components/TrackingScripts";
import ConstructionServicesTeaser from "@/components/construction-services/ConstructionServicesTeaser";

const CheckoutModal = dynamic(() => import("@/components/CheckoutModal"), { ssr: false });
const ReelPreviewModal = dynamic(() => import("@/components/ReelPreviewModal"), { ssr: false });
const SheetCatalogModal = dynamic(() => import("@/components/SheetCatalogModal"), { ssr: false });

const HOMEOWNER_BENEFITS = [
  "Check material quantities and contractor bills in Microsoft Excel before paying",
  "53 connected tabs cover excavation, concrete, steel, brickwork, plaster, tiles & painting",
  "Includes direct WhatsApp guidance if you get stuck entering your house dimensions",
];

const CONTRACTOR_BENEFITS = [
  "Make itemised client quotes and BOQs in Microsoft Excel under your own business name",
  "53 connected tabs calculate labour, cement, steel, sand, blocks and stage-wise costs",
  "Includes direct WhatsApp guidance for customizing rates, units (ft/m) or starter plans",
];

const FAQS = [
  {
    q: "How is this ₹499 edition different?",
    a: "You get the complete 53-sheet Construction Calculator Pro Excel workbook plus direct WhatsApp guidance backed by 10+ years of construction experience—so if you have a question while using the sheet on your project, you can message us directly.",
  },
  {
    q: "Do I need advanced Excel skills?",
    a: "No. Type your dimensions or rates in the yellow input cells, and the workbook calculates totals automatically. A Beginner Mode toggle and video walkthrough are built in.",
  },
  {
    q: "How do I receive the files after payment?",
    a: "You get instant access on the thank-you screen right after Razorpay payment, plus a backup email with your download links.",
  },
  {
    q: "Should I pick Homeowner or Contractor add-ons?",
    a: "If you are building your own house, pick the 3 Homeowner tools (Budget Tracker, Stage Payment Planner, Quality Checklist) for ₹899 total. If you execute projects for clients, pick the 3 Contractor tools (Site Expense & Profit, Labour Attendance, Payment Collection) for ₹899 total—or unlock all 6 add-ons for ₹1,199 total.",
  },
];

export default function ConstructionPro499Landing({
  initialRole = "homeowner",
}: {
  initialRole?: "homeowner" | "contractor";
}) {
  const product = PRODUCTS["construction-pro-499"];
  const [audience, setAudience] = useState<"homeowner" | "contractor">(initialRole);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isReelOpen, setIsReelOpen] = useState(false);
  const [activeReelId, setActiveReelId] = useState("main-calculator");
  const [isSheetModalOpen, setIsSheetModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const roleParam = params.get("for");
      if (roleParam === "contractor" || roleParam === "homeowner") {
        setAudience(roleParam);
      }
      if (params.get("bundle") === "true") {
        const ids = roleParam === "contractor" ? CONTRACTOR_ADDON_IDS : HOMEOWNER_ADDON_IDS;
        setSelectedAddonIds(ids);
        setIsCheckoutOpen(true);
      }
    }
  }, []);

  const activeAddonIdsList =
    audience === "contractor" ? CONTRACTOR_ADDON_IDS : HOMEOWNER_ADDON_IDS;
  const benefits =
    audience === "contractor" ? CONTRACTOR_BENEFITS : HOMEOWNER_BENEFITS;

  const openCheckoutWithAddons = (addonIds: string[], label: string) => {
    trackEvent("buy_button_click", {
      content_name: label,
      value:
        addonIds.length >= 6 ? 1199 : addonIds.length >= 3 ? 899 : 499,
      currency: "INR",
    });
    setSelectedAddonIds(addonIds);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans overflow-x-hidden">
      <Header />

      <main className="flex-1">
        {/* 1. HERO: Combined USP + ₹499 Direct Checkout */}
        <section className="bg-[#011a33] text-white border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-start sm:items-center gap-2 rounded-xl sm:rounded-full bg-amber-500/15 border border-amber-400/35 px-3 py-1.5 sm:px-3.5 sm:py-1 text-[11px] sm:text-xs font-bold text-amber-300 leading-snug">
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
                  <span>Version 3.0 (53 Sheets) · Direct WhatsApp Guidance · 10+ Years Experience</span>
                </div>

                <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.12] tracking-tight text-white">
                  Before You Spend ₹1 on Site, Know Your Exact Cost in Excel.
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  Built for both <strong className="text-white">Homeowners</strong> and{" "}
                  <strong className="text-white">Contractors</strong>. Get the complete 53-sheet Construction Calculator Pro workbook in Microsoft Excel—plus direct WhatsApp support whenever you have questions.
                </p>

                {/* Primary & Bundle CTAs */}
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => openCheckoutWithAddons([], "Construction Pro 499 Base")}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm sm:text-base px-6 py-3.5 shadow-lg shadow-amber-500/25 transition-all cursor-pointer"
                  >
                    <span>Get Construction Pro — ₹499</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      openCheckoutWithAddons(
                        activeAddonIdsList,
                        `4-in-1 ${audience} Bundle 899`
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base px-5 py-3.5 shadow-md transition-all cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>
                      4-in-1 {audience === "contractor" ? "Contractor" : "Homeowner"} Bundle — ₹899
                    </span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    One-time ₹499 · No subscription
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveReelId("main-calculator");
                      setIsReelOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-semibold underline underline-offset-4 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Watch 5-Minute Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSheetModalOpen(true)}
                    className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white font-semibold underline underline-offset-4 cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    Inspect All 53 Sheet Names
                  </button>
                </div>
              </div>

              {/* Right visual card: Simplified Calculator Gallery */}
              <div className="lg:col-span-6">
                <SimpleGallery
                  onUnlockClick={() => openCheckoutWithAddons([], "Gallery Unlock 499")}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 1B. PAISA VASOOL REALITY CHECK */}
        <section className="py-7 sm:py-9 bg-amber-500/10 border-b border-amber-200/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-5">
              <span className="text-[10px] sm:text-xs uppercase font-extrabold tracking-wider text-amber-900 bg-amber-200/80 border border-amber-300 px-2.5 py-0.5 rounded-full">
                Paisa Vasool Math
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-black text-slate-950 mt-1.5">
                {audience === "homeowner"
                  ? "Why ₹499 is a Small Part of Your ₹15 Lakh+ Build"
                  : "Why ₹499 is Less Than 1 Hour of Site Expenses (on a ₹25L+ Project)"}
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3.5 text-center">
              <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-center">
                <span className="text-[11px] text-slate-500 block truncate">1 Cement Bag</span>
                <span className="text-sm sm:text-lg font-black text-slate-900 font-mono mt-0.5">₹420 – ₹440</span>
                <span className="text-[10px] text-slate-600 font-medium block mt-0.5">Used in 20 min</span>
              </div>
              <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-center">
                <span className="text-[11px] text-slate-500 block truncate">
                  {audience === "homeowner" ? "1 Family Dinner" : "Half-Day Mistri Wage"}
                </span>
                <span className="text-sm sm:text-lg font-black text-slate-900 font-mono mt-0.5">
                  {audience === "homeowner" ? "₹800 – ₹1,200" : "₹450 – ₹600"}
                </span>
                <span className="text-[10px] text-slate-600 font-medium block mt-0.5">
                  {audience === "homeowner" ? "Gone in 1 evening" : "Daily labour expense"}
                </span>
              </div>
              <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col justify-center">
                <span className="text-[11px] text-slate-500 block truncate">
                  {audience === "homeowner" ? "1 Day Supervisor" : "1 Trip Sand Freight"}
                </span>
                <span className="text-sm sm:text-lg font-black text-slate-900 font-mono mt-0.5">
                  {audience === "homeowner" ? "₹1,000 – ₹1,500" : "₹800 – ₹1,200"}
                </span>
                <span className="text-[10px] text-slate-600 font-medium block mt-0.5">
                  {audience === "homeowner" ? "Daily recurring cost" : "Site cartage / diesel"}
                </span>
              </div>
              <div className="bg-amber-500 text-slate-950 p-3 sm:p-4 rounded-xl border border-amber-400 shadow-md flex flex-col justify-center">
                <span className="text-[11px] font-bold block leading-tight">Construction Calculator Pro</span>
                <span className="text-sm sm:text-lg font-black font-mono mt-0.5">₹499 (one-time)</span>
                <span className="text-[10px] text-slate-900/80 font-semibold block mt-0.5 leading-tight">
                  Includes WhatsApp Guidance
                </span>
              </div>
            </div>

            {/* Paisa Vasool Trust Box: Engineer + Dedicated WhatsApp Support */}
            <div className="mt-4 rounded-2xl bg-white border border-amber-300 shadow-xs p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4">
              <div className="flex items-start gap-3 text-left">
                <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm sm:text-base font-extrabold text-slate-950 leading-snug">
                    Paisa Vasool Backing: Designed by an Experienced Engineer (10+ Years)
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Includes <strong className="text-slate-900">dedicated WhatsApp support</strong> for anything you need while setting up or using the workbook.
                  </p>
                </div>
              </div>
              <a
                href={`https://wa.me/918838742062?text=${encodeURIComponent(
                  "Hi, I have a question about Construction Calculator Pro (₹499)."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs sm:text-sm px-4 py-2.5 shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Support</span>
              </a>
            </div>
          </div>
        </section>

        {/* 2. COMBINED AUDIENCE SWITCHER: Homeowner | Contractor */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-950">
              Pick Your Role to See What You Get
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Switch between Homeowner and Contractor below—or unlock all 6 companion tools together in checkout.
            </p>

            {/* Segmented Toggle */}
            <div className="mt-5 grid grid-cols-2 sm:inline-flex w-full sm:w-auto gap-1 p-1.5 rounded-2xl bg-slate-200 border border-slate-300">
              <button
                type="button"
                onClick={() => setAudience("homeowner")}
                aria-pressed={audience === "homeowner"}
                className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl px-2.5 sm:px-5 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  audience === "homeowner"
                    ? "bg-amber-500 text-slate-950 shadow-sm"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Building My House</span>
              </button>
              <button
                type="button"
                onClick={() => setAudience("contractor")}
                aria-pressed={audience === "contractor"}
                className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl px-2.5 sm:px-5 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  audience === "contractor"
                    ? "bg-[#172033] text-white shadow-sm"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                <HardHat className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>I&apos;m a Contractor</span>
              </button>
            </div>
          </div>

          {/* 3 Tailored Benefits */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {benefits.map((text) => (
              <div
                key={text}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-sm text-slate-800 font-medium leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          {/* 3 Companion Add-ons for Active Role + Bundle Option */}
          <div className="mt-10 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-slate-100">
              <div>
                <span className="inline-block rounded-full bg-amber-50 border border-amber-200 px-3 py-0.5 text-xs font-bold text-amber-900">
                  Optional Companion Tools · ₹199 each
                </span>
                <h3 className="mt-2 font-heading text-xl sm:text-2xl font-extrabold text-slate-950">
                  {audience === "contractor"
                    ? "3 Contractor Companion Tools"
                    : "3 Homeowner Companion Tools"}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Add individually for ₹199 each in Step 2 of checkout, or bundle all 3 with Construction Calculator Pro for{" "}
                  <strong className="text-slate-950">₹899</strong> (Save ₹197).
                </p>
              </div>

              <div className="shrink-0 flex flex-col items-stretch sm:items-end gap-2">
                <button
                  type="button"
                  onClick={() =>
                    openCheckoutWithAddons(
                      activeAddonIdsList,
                      `4-in-1 ${audience} Bundle 899`
                    )
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#172033] hover:bg-slate-800 text-white font-bold text-sm px-5 py-3 cursor-pointer transition-colors"
                >
                  <span>Get 4-in-1 Bundle — ₹899</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openCheckoutWithAddons(
                      [...HOMEOWNER_ADDON_IDS, ...CONTRACTOR_ADDON_IDS],
                      "All 7 Tools Bundle 1199"
                    )
                  }
                  className="text-center sm:text-right text-xs font-bold text-emerald-700 hover:text-emerald-800 underline underline-offset-4 cursor-pointer"
                >
                  Or get Base + all 6 add-ons for ₹1,199 (Save ₹494)
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeAddonIdsList.map((id) => {
                const addon = ADDON_PRODUCTS[id];
                if (!addon) return null;
                return (
                  <div
                    key={addon.id}
                    className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-heading text-base font-extrabold text-slate-950">
                          {addon.title}
                        </h4>
                        <span className="font-mono text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded shrink-0">
                          ₹199
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        {addon.description}
                      </p>
                    </div>

                    {addon.videoSrc && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveReelId(addon.id);
                          setIsReelOpen(true);
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#172033] hover:underline cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Watch Demo</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2B. WHAT IS INSIDE THIS ₹499 PACK + NO EXCEL SKILLS TRUST BAR */}
        <section className="py-8 sm:py-12 bg-white border-y border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-7">
              <span className="text-[11px] uppercase font-bold tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                Everything You Get Inside
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
                Why Buyers Pay ₹499 for This System
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Built from 10+ years building homes in India—not a generic 2-tab template.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              {[
                {
                  title: "53 Connected Excel Sheets",
                  desc: "Room area, earthwork, concrete, steel, brickwork, plaster, flooring, painting, plumbing, electrical & BOQ all linked together.",
                },
                {
                  title: "4 Instant Starter Plans",
                  desc: "Pick 2BHK, 3BHK, Villa, or Renovation to get a complete starting estimate in under 60 seconds.",
                },
                {
                  title: "Local City Rate Library",
                  desc: "Enter your local cement, steel, sand, and labour rates once—every sheet updates automatically.",
                },
                {
                  title: "Feet & Metres Toggle",
                  desc: "Switch cleanly between Feet/Inches and Metres depending on your drawing units.",
                },
                {
                  title: "Print-Ready Client Report & BOQ",
                  desc: "Clean PDF/print quotation and stage-wise payment schedule ready to share or review.",
                },
                {
                  title: "Direct WhatsApp Guidance",
                  desc: "Stuck on an input or unit? Message us directly on WhatsApp for practical help.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <div className="flex items-center gap-2 font-bold text-slate-950">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{card.title}</span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* No Excel skills needed pill */}
            <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-900">
                <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5 sm:mt-0" />
                <span>No Excel skills needed — type in yellow boxes; you get the result.</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono self-center sm:self-auto">
                <span className="px-2 py-1 rounded bg-amber-100 border border-amber-300 text-slate-900 font-bold">12 ft</span>
                <span className="text-slate-500">×</span>
                <span className="px-2 py-1 rounded bg-amber-100 border border-amber-300 text-slate-900 font-bold">10 ft</span>
                <span className="text-emerald-700 font-bold">→</span>
                <span className="px-2.5 py-1 rounded bg-emerald-700 text-white font-bold">120 sq.ft</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2C. HOW IT WORKS IN 3 STEPS */}
        <section className="py-7 sm:py-9 max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading text-xl sm:text-2xl font-black text-slate-950 text-center mb-5">
            How It Works in 3 Steps
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-[10px] font-mono font-bold text-amber-900 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded uppercase">
                Step 1
              </span>
              <h3 className="text-sm sm:text-base font-black text-slate-950 mt-2">Pay Once</h3>
              <p className="text-xs text-slate-600 mt-1">
                Pay ₹499 (or ₹899 bundle) via UPI, GPay, Card, or NetBanking.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-[10px] font-mono font-bold text-amber-900 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded uppercase">
                Step 2
              </span>
              <h3 className="text-sm sm:text-base font-black text-slate-950 mt-2">Instant Email &amp; Download</h3>
              <p className="text-xs text-slate-600 mt-1">
                Download immediately on screen + backup link delivered to your email.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-[10px] font-mono font-bold text-amber-900 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded uppercase">
                Step 3
              </span>
              <h3 className="text-sm sm:text-base font-black text-slate-950 mt-2">Open in Microsoft Excel</h3>
              <p className="text-xs text-slate-600 mt-1">
                Type in yellow cells; green formula cells calculate totals automatically.
              </p>
            </div>
          </div>
        </section>

        {/* 3. DIFFERENTIATION & DIRECT WHATSAPP SUPPORT USP */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-8">
          <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 sm:p-7 space-y-5">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-[11px] uppercase font-bold tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                What Sets ThinkTools Apart
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-950 mt-2">
                Why ₹499 Instead of Generic ₹199 / ₹299 / ₹399 Calculators?
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                In the market you&apos;ll find ₹199, ₹299, and ₹399 calculators—but once you pay, you&apos;re on your own. Here, you get real backing:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                <p className="font-bold text-slate-700">Generic ₹199 – ₹399 Market Calculators</p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc pl-4">
                  <li>Download-and-forget sheets with zero support if you get stuck</li>
                  <li>Basic or disconnected tabs built for generic formulas</li>
                  <li>No clarity on who built the assumptions behind the numbers</li>
                </ul>
              </div>

              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2">
                <p className="font-bold text-emerald-950">ThinkTools Construction Pro (₹499)</p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Dedicated WhatsApp support</strong> for anything you need while using the sheet</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Designed by an experienced engineer with 10+ years of experience</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>53 connected Indian construction tabs</strong> with local city rate library</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-xl bg-slate-900 text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <MessageCircle className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-heading text-base sm:text-lg font-extrabold text-white">
                    Have a Question Before Buying or While Using the Sheet?
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm text-slate-300">
                    Message us directly on WhatsApp—dedicated support for anything you need.
                  </p>
                </div>
              </div>
              <a
                href={`https://wa.me/918838742062?text=${encodeURIComponent(
                  "Hi, I have a question about Construction Calculator Pro (₹499)."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm px-5 py-3 shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* 4. SERVICES TEASER */}
        <ConstructionServicesTeaser role={audience} />

        {/* 5. FAQ */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-950 text-center mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-950 cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <Plus
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-8 rounded-xl bg-slate-100 border border-slate-200 p-4 text-xs text-slate-600 leading-relaxed text-center">
            <strong className="text-slate-800">Disclaimer:</strong> This workbook provides material and cost estimates for planning in Microsoft Excel. Always consult a licensed structural engineer or architect for structural design, reinforcement details, and municipal approvals.
          </div>
        </section>
      </main>

      <Footer />

      {/* Mobile Sticky Bottom Buy Bar */}
      {showStickyBar && !isCheckoutOpen && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3.5 py-2.5 shadow-[0_-4px_20px_rgba(15,23,42,0.12)]">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-slate-950 truncate">
                Construction Calculator Pro
              </p>
              <p className="text-[11px] font-bold text-emerald-700">
                ₹499 One-time · WhatsApp Support
              </p>
            </div>
            <button
              type="button"
              onClick={() => openCheckoutWithAddons([], "Sticky Mobile Buy 499")}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-4 py-2.5 shadow-sm cursor-pointer"
            >
              <span>Get Access</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      )}

      <SheetCatalogModal
        isOpen={isSheetModalOpen}
        onClose={() => setIsSheetModalOpen(false)}
        sheets={product.workbookSheets}
        price={product.price}
        onOpenCheckout={() => {
          setIsSheetModalOpen(false);
          openCheckoutWithAddons([], "Sheet Catalog Buy 499");
        }}
      />

      <ReelPreviewModal
        isOpen={isReelOpen}
        onClose={() => setIsReelOpen(false)}
        activeReelId={activeReelId}
        onSelectReel={(id) => setActiveReelId(id)}
        selectedAddonIds={selectedAddonIds}
        onToggleAddon={(id) =>
          setSelectedAddonIds((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
          )
        }
        onOpenCheckout={() => {
          setIsReelOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        product={product}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        selectedAddonIds={selectedAddonIds}
        targetAudience={audience}
        allowRoleSwitch={true}
        onWatchDemo={(addonId) => {
          setActiveReelId(addonId);
          setIsReelOpen(true);
        }}
      />
    </div>
  );
}
