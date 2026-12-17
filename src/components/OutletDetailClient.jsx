"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Coffee,
  ExternalLink,
  MapPin,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";
import { REGION_META } from "@/data/outlets";
import { useStore, buildWhatsAppUrl } from "@/context/StoreContext";
import { OutletCard } from "@/components/OutletCard";
import { cn } from "@/lib/utils";

export function OutletDetailClient({ outlet, nearbyOutlets }) {
  const { selectedOutletSlug, setSelectedOutletSlug } = useStore();
  const [activePhoto, setActivePhoto] = useState(outlet.gallery[0]);
  const [justSelected, setJustSelected] = useState(false);

  const region = REGION_META[outlet.region];
  const isSelected = selectedOutletSlug === outlet.slug;
  const waHref = buildWhatsAppUrl(
    outlet.waNumber,
    `Halo ${outlet.name}, saya ingin bertanya ketersediaan roti/kue atau melakukan pemesanan hari ini.`
  );

  const handleSelectOutlet = () => {
    setSelectedOutletSlug(outlet.slug);
    setJustSelected(true);
    setTimeout(() => setJustSelected(false), 2000);
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 pt-8 pb-24 sm:px-6 lg:px-10">
      {/* Breadcrumb */}
      <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-ink-muted">
        <Link href="/" className="hover:text-brand-navy">
          BERANDA
        </Link>{" "}
        /{" "}
        <Link href="/outlet" className="hover:text-brand-navy">
          OUTLET (12)
        </Link>{" "}
        / <span className="text-gold">{region.label}</span> /{" "}
        <span className="text-brand-navy">{outlet.shortName}</span>
      </p>

      {/* Top 2-Column Hero */}
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        {/* Left: Photo Gallery */}
        <div className="space-y-3.5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[26px] bg-oat shadow-floating">
            <Image
              src={activePhoto}
              alt={outlet.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-wa px-3.5 py-1.5 text-[10px] font-bold tracking-wider uppercase text-white shadow-sm">
                ● BUKA · {outlet.hours}
              </span>
              {outlet.hasCoffee && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-1.5 text-[10px] font-bold tracking-wider uppercase text-gold shadow-sm">
                  <Coffee className="size-3.5" /> TERINTEGRASI LORENS COFFEE
                </span>
              )}
              {!outlet.hasCoffee && outlet.badge && (
                <span className="rounded-full bg-navy px-3.5 py-1.5 text-[10px] font-bold tracking-wider uppercase text-gold shadow-sm">
                  {outlet.badge}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {outlet.gallery.map((src, idx) => (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setActivePhoto(src)}
                className={cn(
                  "relative aspect-[16/10] overflow-hidden rounded-2xl border-2 transition-all",
                  activePhoto === src
                    ? "border-brand-navy"
                    : "border-border-subtle opacity-80 hover:opacity-100"
                )}
              >
                <Image
                  src={src}
                  alt={`${outlet.name} foto ${idx + 1}`}
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Outlet Action & Info Card */}
        <div className="rounded-[26px] border border-border-subtle bg-white p-6 shadow-floating sm:p-7">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold tracking-wider uppercase",
              region.pillBg,
              region.pillText
            )}
          >
            <span className={cn("size-1.5 rounded-full", region.dotColor)} />
            {region.label} · {outlet.area}
          </span>

          <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-brand-navy">
            {outlet.name}
          </h1>

          <div className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary">
            <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
            <p>{outlet.address}</p>
          </div>

          {/* Info Box */}
          <div className="mt-5 space-y-2.5 rounded-2xl bg-cream p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-secondary">Jam Buka Toko</span>
              <span className="font-bold text-brand-navy">
                Setiap Hari · {outlet.hours}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-secondary">Jam GrabFood / GoFood</span>
              <span className="font-semibold text-brand-navy">
                {outlet.deliveryHours}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-secondary">WhatsApp Resmi Outlet</span>
              <span className="font-bold text-wa">{outlet.whatsapp}</span>
            </div>
            <div className="flex items-start justify-between gap-4 border-t border-border-subtle pt-2.5">
              <span className="shrink-0 text-ink-secondary">Catatan Layanan</span>
              <span className="text-right font-semibold text-brand-navy">
                {outlet.note}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-5 space-y-2.5">
            <button
              type="button"
              onClick={handleSelectOutlet}
              className={cn(
                "inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all",
                isSelected
                  ? "bg-gold text-white"
                  : "bg-navy text-cream hover:bg-brand-navy"
              )}
            >
              {isSelected || justSelected ? (
                <>
                  <Check className="size-4" />
                  Outlet Aktif untuk Belanja Anda
                </>
              ) : (
                <>
                  <ShoppingBag className="size-4" />
                  Pilih Outlet Ini untuk Belanja
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-wa px-4 py-3 text-xs font-semibold text-white hover:bg-wa/90 sm:text-sm"
              >
                <MessageCircle className="size-4" />
                Chat WA Outlet
              </a>
              <a
                href={outlet.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border-strong bg-white px-4 py-3 text-xs font-semibold text-brand-navy hover:bg-cream sm:text-sm"
              >
                <MapPin className="size-4 text-gold" />
                Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Middle 2-Column: Facilities + Map Location Card */}
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
        {/* Left: Facilities */}
        <section className="rounded-[24px] border border-border-subtle bg-white p-6 shadow-editorial sm:p-8">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-gold">
            FASILITAS &amp; LAYANAN CABANG
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-brand-navy">
            Apa yang Tersedia di {outlet.shortName}?
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {outlet.facilities.map((fac) => (
              <div key={fac.title} className="rounded-2xl bg-cream p-4">
                <p className="text-sm font-bold text-brand-navy">
                  ✓ {fac.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {fac.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Right: Stylized Map & Directions Card */}
        <aside className="flex flex-col justify-between rounded-[24px] bg-navy p-6 text-cream shadow-floating sm:p-7">
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-gold">
              PETA LOKASI &amp; RUTE
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-cream">
              {outlet.area}
            </h2>

            {/* Stylized Clean Vector Map Preview */}
            <div className="relative mt-4 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#EBF0F5]">
              <div className="absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 bg-white" />
              <div className="absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 bg-white" />
              <div className="absolute inset-x-0 bottom-8 h-1.5 bg-[#D6DFEA]" />
              <div className="relative z-10 inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-cream shadow-floating">
                <MapPin className="size-4 text-gold" />
                {outlet.name}
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-cream/80">
              {outlet.address}
            </p>
          </div>

          <a
            href={outlet.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-white hover:bg-gold/90"
          >
            <ExternalLink className="size-4" />
            Petunjuk Arah via Google Maps
          </a>
        </aside>
      </div>

      {/* Nearby Outlets */}
      <section className="mt-14">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
              CABANG LAINNYA
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
              Outlet Lorensbakery Terdekat Lainnya
            </h2>
          </div>
          <Link
            href="/outlet"
            className="text-xs font-semibold text-brand-navy underline underline-offset-4 hover:text-gold"
          >
            Lihat Semua 12 Outlet →
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {nearbyOutlets.map((o) => (
            <OutletCard key={o.slug} outlet={o} />
          ))}
        </div>
      </section>
    </div>
  );
}
