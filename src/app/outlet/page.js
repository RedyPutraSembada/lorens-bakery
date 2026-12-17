import { Suspense } from "react";
import { OutletListClient } from "@/components/OutletListClient";

export const metadata = {
  title: "Daftar 12 Outlet Resmi — Lorensbakery (Bogor, Tangsel & Depok)",
  description:
    "Temukan alamat lengkap, jam buka, dan nomor WhatsApp 12 outlet resmi Lorensbakery di Bogor, Tangerang Selatan, dan Depok.",
};

export default function OutletListPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1360px] px-4 py-16 text-sm text-ink-secondary sm:px-6 lg:px-10">
          Memuat daftar 12 outlet resmi Lorensbakery...
        </div>
      }
    >
      <OutletListClient />
    </Suspense>
  );
}
