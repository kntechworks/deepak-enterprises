"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Pagination, usePagination } from "@/components/admin/pagination";
import { Photo } from "@/components/photo";
import { useCatalog } from "@/lib/catalog";
import { btnGold, fieldClass, priceLabel } from "@/lib/format";

export function ProductList() {
  const { products, categories } = useCatalog();
  const [query, setQuery] = useState("");
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((product) => !q || product.name.toLowerCase().includes(q) || product.slug.includes(q));
  }, [products, query]);
  const pager = usePagination(rows, 10, query);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">Catalog</p>
          <h1 className="mt-2 text-5xl">Products</h1>
        </div>
        <Link href="/admin/products/new" className={btnGold}>
          Add product
        </Link>
      </div>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search products"
        className={`${fieldClass} mt-6 max-w-md`}
      />
      <div className="mt-6 divide-y divide-line border border-line bg-card">
        {pager.rows.map((product) => {
          const category = categories.find((item) => item.id === product.categoryId);
          return (
            <article key={product.id} className="grid gap-3 p-4 sm:grid-cols-[72px_1fr_auto] sm:items-center">
              <div className="h-16 w-16 overflow-hidden bg-gold-soft">
                <Photo src={product.images[0]} alt="" className="h-full w-full object-cover" />
              </div>
              <div>
                <h2 className="text-2xl leading-none">{product.name}</h2>
                <p className="mt-2 text-sm text-muted">
                  {category?.name ?? "No category"} · {priceLabel(product.price, product.priceNote)}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-gold-deep">
                  {[product.published ? "Published" : "Hidden", product.featured ? "Featured" : "", product.inStock ? "" : "Check stock"]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <div className="flex gap-4 text-sm">
                <Link href={`/admin/products/${product.id}`} className="text-gold-deep">
                  Edit
                </Link>
                {product.published ? (
                  <Link href={`/products/${product.slug}`} className="text-muted" target="_blank">
                    View
                  </Link>
                ) : null}
              </div>
            </article>
          );
        })}
        {!rows.length ? <p className="p-6 text-sm text-muted">No products match that search.</p> : null}
      </div>
      <Pagination {...pager} onPage={pager.setPage} label="products" />
    </div>
  );
}
