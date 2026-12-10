"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { X, Lock, Check, AlertCircle, ShieldCheck, Sparkles, Play, ArrowLeft, ArrowRight } from "lucide-react";
import { Product, ADDON_PRODUCTS, AddonProduct, HOMEOWNER_ADDON_IDS, CONTRACTOR_ADDON_IDS, REEL_VIDEOS } from "@/data/products";
import { trackEvent } from "@/components/TrackingScripts";
import { rememberCustomer } from "@/lib/visitorIdentity";

interface CheckoutModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  selectedAddonIds?: string[];
  onRemoveAddon?: (id: string) => void;
  onToggleAddon?: (id: string) => void;
  onToggleBundle?: () => void;
  onWatchDemo?: (addonId: string) => void;
  targetAudience?: "homeowner" | "contractor" | "neutral";
  allowRoleSwitch?: boolean;
}

interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string | undefined;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  theme?: {
    color?: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
  handler?: (response: RazorpaySuccessResponse) => void | Promise<void>;
}

interface RazorpayInstance {
  open: () => void;
  on: (
    event: string,
    callback: (response: { error?: { description?: string; reason?: string } }) => void
  ) => void;
}

interface RazorpayConstructor {
  new (options: RazorpayOptions): RazorpayInstance;
}

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.Razorpay) return resolve(true);

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutModal({
  product,
  isOpen,
  onClose,
  selectedAddonIds = [],
  onRemoveAddon,
  onToggleAddon,
  onToggleBundle,
  onWatchDemo,
  targetAudience = "homeowner",
  allowRoleSwitch = true,
}: CheckoutModalProps) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [activeRole, setActiveRole] = useState<"homeowner" | "contractor" | "all" | "neutral">(targetAudience);
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [agreeTerms, setAgreeTerms] = useState<boolean>(true);
  const [validationError, setValidationError] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const pushedStep2Ref = useRef<boolean>(false);
  const leadIdRef = useRef<string>("");

  const ALL_ADDON_IDS = Array.from(new Set([...HOMEOWNER_ADDON_IDS, ...CONTRACTOR_ADDON_IDS]));

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setValidationError("");
      setActiveRole(targetAudience);
      pushedStep2Ref.current = false;
      leadIdRef.current = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      void loadRazorpayScript();
    }
  }, [targetAudience, isOpen]);

  useEffect(() => {
    if (!isOpen || step !== 2) return;
    const handlePopState = () => {
      pushedStep2Ref.current = false;
      setValidationError("");
      setStep(1);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [isOpen, step]);

  // Filter addons according to the selected tab (Homeowner, Contractor, or All 6)
  const relevantAddonIds =
    activeRole === "all"
      ? ALL_ADDON_IDS
      : activeRole === "contractor"
      ? CONTRACTOR_ADDON_IDS
      : activeRole === "homeowner"
      ? HOMEOWNER_ADDON_IDS
      : [];
  const availableAddons: AddonProduct[] = relevantAddonIds
    .map((id) => ADDON_PRODUCTS[id])
    .filter(Boolean);

  // Modal checkout cart synced from parent selectedAddonIds whenever modal opens
  const [internalAddonIds, setInternalAddonIds] = useState<string[]>(selectedAddonIds);

  useEffect(() => {
    if (isOpen) {
      if (selectedAddonIds.length > 0) {
        setInternalAddonIds(selectedAddonIds);
      } else if (targetAudience === "homeowner") {
        setInternalAddonIds(HOMEOWNER_ADDON_IDS);
      } else if (targetAudience === "contractor") {
        setInternalAddonIds(CONTRACTOR_ADDON_IDS);
      } else {
        setInternalAddonIds([]);
      }
    }
  }, [selectedAddonIds, targetAudience, isOpen]);

  const activeAddonIds = internalAddonIds;

  const handleToggleAddon = (id: string) => {
    setInternalAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleTabBundle = () => {
    const allTabSelected = relevantAddonIds.every((id) => activeAddonIds.includes(id));
    if (allTabSelected) {
      setInternalAddonIds((prev) => prev.filter((id) => !relevantAddonIds.includes(id)));
    } else {
      setInternalAddonIds((prev) => Array.from(new Set([...prev, ...relevantAddonIds])));
    }
  };

  const handleSwitchRole = (nextRole: "homeowner" | "contractor" | "all") => {
    setActiveRole(nextRole);
    if (nextRole === "all") {
      setInternalAddonIds(ALL_ADDON_IDS);
    } else if (nextRole === "contractor") {
      setInternalAddonIds(CONTRACTOR_ADDON_IDS);
    } else {
      setInternalAddonIds(HOMEOWNER_ADDON_IDS);
    }
  };

  // Authoritatively compute total with selected add-ons and bundle discount
  const selectedAddons: AddonProduct[] = (activeAddonIds || [])
    .map((id) => ADDON_PRODUCTS[id])
    .filter(Boolean);
  const addonsSubtotal = selectedAddons.reduce((sum, item) => sum + item.price, 0);
  const isCompleteBundle = (activeAddonIds || []).length >= 6;
  const isBundleApplied = (activeAddonIds || []).length >= 3;
  const bundleDiscount = isCompleteBundle ? 194 : isBundleApplied ? 97 : 0;
  const grandTotal = product.price + addonsSubtotal - bundleDiscount;

  if (!isOpen) return null;

  const handleBackToStep1 = () => {
    setValidationError("");
    if (pushedStep2Ref.current && typeof window !== "undefined") {
      window.history.back();
    } else {
      setStep(1);
    }
  };

  const handleCloseModal = () => {
    if (pushedStep2Ref.current && typeof window !== "undefined") {
      pushedStep2Ref.current = false;
      window.history.back();
    }
    onClose();
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setValidationError("Please enter your full name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setValidationError("Please enter a valid email address.");
      return;
    }
    if (!agreeTerms) {
      setValidationError("Please accept the terms and refund policy to proceed.");
      return;
    }

    setValidationError("");
    void rememberCustomer({ email, phone, name });

    // Save lead to Google Sheet immediately on Proceed so Step-2 drop-offs can be followed up
    if (leadIdRef.current) {
      void fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId: leadIdRef.current,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          product: product.title,
          amountInr: grandTotal,
          note: "Step 1 Proceed",
        }),
      }).catch(() => {});
    }

    if (!pushedStep2Ref.current && typeof window !== "undefined") {
      window.history.pushState({ thinktoolsCheckoutStep: 2 }, "");
      pushedStep2Ref.current = true;
    }
    setStep(2);
  };

  const startPayment = async (addonIdsOverride?: string[]) => {
    const finalAddonIds = addonIdsOverride ?? activeAddonIds;
    if (addonIdsOverride) {
      setInternalAddonIds(addonIdsOverride);
    }

    if (!name.trim()) {
      setStep(1);
      setValidationError("Please enter your full name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setStep(1);
      setValidationError("Please enter a valid email address.");
      return;
    }
    if (!agreeTerms) {
      setStep(1);
      setValidationError("Please accept the terms and refund policy to proceed.");
      return;
    }

    const finalAddons: AddonProduct[] = finalAddonIds
      .map((id) => ADDON_PRODUCTS[id])
      .filter(Boolean);
    const finalSubtotal = finalAddons.reduce((sum, item) => sum + item.price, 0);
    const finalDiscount =
      finalAddonIds.length >= 6 ? 194 : finalAddonIds.length >= 3 ? 97 : 0;
    const finalTotal = product.price + finalSubtotal - finalDiscount;
    const finalAmountInPaise = Math.round(finalTotal * 100);
    const finalRole =
      finalAddonIds.length >= 6 ? "all" : activeRole;

    setValidationError("");
    setIsProcessing(true);

    // Remember hashed contact details (never raw) so later PageView / ViewContent events match better
    void rememberCustomer({ email, phone, name });

    try {
      // 1. Ensure Razorpay checkout.js script is ready
      const isLoaded = await loadRazorpayScript();
      if (!isLoaded) {
        throw new Error("Unable to connect to Razorpay. Please check your internet connection.");
      }

      // 2. Call backend create-order endpoint (amount in paise, min 100 paise)
      const orderRes = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: finalAmountInPaise,
          currency: "INR",
          receipt: `rcpt_${product.slug.slice(0, 20)}_${Date.now()}`,
          product_slug: product.slug,
          addon_ids: finalAddonIds,
          notes: {
            product_id: product.id,
            product_slug: product.slug,
            product_title: product.title,
            addon_ids: finalAddonIds.join(","),
            customer_name: name.trim(),
            customer_email: email.trim(),
            customer_phone: phone.trim(),
            role: finalRole,
            target_audience: finalRole,
          },
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok || !orderData.order_id) {
        throw new Error(orderData.error || "Unable to initiate order. Please try again.");
      }

      // Track InitiateCheckout with matching CAPI deduplication key (order.id)
      const fullOrderTitle = finalAddons.length
        ? `${product.title} + ${finalAddons.length} Add-on${finalAddons.length > 1 ? "s" : ""}`
        : product.title;

      trackEvent(
        "InitiateCheckout",
        {
          content_name: fullOrderTitle,
          content_ids: [product.id, ...finalAddonIds],
          content_type: "product",
          value: finalTotal,
          currency: "INR",
        },
        { eventID: orderData.order_id }
      );

      const razorpayKey =
        orderData.key_id || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

      // 3. Open Razorpay payment modal with order_id
      const options = {
        key: razorpayKey,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "Thinktools",
        description: fullOrderTitle,
        order_id: orderData.order_id,
        prefill: {
          name: name.trim(),
          email: email.trim(),
          contact: phone.trim() || undefined,
        },
        theme: {
          color: "#e5a83b",
        },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
            setValidationError("Payment cancelled. You can retry whenever you are ready.");
          },
        },
        handler: async (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) => {
          try {
            setIsProcessing(true);

            // 4. Send payment_id, order_id, signature to backend verify endpoint
            const verifyRes = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                customer_name: name.trim(),
                customer_email: email.trim(),
                customer_phone: phone.trim(),
                product_id: product.id,
                product_slug: product.slug,
                product_title: product.title,
                addon_ids: finalAddonIds,
                amount: finalAmountInPaise,
                role: finalRole,
              }),
            });

            const verifyData = await verifyRes.json();
            if (!verifyRes.ok || !verifyData.success) {
              throw new Error(
                verifyData.message || "Payment signature verification failed. Please contact support."
              );
            }

            // 5. Successful verification: Redirect to download / thank-you page
            // Browser-side Purchase tracking is executed strictly on the thank-you/download page
            // with matching eventID: String(order_id) and localStorage reload guards.
            const queryParams: Record<string, string> = {
              order_id: response.razorpay_order_id,
              payment_id: response.razorpay_payment_id,
              name: encodeURIComponent(name),
              email: encodeURIComponent(email),
              phone: encodeURIComponent(phone),
              amount: String(finalTotal),
              role: finalRole,
            };
            if (verifyData.download_token) {
              queryParams.token = verifyData.download_token;
            }
            if (finalAddonIds.length > 0) {
              queryParams.addons = finalAddonIds.join(",");
            }
            const query = new URLSearchParams(queryParams);
            const downloadPath = product.slug.includes("diwali")
              ? "/p/construction-calculator-pro/download"
              : `/p/${product.slug}/download`;
            router.push(`${downloadPath}?${query.toString()}`);
          } catch (verifyErr: unknown) {
            console.error("Verification error:", verifyErr);
            const err = verifyErr as { message?: string };
            setValidationError(
              err?.message || "Payment verification failed. Please contact support."
            );
            setIsProcessing(false);
          }
        },
      };

      if (!window.Razorpay) {
        throw new Error("Razorpay SDK could not be initialized.");
      }

      const rzpInstance = new window.Razorpay(options);

      rzpInstance.on("payment.failed", (failResponse: { error?: { description?: string; reason?: string } }) => {
        console.error("Payment failed:", failResponse.error);
        const failMessage =
          failResponse.error?.description ||
          failResponse.error?.reason ||
          "Payment was declined or failed. Please try again.";
        setValidationError(failMessage);
        setIsProcessing(false);
      });

      rzpInstance.open();
    } catch (err: unknown) {
      console.error("Order creation error:", err);
      const errorObj = err as { message?: string };
      setValidationError(errorObj?.message || "An unexpected error occurred. Please try again.");
      setIsProcessing(false);
    }
  };

  const allTabSelected = relevantAddonIds.every((id) => activeAddonIds.includes(id));

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#0b0f14] border border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden my-2 sm:my-auto max-h-[96vh] flex flex-col text-slate-100 font-sans">
        {/* Close Button */}
        <button
          type="button"
          onClick={handleCloseModal}
          aria-label="Close checkout"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-8 h-8 rounded-full bg-slate-800/80 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Top Header */}
        <div className="pt-4 pb-3 px-4 sm:px-6 text-center border-b border-slate-800/80 shrink-0">
          <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-mono font-bold tracking-widest uppercase text-amber-400 bg-amber-500/10 border border-amber-500/25 px-2.5 py-0.5 rounded-full">
            <span>Step {step} of 2</span>
            <span>•</span>
            <span>{step === 1 ? "Your Details" : "Popular Add-ons (Optional)"}</span>
          </span>
          <h2 className="text-lg sm:text-xl font-black text-white mt-1.5 tracking-tight">
            {step === 1 ? "Pay once. Download instantly." : "Most Buyers Add These"}
          </h2>
        </div>

        {/* Scrollable Step Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {step === 1 ? (
            <form onSubmit={handleNextStep} className="space-y-4">
              {/* Clean Base Product Card (₹299 only) */}
              <div className="p-3.5 rounded-xl bg-[#121820] border border-amber-500/35 flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className="w-5 h-5 rounded-md bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-white text-sm leading-snug">
                      {product.title}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      44 connected sheets (.xlsx) · 4 Starter Plans · 2 Examples · 13 PDF guides
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono font-black text-amber-400 text-base">₹{product.price}</span>
                  <span className="block text-[10px] text-emerald-400 font-semibold">Lifetime</span>
                </div>
              </div>

              {validationError && (
                <div className="p-2.5 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{validationError}</span>
                </div>
              )}

              {/* Input: Full Name */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Full name <span className="text-amber-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#121820] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>

              {/* Input: Email */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Email (for instant file delivery) <span className="text-amber-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#121820] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>

              {/* Input: Mobile number */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Mobile number <span className="text-slate-500 font-normal">(Optional — for WhatsApp receipt)</span>
                </label>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#121820] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>

              {/* Mandatory Policy Checkbox */}
              <label className="flex items-start gap-2 cursor-pointer text-[11px] text-slate-400 leading-snug pt-0.5">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 rounded border-slate-700 text-amber-500 focus:ring-0 cursor-pointer"
                />
                <span>
                  I understand this is an instant digital product. I agree to the{" "}
                  <Link href="/terms" target="_blank" className="text-amber-400 underline hover:text-amber-300">
                    terms
                  </Link>
                  ,{" "}
                  <Link href="/privacy-policy" target="_blank" className="text-amber-400 underline hover:text-amber-300">
                    privacy
                  </Link>{" "}
                  and{" "}
                  <Link href="/refund-policy" target="_blank" className="text-amber-400 underline hover:text-amber-300">
                    refund policy
                  </Link>
                  .
                </span>
              </label>

              {/* Step 1 Proceed CTA */}
              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#e5a83b] hover:bg-[#d4972e] text-slate-950 font-black text-sm tracking-wide shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Proceed</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>

                <div className="pt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-slate-400 text-center">
                  <span className="flex items-center gap-1 font-semibold text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    Instant Download + Email Backup
                  </span>
                  <span>•</span>
                  <span>🔒 UPI, GPay, Cards &amp; NetBanking</span>
                </div>
              </div>
            </form>
          ) : (
            <div className="space-y-3.5">
              {/* Back / Edit Details Bar */}
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-800/80 text-xs">
                <button
                  type="button"
                  onClick={handleBackToStep1}
                  className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Edit Details</span>
                </button>
                <span className="text-slate-400 truncate max-w-[230px]" title={email}>
                  {email}
                </span>
              </div>

              {validationError && (
                <div className="p-2.5 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{validationError}</span>
                </div>
              )}

              {/* 3-Tab Audience Selector: Homeowner | Contractor | All 6 */}
              {allowRoleSwitch && (
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#121820] border border-slate-800">
                  <button
                    type="button"
                    onClick={() => handleSwitchRole("homeowner")}
                    className={`py-2 px-2 rounded-lg text-[11px] sm:text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${
                      activeRole === "homeowner"
                        ? "bg-amber-500 text-slate-950 shadow-sm"
                        : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                    }`}
                  >
                    <span>🏡</span>
                    <span>Homeowner</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchRole("contractor")}
                    className={`py-2 px-2 rounded-lg text-[11px] sm:text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${
                      activeRole === "contractor"
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                    }`}
                  >
                    <span>👷</span>
                    <span>Contractor</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchRole("all")}
                    className={`py-2 px-2 rounded-lg text-[11px] sm:text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${
                      activeRole === "all"
                        ? "bg-emerald-500 text-slate-950 shadow-sm"
                        : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>All 6</span>
                  </button>
                </div>
              )}

              {/* Add-on Checkboxes for Active Tab (3 for Homeowner/Contractor, 6 for All 6) */}
              {activeRole === "neutral" ? (
                <div className="p-3 rounded-xl bg-[#121820] border border-slate-800 text-center text-xs text-slate-300">
                  Tap <strong className="text-amber-400">Homeowner</strong>,{" "}
                  <strong className="text-blue-400">Contractor</strong>, or{" "}
                  <strong className="text-emerald-400">All 6</strong> above to view companion tools.
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] px-0.5">
                    <span className="text-slate-400 font-semibold">
                      {activeRole === "all"
                        ? "All 6 Tools (Homeowner + Contractor)"
                        : activeRole === "contractor"
                        ? "Contractor Tools (₹99 each)"
                        : "Homeowner Tools (₹99 each)"}
                    </span>
                    <button
                      type="button"
                      onClick={handleToggleTabBundle}
                      className="font-bold text-amber-400 hover:text-amber-300 cursor-pointer"
                    >
                      {activeRole === "all"
                        ? allTabSelected
                          ? "Clear all 6"
                          : "Add all 6 (₹699 · Save ₹194)"
                        : allTabSelected
                        ? "Clear these 3"
                        : "Add all 3 (Save ₹97)"}
                    </button>
                  </div>

                {availableAddons.map((addon) => {
                  const isChecked = activeAddonIds.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      role="checkbox"
                      aria-checked={isChecked}
                      tabIndex={0}
                      onClick={() => handleToggleAddon(addon.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleToggleAddon(addon.id);
                        }
                      }}
                      className={`p-2.5 rounded-xl border transition-all cursor-pointer select-none flex items-start justify-between gap-2.5 ${
                        isChecked
                          ? "bg-amber-500/10 border-amber-400 shadow-2xs"
                          : "bg-[#121820] hover:bg-slate-900 border-slate-800 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div
                          className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            isChecked
                              ? "bg-amber-500 border-amber-400 text-slate-950 font-black"
                              : "border-slate-600 bg-slate-900 text-transparent"
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <p className="font-semibold text-xs text-white">
                              {addon.shortTitle || addon.title}
                            </p>
                            {onWatchDemo && REEL_VIDEOS[addon.id] && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onWatchDemo(addon.id);
                                }}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 border border-amber-300 text-[10px] font-black transition-colors cursor-pointer shrink-0 shadow-xs shadow-amber-500/25"
                                title={`Watch Demo for ${addon.title}`}
                              >
                                <Play className="w-2.5 h-2.5 fill-slate-950 text-slate-950" />
                                <span>Watch Demo</span>
                              </button>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                            {addon.id === "site-expense-profit-tracker" && "Petty cash, vendor invoices & actual site profit"}
                            {addon.id === "labour-attendance-weekly-wage-sheet" && "Daily mistri/coolie registers & weekly wage slips"}
                            {addon.id === "payment-collection-tracker" && "Milestone invoices, GST & payment reminders"}
                            {addon.id === "house-budget-expense-tracker" && "22-category budget, 500-entry log & 24 hidden costs"}
                            {addon.id === "stage-payment-planner" && "10 milestones, safety balance bar & extra work ledger"}
                            {addon.id === "stage-quality-checklist" && "70 checks across 11 stages in plain English before concrete/plaster"}
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-mono font-bold text-xs text-amber-400">
                          +₹{addon.price}
                        </span>
                      </div>
                    </div>
                  );
                })}
                </div>
              )}

              {/* Compact Order Summary */}
              <div className="p-3 rounded-xl bg-[#121820] border border-slate-800 space-y-1 text-xs">
                <div className="flex justify-between text-slate-300 text-[11px]">
                  <span>{product.title}</span>
                  <span className="font-mono">₹{product.price}</span>
                </div>
                {addonsSubtotal > 0 && (
                  <div className="flex justify-between text-slate-300 text-[11px]">
                    <span>Selected Add-ons ({activeAddonIds.length})</span>
                    <span className="font-mono text-amber-400">+₹{addonsSubtotal}</span>
                  </div>
                )}
                {bundleDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400 text-[11px] font-bold">
                    <span>⚡ {isCompleteBundle ? "7-in-1" : "4-in-1"} Bundle Savings</span>
                    <span className="font-mono">-₹{bundleDiscount}</span>
                  </div>
                )}
                <div className="flex items-center justify-between pt-1.5 border-t border-slate-800">
                  <span className="text-xs font-bold text-white">Total Due</span>
                  <span className="text-xl font-black text-white font-mono">₹{grandTotal}</span>
                </div>
              </div>

              {/* Step 2 Payment Actions */}
              <div className="space-y-2 pt-0.5">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => startPayment()}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#e5a83b] hover:bg-[#d4972e] text-slate-950 font-black text-sm tracking-wide shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      Opening Secure Checkout...
                    </span>
                  ) : activeAddonIds.length === 0 ? (
                    <span className="flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      <span>Skip Add-ons &amp; Pay ₹{product.price}</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      <span>PAY ₹{grandTotal} SECURELY</span>
                    </span>
                  )}
                </button>

                {activeAddonIds.length > 0 && !isProcessing && (
                  <button
                    type="button"
                    onClick={() => startPayment([])}
                    className="w-full py-3 px-4 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-600 text-slate-100 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Skip Add-ons &amp; Pay ₹{product.price} Only</span>
                    <ArrowRight className="w-4 h-4 text-slate-300" />
                  </button>
                )}

                <div className="pt-1 text-center">
                  <a
                    href={`https://wa.me/918838742062?text=${encodeURIComponent(
                      "Hi Thinktools! I need help completing my Construction Calculator Pro payment."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 underline underline-offset-2"
                  >
                    Need payment help? Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
