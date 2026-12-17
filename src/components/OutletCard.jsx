"use client";

import Link from "next/link";
import { ArrowRight, Clock, MessageCircle, Phone } from "lucide-react";
import { REGION_META } from "@/data/outlets";
import { buildWhatsAppUrl } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

export function OutletCard({ outlet, compactRegion = false }) {
  const region = REGION_META[outlet.region];
  const waHref = buildWhatsAppUrl(
    outlet.waNumber,
    `Halo ${outlet.name}, saya ingin bertanya mengenai ketersediaan roti/kue hari ini.`
  );

  return (
    <article
      className={cn(
        "flex flex-col rounded-[22px] border bg-white p-5 transition-all duration-300 shadow-editorial hover:-translate-y-0.5 hover:shadow-floating",
        outlet.featured ? "border-gold/80" : "border-border-subtle"
      )}
    >
      {/* Top Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase",
            region.pillBg,
            region.pillText
          )}
        >
          <span className={cn("size-1.5 rounded-full", region.dotColor)} />
          {compactRegion ? region.shortLabel : region.label}
        </span>

        {outlet.badge && (
          <span className="rounded-full bg-navy px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase text-gold">
            {outlet.badge}
          </span>
        )}
      </div>

      {/* Name & Address */}
      <Link href={`/outlet/${outlet.slug}`} className="mt-3">
        <h3 className="font-sans text-base font-bold text-brand-navy transition-colors hover:text-gold">
          {outlet.name}
        </h3>
      </Link>
      <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
        {outlet.address}
      </p>

      {/* Hours & WA */}
      <div className="mt-3 space-y-1.5 text-xs">
        <p className="flex items-center gap-2 font-medium text-brand-navy">
          <Clock className="size-3.5 shrink-0 text-gold" />
          <span>{outlet.hours}</span>
        </p>
        <p className="flex items-center gap-2 font-semibold text-wa">
          <Phone className="size-3.5 shrink-0" />
          <span>{outlet.whatsapp}</span>
        </p>
      </div>

      {/* Note Box */}
      <div className="mt-3 rounded-xl bg-cream px-3 py-2 text-xs leading-relaxed text-ink-secondary">
        {outlet.note}
      </div>

      {/* Actions */}
      <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
        <Link
          href={`/outlet/${outlet.slug}`}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border-strong bg-white px-3 py-2 text-xs font-semibold text-brand-navy transition-colors hover:bg-cream"
        >
          Detail Outlet
          <ArrowRight className="size-3.5" />
        </Link>
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-wa px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-wa/90"
        >
          <MessageCircle className="size-3.5" />
          Chat WA
        </a>
      </div>
    </article>
  );
}
