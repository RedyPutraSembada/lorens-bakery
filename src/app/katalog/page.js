import { Suspense } from "react";
import { CatalogClient } from "@/components/CatalogClient";

export const metadata = {
  title: "Katalog Produk — Lorensbakery Bread and Cake",
  description:
    "Katalog lengkap roti harian, signature whole choco, kue tart custom, hampers hari raya, dan paket acara Lorensbakery.",
};

export default function KatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1360px] px-4 py-16 text-sm text-ink-secondary sm:px-6 lg:px-10">
          Memuat katalog Lorensbakery...
        </div>
      }
    >
      <CatalogClient />
    </Suspense>
  );
}
