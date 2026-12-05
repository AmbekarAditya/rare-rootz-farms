"use client";

import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  PackageCheck,
  ShieldCheck,
  Sprout,
  Truck,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { BRAND, TRUST_METRICS, buildWhatsAppUrl } from "@/lib/constants";

interface HeroProps {
  onOpenRateCard: () => void;
}

export function Hero({ onOpenRateCard }: HeroProps) {
  const metricIcons = [Clock, Sprout, PackageCheck, ShieldCheck];

  return (
    <section className="relative overflow-hidden bg-[#F6F6F6] border-b-2 border-[#0A0A0A]">
      {/* Subtle architectural background texture */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#0A0A0A 1.25px, transparent 1.25px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-16 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Chef & Procurement Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#0A0A0A] shadow-brutal-sm">
              <span className="px-2 py-0.5 rounded-full bg-flamingo-gradient text-[#0A0A0A] text-[11px] font-black uppercase tracking-wider">
                B2B HORECA DIRECT
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                Hotels • Fine-Dine Kitchens • Specialty Cafés • Cloud Kitchens
              </span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-[54px] text-[#0A0A0A] leading-[1.06] tracking-tight">
              Farm-to-Kitchen Exotic &amp; Indian Produce.{" "}
              <span className="inline-block bg-flamingo-gradient px-2.5 py-0.5 rounded-lg border-2 border-[#0A0A0A] shadow-brutal-sm">
                Harvested at Dawn,
              </span>{" "}
              Delivered Before Prep.
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-[#0A0A0A]/80 font-medium max-w-2xl leading-relaxed">
              Consistent sizing, zero cold-storage lag, and reliable daily morning
              drops for commercial kitchens, cafés, and boutique hotels.
            </p>

            {/* Dual High-Converting CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onOpenRateCard}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-flamingo-gradient text-[#0A0A0A] font-display font-black text-base sm:text-lg border-2 border-[#0A0A0A] shadow-brutal hover:brightness-105 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
              >
                <FileSpreadsheet className="w-5 h-5 stroke-[2.5]" />
                <span>Request Today&apos;s Rate Card</span>
              </button>

              <a
                href="#taster-box"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#0A0A0A] text-white font-display font-extrabold text-base sm:text-lg border-2 border-[#0A0A0A] shadow-brutal-pink hover:bg-[#1B1B1B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                <span>Order a Chef&apos;s Taster Box</span>
                <ArrowRight className="w-5 h-5 text-[#FF52C1] stroke-[2.5]" />
              </a>
            </div>

            {/* Quick Procurement Proof Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm font-bold text-[#0A0A0A]/80">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FF52C1] fill-[#0A0A0A]" />
                &lt;2% Trim Wastage Spec
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FF52C1] fill-[#0A0A0A]" />
                Weekly Contract or Daily Rates
              </span>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-[#FF52C1] decoration-2 underline-offset-4 hover:text-[#FF52C1]"
              >
                Direct Kitchen Desk: {BRAND.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Column: Iconic Rare Rootz Badge + Live Morning Dispatch Docket */}
          <div className="lg:col-span-5">
            <div className="relative bg-white rounded-3xl border-2 border-[#0A0A0A] shadow-brutal p-5 sm:p-6">
              {/* Top Dispatch Header */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b-2 border-dashed border-[#0A0A0A]/20">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#FF52C1] border border-[#0A0A0A]" />
                  <span className="text-xs font-black tracking-widest uppercase text-[#0A0A0A]">
                    KITCHEN SUPPLY MANIFEST
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#0A0A0A] text-[#FF52C1] text-[11px] font-black uppercase tracking-wider">
                  GRADE A • HORECA
                </span>
              </div>

              {/* Centered Official Circular Pink/Black Rare Rootz Farm Badge */}
              <div className="flex flex-col items-center text-center">
                <BrandLogo
                  variant="badge-xl"
                  className="w-52 h-52 sm:w-60 sm:h-60 mx-auto"
                />
              </div>

              {/* 3-Step Dawn Cold-Chain Schedule */}
              <div className="mt-5 bg-[#F6F6F6] rounded-2xl border-2 border-[#0A0A0A] p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#0A0A0A]/65">
                  <span>Dawn-to-Prep Chain</span>
                  <span className="text-[#0A0A0A] flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#FF52C1]" /> Zero Storage Lag
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-left">
                  <div className="bg-white rounded-xl p-2.5 border border-[#0A0A0A]/15">
                    <p className="text-[11px] font-black text-[#FF52C1] bg-[#0A0A0A] inline-block px-1.5 py-0.5 rounded">
                      04:30 AM
                    </p>
                    <p className="text-xs font-extrabold text-[#0A0A0A] mt-1">
                      Farm Harvest
                    </p>
                    <p className="text-[11px] text-[#0A0A0A]/70 leading-tight">
                      Dew-picked lot cut
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-2.5 border border-[#0A0A0A]/15">
                    <p className="text-[11px] font-black text-[#0A0A0A] bg-flamingo-gradient inline-block px-1.5 py-0.5 rounded">
                      05:30 AM
                    </p>
                    <p className="text-xs font-extrabold text-[#0A0A0A] mt-1">
                      Caliper Grade
                    </p>
                    <p className="text-[11px] text-[#0A0A0A]/70 leading-tight">
                      Sorted in 4°C crates
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-2.5 border border-[#0A0A0A]/15">
                    <p className="text-[11px] font-black text-[#FF52C1] bg-[#0A0A0A] inline-block px-1.5 py-0.5 rounded">
                      06:30 AM
                    </p>
                    <p className="text-xs font-extrabold text-[#0A0A0A] mt-1">
                      Kitchen Drop
                    </p>
                    <p className="text-[11px] text-[#0A0A0A]/70 leading-tight">
                      Weighed at bay
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Trust Metrics Bar */}
        <div className="mt-10 sm:mt-12 bg-[#0A0A0A] text-white rounded-2xl border-2 border-[#0A0A0A] shadow-brutal-pink p-4 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
            {TRUST_METRICS.map((item, idx) => {
              const Icon = metricIcons[idx];
              return (
                <div
                  key={item.metric}
                  className={`flex items-start gap-3.5 ${
                    idx > 0 ? "pt-4 sm:pt-0 lg:pl-6" : ""
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-flamingo-gradient text-[#0A0A0A] flex items-center justify-center shrink-0 border border-white/20">
                    <Icon className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div>
                    <p className="font-display font-black text-base sm:text-lg text-white tracking-tight">
                      {item.metric}
                    </p>
                    <p className="text-xs sm:text-sm text-white/75 leading-snug mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
