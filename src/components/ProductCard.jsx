"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { cn, formatRupiah } from "@/lib/utils";

export function ProductCard({ product }) {
  const { addToCart, getProductQty, decrementBySlug } = useStore();
  const qty = getProductQty(product.slug);

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-[22px] border bg-white p-3.5 transition-all duration-300 shadow-editorial hover:-translate-y-0.5 hover:shadow-floating",
        qty > 0 ? "border-brand-navy ring-1 ring-brand-navy/10" : "border-border-subtle"
      )}
    >
      {/* Image */}
      <Link
        href={`/produk/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-oat"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span
            className={cn(
              "absolute top-3 left-3 rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.12em] uppercase text-white shadow-sm",
              product.badgeTone === "gold" ? "bg-gold" : "bg-navy"
            )}
          >
            {product.badge}
          </span>
        )}
      </Link>

      {/* Info */}
      <div className="mt-3.5 flex flex-1 flex-col px-1">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-gold">
          {product.categoryLabel}
        </p>
        <Link href={`/produk/${product.slug}`} className="mt-1">
          <h3 className="font-sans text-base font-bold text-brand-navy transition-colors group-hover:text-gold">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
          {product.shortDesc}
        </p>

        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-brand-navy">
              {formatRupiah(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-ink-muted line-through">
                {formatRupiah(product.originalPrice)}
              </span>
            )}
          </div>
          {product.memberHint && (
            <p className="mt-1 text-[11px] font-medium text-wa">
              {product.memberHint}
            </p>
          )}

          {/* Action / Inline Stepper */}
          <div className="mt-3.5">
            {qty > 0 ? (
              <div className="flex items-center justify-between rounded-full border border-brand-navy bg-cream px-2 py-1.5">
                <button
                  type="button"
                  onClick={() => decrementBySlug(product.slug)}
                  aria-label={`Kurangi ${product.name}`}
                  className="inline-flex size-7 items-center justify-center rounded-full bg-white text-brand-navy transition-colors hover:bg-oat"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="text-xs font-bold text-brand-navy">
                  {qty} di Keranjang
                </span>
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  aria-label={`Tambah ${product.name}`}
                  className="inline-flex size-7 items-center justify-center rounded-full bg-navy text-cream transition-colors hover:bg-brand-navy"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-4 py-2.5 text-xs font-semibold text-cream transition-colors hover:bg-brand-navy"
              >
                <ShoppingBag className="size-3.5" />
                + Tambah ke Keranjang
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
