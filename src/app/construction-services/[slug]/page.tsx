import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SampleSheet from "@/components/construction-services/SampleSheet";
import ServiceRequestButton from "@/components/construction-services/ServiceRequestButton";
import { ServiceIcon } from "@/components/construction-services/ServiceListFilter";
import {
  CONSTRUCTION_SERVICES,
  formatServiceDelivery,
  formatServicePrice,
  getServiceBySlug,
} from "@/config/services";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CONSTRUCTION_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return {};
  }

  return {
    title: {
      absolute: service.pageTitle,
    },
    description: service.metaDescription,
    alternates: {
      canonical: `/construction-services/${service.slug}`,
    },
    openGraph: {
      title: service.pageTitle,
      description: service.metaDescription,
      url: `/construction-services/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ConstructionServiceDetailPage({
  params,
}: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const priceLabel = formatServicePrice(service.price);
  const deliveryLabel = formatServiceDelivery(service.delivery);
  const relatedServices = service.relatedSlugs
    .map((relSlug) => getServiceBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const serviceJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.metaDescription,
    provider: {
      "@type": "Organization",
      name: "Thinktools",
      url: "https://thinktools.in",
    },
    areaServed: "India",
  };

  if (typeof service.price === "number") {
    serviceJsonLd.offers = {
      "@type": "Offer",
      price: service.price,
      priceCurrency: "INR",
    };
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://thinktools.in/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Construction Pro Services",
        item: "https://thinktools.in/construction-services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.name,
        item: `https://thinktools.in/construction-services/${service.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 font-sans overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-28 md:pb-16">
        {/* 1. Back link */}
        <div>
          <Link
            href="/construction-services#services-list"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-950"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All services</span>
          </Link>
        </div>

        {/* 2. Header + Buy Box Card */}
        <section className="mt-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-[#172033] flex items-center justify-center shrink-0">
                  <ServiceIcon serviceKey={service.key} className="w-4 h-4" />
                </div>
                <span className="inline-block rounded-full bg-amber-50 border border-amber-200 px-3 py-0.5 text-xs font-semibold text-amber-900">
                  {service.audienceTag}
                </span>
              </div>

              <h1 className="mt-3.5 font-heading text-2xl sm:text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-950">
                {service.name}
              </h1>
              <p className="mt-2.5 text-base sm:text-lg text-slate-600 leading-relaxed">
                {service.shortLine}
              </p>
            </div>

            <div className="shrink-0 bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:min-w-[280px]">
              <p className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-950">
                {priceLabel}
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{deliveryLabel}</span>
              </p>

              <div className="mt-4">
                <ServiceRequestButton
                  serviceName={service.name}
                  label="Request this service"
                  variant="whatsapp"
                  fullWidth={true}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Two columns on desktop */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: 4 detail cards */}
          <div className="lg:col-span-7 space-y-5">
            <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-slate-950">
                Why people ask for this
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                {service.whyPeopleAsk}
              </p>
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-slate-950">
                What you get
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm sm:text-base text-slate-800">
                {service.whatYouGet.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-slate-950">
                What you send us
              </h2>
              <ul className="mt-3 list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-600">
                {service.whatYouSend.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-slate-950">
                Good to know
              </h2>
              <ul className="mt-3 list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-600">
                {service.goodToKnow.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right column: sticky sample preview card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <SampleSheet
              title={service.sampleTitle}
              rows={service.sampleRows}
              caption={service.sampleCaption}
              hasElevationSketch={service.hasElevationSketch}
            />
          </aside>
        </div>

        {/* 4. Often taken with this */}
        {relatedServices.length > 0 && (
          <section className="mt-10 pt-8 border-t border-slate-200">
            <h2 className="font-heading text-xl font-extrabold text-slate-950">
              Often taken with this
            </h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/construction-services/${rel.slug}`}
                  className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md hover:border-slate-300 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                >
                  <p className="font-heading text-base font-extrabold text-slate-950">
                    {rel.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {rel.shortLine}
                  </p>
                  <p className="mt-2.5 text-sm font-extrabold text-slate-950">
                    {formatServicePrice(rel.price)}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* 5. Mobile sticky bottom bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-4 py-3 shadow-[0_-4px_16px_rgba(15,23,42,0.08)]">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-heading text-lg font-extrabold text-slate-950 truncate">
              {priceLabel}
            </p>
            <p className="text-[11px] text-emerald-700 font-semibold truncate">
              {deliveryLabel.replace(" after payment", "")}
            </p>
          </div>
          <div className="shrink-0">
            <ServiceRequestButton
              serviceName={service.name}
              label="Request this service"
              variant="whatsapp"
              showHelper={false}
              className="!px-4 !py-2.5 !text-sm"
            />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
