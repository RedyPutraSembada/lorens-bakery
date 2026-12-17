import { notFound } from "next/navigation";
import { OUTLETS, getOutletBySlug } from "@/data/outlets";
import { OutletDetailClient } from "@/components/OutletDetailClient";

export function generateStaticParams() {
  return OUTLETS.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const outlet = getOutletBySlug(slug);
  if (!outlet) {
    return { title: "Outlet Tidak Ditemukan — Lorensbakery" };
  }
  return {
    title: `${outlet.name} — Alamat, Jam Buka & WhatsApp | Lorensbakery`,
    description: `${outlet.name} berlokasi di ${outlet.address}. Jam buka ${outlet.hours}. ${outlet.note}.`,
  };
}

export default async function OutletDetailPage({ params }) {
  const { slug } = await params;
  const outlet = getOutletBySlug(slug);
  if (!outlet) notFound();

  const sameRegion = OUTLETS.filter(
    (o) => o.region === outlet.region && o.slug !== outlet.slug
  );
  const others = OUTLETS.filter(
    (o) => o.region !== outlet.region && o.slug !== outlet.slug
  );
  const nearbyOutlets = [...sameRegion, ...others].slice(0, 3);

  return <OutletDetailClient outlet={outlet} nearbyOutlets={nearbyOutlets} />;
}
