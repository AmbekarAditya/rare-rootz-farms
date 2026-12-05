"use client";

import React, { useEffect, useState } from "react";
import { PRODUCE_CATALOG, type ProduceItem } from "@/data/produce";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import {
  ProduceCatalog,
  type IndentLineItem,
} from "@/components/ProduceCatalog";
import { IndentDrawer } from "@/components/IndentDrawer";
import { StandardsSection } from "@/components/StandardsSection";
import { TasterBoxForm } from "@/components/TasterBoxForm";
import { LogisticsFaq } from "@/components/LogisticsFaq";
import { RateCardModal } from "@/components/RateCardModal";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const STORAGE_KEY = "rare_rootz_daily_indent_v1";

export default function HomePage() {
  const [indentMap, setIndentMap] = useState<Record<string, IndentLineItem>>(
    {}
  );
  const [indentOpen, setIndentOpen] = useState(false);
  const [rateCardOpen, setRateCardOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Restore saved indent from localStorage so chefs never lose items on refresh
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<
          string,
          { quantity: number; unit: string }
        >;
        const restored: Record<string, IndentLineItem> = {};
        Object.entries(parsed).forEach(([id, entry]) => {
          const item = PRODUCE_CATALOG.find((p) => p.id === id);
          if (item && entry.quantity > 0) {
            restored[id] = {
              item,
              quantity: entry.quantity,
              unit: entry.unit || item.defaultUnit,
            };
          }
        });
        setIndentMap(restored);
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist indent changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      const compact: Record<string, { quantity: number; unit: string }> = {};
      Object.entries(indentMap).forEach(([id, line]) => {
        if (line.quantity > 0) {
          compact[id] = { quantity: line.quantity, unit: line.unit };
        }
      });
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage write errors
    }
  }, [indentMap, hydrated]);

  const handleUpdateQty = (
    item: ProduceItem,
    nextQty: number,
    unitOverride?: string
  ) => {
    setIndentMap((prev) => {
      const next = { ...prev };
      if (nextQty <= 0) {
        delete next[item.id];
      } else {
        const existingUnit = prev[item.id]?.unit ?? item.defaultUnit;
        next[item.id] = {
          item,
          quantity: nextQty,
          unit: unitOverride ?? existingUnit,
        };
      }
      return next;
    });
  };

  const handleLoadSampleBasket = (preset: "cafe" | "finedine") => {
    const template: Array<{ id: string; qty: number }> =
      preset === "cafe"
        ? [
            { id: "hass-avocado", qty: 4 },
            { id: "wild-arugula", qty: 2 },
            { id: "cherry-tomatoes-vine", qty: 3 },
            { id: "hydroponic-butterhead-mix", qty: 2 },
            { id: "micro-basil-genovese", qty: 3 },
          ]
        : [
            { id: "zucchini-green-yellow", qty: 5 },
            { id: "bell-peppers-colored", qty: 5 },
            { id: "graded-nashik-onions", qty: 20 },
            { id: "byadgi-guntur-chilies", qty: 2 },
            { id: "farm-curry-leaves", qty: 2 },
            { id: "red-amaranth-micro", qty: 2 },
          ];

    const populated: Record<string, IndentLineItem> = {};
    template.forEach(({ id, qty }) => {
      const item = PRODUCE_CATALOG.find((p) => p.id === id);
      if (item) {
        populated[id] = { item, quantity: qty, unit: item.defaultUnit };
      }
    });
    setIndentMap(populated);
    setIndentOpen(true);
  };

  const handleClearAll = () => {
    setIndentMap({});
  };

  const indentCount = Object.keys(indentMap).length;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        indentCount={indentCount}
        onOpenIndent={() => setIndentOpen(true)}
        onOpenRateCard={() => setRateCardOpen(true)}
      />

      <main className="flex-1">
        <Hero onOpenRateCard={() => setRateCardOpen(true)} />

        <ProduceCatalog
          indentMap={indentMap}
          onUpdateQty={handleUpdateQty}
          onLoadSampleBasket={handleLoadSampleBasket}
          onOpenIndent={() => setIndentOpen(true)}
        />

        <StandardsSection />

        <TasterBoxForm />

        <LogisticsFaq />
      </main>

      <Footer onOpenRateCard={() => setRateCardOpen(true)} />

      <IndentDrawer
        isOpen={indentOpen}
        onOpen={() => setIndentOpen(true)}
        onClose={() => setIndentOpen(false)}
        indentMap={indentMap}
        onUpdateQty={handleUpdateQty}
        onClearAll={handleClearAll}
      />

      <RateCardModal
        isOpen={rateCardOpen}
        onClose={() => setRateCardOpen(false)}
      />

      <FloatingWhatsApp />
    </div>
  );
}
