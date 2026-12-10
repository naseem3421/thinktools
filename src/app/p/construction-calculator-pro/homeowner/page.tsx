import type { Metadata } from "next";
import ConstructionCalculatorLanding from "@/components/ConstructionCalculatorLanding";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://thinktools.in";
const pageUrl = `${siteUrl}/p/construction-calculator-pro/homeowner`;

export const metadata: Metadata = {
  title: "Construction Calculator Pro (Homeowner Edition) — Check Quantities & Bills",
  description:
    "Check Material Quantities and Contractor Bills in Excel. 44 Connected Excel sheets calibrated for Indian site realities. Includes House Budget Tracker, Stage Payment Planner, and Quality Checklist.",
  keywords: [
    "house construction cost calculator excel india",
    "check contractor cement steel bill excel",
    "homeowner construction budget tracker excel",
    "stage payment planner house construction",
    "construction quality checklist india",
  ],
  alternates: {
    canonical: "/p/construction-calculator-pro/homeowner",
  },
  openGraph: {
    title: "Construction Calculator Pro (Homeowner Edition) — ₹299",
    description:
      "Check Material Quantities and Contractor Bills in Excel. 44 connected sheets for Indian homeowners, plus optional Budget, Payment, and Quality trackers.",
    url: pageUrl,
    type: "website",
    siteName: "Thinktools",
  },
  twitter: {
    card: "summary_large_image",
    title: "Construction Calculator Pro (Homeowner Edition) — ₹299",
    description:
      "Check Material Quantities and Contractor Bills in Excel. 44 connected sheets for Indian homeowners.",
  },
};

export default function HomeownerLandingPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can I check my contractor's cement and steel bill with this?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Enter your slab, beam, column, or wall dimensions in yellow cells. The sheet calculates cement bags, steel kg, and brick counts with wastage so you can compare them against any contractor bill.",
        },
      },
      {
        "@type": "Question",
        name: "I don't know Excel formulas — will I break anything?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. All formula cells are protected by default in green cells (with no password if you ever want to unprotect them). You only type dimensions and local rates into the yellow input cells, or pick one of the 4 Starter Plans (2BHK, 3BHK, Villa, Renovation).",
        },
      },
      {
        "@type": "Question",
        name: "Does this cover flat renovation, tiles, and painting too?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Dedicated Paint & Tiles tabs plus the completed Flat Remodel example file give room-by-room tile box counts and paint litres.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ConstructionCalculatorLanding role="homeowner" />
    </>
  );
}
