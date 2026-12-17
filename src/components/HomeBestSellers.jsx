"use client";

import { useState } from "react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { cn } from "@/lib/utils";

const HOME_TABS = [
  { id: "semua", label: "Semua Menu" },
  { id: "roti-harian", label: "Roti Harian" },
  { id: "kue-tart", label: "Kue Tart" },
  { id: "hampers", label: "Hampers" },
];

export function HomeBestSellers() {
  const [activeTab, setActiveTab] = useState("semua");

  const items =
    activeTab === "semua"
      ? PRODUCTS.filter((p) => p.featured)
      : PRODUCTS.filter(
          (p) =>
            p.category === activeTab ||
            (activeTab === "roti-harian" && p.category === "signature-bread")
        ).slice(0, 4);

  return (
    <section className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
            PILIHAN FAVORIT PELANGGAN
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
            Produk Terlaris Hari Ini
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {HOME_TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-all",
                  active
                    ? "bg-navy text-cream shadow-sm"
                    : "border border-border-subtle bg-white text-ink-secondary hover:border-brand-navy/40 hover:text-brand-navy"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
