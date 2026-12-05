import React from "react";
import { Instagram, MessageCircle, PhoneCall } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";

interface FooterProps {
  onOpenRateCard: () => void;
}

export function Footer({ onOpenRateCard }: FooterProps) {
  return (
    <footer className="bg-[#0A0A0A] text-white pt-16 pb-24 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-5 space-y-5">
            <BrandLogo variant="footer" />

            <p className="text-sm text-white/75 max-w-md leading-relaxed">
              Dedicated B2B farm-to-kitchen produce partner delivering graded
              exotic vegetables, hydroponic greens, live microgreens, and sorted
              Indian staples at dawn to hotels, restaurants, and specialty cafés.
            </p>

            {/* Direct Contact Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-flamingo-gradient text-[#0A0A0A] font-display font-black text-xs sm:text-sm hover:brightness-105 transition-all"
              >
                <MessageCircle className="w-4 h-4 stroke-[2.5]" />
                <span>{BRAND.phoneDisplay}</span>
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-display font-bold text-xs sm:text-sm transition-all"
              >
                <Instagram className="w-4 h-4 text-[#FF52C1]" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Kitchen Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-black text-xs uppercase tracking-[0.2em] text-[#FF52C1]">
              HoReCa Procurement
            </h4>
            <ul className="space-y-2.5 text-sm font-semibold text-white/80">
              <li>
                <a
                  href="#catalog"
                  className="hover:text-[#FF52C1] transition-colors"
                >
                  Daily Produce Catalog &amp; Indent
                </a>
              </li>
              <li>
                <a
                  href="#standards"
                  className="hover:text-[#FF52C1] transition-colors"
                >
                  Quality Grading &amp; Cold Chain
                </a>
              </li>
              <li>
                <a
                  href="#taster-box"
                  className="hover:text-[#FF52C1] transition-colors"
                >
                  Order a Chef&apos;s Taster Box
                </a>
              </li>
              <li>
                <a
                  href="#b2b-terms"
                  className="hover:text-[#FF52C1] transition-colors"
                >
                  MOQ, Credit Cycles &amp; FAQs
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenRateCard}
                  className="hover:text-[#FF52C1] transition-colors text-left cursor-pointer"
                >
                  Download B2B Rate &amp; Spec Card
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Dispatch Schedule & Direct Desk */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-black text-xs uppercase tracking-[0.2em] text-[#FF52C1]">
              Kitchen Dispatch Desk
            </h4>
            <div className="bg-white/5 rounded-2xl border border-white/15 p-4 space-y-3 text-xs sm:text-sm">
              <div className="flex items-center justify-between">
                <span className="text-white/65">Daily Indent Cut-Off:</span>
                <span className="font-black text-white">9:00 PM Nightly</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/65">Morning Kitchen Drop:</span>
                <span className="font-black text-[#FF52C1]">
                  6:30 AM – 8:30 AM
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/65">Billing &amp; Compliance:</span>
                <span className="font-bold text-white">
                  HSN GST &amp; Weigh-Slips
                </span>
              </div>
              <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                <a
                  href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 font-extrabold text-white hover:text-[#FF52C1]"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#FF52C1]" />
                  {BRAND.phoneDisplay}
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-extrabold text-[#FF52C1] hover:underline"
                >
                  instagram.com/rarerootz
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55 font-medium">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
            Built for Commercial Kitchens &amp; Hospitality.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF52C1] transition-colors"
            >
              Instagram {BRAND.instagramHandle}
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF52C1] transition-colors"
            >
              WhatsApp {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
