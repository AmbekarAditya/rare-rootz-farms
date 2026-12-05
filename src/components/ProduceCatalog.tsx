"use client";

import React, { useMemo, useState } from "react";
import {
  ClipboardCheck,
  Minus,
  Plus,
  Ruler,
  Search,
  Sparkles,
  ThermometerSnowflake,
  X,
} from "lucide-react";
import {
  PRODUCE_CATALOG,
  PRODUCE_CATEGORIES,
  type ProduceCategory,
  type ProduceItem,
} from "@/data/produce";
import { ProduceArtwork } from "./ProduceArtwork";

export interface IndentLineItem {
  item: ProduceItem;
  quantity: number;
  unit: string;
}

interface ProduceCatalogProps {
  indentMap: Record<string, IndentLineItem>;
  onUpdateQty: (item: ProduceItem, nextQty: number, unit?: string) => void;
  onLoadSampleBasket: (preset: "cafe" | "finedine") => void;
  onOpenIndent: () => void;
}

export function ProduceCatalog({
  indentMap,
  onUpdateQty,
  onLoadSampleBasket,
  onOpenIndent,
}: ProduceCatalogProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProduceCategory>("All Produce");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    return PRODUCE_CATALOG.filter((item) => {
      const matchesCategory =
        activeCategory === "All Produce" || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesCategory;
      return (
        matchesCategory &&
        (item.name.toLowerCase().includes(q) ||
          item.hindiOrLocalTag.toLowerCase().includes(q) ||
          item.gradingSpec.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const totalSelectedCount = Object.keys(indentMap).length;

  return (
    <section
      id="catalog"
      className="py-14 sm:py-20 bg-[#F6F6F6] border-b-2 border-[#0A0A0A] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0A0A] text-white text-xs font-extrabold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-[#FF52C1]" />
              Interactive B2B Indent Builder
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] tracking-tight leading-[1.08]">
              Build Your Morning Kitchen Indent.
            </h2>
            <p className="text-sm sm:text-base text-[#0A0A0A]/75 font-medium">
              Tap{" "}
              <strong className="text-[#0A0A0A]">+ Add to Daily Indent</strong>{" "}
              to compile quantities across exotic produce, live microgreens, and
              graded Indian staples—then dispatch straight to WhatsApp in one
              tap.
            </p>
          </div>

          {/* Quick Preset Starter Buttons for Busy Chefs */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onLoadSampleBasket("cafe")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#FFF0FA] text-[#0A0A0A] text-xs font-extrabold border-2 border-[#0A0A0A] shadow-brutal-sm transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FF52C1]" />
              <span>Quick-Fill Café Brunch Indent</span>
            </button>
            <button
              type="button"
              onClick={() => onLoadSampleBasket("finedine")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#FFF0FA] text-[#0A0A0A] text-xs font-extrabold border-2 border-[#0A0A0A] shadow-brutal-sm transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FF52C1]" />
              <span>Quick-Fill Pan-Indian &amp; Grill Indent</span>
            </button>
          </div>
        </div>

        {/* Sticky Filter & Search Toolbar */}
        <div className="bg-white rounded-2xl border-2 border-[#0A0A0A] shadow-brutal-sm p-3 sm:p-4 mb-8 space-y-3.5">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            {/* Horizontally Scrollable Category Filter Tabs */}
            <div
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0"
              role="tablist"
              aria-label="Produce Categories"
            >
              {PRODUCE_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                const count =
                  cat === "All Produce"
                    ? PRODUCE_CATALOG.length
                    : PRODUCE_CATALOG.filter((i) => i.category === cat).length;

                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition-all cursor-pointer ${
                      isActive
                        ? "bg-flamingo-gradient text-[#0A0A0A] border-[#0A0A0A] shadow-brutal-sm"
                        : "bg-[#F6F6F6] text-[#0A0A0A]/80 border-transparent hover:border-[#0A0A0A]/30 hover:text-[#0A0A0A]"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[11px] font-black leading-none ${
                        isActive
                          ? "bg-[#0A0A0A] text-[#FF52C1]"
                          : "bg-white text-[#0A0A0A]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Instant Search Box */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#0A0A0A]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Zucchini, Byadgi, Basil..."
                aria-label="Search produce catalog"
                className="w-full h-11 pl-10 pr-9 rounded-xl bg-[#F6F6F6] border-2 border-[#0A0A0A]/25 focus:border-[#0A0A0A] focus:bg-white focus:outline-none text-sm font-semibold text-[#0A0A0A] placeholder:text-[#0A0A0A]/45"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md hover:bg-[#0A0A0A]/10"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4 text-[#0A0A0A]" />
                </button>
              )}
            </div>
          </div>

          {totalSelectedCount > 0 && (
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#0A0A0A]/10 text-xs sm:text-sm">
              <span className="font-bold text-[#0A0A0A]">
                <strong className="text-[#FF52C1] bg-[#0A0A0A] px-2 py-0.5 rounded-md mr-1.5">
                  {totalSelectedCount} SKU{totalSelectedCount > 1 ? "s" : ""}
                </strong>
                currently in your morning kitchen indent
              </span>
              <button
                type="button"
                onClick={onOpenIndent}
                className="inline-flex items-center gap-1.5 font-black text-[#0A0A0A] underline decoration-[#FF52C1] decoration-2 underline-offset-4 hover:text-[#FF52C1] cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                Review &amp; Send Indent →
              </button>
            </div>
          )}
        </div>

        {/* Product Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-3xl border-2 border-[#0A0A0A] p-12 text-center space-y-4">
            <p className="font-display font-black text-2xl text-[#0A0A0A]">
              No matching SKU found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-[#0A0A0A]/70 max-w-md mx-auto">
              We source 50+ seasonal &amp; custom specialty lines daily. Clear
              your filter or message our procurement desk directly for custom
              sourcing.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All Produce");
                setSearchQuery("");
              }}
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-flamingo-gradient text-[#0A0A0A] font-black text-sm border-2 border-[#0A0A0A] shadow-brutal-sm"
            >
              Reset Catalog Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredItems.map((item) => {
              const line = indentMap[item.id];
              const qty = line?.quantity ?? 0;
              const isSelected = qty > 0;

              return (
                <article
                  key={item.id}
                  className={`group flex flex-col justify-between bg-white rounded-2xl border-2 transition-all overflow-hidden ${
                    isSelected
                      ? "border-[#0A0A0A] ring-2 ring-[#FF52C1] shadow-brutal"
                      : "border-[#0A0A0A] shadow-brutal-sm hover:shadow-brutal"
                  }`}
                >
                  <div>
                    {/* Visual Header with Availability & Temp Badges */}
                    <div className="relative border-b-2 border-[#0A0A0A]">
                      <ProduceArtwork artworkKey={item.artworkKey} />

                      {/* Top-Left Availability Badge */}
                      <div className="absolute top-3 left-3 z-20">
                        {item.availability === "In Season" ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0A0A0A] text-white text-[11px] font-black uppercase tracking-wider shadow-sm">
                            <span className="w-2 h-2 rounded-full bg-[#FF52C1]" />
                            In Season
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-flamingo-gradient text-[#0A0A0A] border border-[#0A0A0A] text-[11px] font-black uppercase tracking-wider shadow-sm">
                            <span className="w-2 h-2 rounded-full bg-[#0A0A0A]" />
                            Limited
                          </span>
                        )}
                      </div>

                      {/* Top-Right Chiller Storage Badge */}
                      <div className="absolute top-3 right-3 z-20">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/95 border border-[#0A0A0A]/25 text-[11px] font-extrabold text-[#0A0A0A]">
                          <ThermometerSnowflake className="w-3 h-3 text-[#FF52C1]" />
                          {item.storageTemp}
                        </span>
                      </div>

                      {/* Category Tag Bottom-Left */}
                      <div className="absolute bottom-2.5 left-3 z-20">
                        <span className="px-2 py-0.5 rounded bg-white/90 text-[10px] font-extrabold uppercase tracking-wider text-[#0A0A0A]/75 border border-[#0A0A0A]/15">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    {/* Card Body: Title, Grading Spec & Chef Note */}
                    <div className="p-4 space-y-3">
                      <div>
                        <h3 className="font-display font-black text-lg text-[#0A0A0A] leading-snug">
                          {item.name}
                        </h3>
                        <p className="text-xs font-bold text-[#0A0A0A]/60 mt-0.5">
                          {item.hindiOrLocalTag}
                        </p>
                      </div>

                      {/* Kitchen Grading / Spec Box */}
                      <div className="bg-[#F6F6F6] rounded-xl p-2.5 border border-[#0A0A0A]/15 space-y-1">
                        <div className="flex items-start gap-1.5 text-xs font-extrabold text-[#0A0A0A]">
                          <Ruler className="w-3.5 h-3.5 text-[#FF52C1] shrink-0 mt-0.5" />
                          <span>{item.gradingSpec}</span>
                        </div>
                        <p className="text-[11px] font-bold text-[#0A0A0A]/65 pl-5">
                          Pack: {item.packOptions}
                        </p>
                      </div>

                      <p className="text-xs text-[#0A0A0A]/75 leading-relaxed">
                        {item.chefNote}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer: + Add to Daily Indent / High-Contrast Stepper */}
                  <div className="px-4 pb-4 pt-1">
                    {!isSelected ? (
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item, item.minQty)}
                        className="w-full h-12 rounded-xl bg-[#0A0A0A] hover:bg-flamingo-gradient text-white hover:text-[#0A0A0A] font-display font-extrabold text-sm border-2 border-[#0A0A0A] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4 stroke-[2.8] text-[#FF52C1] group-hover:text-current" />
                        <span>Add to Daily Indent</span>
                      </button>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between h-12 rounded-xl bg-flamingo-gradient border-2 border-[#0A0A0A] px-1.5 shadow-brutal-sm">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(
                                item,
                                Math.max(0, qty - item.stepQty)
                              )
                            }
                            className="w-9 h-9 rounded-lg bg-[#0A0A0A] text-white flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            <Minus className="w-4 h-4 stroke-[2.8]" />
                          </button>

                          <div className="flex flex-col items-center leading-none">
                            <span className="font-display font-black text-base text-[#0A0A0A]">
                              {qty} {line.unit}
                            </span>
                            <span className="text-[10px] font-extrabold uppercase text-[#0A0A0A]/80">
                              In Daily Indent
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(item, qty + item.stepQty)
                            }
                            className="w-9 h-9 rounded-lg bg-[#0A0A0A] text-white flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            <Plus className="w-4 h-4 stroke-[2.8]" />
                          </button>
                        </div>

                        {/* Fast Bulk Add Chips for Commercial Kitchens */}
                        <div className="flex items-center justify-between gap-1.5">
                          {[5, 10].map((bulk) => (
                            <button
                              key={bulk}
                              type="button"
                              onClick={() => onUpdateQty(item, qty + bulk)}
                              className="flex-1 py-1 rounded-lg bg-[#F6F6F6] hover:bg-[#FFF0FA] border border-[#0A0A0A]/25 text-[11px] font-extrabold text-[#0A0A0A] cursor-pointer"
                            >
                              +{bulk} {line.unit}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item, 0)}
                            className="px-2.5 py-1 rounded-lg bg-white hover:bg-red-50 border border-[#0A0A0A]/20 text-[11px] font-bold text-[#0A0A0A]/70 cursor-pointer"
                          >
                            Clear
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
