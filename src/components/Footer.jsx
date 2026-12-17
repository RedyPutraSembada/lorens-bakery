import Link from "next/link";
import { BrandWordmark } from "@/components/BrandWordmark";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy-deep text-cream">
      <div className="mx-auto max-w-[1360px] px-4 pt-16 pb-10 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandWordmark dark />
            <p className="max-w-xs text-sm leading-relaxed text-cream/75">
              PT Lorens Group Indonesia — Jaringan toko roti, kue, pastry, dan
              Lorens Coffee yang berfokus pada produksi segar harian dengan harga
              terjangkau di Tangerang Selatan, Depok, dan Bogor.
            </p>
            <p className="text-xs font-medium text-gold">
              12 Outlet Resmi · Buka Setiap Hari 06.00 – 22.00 WIB
            </p>
          </div>

          {/* Menu Populer */}
          <div className="space-y-3">
            <h4 className="font-sans text-sm font-bold tracking-wide text-cream">
              Menu Populer
            </h4>
            <ul className="space-y-2.5 text-sm text-cream/70">
              <li>
                <Link href="/katalog?kategori=roti-harian" className="hover:text-gold transition-colors">
                  Roti Harian &amp; Salted Bread
                </Link>
              </li>
              <li>
                <Link href="/produk/whole-choco-brioche" className="hover:text-gold transition-colors">
                  Whole Choco Signature
                </Link>
              </li>
              <li>
                <Link href="/produk/birthday-cake-caramel-24cm" className="hover:text-gold transition-colors">
                  Birthday &amp; Custom Cake
                </Link>
              </li>
              <li>
                <Link href="/katalog?kategori=hampers" className="hover:text-gold transition-colors">
                  Hampers Hari Raya &amp; Gift Box
                </Link>
              </li>
              <li>
                <Link href="/outlet/villa-dago-pamulang" className="hover:text-gold transition-colors">
                  Lorens Coffee (Villa Dago)
                </Link>
              </li>
            </ul>
          </div>

          {/* Wilayah Cabang */}
          <div className="space-y-3">
            <h4 className="font-sans text-sm font-bold tracking-wide text-cream">
              Wilayah 12 Cabang
            </h4>
            <ul className="space-y-2.5 text-sm text-cream/70">
              <li>
                <Link href="/outlet?wilayah=bogor" className="hover:text-gold transition-colors">
                  Bogor (3 Outlet: Pasir Kuda, Parakan Ciapus, Villa Ciomas)
                </Link>
              </li>
              <li>
                <Link href="/outlet?wilayah=tangsel" className="hover:text-gold transition-colors">
                  Tangerang Selatan (8 Outlet: Pamulang, Ciputat, Serua)
                </Link>
              </li>
              <li>
                <Link href="/outlet?wilayah=depok" className="hover:text-gold transition-colors">
                  Depok (1 Outlet: Pondok Petir, Bojongsari)
                </Link>
              </li>
              <li>
                <Link href="/outlet/palapa-raya" className="hover:text-gold transition-colors">
                  Kantor Pusat: Ruko Serpong Green Park, Ciputat
                </Link>
              </li>
            </ul>
          </div>

          {/* Layanan & Kanal Resmi */}
          <div className="space-y-3">
            <h4 className="font-sans text-sm font-bold tracking-wide text-cream">
              Kanal &amp; Layanan Resmi
            </h4>
            <ul className="space-y-2.5 text-sm text-cream/70">
              <li>
                <a
                  href="https://www.instagram.com/lorens_bakery/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  Instagram: @lorens_bakery
                </a>
              </li>
              <li>
                <Link href="/keranjang" className="hover:text-gold transition-colors">
                  Keranjang &amp; Checkout WhatsApp
                </Link>
              </li>
              <li>
                <Link href="/tentang-kami" className="hover:text-gold transition-colors">
                  Profil PT Lorens Group Indonesia
                </Link>
              </li>
              <li className="text-xs text-cream/60">
                Pesan-antar GrabFood / GoFood: ±07.00 – 20.00 WIB
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row">
          <p>© 2026 PT Lorens Group Indonesia — Lorensbakery &amp; Lorens Coffee.</p>
          <p className="font-medium text-gold">
            lorensbakery.com · Katalog &amp; Pemesanan WhatsApp Terintegrasi
          </p>
        </div>
      </div>
    </footer>
  );
}
