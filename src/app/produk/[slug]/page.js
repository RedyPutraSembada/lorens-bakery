import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Produk Tidak Ditemukan — Lorensbakery" };
  }
  return {
    title: `${product.name} — Lorensbakery Bread and Cake`,
    description: product.shortDesc,
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug).slice(
    0,
    4
  );

  return (
    <ProductDetailClient product={product} relatedProducts={relatedProducts} />
  );
}
