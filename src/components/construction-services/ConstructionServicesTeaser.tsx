import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const HOMEOWNER_TEASER_LINKS = [
  {
    href: "/construction-services/boq-cost-estimate",
    label: "BOQ & cost estimate from your drawings",
  },
  {
    href: "/construction-services/contractor-quote-check",
    label: "Contractor quote check",
  },
  {
    href: "/construction-services/compare-contractor-quotes",
    label: "Compare 2–3 contractor quotes",
  },
  {
    href: "/construction-services/vastu-check",
    label: "Vastu check of your house plan",
  },
];

const CONTRACTOR_TEASER_LINKS = [
  {
    href: "/construction-services/itemised-quotation-for-contractors",
    label: "Client-ready itemised quotation",
  },
  {
    href: "/construction-services/material-list",
    label: "Stage-wise material list",
  },
  {
    href: "/construction-services/boq-cost-estimate",
    label: "BOQ & cost estimate from your drawings",
  },
  {
    href: "/construction-services/3d-elevation-concepts",
    label: "3D front elevation concepts",
  },
];

export default function ConstructionServicesTeaser({
  role = "homeowner",
}: {
  role?: "homeowner" | "contractor";
}) {
  const links =
    role === "contractor" ? CONTRACTOR_TEASER_LINKS : HOMEOWNER_TEASER_LINKS;

  return (
    <section className="py-6 sm:py-9 max-w-4xl mx-auto px-3.5 sm:px-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-7 text-slate-900">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="w-5 h-5 text-emerald-600 shrink-0 mt-1"
            aria-hidden="true"
          />
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-950">
              Want us to check your drawings or quotes?
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Separate paid services from the Thinktools team. Send your files on WhatsApp and get a written report or a ready-to-use file.
            </p>
          </div>
        </div>

        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
          {links.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 hover:text-[#172033] underline underline-offset-4"
              >
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <Link
            href="/construction-services"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#172033] px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800 transition-colors"
          >
            <span>See all 9 services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <p className="text-xs text-slate-500">
            Not included in the Construction Calculator Pro download.
          </p>
        </div>
      </div>
    </section>
  );
}
