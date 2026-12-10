import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, FileSpreadsheet, HardHat, Sparkles, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About ThinkTools",
  description:
    "Learn about ThinkTools — built from 10+ years building homes to help Indian homeowners and contractors plan construction quantities and costs in Microsoft Excel.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
        {/* Breadcrumb / Back button */}
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-900 flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">About ThinkTools</span>
        </div>

        {/* Hero Section */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>10+ Years Building Homes • Built for India</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            Practical Excel Tools for Indian Homeowners &amp; Contractors.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            ThinkTools builds straightforward Microsoft Excel workbooks for house construction budgeting, material quantity takeoffs, contractor bill checks, and client quotes—with zero monthly subscriptions.
          </p>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <HardHat className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Indian Site Standards</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Formulas in Construction Calculator Pro follow IS 456, IS 1200, and common Indian site measurement practices in both Feet/Inches and Metres.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">One-Time Offline Ownership</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              No monthly fees or internet lock-in. Formula cells stay protected by default while yellow input cells stay editable (with no password if you ever want to unprotect a sheet in Excel).
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Instant Email &amp; Screen Access</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Pay once via UPI, Card, or NetBanking and download your .zip package immediately on screen with a backup link sent to your email.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Why We Built ThinkTools
          </h2>
          <p>
            From 10+ years building homes across India, we saw the same problem on almost every site: homeowners struggle to verify cement, steel, brick, and tile bills, while contractors spend hours rewriting rough quotes and tracking daily site cash on paper.
          </p>
          <p>
            Most software tools are either expensive monthly subscriptions built for overseas projects or basic phone apps that cannot handle real Indian site dimensions. We built <strong>Construction Calculator Pro (44 Sheets)</strong> in Microsoft Excel so anyone can type room dimensions and local rates into yellow cells and review clear quantities, budgets, and BOQs right away.
          </p>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-700 space-y-1">
              <strong className="text-slate-900">Registered Office &amp; Operations:</strong>
              <p>Thinktools.in • Chennai</p>
              <p>
                Customer Support:{" "}
                <a href="mailto:support@thinktools.in" className="text-amber-800 underline font-semibold">
                  support@thinktools.in
                </a>{" "}
                | Orders:{" "}
                <a href="mailto:orders@thinktools.in" className="text-amber-800 underline font-semibold">
                  orders@thinktools.in
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="rounded-3xl bg-[#011c37] text-white p-6 sm:p-10 text-center space-y-4 shadow-xl">
          <h3 className="text-xl sm:text-2xl font-black tracking-tight">
            Explore Construction Calculator Pro
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            ₹299 for the 44-sheet Construction Calculator Pro, ₹99 per companion add-on, ₹499 for a 4-in-1 Homeowner or Contractor bundle, or ₹699 for all 6 add-ons included.
          </p>
          <div className="pt-2">
            <Link
              href="/p/construction-calculator-pro"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-sm shadow-lg transition-transform hover:scale-105"
            >
              <span>View Construction Calculator Pro</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
