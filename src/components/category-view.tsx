"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ProductGrid } from "@/components/product-card";
import { useCatalog } from "@/lib/catalog";
import { btnGold, departmentLabel } from "@/lib/format";

export function CategoryView() {
  const params = useParams<{ slug: string }>();
  const { publishedCategories, publishedProducts } = useCatalog();
  const category = publishedCategories.find((item) => item.slug === params.slug);
  if (!category) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-24">
        <h1 className="text-5xl">This category is not on the site.</h1>
        <Link href="/products" className={`${btnGold} mt-8`}>
          Browse products
        </Link>
      </div>
    );
  }
  const products = publishedProducts.filter((product) => product.categoryId === category.id);
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-sm text-muted">
        <Link href="/products" className="hover:text-ink">
          Products
        </Link>
        <span className="px-2">/</span>
        {departmentLabel(category.department)}
      </p>
      <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-gold-deep">{departmentLabel(category.department)}</p>
      <h1 className="mt-3 text-5xl sm:text-6xl">{category.name}</h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">{category.description}</p>
      <div className="mt-8">
        {products.length ? (
          <ProductGrid products={products} />
        ) : (
          <p className="border border-dashed border-line bg-card px-6 py-16 text-center text-muted">Nothing is published in this category yet.</p>
        )}
      </div>
    </div>
  );
}
