"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { Photo } from "@/components/photo";
import { ProductGrid } from "@/components/product-card";
import { useCatalog } from "@/lib/catalog";
import { btnGold, departmentLabel } from "@/lib/format";

export function CategoryView() {
  const params = useParams<{ slug: string }>();
  const { publishedCategories, publishedProducts } = useCatalog();
  const category = publishedCategories.find((item) => item.slug === params.slug);

  useEffect(() => {
    if (category) document.title = `${category.name} | Deepak Enterprises`;
  }, [category]);

  if (!category) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-24">
        <h1 className="text-5xl">This category is not on the site.</h1>
        <Link href="/products" className={`${btnGold} mt-8`}>
          Back to the catalogue
        </Link>
      </div>
    );
  }
  const products = publishedProducts.filter((product) => product.categoryId === category.id);
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-sm text-muted">
        <Link href="/products" className="hover:text-ink">
          Catalogue
        </Link>
        <span className="px-2">/</span>
        <Link href={`/products?department=${category.department}`} className="hover:text-ink">
          {departmentLabel(category.department)}
        </Link>
      </p>
      <div className="relative mt-6 min-h-72 overflow-hidden bg-ink shadow-[0_22px_44px_-30px_rgba(26,21,16,0.6)] ring-1 ring-gold/20">
        <Photo src={category.image} alt={category.name} className="absolute inset-0 h-full w-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/20" />
        <div className="relative flex min-h-64 max-w-xl flex-col justify-end p-6 text-paper sm:p-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-soft">{departmentLabel(category.department)}</p>
          <h1 className="mt-2 text-5xl text-paper sm:text-6xl">{category.name}</h1>
          <p className="mt-3 text-sm leading-6 text-paper/80">{category.description}</p>
        </div>
      </div>
      <p className="mt-6 text-sm text-muted">
        {products.length} {products.length === 1 ? "piece" : "pieces"} · Guide prices in INR
      </p>
      <div className="mt-4">
        {products.length ? (
          <ProductGrid products={products} />
        ) : (
          <p className="border border-dashed border-line bg-card px-6 py-16 text-center text-muted">Nothing is published in this category yet.</p>
        )}
      </div>
    </div>
  );
}
