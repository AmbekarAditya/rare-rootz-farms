"use client";

import React, { useState } from "react";
import {
  Check,
  ChefHat,
  MessageCircle,
  PackageOpen,
  Sparkles,
} from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";

const TASTER_CATEGORIES = [
  "Exotic Vegetables (Zucchini, Peppers, Avocado, Asparagus)",
  "Microgreens & Edible Garnishes (Micro-Basil, Red Amaranth)",
  "Hydroponic Salads & Baby Leafy Greens (Arugula, Butterhead)",
  "Graded Indian Kitchen Staples (55mm+ Onions, Byadgi, Curry Leaves)",
] as const;

const ROLES = [
  "Head Chef / Executive Chef",
  "Purchase / Procurement Manager",
  "Restaurant / Café Owner",
  "Sous Chef / Kitchen Manager",
] as const;

export function TasterBoxForm() {
  const [outletName, setOutletName] = useState("");
  const [contactName, setContactName] = useState("");
  const [role, setRole] = useState<string>(ROLES[0]);
  const [areaCity, setAreaCity] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    TASTER_CATEGORIES[0],
    TASTER_CATEGORIES[2],
  ]);
  const [submitted, setSubmitted] = useState(false);

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cats =
      selectedCategories.length > 0
        ? selectedCategories.map((c) => `• ${c}`).join("\n")
        : "• Full Assorted HoReCa Sample Crate";

    const msg = [
      "📦 *CHEF'S TASTER BOX REQUEST — RARE ROOTZ FARM*",
      "-----------------------------------------",
      `🏨 *Restaurant / Hotel:* ${outletName.trim()}`,
      `👨‍🍳 *Contact & Role:* ${contactName.trim()} (${role})`,
      `📍 *Delivery Area / City:* ${areaCity.trim()}`,
      `📱 *Kitchen WhatsApp:* ${whatsappNumber.trim()}`,
      "",
      "*Preferred Sample Categories:*",
      cats,
      "",
      "Please schedule our morning Chef's Taster Box & share today's B2B rate card.",
    ].join("\n");

    setSubmitted(true);
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="taster-box"
      className="py-16 sm:py-24 bg-[#F6F6F6] border-b-2 border-[#0A0A0A] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: What's Inside the Chef's Taster Crate */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-flamingo-gradient text-[#0A0A0A] border-2 border-[#0A0A0A] shadow-brutal-sm text-xs font-black uppercase tracking-wider">
              <ChefHat className="w-4 h-4 stroke-[2.5]" />
              Zero-Risk Kitchen Trial
            </div>

            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] tracking-tight leading-[1.08]">
              Inspect Our Grading on Your Own Prep Table.
            </h2>

            <p className="text-base text-[#0A0A0A]/80 leading-relaxed font-medium">
              Before switching vendors, test our dawn-harvested produce during
              live morning prep. Request a curated{" "}
              <strong className="text-[#0A0A0A]">Chef&apos;s Taster Box</strong>{" "}
              tailored to your menu.
            </p>

            {/* Sample Box Spec Card */}
            <div className="bg-[#0A0A0A] text-white rounded-3xl p-6 border-2 border-[#0A0A0A] shadow-brutal-pink space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-flamingo-gradient text-[#0A0A0A] flex items-center justify-center shrink-0">
                  <PackageOpen className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <p className="font-display font-black text-lg">
                    What Arrives in Your Sample Drop
                  </p>
                  <p className="text-xs text-[#FF52C1] font-bold">
                    Delivered 6:30 AM – 8:30 AM • Chilled Food-Grade Crate
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-white/85 pt-2 border-t border-white/15">
                <li className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#FF52C1] shrink-0 mt-0.5" />
                  <span>
                    <strong>4–6 Graded Produce Samples</strong> matched to your
                    cuisine (Continental, Pan-Asian, Modern Indian, or Café)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#FF52C1] shrink-0 mt-0.5" />
                  <span>
                    <strong>Live Microgreen &amp; Hydroponic Leaf Punnet</strong>{" "}
                    to test 5-day walk-in chiller hold
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#FF52C1] shrink-0 mt-0.5" />
                  <span>
                    <strong>Printed B2B Slab Rate Card</strong> + credit account
                    onboarding sheet for your Purchase Manager
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: High-Contrast Conversion Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl border-2 border-[#0A0A0A] shadow-brutal p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-[#F6F6F6]">
                <div>
                  <h3 className="font-display font-black text-xl sm:text-2xl text-[#0A0A0A]">
                    Request a Chef&apos;s Taster Box
                  </h3>
                  <p className="text-xs sm:text-sm text-[#0A0A0A]/65 font-medium">
                    Exclusively for commercial kitchens, hotels, cafés &amp;
                    caterers
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#FFF0FA] border border-[#FF52C1] text-[11px] font-black text-[#0A0A0A]">
                  24-HR DISPATCH
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="taster-outlet"
                    className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A]"
                  >
                    Restaurant / Hotel Name *
                  </label>
                  <input
                    id="taster-outlet"
                    type="text"
                    required
                    value={outletName}
                    onChange={(e) => setOutletName(e.target.value)}
                    placeholder="e.g., Bistro Botanica / The Courtyard"
                    className="w-full h-12 px-4 rounded-xl bg-[#F6F6F6] border-2 border-[#0A0A0A]/20 focus:border-[#0A0A0A] focus:bg-white focus:outline-none text-sm font-semibold text-[#0A0A0A]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="taster-contact"
                    className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A]"
                  >
                    Contact Person Name *
                  </label>
                  <input
                    id="taster-contact"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g., Chef Vikram Nair"
                    className="w-full h-12 px-4 rounded-xl bg-[#F6F6F6] border-2 border-[#0A0A0A]/20 focus:border-[#0A0A0A] focus:bg-white focus:outline-none text-sm font-semibold text-[#0A0A0A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="taster-role"
                    className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A]"
                  >
                    Role *
                  </label>
                  <select
                    id="taster-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full h-12 px-3.5 rounded-xl bg-[#F6F6F6] border-2 border-[#0A0A0A]/20 focus:border-[#0A0A0A] focus:bg-white focus:outline-none text-sm font-bold text-[#0A0A0A]"
                  >
                    {ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="taster-city"
                    className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A]"
                  >
                    Delivery Area / City *
                  </label>
                  <input
                    id="taster-city"
                    type="text"
                    required
                    value={areaCity}
                    onChange={(e) => setAreaCity(e.target.value)}
                    placeholder="e.g., Koregaon Park, Pune"
                    className="w-full h-12 px-4 rounded-xl bg-[#F6F6F6] border-2 border-[#0A0A0A]/20 focus:border-[#0A0A0A] focus:bg-white focus:outline-none text-sm font-semibold text-[#0A0A0A]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="taster-phone"
                    className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A]"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="taster-phone"
                    type="tel"
                    required
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full h-12 px-4 rounded-xl bg-[#F6F6F6] border-2 border-[#0A0A0A]/20 focus:border-[#0A0A0A] focus:bg-white focus:outline-none text-sm font-semibold text-[#0A0A0A]"
                  />
                </div>
              </div>

              {/* Preferred Produce Categories Checkboxes */}
              <div className="space-y-2.5">
                <span className="block text-xs font-black uppercase tracking-wider text-[#0A0A0A]">
                  Preferred Produce Categories to Sample
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TASTER_CATEGORIES.map((category) => {
                    const checked = selectedCategories.includes(category);
                    return (
                      <label
                        key={category}
                        className={`flex items-start gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all select-none ${
                          checked
                            ? "bg-[#FFF0FA] border-[#0A0A0A] shadow-brutal-sm"
                            : "bg-[#F6F6F6] border-transparent hover:border-[#0A0A0A]/25"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCategory(category)}
                          className="sr-only"
                        />
                        <span
                          className={`w-5 h-5 rounded-md border-2 border-[#0A0A0A] flex items-center justify-center shrink-0 mt-0.5 ${
                            checked ? "bg-flamingo-gradient" : "bg-white"
                          }`}
                        >
                          {checked && (
                            <Check className="w-3.5 h-3.5 text-[#0A0A0A] stroke-[3]" />
                          )}
                        </span>
                        <span className="text-xs font-bold text-[#0A0A0A] leading-snug">
                          {category}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {submitted && (
                <div className="p-3.5 rounded-xl bg-[#0A0A0A] text-white text-xs sm:text-sm font-bold flex items-center justify-between gap-3">
                  <span>
                    ✓ Taster Box ticket formatted! Complete send in WhatsApp ({BRAND.phoneDisplay}) to lock your morning slot.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-2xl bg-flamingo-gradient text-[#0A0A0A] font-display font-black text-base sm:text-lg border-2 border-[#0A0A0A] shadow-brutal hover:brightness-105 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex items-center justify-center gap-2.5 transition-all cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 stroke-[2.5]" />
                <span>Book Chef&apos;s Taster Box via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
