"use client";

import React from "react";
import {
  CheckCircle2,
  Download,
  FileSpreadsheet,
  MessageCircle,
  X,
} from "lucide-react";
import { PRODUCE_CATALOG } from "@/data/produce";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";

interface RateCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RateCardModal({ isOpen, onClose }: RateCardModalProps) {
  if (!isOpen) return null;

  const handleDownloadCsv = () => {
    const headers = [
      "SKU Code",
      "Produce Item",
      "Category",
      "Availability",
      "Kitchen Grading Spec",
      "Standard Pack Options",
      "Storage Temp",
      "B2B Pricing Tier",
    ];
    const rows = PRODUCE_CATALOG.map((item, index) => [
      `RR-${String(index + 101)}`,
      `"${item.name}"`,
      `"${item.category}"`,
      `"${item.availability}"`,
      `"${item.gradingSpec}"`,
      `"${item.packOptions}"`,
      `"${item.storageTemp}"`,
      `"Daily Morning Slab / 7-Day Contract (WhatsApp ${BRAND.phoneDisplay})"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [
        `"RARE ROOTZ FARM — HORECA PRODUCE SPECIFICATION & B2B RATE SHEET"`,
        `"WhatsApp Order Desk: ${BRAND.phoneDisplay} | Instagram: ${BRAND.instagramHandle}"`,
        `""`,
        headers.join(","),
        ...rows.map((r) => r.join(",")),
      ].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      "Rare-Rootz-Farm-HoReCa-B2B-Spec-Sheet.csv"
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0A]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Request or Download B2B Rate Card"
    >
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-xl bg-white rounded-3xl border-2 border-[#0A0A0A] shadow-brutal overflow-hidden">
        {/* Modal Header */}
        <div className="bg-[#0A0A0A] text-white px-6 py-5 flex items-center justify-between border-b-2 border-[#FF52C1]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-flamingo-gradient text-[#0A0A0A] flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="font-display font-black text-xl tracking-tight">
                Today&apos;s HoReCa Rate Card
              </h3>
              <p className="text-xs text-[#FF52C1] font-bold">
                Updated Daily at 6:00 AM • Weekly Contract Slabs Available
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          <p className="text-sm sm:text-base text-[#0A0A0A]/80 font-medium leading-relaxed">
            Because fresh farm produce fluctuates daily, we publish{" "}
            <strong className="text-[#0A0A0A]">
              Live Morning B2B Wholesale Slabs
            </strong>{" "}
            and{" "}
            <strong className="text-[#0A0A0A]">
              Fixed 7/30-Day Contract Rate Cards
            </strong>{" "}
            straight to registered chefs &amp; purchase managers on WhatsApp.
          </p>

          <div className="bg-[#F6F6F6] rounded-2xl border border-[#0A0A0A]/20 p-4 space-y-2.5 text-xs sm:text-sm font-bold text-[#0A0A0A]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#FF52C1] fill-[#0A0A0A] shrink-0" />
              <span>
                50+ Exotic Vegetables, Live Microgreens &amp; Graded Indian
                Staples
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#FF52C1] fill-[#0A0A0A] shrink-0" />
              <span>
                Tiered volume pricing for Cafés (15 kg+) &amp; Hotels/Groups
                (50 kg+)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#FF52C1] fill-[#0A0A0A] shrink-0" />
              <span>
                GST-compliant invoicing &amp; hospitality credit account terms
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 px-4 rounded-2xl bg-flamingo-gradient text-[#0A0A0A] font-display font-black text-sm border-2 border-[#0A0A0A] shadow-brutal-sm hover:brightness-105 flex items-center justify-center gap-2 text-center"
            >
              <MessageCircle className="w-4 h-4 stroke-[2.5] shrink-0" />
              <span>Get Live Rates on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleDownloadCsv}
              className="py-4 px-4 rounded-2xl bg-[#0A0A0A] text-white font-display font-extrabold text-sm border-2 border-[#0A0A0A] hover:bg-[#1E1E1E] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#FF52C1] stroke-[2.5] shrink-0" />
              <span>Download SKU Spec CSV</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
