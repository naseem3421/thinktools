"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Mail, CreditCard, Check, ExternalLink } from "lucide-react";

function InstagramIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Copy email to clipboard immediately so desktop users without a configured default mail client can paste it
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("support@thinktools.in").catch(() => {});
    }
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 3500);
  };

  return (
    <footer className="w-full bg-[#011c37] border-t border-slate-800/80 pt-12 pb-24 sm:pb-12 text-slate-300 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt="ThinkTools - Work Smarter."
                width={180}
                height={44}
                className="h-7.5 sm:h-8.5 md:h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-[11px] text-slate-400 max-w-sm sm:border-l sm:border-slate-800 sm:pl-4">
              Digital products and custom software solutions for practical workflows.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-slate-300 text-xs">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Digital Product Delivery
            </span>
            <span className="flex items-center gap-1.5 text-slate-300 font-medium">
              <CreditCard className="w-4 h-4 text-slate-400" />
              Checkout via Supported Payment Methods
            </span>
          </div>
        </div>

        {/* Links Navigation Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 pt-2 pb-6 border-b border-slate-800/80 text-xs">
          <div>
            <h3 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              Explore
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-slate-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#products" className="text-slate-400 hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/#custom-solutions" className="text-slate-400 hover:text-white transition-colors">
                  Custom Solutions
                </Link>
              </li>
              <li>
                <Link href="/#faqs" className="text-slate-400 hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              Support
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <div className="space-y-1">
                  <a
                    href="mailto:support@thinktools.in"
                    onClick={handleEmailClick}
                    className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer group"
                    title="Click to email or copy support@thinktools.in"
                  >
                    {emailCopied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <Mail className="w-3.5 h-3.5 text-[#b6f84c] shrink-0 group-hover:scale-110 transition-transform" />
                    )}
                    <span className={emailCopied ? "text-emerald-400 font-semibold" : ""}>
                      {emailCopied ? "Copied to clipboard!" : "support@thinktools.in"}
                    </span>
                  </a>
                  {emailCopied && (
                    <div className="text-[10px] text-emerald-300 pl-5 flex items-center gap-1.5">
                      <span>✓ Ready to paste</span>
                      <span>·</span>
                      <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=support@thinktools.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-emerald-200 hover:text-white inline-flex items-center gap-0.5"
                      >
                        <span>Open Gmail</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  )}
                </div>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/thinktools.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <InstagramIcon className="w-3.5 h-3.5 text-[#b6f84c] shrink-0" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/918838742062?text=${encodeURIComponent(
                    "Hi Thinktools! I have a question about Construction Calculator Pro."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <svg
                    className="w-3.5 h-3.5 fill-[#25D366] shrink-0"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                  <span>WhatsApp Support</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1 md:col-span-2">
            <h3 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              Legal
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <li>
                <Link href="/terms" className="text-slate-400 hover:text-white transition-colors">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-slate-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="text-slate-400 hover:text-white transition-colors">
                  Cancellation & Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="text-slate-400 hover:text-white transition-colors">
                  Shipping & Delivery Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-400 text-[11px] pt-1">
          <p>© {new Date().getFullYear()} ThinkTools. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
