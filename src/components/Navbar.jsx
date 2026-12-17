"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  MapPin,
  ShoppingBag,
  Menu,
  ChevronDown,
  Clock,
  Check,
  Search,
  Coffee,
} from "lucide-react";
import { BrandWordmark } from "@/components/BrandWordmark";
import { useStore } from "@/context/StoreContext";
import { OUTLETS, REGION_META } from "@/data/outlets";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/katalog", label: "Katalog" },
  { href: "/#promo", label: "Promo" },
  { href: "/katalog?kategori=hampers", label: "Hampers" },
  { href: "/outlet", label: "Outlet" },
  { href: "/tentang-kami", label: "Tentang Kami" },
];

export function Navbar() {
  const pathname = usePathname();
  const { selectedOutlet, setSelectedOutletSlug, totalItems } = useStore();
  const [outletDialogOpen, setOutletDialogOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [outletQuery, setOutletQuery] = useState("");

  const filteredOutlets = OUTLETS.filter((o) => {
    if (!outletQuery.trim()) return true;
    const q = outletQuery.toLowerCase();
    return (
      o.name.toLowerCase().includes(q) ||
      o.address.toLowerCase().includes(q) ||
      o.area.toLowerCase().includes(q) ||
      REGION_META[o.region].label.toLowerCase().includes(q)
    );
  });

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#") || href.includes("?")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Announcement Bar */}
      <div className="bg-navy text-cream">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-10">
          <p className="truncate font-medium">
            Fresh dari Oven Mulai 06.00 WIB · Diskon Member Extra 5% – 10% di 12 Store
          </p>
          <div className="hidden items-center gap-3 text-gold sm:flex">
            <a
              href="https://www.instagram.com/lorens_bakery/"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              @lorens_bakery
            </a>
            <span className="text-cream/40">·</span>
            <span>Pick Up &amp; Delivery Online</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <div className="border-b border-border-subtle bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Mobile Hamburger + Logo */}
          <div className="flex items-center gap-3">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden text-brand-navy"
                  aria-label="Buka menu navigasi"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[310px] bg-cream border-border-subtle p-6">
                <SheetHeader className="items-start border-b border-border-subtle pb-4">
                  <SheetTitle className="sr-only">Menu Lorensbakery</SheetTitle>
                  <BrandWordmark compact />
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-2">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                        isActive(item.href)
                          ? "bg-navy text-cream"
                          : "text-brand-navy hover:bg-oat"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-6 rounded-2xl border border-border-subtle bg-white p-4">
                  <p className="text-[11px] font-bold tracking-wider uppercase text-gold">
                    Outlet Aktif
                  </p>
                  <p className="mt-1 text-sm font-bold text-brand-navy">
                    {selectedOutlet.name}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-secondary">
                    {selectedOutlet.hours}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setOutletDialogOpen(true);
                    }}
                    className="mt-3 w-full rounded-full border-border-strong text-brand-navy"
                  >
                    Ganti Outlet ({OUTLETS.length} Cabang)
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            <Link href="/" className="shrink-0">
              <BrandWordmark compact={false} />
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi utama">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1 text-sm transition-colors",
                    active
                      ? "font-semibold text-brand-navy"
                      : "font-medium text-ink-secondary hover:text-brand-navy"
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="absolute right-0 -bottom-1 left-0 mx-auto h-0.5 w-6 rounded-full bg-gold" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities: Outlet Selector + Cart */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Dialog open={outletDialogOpen} onOpenChange={setOutletDialogOpen}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="hidden items-center gap-2 rounded-full border border-border-subtle bg-cream px-3.5 py-2 text-xs font-semibold text-brand-navy transition-colors hover:border-gold sm:inline-flex"
                >
                  <MapPin className="size-3.5 text-gold" />
                  <span className="max-w-[140px] truncate">{selectedOutlet.shortName}</span>
                  <ChevronDown className="size-3.5 text-ink-muted" />
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl rounded-3xl border-border-subtle bg-cream p-6">
                <DialogHeader>
                  <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-gold">
                    12 OUTLET RESMI LORENSBAKERY
                  </p>
                  <DialogTitle className="font-serif text-2xl text-brand-navy">
                    Pilih Outlet Tujuan Belanja
                  </DialogTitle>
                  <DialogDescription className="text-ink-secondary">
                    Pesanan WhatsApp Anda akan otomatis diarahkan ke nomor admin outlet pilihan ini.
                  </DialogDescription>
                </DialogHeader>

                <div className="relative mt-2">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-muted" />
                  <Input
                    value={outletQuery}
                    onChange={(e) => setOutletQuery(e.target.value)}
                    placeholder="Cari Bogor, Ciomas, Pamulang, Ciputat, Depok..."
                    className="rounded-full border-border-subtle bg-white pl-10 text-sm"
                  />
                </div>

                <div className="mt-2 grid max-h-[380px] gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
                  {filteredOutlets.map((o) => {
                    const region = REGION_META[o.region];
                    const selected = o.slug === selectedOutlet.slug;
                    return (
                      <button
                        key={o.slug}
                        type="button"
                        onClick={() => {
                          setSelectedOutletSlug(o.slug);
                          setOutletDialogOpen(false);
                        }}
                        className={cn(
                          "flex flex-col items-start gap-1.5 rounded-2xl border p-3.5 text-left transition-all",
                          selected
                            ? "border-gold bg-navy text-cream shadow-editorial"
                            : "border-border-subtle bg-white text-ink hover:border-brand-navy/40"
                        )}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span
                            className={cn(
                              "rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase",
                              selected
                                ? "bg-gold/25 text-gold"
                                : `${region.pillBg} ${region.pillText}`
                            )}
                          >
                            ● {region.shortLabel}
                          </span>
                          {selected ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gold">
                              <Check className="size-3.5" /> Dipilih
                            </span>
                          ) : o.hasCoffee ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-gold">
                              <Coffee className="size-3" /> Coffee
                            </span>
                          ) : null}
                        </div>
                        <p className="text-sm font-bold">{o.name}</p>
                        <p
                          className={cn(
                            "line-clamp-2 text-xs leading-relaxed",
                            selected ? "text-cream/80" : "text-ink-secondary"
                          )}
                        >
                          {o.address}
                        </p>
                        <p
                          className={cn(
                            "mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-medium",
                            selected ? "text-gold" : "text-ink-muted"
                          )}
                        >
                          <Clock className="size-3" /> {o.hours}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </DialogContent>
            </Dialog>

            <Link
              href="/keranjang"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-xs font-semibold text-cream transition-all hover:bg-brand-navy sm:text-sm"
            >
              <ShoppingBag className="size-4" />
              <span className="hidden sm:inline">Keranjang</span>
              <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-gold px-1.5 py-0.5 text-[11px] font-bold text-white">
                {totalItems}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
