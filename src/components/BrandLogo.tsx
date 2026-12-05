import React from "react";
import { Instagram, MessageCircle } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";

interface BrandLogoProps {
  variant?: "navbar" | "footer" | "badge-xl";
  className?: string;
}

export function BrandLogo({ variant = "navbar", className = "" }: BrandLogoProps) {
  if (variant === "badge-xl") {
    return (
      <div
        className={`relative rounded-full bg-flamingo-gradient border-2 border-[#0A0A0A] shadow-[0_16px_36px_rgba(255,82,193,0.34)] flex flex-col items-center justify-center px-5 py-6 select-none ${className}`}
      >
        <img
          src="./rare-rootz-mark-black.png"
          alt="Rare Rootz Farm — Farmer & Cart Logo"
          className="w-[86%] h-auto object-contain"
        />

        <div className="mt-3 flex flex-col items-start gap-1 text-[#0A0A0A]">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold hover:underline"
          >
            <Instagram className="w-3.5 h-3.5 stroke-[2.3]" />
            <span>{BRAND.instagramHandle}</span>
          </a>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold hover:underline"
          >
            <MessageCircle className="w-3.5 h-3.5 stroke-[2.3]" />
            <span>{BRAND.phoneDisplay}</span>
          </a>
        </div>
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className={`inline-flex items-center gap-3.5 ${className}`}>
        <div className="w-14 h-14 rounded-full bg-flamingo-gradient p-2 flex items-center justify-center border-2 border-white/15 shadow-[0_0_24px_rgba(255,82,193,0.35)] shrink-0">
          <img
            src="./rare-rootz-farmer.png"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="flex flex-col">
          <img
            src="./rare-rootz-mark-white.png"
            alt="RARE ROOTZ"
            className="h-10 w-auto object-contain object-left"
          />
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#FF52C1] mt-1">
            HoReCa Farm-to-Kitchen Supply
          </span>
        </div>
      </div>
    );
  }

  // Default: Sticky Navbar lockup (Circular Pink/Black Logo Badge + Bold RARE ROOTZ Mark)
  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 group ${className}`}>
      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-flamingo-gradient border-2 border-[#0A0A0A] shadow-brutal-sm flex items-center justify-center p-1.5 shrink-0 transition-transform duration-200 group-hover:scale-105">
        <img
          src="./rare-rootz-farmer.png"
          alt="Rare Rootz Farmer & Produce Cart"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display font-black text-lg sm:text-xl tracking-tight text-[#0A0A0A] uppercase">
          RARE ROOTZ
        </span>
        <span className="text-[10px] font-extrabold tracking-[0.18em] uppercase text-[#0A0A0A]/75 mt-0.5">
          FARM • HORECA SUPPLY
        </span>
      </div>
    </div>
  );
}
