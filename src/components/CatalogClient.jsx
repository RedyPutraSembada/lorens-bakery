"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, MapPin } from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function CatalogClient() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("kategori") || "semua";
  const [selectedCategory, setSelectedCategory] = useState(
    PRODUCT_CATEGORIES.some((c) => c.id === initialCat) ? initialCat : "semua"
  );
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const { selectedOutlet } = useStore();

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const matchCat =
        selectedCategory === "semua" || p.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, query, sortBy]);

  return (
    <div className="mx-auto max-w-[1360px] px-4 pt-8 pb-24 sm:px-6 lg:px-10">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-ink-muted">
            <Link href="/" className="hover:text-brand-navy">
              BERANDA
            </Link>{" "}
            / KATALOG PRODUK
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-brand-navy sm:text-4xl lg:text-[42px]">
            Katalog Roti, Kue &amp; Hampers
          </h1>
          <p className="mt-2 flex flex-wrap items-center gap-1.5 text-sm text-ink-secondary">
            <MapPin className="size-4 text-gold" />
            <span>
              Ketersediaan &amp; harga resmi untuk{" "}
              <strong className="text-brand-navy">{selectedOutlet.name}</strong> ·
              Diskon Member Extra 5–10% berlaku otomatis.
            </span>
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-[380px]">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-muted" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari roti, caramel cake, hampers..."
            className="h-12 rounded-full border-border-subtle bg-white pl-11 pr-4 text-sm shadow-xs"
          />
        </div>
      </div>

      {/* Category Pills + Sort Bar */}
      <div className="mt-7 flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {PRODUCT_CATEGORIES.map((cat) => {
            const count =
              cat.id === "semua"
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.category === cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-all",
                  active
                    ? "bg-navy text-cream shadow-sm"
                    : "border border-border-subtle bg-white text-ink-secondary hover:border-brand-navy/40 hover:text-brand-navy"
                )}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 self-start lg:self-auto">
          <SlidersHorizontal className="size-4 text-ink-muted" />
          <select
            aria-label="Urutkan produk"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-full border border-border-subtle bg-white px-4 py-2 text-xs font-semibold text-brand-navy outline-none focus:border-gold"
          >
            <option value="popular">Urutkan: Terlaris</option>
            <option value="price-asc">Harga: Termurah</option>
            <option value="price-desc">Harga: Tertinggi</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-border-subtle bg-white p-12 text-center shadow-editorial">
          <p className="font-serif text-2xl font-semibold text-brand-navy">
            Menu tidak ditemukan
          </p>
          <p className="mt-2 text-sm text-ink-secondary">
            Coba kata kunci lain atau lihat seluruh koleksi roti &amp; kue kami.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("semua");
              setQuery("");
            }}
            className="mt-5 rounded-full bg-navy px-6 py-2.5 text-xs font-semibold text-cream"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
