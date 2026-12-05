"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  ClipboardList,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import type { IndentLineItem } from "./ProduceCatalog";
import type { ProduceItem } from "@/data/produce";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";

interface IndentDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  indentMap: Record<string, IndentLineItem>;
  onUpdateQty: (item: ProduceItem, nextQty: number, unit?: string) => void;
  onClearAll: () => void;
}

const UNIT_OPTIONS = ["kg", "crates", "punnets", "packs", "bundles"];

export function IndentDrawer({
  isOpen,
  onClose,
  onOpen,
  indentMap,
  onUpdateQty,
  onClearAll,
}: IndentDrawerProps) {
  const [kitchenName, setKitchenName] = useState("");
  const [deliveryArea, setDeliveryArea] = useState("");
  const [deliverySlot, setDeliverySlot] = useState("6:30 AM – 7:30 AM (Early Prep)");
  const [chefNote, setChefNote] = useState("");
  const [copied, setCopied] = useState(false);

  const items = useMemo(() => Object.values(indentMap), [indentMap]);

  const formattedIndentMessage = useMemo(() => {
    if (items.length === 0) {
      return BRAND.defaultWhatsAppMessage;
    }

    const lines: string[] = [
      "📋 *DAILY KITCHEN INDENT — RARE ROOTZ FARM*",
      "-----------------------------------------",
    ];

    if (kitchenName.trim()) {
      lines.push(`🏨 *Kitchen / Outlet:* ${kitchenName.trim()}`);
    }
    if (deliveryArea.trim()) {
      lines.push(`📍 *Location:* ${deliveryArea.trim()}`);
    }
    lines.push(`🕕 *Morning Drop Slot:* ${deliverySlot}`);
    lines.push("");
    lines.push("*ITEMIZED ORDER LIST:*");

    items.forEach((entry, idx) => {
      lines.push(
        `${idx + 1}. *${entry.item.name}* — *${entry.quantity} ${entry.unit}* _(${entry.item.gradingSpec.split("|")[0].trim()})_`
      );
    });

    if (chefNote.trim()) {
      lines.push("");
      lines.push(`🔪 *Chef / Receiving Notes:* ${chefNote.trim()}`);
    }

    lines.push("");
    lines.push("Please confirm availability & today's B2B invoice rate.");
    return lines.join("\n");
  }, [items, kitchenName, deliveryArea, deliverySlot, chefNote]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedIndentMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <>
      {/* Persistent Floating Bottom-Center / Left Kitchen Indent Pill Bar when items exist */}
      {items.length > 0 && !isOpen && (
        <div className="fixed bottom-5 left-4 right-20 sm:left-6 sm:right-auto sm:w-auto z-40">
          <button
            type="button"
            onClick={onOpen}
            className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-3.5 px-4 sm:px-5 py-3.5 rounded-2xl bg-[#0A0A0A] text-white border-2 border-[#FF52C1] shadow-[0_12px_30px_rgba(10,10,10,0.45)] hover:scale-[1.01] transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-flamingo-gradient text-[#0A0A0A] font-display font-black text-sm flex items-center justify-center">
                {items.length}
              </span>
              <div className="text-left leading-tight">
                <p className="font-display font-black text-sm sm:text-base text-white">
                  Kitchen Indent Ready
                </p>
                <p className="text-[11px] text-[#FF52C1] font-bold">
                  Tap to review &amp; send on WhatsApp →
                </p>
              </div>
            </div>
            <ClipboardList className="w-5 h-5 text-[#FF52C1] shrink-0" />
          </button>
        </div>
      )}

      {/* Slide-out Backdrop & Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0A0A0A]/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Daily Kitchen Indent Drawer"
        >
          <div className="fixed inset-0" onClick={onClose} />

          <aside className="relative z-10 w-full max-w-lg bg-white h-full border-l-2 border-[#0A0A0A] flex flex-col justify-between overflow-hidden shadow-2xl">
            {/* Drawer Header */}
            <div className="bg-[#0A0A0A] text-white px-5 py-4 flex items-center justify-between border-b-2 border-[#FF52C1]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-flamingo-gradient text-[#0A0A0A] flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h2 className="font-display font-black text-lg tracking-tight">
                    Daily Kitchen Indent
                  </h2>
                  <p className="text-xs text-white/70">
                    Direct WhatsApp Dispatch • {BRAND.phoneDisplay}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                aria-label="Close Indent Drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Drawer Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-[#F6F6F6]">
              {items.length === 0 ? (
                <div className="bg-white rounded-2xl border-2 border-[#0A0A0A] p-8 text-center space-y-4 my-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFF0FA] border-2 border-[#0A0A0A] flex items-center justify-center mx-auto">
                    <ClipboardList className="w-7 h-7 text-[#FF52C1]" />
                  </div>
                  <h3 className="font-display font-black text-xl text-[#0A0A0A]">
                    Your Morning Indent is Empty
                  </h3>
                  <p className="text-sm text-[#0A0A0A]/70">
                    Add vegetables, microgreens, or graded Indian staples from
                    the catalog to generate a ready-to-send WhatsApp order sheet
                    for your kitchen.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-flamingo-gradient text-[#0A0A0A] font-black text-sm border-2 border-[#0A0A0A] shadow-brutal-sm cursor-pointer"
                  >
                    Browse Produce Catalog
                  </button>
                </div>
              ) : (
                <>
                  {/* Top Bar: Item Count + Clear All */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-wider text-[#0A0A0A]/70">
                      {items.length} Selected Produce Line
                      {items.length > 1 ? "s" : ""}
                    </span>
                    <button
                      type="button"
                      onClick={onClearAll}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-red-600 hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Clear Indent
                    </button>
                  </div>

                  {/* Line Items List */}
                  <div className="space-y-2.5">
                    {items.map(({ item, quantity, unit }) => (
                      <div
                        key={item.id}
                        className="bg-white rounded-2xl border-2 border-[#0A0A0A] p-3.5 flex flex-col gap-2.5 shadow-brutal-sm"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-display font-black text-sm sm:text-base text-[#0A0A0A] leading-snug">
                              {item.name}
                            </p>
                            <p className="text-[11px] font-bold text-[#0A0A0A]/60">
                              {item.gradingSpec}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item, 0)}
                            className="p-1.5 rounded-lg text-[#0A0A0A]/50 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#0A0A0A]/10">
                          {/* Unit Selector */}
                          <select
                            value={unit}
                            onChange={(e) =>
                              onUpdateQty(item, quantity, e.target.value)
                            }
                            aria-label={`Unit for ${item.name}`}
                            className="h-9 px-2.5 rounded-lg bg-[#F6F6F6] border border-[#0A0A0A]/30 text-xs font-extrabold text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                          >
                            {UNIT_OPTIONS.map((u) => (
                              <option key={u} value={u}>
                                Unit: {u}
                              </option>
                            ))}
                          </select>

                          {/* Stepper */}
                          <div className="inline-flex items-center gap-2 bg-[#F6F6F6] rounded-xl p-1 border border-[#0A0A0A]/25">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(
                                  item,
                                  Math.max(0, quantity - item.stepQty),
                                  unit
                                )
                              }
                              className="w-8 h-8 rounded-lg bg-white border border-[#0A0A0A] flex items-center justify-center text-[#0A0A0A] cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                            </button>
                            <span className="min-w-14 text-center font-display font-black text-sm text-[#0A0A0A]">
                              {quantity} {unit}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(item, quantity + item.stepQty, unit)
                              }
                              className="w-8 h-8 rounded-lg bg-flamingo-gradient border border-[#0A0A0A] flex items-center justify-center text-[#0A0A0A] cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Kitchen Dispatch Details (Optional Fast Fill) */}
                  <div className="bg-white rounded-2xl border-2 border-[#0A0A0A] p-4 space-y-3">
                    <p className="text-xs font-black uppercase tracking-wider text-[#0A0A0A]">
                      Receiving Kitchen Details (Included in WhatsApp Sheet)
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={kitchenName}
                        onChange={(e) => setKitchenName(e.target.value)}
                        placeholder="Restaurant / Hotel Name"
                        className="h-10 px-3 rounded-xl bg-[#F6F6F6] border border-[#0A0A0A]/25 text-xs sm:text-sm font-semibold text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                      />
                      <input
                        type="text"
                        value={deliveryArea}
                        onChange={(e) => setDeliveryArea(e.target.value)}
                        placeholder="Area / Locality"
                        className="h-10 px-3 rounded-xl bg-[#F6F6F6] border border-[#0A0A0A]/25 text-xs sm:text-sm font-semibold text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                      />
                    </div>

                    <select
                      value={deliverySlot}
                      onChange={(e) => setDeliverySlot(e.target.value)}
                      aria-label="Preferred Morning Delivery Window"
                      className="w-full h-10 px-3 rounded-xl bg-[#F6F6F6] border border-[#0A0A0A]/25 text-xs sm:text-sm font-bold text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                    >
                      <option value="6:30 AM – 7:30 AM (Early Prep)">
                        Drop Window: 6:30 AM – 7:30 AM (Early Prep)
                      </option>
                      <option value="7:30 AM – 8:30 AM (Standard Morning)">
                        Drop Window: 7:30 AM – 8:30 AM (Standard Morning)
                      </option>
                      <option value="6:00 AM (Hotel Breakfast / Bakery)">
                        Drop Window: 6:00 AM (Hotel Breakfast / Bakery)
                      </option>
                    </select>

                    <textarea
                      rows={2}
                      value={chefNote}
                      onChange={(e) => setChefNote(e.target.value)}
                      placeholder="Optional spec notes (e.g., 50% ripe Hass for today's service, stemless chilies...)"
                      className="w-full p-3 rounded-xl bg-[#F6F6F6] border border-[#0A0A0A]/25 text-xs sm:text-sm font-medium text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                    />
                  </div>

                  {/* Live Formatted WhatsApp Indent Preview */}
                  <div className="bg-[#0A0A0A] text-white rounded-2xl p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-black uppercase tracking-widest text-[#FF52C1]">
                        Formatted WhatsApp Indent Preview
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#FF52C1]" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy Text
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="text-[11px] text-white/85 whitespace-pre-wrap font-mono leading-relaxed max-h-36 overflow-y-auto">
                      {formattedIndentMessage}
                    </pre>
                  </div>
                </>
              )}
            </div>

            {/* Sticky Bottom Dispatch Action */}
            {items.length > 0 && (
              <div className="p-4 bg-white border-t-2 border-[#0A0A0A] space-y-2">
                <a
                  href={buildWhatsAppUrl(formattedIndentMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-5 rounded-2xl bg-flamingo-gradient text-[#0A0A0A] font-display font-black text-base border-2 border-[#0A0A0A] shadow-brutal-sm hover:brightness-105 flex items-center justify-center gap-2.5 transition-all"
                >
                  <MessageCircle className="w-5 h-5 stroke-[2.5]" />
                  <span>Send Indent to {BRAND.phoneDisplay}</span>
                </a>
                <p className="text-[11px] text-center font-bold text-[#0A0A0A]/60">
                  Opens WhatsApp with your itemized kitchen order pre-filled
                </p>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
