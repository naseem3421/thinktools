"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileSpreadsheet,
  ClipboardCheck,
  Scale,
  Package,
  Receipt,
  ChefHat,
  Compass,
  Box,
  FileText,
  Clock,
  ArrowRight,
} from "lucide-react";
import {
  CONSTRUCTION_SERVICES,
  formatServiceDelivery,
  formatServicePrice,
  type ConstructionService,
} from "@/config/services";
import ServiceRequestButton from "./ServiceRequestButton";

type FilterValue = "all" | "homeowner" | "contractor";

const FILTER_OPTIONS: { value: FilterValue; label: string; count: number }[] = [
  { value: "all", label: "All services", count: 9 },
  { value: "homeowner", label: "Building a home", count: 8 },
  { value: "contractor", label: "For contractors", count: 2 },
];

export function ServiceIcon({
  serviceKey,
  className = "w-5 h-5",
}: {
  serviceKey: ConstructionService["key"];
  className?: string;
}) {
  switch (serviceKey) {
    case "boq":
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case "quote-check":
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case "compare":
      return <Scale className={className} aria-hidden="true" />;
    case "materials":
      return <Package className={className} aria-hidden="true" />;
    case "extra-bill":
      return <Receipt className={className} aria-hidden="true" />;
    case "interior":
      return <ChefHat className={className} aria-hidden="true" />;
    case "vastu":
      return <Compass className={className} aria-hidden="true" />;
    case "elevation":
      return <Box className={className} aria-hidden="true" />;
    case "contractor-quote":
      return <FileText className={className} aria-hidden="true" />;
  }
}

export default function ServiceListFilter() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const filteredServices = CONSTRUCTION_SERVICES.filter((service) => {
    if (filter === "all") return true;
    if (filter === "homeowner") {
      return service.audience === "homeowner" || service.audience === "both";
    }
    return service.audience === "contractor" || service.audience === "both";
  });

  return (
    <div>
      {/* Segmented pill tabs */}
      <div
        className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-200/70 border border-slate-200 mb-6"
        role="group"
        aria-label="Filter services by audience"
      >
        {FILTER_OPTIONS.map((option) => {
          const isActive = filter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setFilter(option.value)}
              aria-pressed={isActive}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                isActive
                  ? "bg-[#172033] text-white shadow-sm"
                  : "text-slate-700 hover:text-slate-950 hover:bg-white/60"
              }`}
            >
              {option.label}{" "}
              <span
                className={`ml-1 text-xs ${
                  isActive ? "text-amber-300" : "text-slate-500"
                }`}
              >
                ({option.count})
              </span>
            </button>
          );
        })}
      </div>

      {/* 3-column marketplace service card grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredServices.map((service) => {
          const priceLabel = formatServicePrice(service.price);
          const deliveryLabel = formatServiceDelivery(service.delivery);
          const isContractorOnly = service.audience === "contractor";

          return (
            <article
              key={service.slug}
              className="group bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Top row: Icon + Audience pill */}
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-[#172033] flex items-center justify-center shrink-0 group-hover:bg-amber-50 group-hover:border-amber-200 group-hover:text-amber-800 transition-colors">
                    <ServiceIcon serviceKey={service.key} className="w-5 h-5" />
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      isContractorOnly
                        ? "bg-blue-50 text-blue-800 border border-blue-200"
                        : "bg-amber-50 text-amber-900 border border-amber-200"
                    }`}
                  >
                    {service.audienceTag}
                  </span>
                </div>

                {/* Title & short description */}
                <Link
                  href={`/construction-services/${service.slug}`}
                  className="block mt-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 rounded"
                >
                  <h3 className="font-heading text-lg font-extrabold text-slate-950 group-hover:text-[#172033] leading-snug">
                    {service.name}
                  </h3>
                </Link>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {service.shortLine}
                </p>
              </div>

              {/* Price + Delivery + 2-button action row */}
              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="flex items-baseline justify-between gap-2 mb-3">
                  <p className="text-xl font-extrabold text-slate-950">
                    {priceLabel}
                  </p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                    <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span className="truncate max-w-[175px]">
                      {deliveryLabel.replace(" after payment", "")}
                    </span>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href={`/construction-services/${service.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <ServiceRequestButton
                    serviceName={service.name}
                    label="WhatsApp"
                    variant="whatsapp"
                    fullWidth={true}
                    showHelper={false}
                    className="!px-3 !py-2.5 !text-sm"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
