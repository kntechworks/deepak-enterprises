"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Photo } from "@/components/photo";
import { useCatalog } from "@/lib/catalog";
import { departmentLabel, priceLabel, whatsappHref } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const { categories, settings } = useCatalog();
  const category = categories.find((item) => item.id === product.categoryId);
  const ask = `Hello Deepak Enterprises, is the ${product.name} available, and what is the current price?`;
  return (
    <article className="group flex flex-col border border-line bg-card">
      <Link href={`/products/${product.slug}`} className="flex flex-1 flex-col">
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
        <div className="flex flex-1 flex-col p-4 pb-2">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">
            {category ? `${departmentLabel(category.department)} · ${category.name}` : "Catalog"}
          </p>
          <h3 className="mt-2 text-3xl leading-none text-ink">{product.name}</h3>
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">{product.summary}</p>
          <p className="mt-auto pt-4 font-display text-2xl text-ink">{priceLabel(product.price, product.priceNote)}</p>
        </div>
      </Link>
      <div className="flex items-center justify-between gap-3 px-4 pt-2 pb-4">
        <Link href={`/products/${product.slug}`} className="text-sm text-gold-deep">
          View piece
        </Link>
        <a
          href={whatsappHref(settings.whatsapp, ask)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-ink"
        >
          <MessageCircle size={15} />
          Ask
        </a>
      </div>
    </article>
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
