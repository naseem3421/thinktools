import type { Metadata } from "next";
import ConstructionCalculatorLanding from "@/components/ConstructionCalculatorLanding";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://thinktools.in";
const pageUrl = `${siteUrl}/p/construction-calculator-pro/contractor`;

export const metadata: Metadata = {
  title: "Construction Calculator Pro (Contractor Edition) — Client Quotes & BOQs",
  description:
    "Make Client Quotes and BOQs in Excel. 44 Connected Excel sheets with unit toggle. Includes Site Expense Tracker, Labour Attendance Sheet, and Payment Collection Tracker.",
  keywords: [
    "contractor BOQ excel template india",
    "construction quotation excel sheet",
    "site expense profit tracker excel",
    "labour attendance weekly wage sheet excel",
    "contractor payment collection tracker",
  ],
  alternates: {
    canonical: "/p/construction-calculator-pro/contractor",
  },
  openGraph: {
    title: "Construction Calculator Pro (Contractor Edition) — ₹299",
    description:
      "Make Client Quotes and BOQs in Excel. 44 connected sheets with 9-city rates and Feet/Metres toggle, plus optional Site Expense, Labour Wage, and Payment trackers.",
    url: pageUrl,
    type: "website",
    siteName: "Thinktools",
  },
  twitter: {
    card: "summary_large_image",
    title: "Construction Calculator Pro (Contractor Edition) — ₹299",
    description:
      "Make Client Quotes and BOQs in Excel. 44 connected sheets for Indian builders and contractors.",
  },
};

export default function ContractorLandingPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can I update my own city rates and send a clean BOQ to clients?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Change rates once on the Rates tab and all 44 sheets update automatically. You can print or export the 1-page Client Report directly for client sign-offs.",
        },
      },
      {
        "@type": "Question",
        name: "Does it include steel cutting waste and peripheral works like sump and compound wall?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Wastage percentages are built into cement, steel, brick, and tile tabs, and the Additional Works tab covers sump, septic tank, compound wall, and borewell estimates.",
        },
      },
      {
        "@type": "Question",
        name: "Can I switch between Feet/Inches and Metres on the same file?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. A single unit toggle cell on the Setup tab converts your inputs and material outputs across Feet and Metres without rebuilding formulas.",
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
      <ConstructionCalculatorLanding role="contractor" />
    </>
  );
}
