import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  COMPANION_SLUGS,
  getProductBySlug,
  PRODUCTS,
} from "@/lib/catalog";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return {
      title: "Relic Not Found — Maison De Charme",
    };
  }
  return {
    title: `${product.name} — Maison De Charme`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const companions = COMPANION_SLUGS.filter((s) => s !== product.slug)
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (companions.length < 4) {
    const fallback = PRODUCTS.filter(
      (p) =>
        p.slug !== product.slug && !companions.some((c) => c.slug === p.slug)
    ).slice(0, 4 - companions.length);
    companions.push(...fallback);
  }

  return <ProductDetailClient product={product} companions={companions} />;
}
