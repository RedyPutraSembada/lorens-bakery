import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, Star } from "lucide-react";
import { PRODUCT_CATEGORIES, PROMOS } from "@/data/products";
import { OUTLETS } from "@/data/outlets";
import { HomeBestSellers } from "@/components/HomeBestSellers";
import { QuickOrderBar } from "@/components/QuickOrderBar";
import { OutletCard } from "@/components/OutletCard";

const ORDER_STEPS = [
  {
    num: "01",
    title: "Pilih Menu & Varian",
    desc: "Telusuri katalog roti, kue tart, atau hampers lalu tambahkan varian ke keranjang belanja.",
  },
  {
    num: "02",
    title: "Tentukan Outlet Tujuan",
    desc: "Pilih salah satu dari 12 cabang Lorensbakery di Bogor, Tangerang Selatan, atau Depok.",
  },
  {
    num: "03",
    title: "Pick Up atau Delivery",
    desc: "Pilih ambil langsung di outlet (Pick Up) atau dikirim langsung ke alamat penerima.",
  },
  {
    num: "04",
    title: "Checkout Otomatis ke WA",
    desc: "Rincian produk, qty, harga, outlet & alamat langsung terisi rapi di WhatsApp outlet.",
  },
];

export default function HomePage() {
  const featuredCategories = PRODUCT_CATEGORIES.filter((c) => c.id !== "semua");
  const featuredOutlets = [
    OUTLETS.find((o) => o.slug === "villa-ciomas"),
    OUTLETS.find((o) => o.slug === "villa-dago-pamulang"),
    OUTLETS.find((o) => o.slug === "pondok-petir"),
  ].filter(Boolean);

  return (
    <div className="pb-16">
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="mx-auto max-w-[1360px] px-4 pt-6 pb-8 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[28px] shadow-floating">
          <div className="relative min-h-[480px] w-full sm:min-h-[540px]">
            <Image
              src="/images/hero-bakery.jpg"
              alt="Sajian roti dan kue fresh Lorensbakery"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            {/* Editorial Deep Navy Gradient Scrim */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F284E]/95 via-[#0F284E]/75 to-[#0F284E]/15" />

            {/* Hero Copy */}
            <div className="relative z-10 flex min-h-[480px] max-w-2xl flex-col justify-center px-6 py-14 sm:min-h-[540px] sm:px-12 lg:px-16">
              <span className="inline-flex w-fit items-center rounded-full border border-[#E8B46E]/55 bg-gold/25 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] uppercase text-cream backdrop-blur-sm">
                FRESH BAKED DAILY · LORENS BAKERY
              </span>

              <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.12] text-cream sm:text-5xl lg:text-[56px]">
                Hangatnya Roti Artisanal &amp; Kue Spesial Setiap Hari.
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-cream/90 sm:text-base">
                Dipanggang segar setiap pagi mulai pukul 06.00 WIB dengan mentega &amp;
                cokelat pilihan. Pilih menu favorit, tentukan outlet terdekat, dan
                checkout praktis langsung via WhatsApp.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/katalog"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-gold/90"
                >
                  Pesan Sekarang
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/produk/birthday-cake-caramel-24cm"
                  className="inline-flex items-center gap-2 rounded-full border border-cream/55 bg-white/15 px-6 py-3 text-sm font-semibold text-cream backdrop-blur-sm transition-all hover:bg-white/25"
                >
                  Pesan Custom Cake
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-cream/85">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="size-3.5 fill-gold text-gold" /> 4.9 Rating Pelanggan
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-gold" /> 100% Halal &amp; Fresh Harian
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-gold" /> 12 Outlet Tangsel · Bogor · Depok
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Quick Order Bar */}
        <QuickOrderBar />
      </section>

      {/* 2. CATEGORY SHOWCASE (5 CARDS) */}
      <section className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
              JELAJAHI KATEGORI
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
              Sajian Hangat untuk Setiap Momen
            </h2>
          </div>
          <Link
            href="/katalog"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border-strong bg-white px-5 py-2.5 text-xs font-semibold text-brand-navy transition-colors hover:bg-oat"
          >
            Semua Katalog
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {featuredCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/katalog?kategori=${cat.id}`}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-border-subtle bg-white p-3 transition-all duration-300 shadow-editorial hover:-translate-y-1 hover:border-gold/60 hover:shadow-floating"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-oat">
                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  sizes="(max-width: 640px) 50vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="px-1 pt-3 pb-1">
                <h3 className="font-sans text-sm font-bold text-brand-navy group-hover:text-gold transition-colors sm:text-base">
                  {cat.label}
                </h3>
                <p className="mt-0.5 text-xs text-ink-secondary">{cat.shortDesc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. SIGNATURE BEST SELLERS (INTERACTIVE PILLS) */}
      <HomeBestSellers />

      {/* 4. PROMO SPESIAL & INSTAGRAM CAMPAIGNS (WARM OAT BAND) */}
      <section id="promo" className="bg-oat py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
                PENAWARAN TERBATAS · @LORENS_BAKERY
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                Promo Spesial &amp; Paket Hemat
              </h2>
            </div>
            <a
              href="https://www.instagram.com/lorens_bakery/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-border-strong bg-white px-5 py-2.5 text-xs font-semibold text-brand-navy transition-colors hover:bg-cream"
            >
              Ikuti @lorens_bakery
              <ArrowRight className="size-3.5" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROMOS.map((promo) => (
              <article
                key={promo.id}
                className="flex flex-col overflow-hidden rounded-[22px] border border-border-subtle bg-white p-3.5 shadow-editorial transition-all hover:-translate-y-0.5 hover:shadow-floating"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-cream">
                  <Image
                    src={promo.image}
                    alt={promo.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3.5 flex flex-1 flex-col px-1">
                  <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-gold">
                    {promo.period}
                  </p>
                  <h3 className="mt-1 font-sans text-base font-bold text-brand-navy">
                    {promo.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {promo.detail}
                  </p>
                  <div className="mt-auto pt-4">
                    <Link
                      href={`/produk/${promo.productSlug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-white px-4 py-2.5 text-xs font-semibold text-brand-navy transition-colors hover:border-brand-navy hover:bg-navy hover:text-cream"
                    >
                      <MessageCircle className="size-3.5" />
                      Lihat &amp; Pesan Promo
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 4-STEP ORDERING FLOW GUIDE */}
      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="rounded-[28px] border border-border-subtle bg-white p-6 shadow-editorial sm:p-10 lg:p-12">
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
            ALUR PEMESANAN MUDAH &amp; CEPAT
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
            Pesan Roti &amp; Kue dalam 4 Langkah Praktis
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ORDER_STEPS.map((st) => (
              <div
                key={st.num}
                className="flex flex-col rounded-[20px] bg-cream p-5"
              >
                <span className="inline-flex w-fit rounded-full bg-navy px-3 py-1 text-[11px] font-bold tracking-wider text-gold">
                  {st.num}
                </span>
                <h3 className="mt-3.5 font-sans text-base font-bold text-brand-navy">
                  {st.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BRAND STORY & BOUTIQUE CRAFT */}
      <section className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] shadow-floating">
            <Image
              src="/images/boutique-interior.jpg"
              alt="Suasana gerai Lorensbakery dan Lorens Coffee"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
              TENTANG LORENSBAKERY · PT LORENS GROUP INDONESIA
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-brand-navy sm:text-4xl">
              Kelezatan Roti Lembut dengan Kualitas Patisserie Modern
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Di bawah naungan PT Lorens Group Indonesia, Lorensbakery &amp; Lorens
              Coffee hadir di belasan gerai Tangerang Selatan, Depok, dan Bogor —
              menghadirkan produksi harian roti manis, salted bread, kue tart, dan
              kopi hangat dengan harga ramah keluarga sejak pukul 06.00 WIB.
            </p>

            <div className="mt-7 grid grid-cols-3 gap-4 border-y border-border-subtle py-5">
              <div>
                <p className="font-serif text-2xl font-bold text-gold sm:text-3xl">12</p>
                <p className="mt-0.5 text-xs text-ink-secondary">Outlet Resmi</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-gold sm:text-3xl">50+</p>
                <p className="mt-0.5 text-xs text-ink-secondary">Varian Roti &amp; Cake</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-gold sm:text-3xl">5–10%</p>
                <p className="mt-0.5 text-xs text-ink-secondary">Diskon Member</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/tentang-kami"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-brand-navy"
              >
                Kenali Cerita Kami
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/outlet"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-white px-6 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-oat"
              >
                Lihat 12 Outlet
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FEATURED OUTLETS PREVIEW (WARM OAT BAND) */}
      <section className="mt-10 bg-oat py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
                KUNJUNGI 12 GERAI RESMI KAMI
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                Lokasi Outlet &amp; Jam Operasional
              </h2>
            </div>
            <Link
              href="/outlet"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold text-cream transition-colors hover:bg-brand-navy"
            >
              Lihat Semua 12 Outlet
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredOutlets.map((outlet) => (
              <OutletCard key={outlet.slug} outlet={outlet} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. MEMBER PRIVILEGE CTA BANNER */}
      <section className="mx-auto max-w-[1360px] px-4 pt-16 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[28px] bg-navy px-7 py-10 text-cream shadow-floating sm:px-12 sm:py-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-gold">
              LORENS MEMBER PRIVILEGE
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-cream sm:text-4xl">
              Gabung Member &amp; Nikmati Diskon Ekstra 5% – 10%
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/80 sm:text-base">
              Berlaku di seluruh 12 store Lorensbakery (Bogor, Tangerang Selatan &amp;
              Depok) untuk roti harian, kue ulang tahun, hingga pemesanan hampers korporat.
            </p>
          </div>
          <a
            href="https://wa.me/6282123048234?text=Halo%20Lorensbakery%2C%20saya%20ingin%20daftar%20Member%20Card%20Lorensbakery."
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-gold/90"
          >
            <MessageCircle className="size-4" />
            Daftar Member via WA
          </a>
        </div>
      </section>
    </div>
  );
}
