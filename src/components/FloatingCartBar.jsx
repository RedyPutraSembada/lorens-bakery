"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatRupiah } from "@/lib/utils";

export function FloatingCartBar() {
  const pathname = usePathname();
  const { cart, totalItems, subtotal, selectedOutlet } = useStore();

  if (pathname === "/keranjang" || totalItems === 0) return null;

  const summaryNames = cart
    .slice(0, 3)
    .map((item) => `${item.name} (${item.qty})`)
    .join(", ");

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 px-4">
      <div className="pointer-events-auto mx-auto flex max-w-[1180px] items-center justify-between gap-4 rounded-2xl bg-navy px-4 py-3 text-cream shadow-floating sm:px-6 sm:py-3.5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gold text-white">
            <ShoppingBag className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-gold">
              {totalItems} Item Terpilih · {selectedOutlet.shortName}
            </p>
            <p className="truncate text-xs text-cream/85 sm:text-sm">
              {summaryNames}
              {cart.length > 3 ? ` +${cart.length - 3} lainnya` : ""}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-4">
          <div className="hidden text-right sm:block">
            <p className="text-[10px] font-bold tracking-wider uppercase text-cream/65">
              Estimasi Subtotal
            </p>
            <p className="text-lg font-bold text-cream">{formatRupiah(subtotal)}</p>
          </div>
          <Link
            href="/keranjang"
            className="inline-flex items-center gap-2 rounded-full bg-wa px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-wa/90 sm:px-5 sm:text-sm"
          >
            <span className="sm:hidden">{formatRupiah(subtotal)}</span>
            <span className="hidden sm:inline">Lanjut ke Keranjang &amp; WA</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
