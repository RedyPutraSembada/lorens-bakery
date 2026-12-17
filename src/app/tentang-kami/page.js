import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, MapPin } from "lucide-react";
import { OUTLETS } from "@/data/outlets";
import { OutletCard } from "@/components/OutletCard";

export const metadata = {
  title: "Tentang Kami — PT Lorens Group Indonesia (Lorensbakery & Lorens Coffee)",
  description:
    "Profil resmi PT Lorens Group Indonesia — jaringan toko roti, kue, pastry, dan Lorens Coffee dengan 12 outlet di Tangerang Selatan, Depok, dan Bogor.",
};

const METRICS = [
  { val: "12 Gerai", desc: "Tersebar di Tangerang Selatan, Depok & Bogor" },
  { val: "50 – 250+", desc: "Tim Baker, Barista & Karyawan Berdedikasi" },
  { val: "06.00 – 22.00", desc: "Jam Operasional Harian di Mayoritas Cabang" },
  { val: "Rp 8.500+", desc: "Harga Bakery Terjangkau untuk Semua Kalangan" },
];

const PRODUCT_LINES = [
  {
    tag: "01 · ROTI & PASTRY",
    title: "Roti Harian & Pastry Lembut",
    desc: "Roti manis aneka isi, salted bread, roti tawar / whole bread / pan bread, donat, hingga soes pastry segar setiap pagi.",
    priceTag: "Kisaran Rp 8.500 – Rp 45.500",
    image: "/images/product-raisin-coffee.jpg",
  },
  {
    tag: "02 · KUE & PELENGKAP",
    title: "Cake, Tart, Puding & Selai",
    desc: "Slice cake, roll cake, brownie lembut, birthday & custom tart, puding / silky pudding, serta selai spesial pilihan.",
    priceTag: "Tersedia Satuan, Box & Pre-Order",
    image: "/images/product-caramel-cake.jpg",
  },
  {
    tag: "03 · LORENS COFFEE",
    title: "Minuman & Kedai Kopi",
    desc: "Aneka kopi racikan barista, minuman non-kopi, mocktail segar, dan pengalaman bersantai di Lorens Coffee (area Villa Dago, Pamulang).",
    priceTag: "Dine-In · Takeaway · Delivery",
    image: "/images/boutique-interior.jpg",
  },
];

