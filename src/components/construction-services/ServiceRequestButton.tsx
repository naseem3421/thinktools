"use client";

import React from "react";
import { MessageCircle, Mail } from "lucide-react";
import { buildServiceRequestLink } from "@/config/services";

interface ServiceRequestButtonProps {
  serviceName?: string;
  label?: string;
  variant?: "whatsapp" | "primary" | "outline" | "light";
  fullWidth?: boolean;
  showHelper?: boolean;
  helperClassName?: string;
  className?: string;
}

export default function ServiceRequestButton({
  serviceName,
  label = "Request this service",
  variant = "whatsapp",
  fullWidth = false,
  showHelper = true,
  helperClassName = "text-xs text-slate-500 mt-1.5",
  className = "",
}: ServiceRequestButtonProps) {
  const { href, mode, helperText } = buildServiceRequestLink(serviceName);

  const handleClick = () => {
    if (typeof window !== "undefined") {
      const w = window as unknown as {
        fbq?: (action: string, event: string, params?: Record<string, unknown>) => void;
      };
      if (typeof w.fbq === "function") {
        w.fbq("track", "Contact", {
          content_name: serviceName || "Construction Pro Services",
        });
      }
    }
  };

  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 cursor-pointer";

  const variantClasses =
    variant === "whatsapp"
      ? "bg-[#16A34A] text-white hover:bg-[#15803D] shadow-sm shadow-emerald-600/20"
      : variant === "primary"
        ? "bg-[#172033] text-white hover:bg-slate-800 shadow-sm"
        : variant === "light"
          ? "bg-white text-[#172033] hover:bg-slate-100 shadow-sm"
          : "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50";

  return (
    <div className={fullWidth ? "w-full" : "inline-block"}>
      <a
        href={href}
        target={href.startsWith("https://") ? "_blank" : undefined}
        rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}
        onClick={handleClick}
        className={`${baseClasses} ${variantClasses} ${fullWidth ? "w-full" : ""} ${className}`}
      >
        {mode === "whatsapp" ? (
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        ) : (
          <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
        )}
        <span>{label}</span>
      </a>
      {showHelper && <p className={helperClassName}>{helperText}</p>}
    </div>
  );
}
