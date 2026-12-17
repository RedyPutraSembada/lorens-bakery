"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from "lucide-react";
import { useStore, buildWhatsAppUrl } from "@/context/StoreContext";
import { Input } from "@/components/ui/input";
import { cn, formatRupiah } from "@/lib/utils";

export function ProductDetailClient({ product, relatedProducts }) {
  const { addToCart, selectedOutlet } = useStore();
  const [activeImage, setActiveImage] = useState(product.gallery[0]);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(
    product.sizes.length > 2 ? 2 : 0
  );
  const [selectedFlavor, setSelectedFlavor] = useState(
    product.flavors?.[0] || ""
  );
  const [greetingNote, setGreetingNote] = useState("");
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const activeSize = product.sizes[selectedSizeIdx] || {
    label: "Reguler",
    price: product.price,
  };
  const memberEstPrice = Math.round(activeSize.price * 0.9);

  const handleAddToCart = () => {
    addToCart(product, {
      size: activeSize.label,
      unitPrice: activeSize.price,
      flavor: selectedFlavor,
      note: greetingNote,
      qty,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const directWaMessage = [
    `Halo *${selectedOutlet.name}*!`,
    "Saya ingin memesan produk berikut dari website Lorensbakery:",
    "",
    `• *${qty}x ${product.name}*`,
    `• Ukuran/Paket: ${activeSize.label}`,
    selectedFlavor ? `• Varian: ${selectedFlavor}` : null,
    greetingNote.trim() ? `• Ucapan/Catatan: "${greetingNote.trim()}"` : null,
    `• Estimasi Subtotal: ${formatRupiah(activeSize.price * qty)}`,
    "",
    "Mohon info ketersediaan & konfirmasinya ya. Terima kasih!",
  ]
    .filter(Boolean)
    .join("\n");

  const directWaUrl = buildWhatsAppUrl(selectedOutlet.waNumber, directWaMessage);

  return (
    <div className="mx-auto max-w-[1360px] px-4 pt-8 pb-24 sm:px-6 lg:px-10">
      {/* Breadcrumb */}
      <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-ink-muted">
        <Link href="/" className="hover:text-brand-navy">
          BERANDA
        </Link>{" "}
        /{" "}
        <Link href="/katalog" className="hover:text-brand-navy">
          KATALOG
        </Link>{" "}
        / <span className="text-gold">{product.categoryLabel}</span>
      </p>

      {/* Main 2-Column Split */}
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-12">
        {/* Left: Interactive Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-oat shadow-floating">
            <Image
              src={activeImage}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 rounded-full bg-gold px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-white shadow-sm">
                {product.badge}
              </span>
            )}
          </div>

          <div className="grid grid-cols-4 gap-3">
            {product.gallery.map((src, idx) => (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setActiveImage(src)}
                className={cn(
                  "relative aspect-[4/3] overflow-hidden rounded-2xl border-2 transition-all",
                  activeImage === src
                    ? "border-brand-navy shadow-sm"
                    : "border-border-subtle opacity-80 hover:opacity-100"
                )}
              >
                <Image
                  src={src}
                  alt={`${product.name} galeri ${idx + 1}`}
                  fill
                  sizes="150px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>

          {/* 3 Trust Mini-Cards */}
          <div className="grid grid-cols-3 gap-3 pt-1">
            {product.highlights.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-border-subtle bg-white px-4 py-3 text-center shadow-xs"
              >
                <p className="text-xs font-bold text-brand-navy">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Configurator Card */}
        <div className="rounded-[28px] border border-border-subtle bg-white p-6 shadow-editorial sm:p-9">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase text-gold">
            <span>{product.categoryLabel}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 text-brand-navy">
              <Star className="size-3.5 fill-gold text-gold" /> {product.rating} (
              {product.reviews} ulasan)
            </span>
          </div>

          <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-brand-navy sm:text-4xl">
            {product.name}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            {product.description}
          </p>

          {/* Price Box */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-cream px-5 py-4">
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold text-brand-navy sm:text-3xl">
                {formatRupiah(activeSize.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-ink-muted line-through">
                  {formatRupiah(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="rounded-full bg-wa-soft px-3.5 py-1.5 text-xs font-semibold text-wa">
              Member Extra -10% → {formatRupiah(memberEstPrice)}
            </span>
          </div>

          {/* Variant 1: Size / Package */}
          <div className="mt-6">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-ink-muted">
              PILIH UKURAN / PAKET
            </p>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
              {product.sizes.map((sz, idx) => {
                const selected = idx === selectedSizeIdx;
                return (
                  <button
                    key={sz.label}
                    type="button"
                    onClick={() => setSelectedSizeIdx(idx)}
                    className={cn(
                      "flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all",
                      selected
                        ? "border-navy bg-navy text-cream shadow-sm"
                        : "border-border-subtle bg-cream text-brand-navy hover:border-gold"
                    )}
                  >
                    <span className="text-xs font-semibold">{sz.label}</span>
                    <span
                      className={cn(
                        "mt-1 text-sm font-bold",
                        selected ? "text-gold" : "text-ink-secondary"
                      )}
                    >
                      {formatRupiah(sz.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Variant 2: Flavor */}
          {product.flavors && product.flavors.length > 0 && (
            <div className="mt-6">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-ink-muted">
                PILIH VARIAN RASA / KRIM
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.flavors.map((fl) => {
                  const selected = selectedFlavor === fl;
                  return (
                    <button
                      key={fl}
                      type="button"
                      onClick={() => setSelectedFlavor(fl)}
                      className={cn(
                        "rounded-full border px-4 py-2 text-xs font-semibold transition-all",
                        selected
                          ? "border-gold bg-gold-soft text-brand-navy"
                          : "border-border-subtle bg-white text-ink-secondary hover:border-brand-navy/40"
                      )}
                    >
                      {fl}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Optional Greeting Note */}
          {product.allowGreetingNote && (
            <div className="mt-6">
              <label
                htmlFor="greeting-note"
                className="block text-[11px] font-bold tracking-[0.14em] uppercase text-ink-muted"
              >
                TULISAN DI KUE / KARTU UCAPAN (OPSIONAL)
              </label>
              <Input
                id="greeting-note"
                value={greetingNote}
                onChange={(e) => setGreetingNote(e.target.value)}
                placeholder="Contoh: Selamat Hari Guru Nasional, Terima Kasih Ibu!"
                className="mt-2 h-11 rounded-xl border-border-subtle bg-cream text-sm"
              />
            </div>
          )}

          {/* Qty + Add to Cart + Direct WA */}
          <div className="mt-7 flex flex-col gap-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex items-center justify-between rounded-full border border-border-strong bg-cream px-3 py-2 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="inline-flex size-8 items-center justify-center rounded-full bg-white text-brand-navy hover:bg-oat"
                  aria-label="Kurangi jumlah"
                >
                  <Minus className="size-4" />
                </button>
                <span className="text-base font-bold text-brand-navy">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="inline-flex size-8 items-center justify-center rounded-full bg-navy text-cream hover:bg-brand-navy"
                  aria-label="Tambah jumlah"
                >
                  <Plus className="size-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-cream transition-all hover:bg-brand-navy"
              >
                {addedFeedback ? (
                  <>
                    <Check className="size-4 text-gold" />
                    Ditambahkan ke Keranjang!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="size-4" />
                    + Tambah ke Keranjang · {formatRupiah(activeSize.price * qty)}
                  </>
                )}
              </button>
            </div>

            <a
              href={directWaUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-wa px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-wa/90"
            >
              <MessageCircle className="size-4" />
              Pesan Langsung via WhatsApp ({selectedOutlet.shortName})
            </a>
          </div>
        </div>
      </div>

      {/* Related Products Strip */}
      <section className="mt-16">
        <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
          LENGKAPI PESANAN ANDA
        </p>
        <h2 className="mt-1 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
          Sering Dipesan Bersamaan
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((rel) => (
            <Link
              key={rel.slug}
              href={`/produk/${rel.slug}`}
              className="flex items-center gap-4 rounded-2xl border border-border-subtle bg-white p-3.5 shadow-editorial transition-all hover:-translate-y-0.5 hover:border-gold"
            >
              <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-oat">
                <Image
                  src={rel.image}
                  alt={rel.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-brand-navy">
                  {rel.name}
                </p>
                <p className="mt-1 text-sm font-bold text-gold">
                  {formatRupiah(rel.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
