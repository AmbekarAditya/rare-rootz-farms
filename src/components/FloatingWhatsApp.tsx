import React from "react";
import { MessageCircle } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Order on WhatsApp ${BRAND.phoneDisplay}`}
      className="fixed bottom-5 right-4 sm:right-6 z-40 group inline-flex items-center gap-2.5 p-3.5 sm:px-5 sm:py-3.5 rounded-full bg-flamingo-gradient text-[#0A0A0A] border-2 border-[#0A0A0A] shadow-[0_10px_28px_rgba(255,82,193,0.45)] hover:scale-105 active:scale-95 transition-all"
    >
      <MessageCircle className="w-6 h-6 stroke-[2.6] fill-[#0A0A0A]/10" />
      <span className="hidden sm:inline font-display font-black text-sm tracking-tight">
        WhatsApp Desk
      </span>
    </a>
  );
}
