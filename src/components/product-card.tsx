"use client";

import Link from "next/link";
import { Photo } from "@/components/photo";
import { useCatalog } from "@/lib/catalog";
import { departmentLabel, priceLabel } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const { categories } = useCatalog();
  const category = categories.find((item) => item.id === product.categoryId);
  return (
    <Link href={`/products/${product.slug}`} className="group flex flex-col border border-line bg-card">
      <div className="relative aspect-[4/5] overflow-hidden bg-gold-soft">
        <Photo
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition duration-700 motion-safe:group-hover:scale-[1.03]"
        />
        {!product.inStock ? (
          <span className="absolute left-3 top-3 bg-paper/95 px-2 py-1 text-[11px] uppercase tracking-[0.14em] text-ink">
            Check availability
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">
          {category ? `${departmentLabel(category.department)} · ${category.name}` : "Catalog"}
        </p>
        <h3 className="mt-2 text-3xl leading-none text-ink">{product.name}</h3>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">{product.summary}</p>
        <p className="mt-auto pt-4 text-sm text-ink">{priceLabel(product.price, product.priceNote)}</p>
      </div>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
