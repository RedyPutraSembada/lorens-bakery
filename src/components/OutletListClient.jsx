"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Clock, Coffee, MessageCircle, Search } from "lucide-react";
import { OUTLETS, REGION_META } from "@/data/outlets";
import { OutletCard } from "@/components/OutletCard";
import { buildWhatsAppUrl } from "@/context/StoreContext";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const FILTER_TABS = [
  { id: "all", label: "Semua Wilayah (12)", dot: null },
  { id: "bogor", label: "Bogor (3)", dot: "bg-[#16794B]" },
  { id: "tangsel", label: "Tangerang Selatan (8)", dot: "bg-[#1D56A8]" },
  { id: "depok", label: "Depok (1)", dot: "bg-[#C46214]" },
  { id: "coffee", label: "Lorens Coffee (1)", dot: "bg-gold" },
];

export function OutletListClient() {
  const searchParams = useSearchParams();
  const initialRegion = searchParams.get("wilayah") || "all";
  const [regionFilter, setRegionFilter] = useState(
    FILTER_TABS.some((t) => t.id === initialRegion) ? initialRegion : "all"
  );
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OUTLETS.filter((o) => {
      const matchRegion =
        regionFilter === "all" ||
        (regionFilter === "coffee" ? o.hasCoffee : o.region === regionFilter);
      const matchQuery =
        !q ||
        o.name.toLowerCase().includes(q) ||
        o.address.toLowerCase().includes(q) ||
        o.area.toLowerCase().includes(q) ||
        o.note.toLowerCase().includes(q);
      return matchRegion && matchQuery;
    });
  }, [regionFilter, query]);

  const bogorList = filtered.filter((o) => o.region === "bogor");
  const tangselList = filtered.filter((o) => o.region === "tangsel");
  const depokList = filtered.filter((o) => o.region === "depok");

  return (
    <div className="pb-20">
      {/* Top Header & Region Overview */}
      <section className="mx-auto max-w-[1360px] px-4 pt-9 pb-8 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
              STORE LOCATOR · 12 GERAI RESMI
            </p>
            <h1 className="mt-1.5 font-serif text-3xl font-bold text-brand-navy sm:text-4xl lg:text-[42px]">
              Daftar Outlet Resmi Lorensbakery
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
              Temukan cabang terdekat di Tangerang Selatan, Bogor, dan Depok. Pilih
              outlet untuk melihat detail fasilitas, rute peta, atau langsung chat
              WhatsApp cabang.
            </p>
          </div>

          <div className="relative w-full lg:w-[370px]">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-muted" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari Ciomas, Pamulang, Ciputat, Depok..."
              className="h-12 rounded-full border-border-subtle bg-white pl-11 pr-4 text-sm shadow-xs"
            />
          </div>
        </div>

        {/* Region Filter Tabs */}
        <div className="mt-6 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_TABS.map((tab) => {
              const active = regionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRegionFilter(tab.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all",
                    active
                      ? "bg-navy text-cream shadow-sm"
                      : "border border-border-subtle bg-white text-brand-navy hover:border-brand-navy/40"
                  )}
                >
                  {tab.id === "coffee" ? (
                    <Coffee className="size-3.5 text-gold" />
                  ) : tab.dot ? (
                    <span className={cn("size-2 rounded-full", tab.dot)} />
                  ) : null}
                  {tab.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-ink-muted">
            Rata-rata buka: 06.00 – 22.00 WIB setiap hari
          </p>
        </div>

        {/* Distribution Summary Navy Strip */}
        <div className="mt-6 grid gap-5 rounded-[24px] bg-navy p-6 text-cream shadow-floating md:grid-cols-3 lg:px-8">
          <div>
            <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#60A5FA]">
              ● WILAYAH TANGERANG SELATAN
            </p>
            <p className="mt-1 text-base font-bold">8 Outlet · Pusat Operasional</p>
            <p className="mt-1 text-xs leading-relaxed text-cream/75">
              Ruko Serpong Green Park (Palapa Raya) &amp; Lorens Coffee Villa Dago
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#4ADE80]">
              ● WILAYAH BOGOR
            </p>
            <p className="mt-1 text-base font-bold">
              3 Outlet · Ciomas &amp; Bogor Barat
            </p>
            <p className="mt-1 text-xs leading-relaxed text-cream/75">
              Pasir Kuda, Parakan Ciapus &amp; Villa Ciomas (Hampers &amp; Debit/NFC)
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#FB923C]">
              ● WILAYAH DEPOK
            </p>
            <p className="mt-1 text-base font-bold">1 Outlet · Pondok Petir</p>
            <p className="mt-1 text-xs leading-relaxed text-cream/75">
              Bojongsari — Parkir gratis &amp; melayani pesanan Birthday Cake
            </p>
          </div>
        </div>
      </section>

      {filtered.length === 0 && (
        <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10">
          <div className="rounded-3xl border border-border-subtle bg-white p-12 text-center shadow-editorial">
            <p className="font-serif text-2xl font-semibold text-brand-navy">
              Outlet tidak ditemukan
            </p>
            <p className="mt-2 text-sm text-ink-secondary">
              Coba kata kunci wilayah lain atau tampilkan seluruh 12 cabang.
            </p>
            <button
              type="button"
              onClick={() => {
                setRegionFilter("all");
                setQuery("");
              }}
              className="mt-4 rounded-full bg-navy px-6 py-2.5 text-xs font-semibold text-cream"
            >
              Tampilkan Semua 12 Outlet
            </button>
          </div>
        </div>
      )}

      {/* SECTION 01: WILAYAH BOGOR (3 OUTLET) */}
      {bogorList.length > 0 && (
        <section className="mx-auto max-w-[1360px] px-4 pt-4 pb-12 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#E6F5EC] px-3.5 py-1 text-[11px] font-bold tracking-wider uppercase text-[#16794B]">
              01 · WILAYAH BOGOR ({bogorList.length} OUTLET)
            </span>
            <span className="text-xs text-ink-secondary">
              {REGION_META.bogor.description}
            </span>
          </div>

          <div className="mt-5 grid gap-6 md:grid-cols-3">
            {bogorList.map((o) => (
              <OutletCard key={o.slug} outlet={o} />
            ))}
          </div>
        </section>
      )}

      {/* SECTION 02: WILAYAH TANGERANG SELATAN (8 OUTLET — WARM OAT BAND) */}
      {tangselList.length > 0 && (
        <section className="bg-oat py-14">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#E8F0FC] px-3.5 py-1 text-[11px] font-bold tracking-wider uppercase text-[#1D56A8]">
                02 · WILAYAH TANGERANG SELATAN ({tangselList.length} OUTLET)
              </span>
              <span className="text-xs text-ink-secondary">
                {REGION_META.tangsel.description}
              </span>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {tangselList.map((o) => (
                <OutletCard key={o.slug} outlet={o} compactRegion />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 03: WILAYAH DEPOK (1 OUTLET — FEATURED WIDE CARD) */}
      {depokList.length > 0 && (
        <section className="mx-auto max-w-[1360px] px-4 pt-12 pb-6 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#FEF0E1] px-3.5 py-1 text-[11px] font-bold tracking-wider uppercase text-[#C46214]">
              03 · WILAYAH DEPOK ({depokList.length} OUTLET)
            </span>
            <span className="text-xs text-ink-secondary">
              {REGION_META.depok.description}
            </span>
          </div>

          {depokList.map((o) => (
            <div
              key={o.slug}
              className="mt-5 flex flex-col justify-between gap-6 rounded-[24px] border border-border-subtle bg-white p-6 shadow-editorial lg:flex-row lg:items-center lg:px-8"
            >
              <div className="space-y-2">
                <span className="inline-flex rounded-full bg-[#FEF0E1] px-3 py-1 text-[10px] font-bold tracking-wider uppercase text-[#C46214]">
                  ● DEPOK · PARKIR GRATIS &amp; BIRTHDAY CAKE
                </span>
                <h2 className="font-serif text-2xl font-semibold text-brand-navy">
                  {o.name}
                </h2>
                <p className="text-sm text-ink-secondary">{o.address}</p>
                <p className="text-xs font-semibold text-brand-navy">
                  Jam Buka: {o.hours} · WA:{" "}
                  <span className="text-wa">{o.whatsapp}</span> · {o.note}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  href={`/outlet/${o.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-white px-5 py-2.5 text-xs font-semibold text-brand-navy hover:bg-cream"
                >
                  Detail Outlet
                  <ArrowRight className="size-3.5" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    o.waNumber,
                    `Halo ${o.name}, saya ingin bertanya menu hari ini.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-wa px-5 py-2.5 text-xs font-semibold text-white hover:bg-wa/90"
                >
                  <MessageCircle className="size-3.5" />
                  Chat WA Outlet
                </a>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Delivery App Note */}
      <div className="mx-auto max-w-[1360px] px-4 pt-6 sm:px-6 lg:px-10">
        <div className="flex items-start gap-3 rounded-2xl bg-gold-soft px-5 py-4 text-xs leading-relaxed text-brand-navy sm:items-center">
          <Clock className="mt-0.5 size-4 shrink-0 text-gold sm:mt-0" />
          <p>
            <strong>Catatan Pesan-Antar Aplikasi:</strong> Untuk pemesanan via
            GrabFood / GoFood, jam operasional beberapa cabang menyesuaikan jadwal
            aktif merchant sekitar pukul <strong>07.00 – 20.00 WIB</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
