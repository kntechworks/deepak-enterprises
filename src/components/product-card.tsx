"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Photo } from "@/components/photo";
import { useCatalog } from "@/lib/catalog";
import { departmentLabel, priceAmount, priceCaption, whatsappHref } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const { categories, settings } = useCatalog();
  const category = categories.find((item) => item.id === product.categoryId);
  const ask = `Hello Deepak Enterprises, I would like the current price and availability for the ${product.name}.`;
  return (
    <article className="group flex flex-col overflow-hidden bg-card shadow-[0_18px_40px_-30px_rgba(26,21,16,0.55)] ring-1 ring-line/90 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_44px_-28px_rgba(26,21,16,0.55)] hover:ring-gold/60">
      <Link href={`/products/${product.slug}`} className="flex flex-1 flex-col">
        <div className="relative aspect-[4/5] overflow-hidden bg-gold-soft">
          <Photo
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition duration-700 motion-safe:group-hover:scale-[1.04]"
          />
          {product.featured ? (
            <span className="absolute left-3 top-3 bg-paper/95 px-2 py-1 text-[11px] uppercase tracking-[0.14em] text-gold-deep">Featured</span>
          ) : null}
          {!product.inStock ? (
            <span className="absolute right-3 top-3 bg-paper/95 px-2 py-1 text-[11px] uppercase tracking-[0.14em] text-ink">Ask availability</span>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col px-5 pt-5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">
            {category ? `${departmentLabel(category.department)} · ${category.name}` : "Catalogue"}
          </p>
          <h3 className="mt-2 text-3xl leading-none text-ink">{product.name}</h3>
          {product.brand ? <p className="mt-2 text-sm text-muted">{product.brand}</p> : null}
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">{product.summary}</p>
        </div>
      </Link>
      <div className="mt-5 flex items-end justify-between gap-3 border-t border-line/80 px-5 py-4">
        <div>
          <p className="font-display text-2xl tabular-nums text-ink">{priceAmount(product.price)}</p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted">{priceCaption(product.priceNote)}</p>
        </div>
        <a
          href={whatsappHref(settings.whatsapp, ask)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 border border-gold/40 px-3 py-2 text-sm text-gold-deep transition hover:border-gold hover:bg-gold-soft/40"
        >
          <MessageCircle size={15} />
          Enquire
        </a>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) return null;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
