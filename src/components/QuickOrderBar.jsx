"use client";

import Link from "next/link";
import { MapPin, MessageCircle, Star, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function QuickOrderBar() {
  const { selectedOutlet } = useStore();

  return (
    <div className="mt-5 grid gap-4 rounded-[22px] border border-border-subtle bg-white p-5 shadow-editorial sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-center lg:gap-6 lg:px-7">
      <Link href="/outlet" className="group flex items-center gap-3.5">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-gold">
          <MapPin className="size-5" />
        </div>
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-ink-muted">
            OUTLET TUJUAN AKTIF
          </p>
          <p className="truncate text-sm font-bold text-brand-navy group-hover:text-gold transition-colors">
            {selectedOutlet.shortName} · {selectedOutlet.hours}
          </p>
        </div>
      </Link>

      <div className="flex items-center gap-3.5">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-gold">
          <Truck className="size-5" />
        </div>
        <div>
          <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-ink-muted">
            METODE PENGIRIMAN
          </p>
          <p className="text-sm font-bold text-brand-navy">
            Pick Up di Outlet atau Delivery
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3.5">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-gold">
          <Star className="size-5" />
        </div>
        <div>
          <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-ink-muted">
            KEUNTUNGAN MEMBER
          </p>
          <p className="text-sm font-bold text-brand-navy">
            Diskon Tambahan 5% – 10%
          </p>
        </div>
      </div>

      <Link
        href="/keranjang"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-wa px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-wa/90"
      >
        <MessageCircle className="size-4" />
        Mulai Pesan WA
      </Link>
    </div>
  );
}