export default function TentangKamiPage() {
  const bogorOutlets = OUTLETS.filter((o) => o.region === "bogor");

  return (
    <div className="pb-16">
      {/* 1. EDITORIAL SPLIT HERO */}
      <section className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <span className="inline-flex rounded-full bg-gold-soft px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-gold">
              TENTANG KAMI · PT LORENS GROUP INDONESIA
            </span>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-[1.12] text-brand-navy sm:text-5xl">
              Roti Fresh Harian &amp; Kopi Hangat untuk Keluarga Jabodetabek.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              <strong>Lorensbakery</strong> — di bawah naungan{" "}
              <strong>PT Lorens Group Indonesia</strong> — adalah jaringan toko roti,
              kue, pastry, dan kedai kopi (<strong>Lorens Coffee</strong>) yang
              berfokus pada produksi harian produk bakery berkualitas dengan harga
              terjangkau di wilayah <strong>Tangerang Selatan, Depok, dan Bogor</strong>.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-semibold text-brand-navy">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-white px-3.5 py-2">
                <Clock className="size-3.5 text-gold" /> Buka 06.00 – 22.00 WIB
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-white px-3.5 py-2">
                <MapPin className="size-3.5 text-gold" /> Tangsel · Depok · Bogor
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-white px-3.5 py-2">
                <Check className="size-3.5 text-gold" /> Produksi Fresh Harian
              </span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/outlet"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-brand-navy"
              >
                <MapPin className="size-4" />
                Lihat 12 Lokasi Cabang
              </Link>
              <Link
                href="/katalog"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-white px-6 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-oat"
              >
                Jelajahi Katalog
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[28px] shadow-floating">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/boutique-interior.jpg"
                alt="Interior Gerai Lorensbakery"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-navy/95 px-5 py-4 text-cream backdrop-blur-sm">
              <div>
                <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-gold">
                  ENTITAS RESMI
                </p>
                <p className="text-sm font-bold">PT Lorens Group Indonesia</p>
              </div>
              <div className="sm:text-right">
                <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-gold">
                  BRAND &amp; KONSEP
                </p>
                <p className="text-xs font-medium text-cream/90">
                  Lorensbakery · Lorens Coffee
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. METRICS STRIP */}
      <section className="mx-auto max-w-[1360px] px-4 pb-12 sm:px-6 lg:px-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div
              key={m.val}
              className="rounded-[20px] border border-border-subtle bg-white p-6 shadow-editorial"
            >
              <p className="font-serif text-3xl font-bold text-gold">{m.val}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. COMPANY PROFILE TABLE & PHILOSOPHY */}
      <section className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          {/* Left: Company Identity */}
          <div className="rounded-[26px] border border-border-subtle bg-white p-6 shadow-editorial sm:p-9">
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
              PROFIL &amp; DETAIL PERUSAHAAN
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
              Identitas PT Lorens Group Indonesia
            </h2>

            <dl className="mt-6 divide-y divide-border-subtle text-sm">
              {[
                [
                  "Nama Entitas",
                  "PT Lorens Group Indonesia (brand Lorensbakery / Lorens Coffee)",
                ],
                [
                  "Bidang Usaha",
                  "Food & Beverage — Produksi dan penjualan roti, kue, pastry, minuman, dan kedai kopi",
                ],
                [
                  "Skala & Jaringan",
                  "50–250 karyawan dengan 12 gerai resmi di Tangerang Selatan (Pamulang, Ciputat, Serua), Depok (Bojongsari), dan Bogor (Ciomas & Bogor Barat)",
                ],
                [
                  "Kantor Pusat",
                  "Ruko Serpong Green Park, Jl. Palapa No.18 Blok R, Serua, Kec. Ciputat, Tangerang Selatan 15414",
                ],
                [
                  "Jam Operasional",
                  "Sebagian besar gerai buka setiap hari pukul 06.00 – 22.00 WIB (Benda Timur 05.30 – 23.00 WIB)",
                ],
                [
                  "Kanal Resmi",
                  "lorensbakery.com · Instagram @lorens_bakery · GoFood & GrabFood",
                ],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[160px_1fr] sm:gap-4">
                  <dt className="font-bold text-brand-navy">{k}</dt>
                  <dd className="leading-relaxed text-ink-secondary">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: Philosophy Navy Card */}
          <div className="flex flex-col justify-between rounded-[26px] bg-navy p-6 text-cream shadow-floating sm:p-9">
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
                KOMITMEN &amp; NILAI KAMI
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold leading-snug text-cream sm:text-3xl">
                Kualitas Bakery Hangat, Dekat &amp; Terjangkau
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">
                Setiap gerai Lorensbakery dirancang sebagai destinasi harian keluarga —
                menghadirkan aroma roti baru keluar oven sejak pagi hari dengan pilihan
                menu lengkap untuk sarapan, bekal, hingga momen perayaan.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  [
                    "Produksi Segar Setiap Hari",
                    "Roti manis, salted bread, roti tawar, donat & soes dipanggang harian tanpa kompromi kesegaran.",
                  ],
                  [
                    "Harga Jujur & Bersahabat",
                    "Varian roti & jajanan mulai Rp 8.500 – Rp 45.500 dengan tambahan diskon member 5% – 10%.",
                  ],
                  [
                    "Konsep Bakery & Lorens Coffee",
                    "Hadir pula konsep kedai kopi modern di Villa Dago Pamulang dengan kopi, non-kopi, mocktail & rice bowl.",
                  ],
                ].map(([t, d]) => (
                  <div key={t} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-gold/25 text-gold">
                      <Check className="size-3.5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-cream">{t}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-cream/75">{d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THREE PRODUCT LINES */}
      <section className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-10">
        <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
          PRODUK &amp; KISARAN HARGA
        </p>
        <h2 className="mt-1.5 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
          Tiga Lini Sajian Utama Lorensbakery
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PRODUCT_LINES.map((line) => (
            <article
              key={line.tag}
              className="flex flex-col overflow-hidden rounded-[22px] border border-border-subtle bg-white p-3.5 shadow-editorial"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-oat">
                <Image
                  src={line.image}
                  alt={line.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
                <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-gold">
                  {line.tag}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-brand-navy">
                  {line.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {line.desc}
                </p>
                <span className="mt-auto inline-flex w-fit rounded-full bg-cream px-3.5 py-1.5 pt-1.5 mt-4 text-xs font-semibold text-brand-navy">
                  {line.priceTag}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. BOGOR BRANCHES & FULL NETWORK BANNER */}
      <section className="bg-oat py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
                JARINGAN GERAI · TANGSEL · DEPOK · BOGOR
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                Cabang Area Bogor &amp; Cakupan Wilayah
              </h2>
            </div>
            <Link
              href="/outlet"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold text-cream hover:bg-brand-navy"
            >
              Lihat Semua 12 Outlet
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {bogorOutlets.map((o) => (
              <OutletCard key={o.slug} outlet={o} />
            ))}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 rounded-[20px] border border-border-subtle bg-white p-6 shadow-editorial md:flex-row md:items-center">
            <div>
              <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-gold">
                CAKUPAN WILAYAH LAINNYA
              </p>
              <p className="mt-1 text-base font-bold text-brand-navy">
                Tangerang Selatan (8 Outlet: Pamulang, Ciputat, Serua &amp; Lorens Coffee Villa Dago) · Depok (Pondok Petir)
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                Total 12 gerai aktif melayani pembelian takeaway, Pick Up, Delivery, hingga pesanan hampers korporat.
              </p>
            </div>
            <Link
              href="/outlet"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold text-cream hover:bg-brand-navy"
            >
              <MapPin className="size-3.5" />
              Cari Cabang Terdekat
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
