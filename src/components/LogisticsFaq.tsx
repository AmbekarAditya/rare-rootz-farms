"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  Clock,
  CreditCard,
  RefreshCcw,
  Truck,
} from "lucide-react";
import { B2B_FAQS, BRAND, buildWhatsAppUrl } from "@/lib/constants";

const LOGISTICS_PILLARS = [
  {
    icon: Clock,
    tag: "CUT-OFF 9:00 PM",
    title: "6:30 AM – 8:30 AM Delivery",
    desc: "Morning drops timed before kitchen prep. Early 6:00 AM hotel breakfast slot available.",
  },
  {
    icon: Truck,
    tag: "FLEXIBLE BASKET",
    title: "₹1,500 / 15 kg Blended MOQ",
    desc: "Combine punnets of microgreens, exotic veg & Indian staples in one daily crate.",
  },
  {
    icon: RefreshCcw,
    tag: "ZERO DISPUTES",
    title: "100% Bay Replacement",
    desc: "Instant credit note or express replacement if any item misses agreed kitchen grading.",
  },
  {
    icon: CreditCard,
    tag: "GST + CREDIT",
    title: "7 / 15 / 30-Day Cycles",
    desc: "HSN-coded GST invoices & consolidated ledger statements for registered HoReCa groups.",
  },
] as const;

export function LogisticsFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="b2b-terms"
      className="py-16 sm:py-24 bg-white border-b-2 border-[#0A0A0A] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Heading */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0A0A0A] text-white text-xs font-extrabold uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#FF52C1]" />
            B2B Supply Terms &amp; SLA
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] tracking-tight leading-[1.08]">
            Engineered Around Commercial Kitchen Timelines.
          </h2>
          <p className="text-base text-[#0A0A0A]/75 font-medium">
            Clear cut-off schedules, predictable MOQs, crate-side replacement
            guarantees, and structured hospitality credit accounts.
          </p>
        </div>

        {/* 4 Operational SLA Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LOGISTICS_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-[#F6F6F6] rounded-2xl border-2 border-[#0A0A0A] p-5 shadow-brutal-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-flamingo-gradient border border-[#0A0A0A] text-[#0A0A0A] flex items-center justify-center">
                    <Icon className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-md bg-[#0A0A0A] text-[#FF52C1] text-[10px] font-black uppercase tracking-wider">
                    {pillar.tag}
                  </span>
                </div>
                <h3 className="font-display font-black text-lg text-[#0A0A0A]">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#0A0A0A]/75 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Accordion FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
          <div className="lg:col-span-4 bg-[#0A0A0A] text-white rounded-3xl p-6 sm:p-7 border-2 border-[#0A0A0A] shadow-brutal-pink space-y-4">
            <h3 className="font-display font-black text-2xl leading-snug">
              Need Custom Multi-Outlet Supply Terms?
            </h3>
            <p className="text-sm text-white/75 leading-relaxed">
              Operating a central commissary, cloud kitchen network, or hotel
              banquet operation? Speak directly with our B2B accounts desk for
              custom standing indents and 30-day contract pricing.
            </p>
            <a
              href={buildWhatsAppUrl(
                "Hi Rare Rootz Farm, we operate a commercial hospitality / multi-outlet kitchen and would like to discuss B2B contract rates and credit onboarding."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full py-3.5 px-4 rounded-xl bg-flamingo-gradient text-[#0A0A0A] font-display font-black text-sm border border-white/20 hover:brightness-105 transition-all"
            >
              WhatsApp Procurement Desk ({BRAND.phoneDisplay})
            </a>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {B2B_FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border-2 border-[#0A0A0A] transition-all overflow-hidden ${
                    isOpen
                      ? "bg-[#FFF0FA] shadow-brutal-sm"
                      : "bg-[#F6F6F6] hover:bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display font-extrabold text-base sm:text-lg text-[#0A0A0A]">
                      {faq.question}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-xl border-2 border-[#0A0A0A] flex items-center justify-center shrink-0 transition-transform ${
                        isOpen
                          ? "bg-flamingo-gradient text-[#0A0A0A] rotate-180"
                          : "bg-white text-[#0A0A0A]"
                      }`}
                    >
                      <ChevronDown className="w-5 h-5 stroke-[2.5]" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 text-sm sm:text-base text-[#0A0A0A]/80 leading-relaxed border-t border-[#0A0A0A]/10">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
