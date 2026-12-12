import React from "react";
import type { Metadata } from "next";
import { CheckCircle2, XCircle, ArrowDown } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SampleSheet from "@/components/construction-services/SampleSheet";
import ServiceListFilter from "@/components/construction-services/ServiceListFilter";
import ServiceRequestButton from "@/components/construction-services/ServiceRequestButton";
import ServicesFaqAccordion, {
  type FaqItem,
} from "@/components/construction-services/ServicesFaqAccordion";
import type { SampleRow } from "@/config/services";

export const metadata: Metadata = {
  title: {
    absolute: "Construction Pro Services | Thinktools",
  },
  description:
    "Paid construction services from Thinktools: BOQ from your drawings, contractor quote check and comparison, material lists, extra-work bill check, interior quote check, Vastu check, 3D elevation concepts and itemised quotations for contractors.",
  alternates: {
    canonical: "/construction-services",
  },
  openGraph: {
    title: "Construction Pro Services | Thinktools",
    description:
      "Paid construction services from Thinktools: BOQ from your drawings, contractor quote check and comparison, material lists, extra-work bill check, interior quote check, Vastu check, 3D elevation concepts and itemised quotations for contractors.",
    url: "/construction-services",
    type: "website",
  },
};

const HERO_QUOTATION_ROWS: SampleRow[] = [
  {
    item: "Earthwork and foundation",
    value: "₹3,40,000",
    mark: "tick",
  },
  {
    item: "RCC frame, M20, steel 'standard brand'",
    value: "₹9,80,000",
    mark: "circle",
    markTarget: "'standard brand'",
    note: "Which brand and grade?",
  },
  {
    item: "Block work and plastering",
    value: "₹6,10,000",
    mark: "tick",
  },
  {
    item: "Flooring, standard tiles",
    value: "₹2,90,000",
    mark: "highlight",
    markTarget: "standard tiles",
    note: "Tile size and rate per sq ft?",
  },
  {
    item: "Electrical, as per requirement",
    value: "₹1,60,000",
    mark: "circle",
    markTarget: "as per requirement",
    note: "How many points?",
  },
];

const HERO_TOTAL_ROW: SampleRow = {
  item: "Total",
  value: "₹23,80,000",
  mark: "underline",
  markTarget: "₹23,80,000",
  note: "On built-up or carpet area?",
};

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Send your files",
    body: "Share your drawings, quotes or bills on WhatsApp or email, and tell us which service you need.",
  },
  {
    step: "2",
    title: "Get the price and delivery time",
    body: "We look at what you sent, confirm the price and when you'll get it, and share a payment link.",
  },
  {
    step: "3",
    title: "Receive your report or file",
    body: "You get a written report or a ready-to-use Excel or PDF file, made for your house.",
  },
];

const NOT_INCLUDED = [
  "Site visits or on-site inspection",
  "Structural design or structural certificates",
  "Approval drawings or permit filing",
  "Bank loan estimates that need an engineer's signature",
  "Legal advice on agreements",
];

const HUB_FAQS: FaqItem[] = [
  {
    question: "Do you visit the site?",
    answer:
      "No. Every service on this page works from your drawings, quotations, bills or photos. You send them on WhatsApp or email.",
  },
  {
    question: "Is this an engineer's certificate or legal advice?",
    answer:
      "No. Our reports help you understand your drawings and documents. For structural design, approvals, bank certificates or legal advice, please consult a licensed professional.",
  },
  {
    question: "How do I pay?",
    answer:
      "Send your files first. We confirm the price and delivery time, then share a payment link. Work starts after payment.",
  },
  {
    question: "Are my drawings and quotes kept private?",
    answer:
      "Yes. We use your files only for your order and don't share them with anyone.",
  },
  {
    question: "Is this part of Construction Calculator Pro?",
    answer:
      "No. These are separate, paid services. Construction Calculator Pro is a download you use yourself; here we do the work on your files.",
  },
  {
    question: "Can I order more than one service?",
    answer:
      "Yes. Tell us which services you need when you send your files.",
  },
];

export default function ConstructionServicesHubPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HUB_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 font-sans overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Header />

      <main className="flex-1">
        {/* Compact Marketplace Hero */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-900">
                  10+ years building homes · Done from your files
                </span>

                <h1 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-tight text-slate-950">
                  Send us your drawings or quotes. Get a clear, written answer back.
                </h1>

                <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
                  9 paid services for people building a house and the contractors who build for them: estimates, quote checks, material lists, Vastu reviews and 3D elevations. We work from your files, and you get a report or a ready-to-use file.
                </p>

                <div className="mt-6 flex flex-wrap items-start gap-3">
                  <a
                    href="#services-list"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#172033] px-5 py-3 text-sm font-bold text-white hover:bg-slate-800 transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                  >
                    <span>See all services</span>
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <ServiceRequestButton
                    label="Send your files"
                    variant="whatsapp"
                    showHelper={true}
                  />
                </div>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-5 border-t border-slate-100 text-xs sm:text-sm text-slate-700 font-medium">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>10+ years building homes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Made for Indian homeowners and builders</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>No site visit needed</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-6">
                <SampleSheet
                  title="Quotation check preview"
                  subtitle="G+1 house · 1,450 sq ft"
                  rows={HERO_QUOTATION_ROWS}
                  insertionNote="^ Compound wall, sump and septic tank: not in quote"
                  totalRow={HERO_TOTAL_ROW}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Service Cards Grid */}
        <section
          id="services-list"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
        >
          <div className="mb-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-950">
              Choose a service
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              Open any service to see what you get, what to send and a sample of the finished work.
            </p>
          </div>

          <ServiceListFilter />
        </section>

        {/* How it works */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 border-t border-slate-200">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-950 mb-6">
            How it works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#172033] text-white text-sm font-bold">
                  {item.step}
                </span>
                <h3 className="mt-3.5 font-heading text-lg font-extrabold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Not included & FAQ */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-950">
                Not included
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                These need a licensed professional or a site visit, so we don&apos;t offer them here.
              </p>

              <ul className="mt-5 space-y-3 text-sm text-slate-800">
                {NOT_INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <XCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-950 mb-4">
                Questions
              </h2>
              <ServicesFaqAccordion items={HUB_FAQS} />
            </div>
          </div>
        </section>

        {/* Final CTA band */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
          <div className="bg-[#172033] text-white rounded-3xl px-6 py-10 sm:px-10 sm:py-14 text-center shadow-lg">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
              Not sure which service you need?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Send us what you have: a plan, a quote or a bill. We&apos;ll tell you which service fits and what it costs.
            </p>
            <div className="mt-6 flex flex-wrap items-start justify-center gap-3">
              <ServiceRequestButton
                label="Send your files"
                variant="whatsapp"
                showHelper={true}
                helperClassName="text-xs text-slate-300 mt-1.5"
              />
              <a
                href="#services-list"
                className="inline-flex items-center justify-center rounded-xl border border-slate-500 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                See all services
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
