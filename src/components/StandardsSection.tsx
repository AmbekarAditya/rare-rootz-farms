import React from "react";
import {
  FileCheck2,
  Scale,
  ThermometerSnowflake,
  TrendingDown,
} from "lucide-react";

const STANDARDS = [
  {
    number: "01",
    icon: Scale,
    title: "Strict Size & Ripeness Grading",
    badge: "< 2% Kitchen Trim Loss",
    description:
      "Every crate is caliper-sorted before dispatch—uniform 200–250g zucchinis, 55mm+ single-center Nashik onions, and ripeness-staged Hass avocados (50% ready for morning service, 50% firm-hold).",
    bullets: [
      "Zero bruised under-layers or mixed reject sizes",
      "Higher usable prep yield per billed kilogram",
      "Custom kitchen spec saved to your outlet profile",
    ],
  },
  {
    number: "02",
    icon: ThermometerSnowflake,
    title: "Dawn Harvest & Temperature-Controlled Dispatch",
    badge: "4:30 AM Harvest → 6:30 AM Drop",
    description:
      "We bypass multi-day wholesale yard heat exposure. Leafy hydroponics, herbs, and exotics are harvested at dawn, hydro-cooled within 45 minutes, and delivered in sanitized food-grade crates.",
    bullets: [
      "5–7 day walk-in chiller shelf life on leafy greens",
      "Dry-harvested microgreens that never blacken early",
      "Reliable morning drops before commis prep starts",
    ],
  },
  {
    number: "03",
    icon: FileCheck2,
    title: "Transparent Weekly/Daily Rate Cards with GST Invoicing",
    badge: "Audit-Ready HoReCa Accounts",
    description:
      "Built for hospitality finance & purchase teams. Choose live daily morning rate cards or lock 7-to-30-day contract slabs to stabilize food cost—backed by clean weigh-slips and GST billing.",
    bullets: [
      "HSN-coded GST invoices & consolidated statements",
      "Dual-copy receiving bay weigh-slips every morning",
      "7, 15 & 30-day credit cycles for verified groups",
    ],
  },
] as const;

export function StandardsSection() {
  return (
    <section
      id="standards"
      className="py-16 sm:py-24 bg-[#0A0A0A] text-white border-b-2 border-[#0A0A0A] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-flamingo-gradient text-[#0A0A0A] text-xs font-black uppercase tracking-widest">
              Quality &amp; Cold Chain Standards
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.08]">
              Why Commercial Kitchens Switch to{" "}
              <span className="text-[#FF52C1]">Rare Rootz.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-white/75 max-w-md leading-relaxed">
            Cheap ungraded mandi crates cost 18–25% extra on the prep table in
            peeling labor, wilted leaves, and rejected pieces. We engineer every
            crate for net usable kitchen yield.
          </p>
        </div>

        {/* 3-Column High-Contrast Black & Pink Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {STANDARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.number}
                className="relative bg-[#121212] rounded-3xl border-2 border-white/15 hover:border-[#FF52C1] p-6 sm:p-8 flex flex-col justify-between transition-colors"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-flamingo-gradient text-[#0A0A0A] flex items-center justify-center shadow-[0_0_24px_rgba(255,82,193,0.3)]">
                      <Icon className="w-6 h-6 stroke-[2.5]" />
                    </div>
                    <span className="font-display font-black text-3xl text-white/15">
                      {card.number}
                    </span>
                  </div>

                  <div className="inline-block px-3 py-1 rounded-lg bg-[#FF52C1]/15 border border-[#FF52C1]/40 text-[#FF52C1] text-xs font-extrabold uppercase tracking-wider">
                    {card.badge}
                  </div>

                  <h3 className="font-display font-black text-xl sm:text-2xl text-white leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-sm text-white/75 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <ul className="mt-6 pt-5 border-t border-white/10 space-y-2.5">
                  {card.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-white/90"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#FF52C1] mt-1.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom Food-Cost Impact Strip */}
        <div className="mt-8 rounded-2xl bg-flamingo-gradient text-[#0A0A0A] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-2 border-white">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#0A0A0A] text-[#FF52C1] flex items-center justify-center shrink-0">
              <TrendingDown className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <p className="font-display font-black text-base sm:text-lg leading-snug">
                Average 11–14% Lower Effective Food Cost Across Partner Kitchens
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#0A0A0A]/80">
                Measured across salad stations, Asian wok lines &amp; continental
                prep via zero dump-weight and stable weekly contract slabs.
              </p>
            </div>
          </div>

          <a
            href="#taster-box"
            className="shrink-0 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#0A0A0A] text-white font-display font-extrabold text-sm hover:bg-[#1E1E1E] transition-colors"
          >
            Benchmark With a Sample Crate →
          </a>
        </div>
      </div>
    </section>
  );
}
