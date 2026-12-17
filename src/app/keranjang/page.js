"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
} from "lucide-react";
import {
  useStore,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/context/StoreContext";
import { OUTLETS, REGION_META } from "@/data/outlets";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn, formatRupiah } from "@/lib/utils";

export default function KeranjangCheckoutPage() {
  const {
    cart,
    selectedOutlet,
    selectedOutletSlug,
    setSelectedOutletSlug,
    updateQty,
    removeFromCart,
    totalItems,
    subtotal,
  } = useStore();

  const [regionFilter, setRegionFilter] = useState("all");
  const [deliveryMethod, setDeliveryMethod] = useState("delivery");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [scheduleTime, setScheduleTime] = useState("Besok, 10:00 WIB");
  const [address, setAddress] = useState("");
  const [extraNote, setExtraNote] = useState("");
  const [isMember, setIsMember] = useState(false);
  const [copied, setCopied] = useState(false);

  const visibleOutlets = useMemo(() => {
    if (regionFilter === "all") return OUTLETS;
    return OUTLETS.filter((o) => o.region === regionFilter);
  }, [regionFilter]);

  const memberDiscount = isMember ? Math.round(subtotal * 0.05) : 0;
  const estimatedTotal = subtotal - memberDiscount;

  const waMessage = useMemo(
    () =>
      buildWhatsAppMessage({
        cart,
        outlet: selectedOutlet,
        deliveryMethod,
        customerName: customerName || "Pelanggan Lorensbakery",
        customerPhone: customerPhone || "-",
        scheduleTime,
        address:
          address ||
          (deliveryMethod === "delivery"
            ? "(Mohon lengkapi alamat pengiriman)"
            : ""),
        extraNote,
        isMember,
      }),
    [
      cart,
      selectedOutlet,
      deliveryMethod,
      customerName,
      customerPhone,
      scheduleTime,
      address,
      extraNote,
      isMember,
    ]
  );

  const waUrl = buildWhatsAppUrl(selectedOutlet.waNumber, waMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(waMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 pt-8 pb-20 sm:px-6 lg:px-10">
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 md:flex-row md:items-center">
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
            CHECKOUT PEMESANAN TERINTEGRASI WHATSAPP
          </p>
          <h1 className="mt-1.5 font-serif text-3xl font-bold text-brand-navy sm:text-4xl">
            Keranjang Belanja &amp; Pengiriman
          </h1>
        </div>
        <Link
          href="/katalog"
          className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink-secondary transition-colors hover:text-brand-navy"
        >
          <ArrowLeft className="size-4" />
          Kembali ke Katalog
        </Link>
      </div>

      {/* Stepper Chips */}
      <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold">
        {[
          "1. Keranjang",
          "2. Pilih Outlet",
          "3. Pick Up / Delivery",
          "4. Checkout WA",
        ].map((step, i) => (
          <span
            key={step}
            className={cn(
              "rounded-full px-3.5 py-1.5",
              i === 3
                ? "bg-wa-soft text-wa"
                : "border border-border-subtle bg-white text-brand-navy"
            )}
          >
            {step}
          </span>
        ))}
      </div>

      {/* Main 2-Column Layout */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-start">
        {/* LEFT COLUMN: 3 STEP PANELS */}
        <div className="space-y-6">
          {/* PANEL 01: CART ITEMS */}
          <section className="rounded-[24px] border border-border-subtle bg-white p-5 shadow-editorial sm:p-7">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-navy px-3 py-1 text-[11px] font-bold text-gold">
                01
              </span>
              <h2 className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
                Rincian Produk di Keranjang ({totalItems} Item)
              </h2>
            </div>

            {cart.length === 0 ? (
              <div className="mt-6 rounded-2xl bg-cream p-8 text-center">
                <ShoppingBag className="mx-auto size-10 text-ink-muted" />
                <p className="mt-3 font-serif text-xl font-semibold text-brand-navy">
                  Keranjang Anda masih kosong
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  Yuk pilih roti fresh, kue tart caramel, atau hampers favorit Anda.
                </p>
                <Link
                  href="/katalog"
                  className="mt-4 inline-flex rounded-full bg-navy px-6 py-2.5 text-xs font-semibold text-cream"
                >
                  Jelajahi Katalog Menu
                </Link>
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.key}
                    className="flex flex-col justify-between gap-4 rounded-2xl bg-cream p-3.5 sm:flex-row sm:items-center sm:p-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="relative size-18 shrink-0 overflow-hidden rounded-xl bg-oat">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="72px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <Link
                          href={`/produk/${item.slug}`}
                          className="text-sm font-bold text-brand-navy hover:text-gold"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-ink-secondary">
                          {[item.size, item.flavor].filter(Boolean).join(" · ")}
                        </p>
                        {item.note && (
                          <p className="mt-0.5 text-xs italic text-brand-navy/80">
                            Ucapan: &ldquo;{item.note}&rdquo;
                          </p>
                        )}
                        <p className="mt-1 text-xs font-semibold text-gold">
                          {formatRupiah(item.unitPrice)} / item
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <div className="flex items-center gap-2 rounded-full border border-border-subtle bg-white px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -1)}
                          className="inline-flex size-7 items-center justify-center rounded-full text-brand-navy hover:bg-cream"
                          aria-label="Kurangi qty"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="min-w-5 text-center text-xs font-bold text-brand-navy">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, 1)}
                          className="inline-flex size-7 items-center justify-center rounded-full text-brand-navy hover:bg-cream"
                          aria-label="Tambah qty"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="min-w-[88px] text-right text-sm font-bold text-brand-navy">
                          {formatRupiah(item.unitPrice * item.qty)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="text-ink-muted transition-colors hover:text-destructive"
                          aria-label={`Hapus ${item.name}`}
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* PANEL 02: PILIH OUTLET TUJUAN (ALL 12 OUTLETS!) */}
          <section className="rounded-[24px] border border-border-subtle bg-white p-5 shadow-editorial sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-navy px-3 py-1 text-[11px] font-bold text-gold">
                  02
                </span>
                <h2 className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
                  Pilih Outlet Tujuan Pesanan (12 Cabang)
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: "all", label: "Semua (12)" },
                  { id: "bogor", label: "Bogor (3)" },
                  { id: "tangsel", label: "Tangsel (8)" },
                  { id: "depok", label: "Depok (1)" },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setRegionFilter(f.id)}
                    className={cn(
                      "rounded-full px-3 py-1 text-[11px] font-semibold transition-colors",
                      regionFilter === f.id
                        ? "bg-navy text-cream"
                        : "bg-cream text-ink-secondary hover:text-brand-navy"
                    )}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid max-h-[340px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
              {visibleOutlets.map((o) => {
                const selected = o.slug === selectedOutletSlug;
                const region = REGION_META[o.region];
                return (
                  <button
                    key={o.slug}
                    type="button"
                    onClick={() => setSelectedOutletSlug(o.slug)}
                    className={cn(
                      "flex flex-col items-start gap-1.5 rounded-2xl border p-4 text-left transition-all",
                      selected
                        ? "border-gold bg-navy text-cream shadow-sm ring-1 ring-gold/60"
                        : "border-border-subtle bg-cream text-ink hover:border-brand-navy/40"
                    )}
                  >
                    <span
                      className={cn(
                        "text-[10px] font-bold tracking-wider uppercase",
                        selected ? "text-gold" : region.pillText
                      )}
                    >
                      {selected ? "● DIPILIH" : `○ ${region.shortLabel}`}
                    </span>
                    <p className="text-sm font-bold leading-snug">{o.shortName}</p>
                    <p
                      className={cn(
                        "line-clamp-2 text-[11px] leading-relaxed",
                        selected ? "text-cream/80" : "text-ink-secondary"
                      )}
                    >
                      {o.address}
                    </p>
                    <p
                      className={cn(
                        "mt-auto pt-1 text-[11px] font-semibold",
                        selected ? "text-gold" : "text-wa"
                      )}
                    >
                      WA: {o.whatsapp}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* PANEL 03: METODE PENGIRIMAN & FORM PENERIMA */}
          <section className="rounded-[24px] border border-border-subtle bg-white p-5 shadow-editorial sm:p-7">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-navy px-3 py-1 text-[11px] font-bold text-gold">
                03
              </span>
              <h2 className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
                Metode Pengiriman &amp; Data Pemesan
              </h2>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDeliveryMethod("pickup")}
                className={cn(
                  "flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all",
                  deliveryMethod === "pickup"
                    ? "border-gold bg-gold-soft ring-1 ring-gold/40"
                    : "border-border-subtle bg-cream hover:border-brand-navy/30"
                )}
              >
                <Store
                  className={cn(
                    "mt-0.5 size-5 shrink-0",
                    deliveryMethod === "pickup" ? "text-gold" : "text-ink-secondary"
                  )}
                />
                <div>
                  <p className="text-sm font-bold text-brand-navy">
                    Pick Up (Ambil di Outlet)
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                    Ambil langsung di kasir {selectedOutlet.shortName} tanpa ongkir.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryMethod("delivery")}
                className={cn(
                  "flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all",
                  deliveryMethod === "delivery"
                    ? "border-gold bg-gold-soft ring-1 ring-gold/40"
                    : "border-border-subtle bg-cream hover:border-brand-navy/30"
                )}
              >
                <Truck
                  className={cn(
                    "mt-0.5 size-5 shrink-0",
                    deliveryMethod === "delivery" ? "text-gold" : "text-ink-secondary"
                  )}
                />
                <div>
                  <p className="text-sm font-bold text-brand-navy">
                    Dikirim (Delivery ke Alamat)
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                    Diantar kurir instan / kurir outlet langsung ke lokasi penerima.
                  </p>
                </div>
              </button>
            </div>

            {/* Form Inputs */}
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-[10px] font-bold tracking-[0.14em] uppercase text-ink-muted">
                  NAMA PEMESAN / PENERIMA
                </label>
                <Input
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Nadia Kusuma"
                  className="mt-1.5 h-11 rounded-xl border-border-subtle bg-cream text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold tracking-[0.14em] uppercase text-ink-muted">
                  NOMOR WHATSAPP
                </label>
                <Input
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="0812-xxxx-xxxx"
                  className="mt-1.5 h-11 rounded-xl border-border-subtle bg-cream text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold tracking-[0.14em] uppercase text-ink-muted">
                  WAKTU {deliveryMethod === "pickup" ? "AMBIL" : "KIRIM"}
                </label>
                <Input
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  placeholder="Hari ini, 15:00 WIB"
                  className="mt-1.5 h-11 rounded-xl border-border-subtle bg-cream text-sm"
                />
              </div>
            </div>

            {deliveryMethod === "delivery" && (
              <div className="mt-4">
                <label className="block text-[10px] font-bold tracking-[0.14em] uppercase text-ink-muted">
                  ALAMAT LENGKAP PENGIRIMAN &amp; PATOKAN
                </label>
                <Textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={3}
                  placeholder="Tulis alamat lengkap beserta patokan rumah/kantor..."
                  className="mt-1.5 rounded-xl border-border-subtle bg-cream text-sm"
                />
              </div>
            )}

            <div className="mt-4">
              <label className="block text-[10px] font-bold tracking-[0.14em] uppercase text-ink-muted">
                CATATAN TAMBAHAN (OPSIONAL)
              </label>
              <Input
                value={extraNote}
                onChange={(e) => setExtraNote(e.target.value)}
                placeholder="Contoh: Mohon sertakan lilin angka & pisau kue"
                className="mt-1.5 h-11 rounded-xl border-border-subtle bg-cream text-sm"
              />
            </div>

            {/* Member Toggle */}
            <label className="mt-4 flex cursor-pointer items-center justify-between rounded-2xl border border-border-subtle bg-cream px-4 py-3">
              <div>
                <p className="text-xs font-bold text-brand-navy">
                  Saya memiliki Member Card Lorensbakery
                </p>
                <p className="text-[11px] text-ink-secondary">
                  Simulasikan estimasi diskon tambahan member 5% pada total belanja.
                </p>
              </div>
              <input
                type="checkbox"
                checked={isMember}
                onChange={(e) => setIsMember(e.target.checked)}
                className="size-4 accent-navy"
              />
            </label>
          </section>
        </div>

        {/* RIGHT COLUMN: STICKY SUMMARY + LIVE WHATSAPP PREVIEW */}
        <aside className="space-y-5 lg:sticky lg:top-28">
          {/* Cost Summary Card */}
          <div className="rounded-[24px] border border-border-subtle bg-white p-6 shadow-editorial">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-gold">
              RINGKASAN BIAYA
            </p>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-ink-secondary">
                <span>Subtotal Produk ({totalItems} item)</span>
                <span className="font-semibold text-brand-navy">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              {isMember && (
                <div className="flex justify-between text-wa">
                  <span>Estimasi Diskon Member (5%)</span>
                  <span className="font-semibold">
                    − {formatRupiah(memberDiscount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-ink-secondary">
                <span>
                  {deliveryMethod === "pickup" ? "Biaya Pick Up" : "Ongkir Delivery"}
                </span>
                <span className="font-semibold text-brand-navy">
                  {deliveryMethod === "pickup" ? "Gratis (Rp 0)" : "Konfirmasi di WA"}
                </span>
              </div>
            </div>

            <div className="my-4 h-px bg-border-subtle" />

            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-brand-navy">
                Estimasi Total
              </span>
              <span className="text-2xl font-bold text-brand-navy">
                {formatRupiah(estimatedTotal)}
              </span>
            </div>
          </div>

          {/* LIVE WHATSAPP MESSAGE PREVIEW CARD */}
          <div className="rounded-[24px] bg-navy p-6 text-cream shadow-floating">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <MessageCircle className="size-5 shrink-0 text-[#4ADE80]" />
                <div>
                  <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-gold">
                    PREVIEW PESAN WHATSAPP OTOMATIS
                  </p>
                  <p className="text-xs text-cream/85">
                    Tujuan: {selectedOutlet.shortName} ({selectedOutlet.whatsapp})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-cream hover:bg-white/20"
              >
                {copied ? <Check className="size-3.5 text-[#4ADE80]" /> : <Copy className="size-3.5" />}
                {copied ? "Tersalin" : "Salin"}
              </button>
            </div>

            <pre className="mt-4 max-h-72 overflow-y-auto rounded-2xl bg-wa-soft p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-ink">
              {waMessage}
            </pre>

            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-wa px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-wa/90"
            >
              <MessageCircle className="size-4" />
              Checkout via WhatsApp Outlet
            </a>

            <p className="mt-2.5 text-center text-[11px] text-cream/70">
              Pesan otomatis terbuka di WhatsApp Anda · Tanpa perlu registrasi akun
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
