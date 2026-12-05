"use client";

import React, { useState } from "react";
import {
  ClipboardList,
  Download,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";

interface NavbarProps {
  indentCount: number;
  onOpenIndent: () => void;
  onOpenRateCard: () => void;
}

const NAV_LINKS = [
  { label: "Produce Catalog", href: "#catalog" },
  { label: "Quality & Cold Chain", href: "#standards" },
  { label: "Chef's Taster Box", href: "#taster-box" },
  { label: "B2B Terms", href: "#b2b-terms" },
] as const;

export function Navbar({
  indentCount,
  onOpenIndent,
  onOpenRateCard,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF]/95 backdrop-blur-md border-b-2 border-[#0A0A0A]">
      {/* Top operational announcement strip */}
      <div className="bg-[#0A0A0A] text-white text-[11px] sm:text-xs font-semibold py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 truncate">
            <span className="inline-block w-2 h-2 rounded-full bg-[#FF52C1] animate-pulse shrink-0" />
            <span className="truncate">
              DAILY HORECA DISPATCH: Indent Cut-Off{" "}
              <strong className="text-[#FF52C1]">9:00 PM</strong> • Morning Drop{" "}
              <strong className="text-white">6:30 AM – 8:30 AM</strong>
            </span>
          </div>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 text-[#FF52C1] hover:underline font-bold shrink-0"
          >
            Kitchen Desk: {BRAND.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[72px] sm:min-h-[80px] py-3 flex items-center justify-between gap-3">
        {/* Left: Circular Pink/Black Logo */}
        <a href="#" className="focus:outline-none" aria-label="Rare Rootz Farm Home">
          <BrandLogo variant="navbar" />
        </a>

        {/* Center Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-bold text-[#0A0A0A] hover:text-[#FF52C1] transition-colors tracking-tight"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTAs */}
        <div className="hidden md:flex items-center gap-2.5">
          {indentCount > 0 && (
            <button
              type="button"
              onClick={onOpenIndent}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#0A0A0A] text-white text-xs font-extrabold border-2 border-[#0A0A0A] hover:bg-[#1F1F1F] transition-all cursor-pointer"
              aria-label="Open Daily Kitchen Indent"
            >
              <ClipboardList className="w-4 h-4 text-[#FF52C1]" />
              <span>Indent</span>
              <span className="px-1.5 py-0.5 rounded-full bg-flamingo-gradient text-[#0A0A0A] text-[11px] font-black leading-none">
                {indentCount}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenRateCard}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#0A0A0A] text-sm font-extrabold border-2 border-[#0A0A0A] shadow-brutal-sm hover:bg-[#F6F6F6] active:translate-x-[1px] active:translate-y-[1px] transition-all cursor-pointer"
          >
            <Download className="w-4 h-4 stroke-[2.5]" />
            <span>Download Rate Card</span>
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-flamingo-gradient text-[#0A0A0A] text-sm font-black border-2 border-[#0A0A0A] shadow-brutal-sm hover:brightness-105 active:translate-x-[1px] active:translate-y-[1px] transition-all"
          >
            <MessageCircle className="w-4 h-4 stroke-[2.5]" />
            <span>WhatsApp Order</span>
          </a>
        </div>

        {/* Mobile Right Controls (Large Chiller-Friendly Tap Targets) */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenIndent}
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#F6F6F6] border-2 border-[#0A0A0A] text-[#0A0A0A]"
            aria-label="Open Kitchen Indent Drawer"
          >
            <ClipboardList className="w-5 h-5 stroke-[2.2]" />
            {indentCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-flamingo-gradient border-2 border-[#0A0A0A] text-[#0A0A0A] text-[11px] font-black flex items-center justify-center">
                {indentCount}
              </span>
            )}
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 h-11 rounded-xl bg-flamingo-gradient border-2 border-[#0A0A0A] text-[#0A0A0A] text-xs font-black shadow-brutal-sm"
          >
            <MessageCircle className="w-4 h-4 stroke-[2.5]" />
            <span>Order</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#0A0A0A] text-white border-2 border-[#0A0A0A]"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t-2 border-[#0A0A0A] px-4 pt-3 pb-5 space-y-3 shadow-xl">
          <nav className="grid grid-cols-1 gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#F6F6F6] hover:bg-[#FFF0FA] text-base font-extrabold text-[#0A0A0A] border border-[#0A0A0A]/15"
              >
                <span>{link.label}</span>
                <span className="text-[#FF52C1] font-black">→</span>
              </a>
            ))}
          </nav>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenRateCard();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-white text-[#0A0A0A] text-sm font-extrabold border-2 border-[#0A0A0A] shadow-brutal-sm"
            >
              <Download className="w-4 h-4 stroke-[2.5]" />
              <span>Download Rate Card</span>
            </button>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-flamingo-gradient text-[#0A0A0A] text-sm font-black border-2 border-[#0A0A0A] shadow-brutal-sm"
            >
              <MessageCircle className="w-4 h-4 stroke-[2.5]" />
              <span>WhatsApp Order ({BRAND.phoneDisplay})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
