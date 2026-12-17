import React from "react";
import type { Metadata } from "next";
import ConstructionPro499Landing from "@/components/ConstructionPro499Landing";

export const metadata: Metadata = {
  title: {
    absolute: "Construction Calculator Pro (₹499) + Direct WhatsApp Guidance | Thinktools",
  },
  description:
    "44-sheet Microsoft Excel construction cost calculator for homeowners and contractors, with direct WhatsApp guidance backed by 10+ years of construction experience.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ConstructionPro499Page() {
  return <ConstructionPro499Landing initialRole="homeowner" />;
}
