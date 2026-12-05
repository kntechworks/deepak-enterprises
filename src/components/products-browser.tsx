"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { ProductGrid } from "@/components/product-card";
import { useCatalog } from "@/lib/catalog";
import { cn, departmentLabel, fieldClass } from "@/lib/format";
import type { Department } from "@/lib/types";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

export function ProductsBrowser() {
  const params = useSearchParams();
  const { publishedCategories, publishedProducts, settings } = useCatalog();
  const initialDepartment = params.get("department");
  const initialCategory = params.get("category");
  const [department, setDepartment] = useState<Department | "all">(
    initialDepartment === "furniture" || initialDepartment === "electronics" ? initialDepartment : "all",
  );
  const [categoryId, setCategoryId] = useState(initialCategory ?? "all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");

  useEffect(() => {
    const nextDepartment = params.get("department");
    setDepartment(nextDepartment === "furniture" || nextDepartment === "electronics" ? nextDepartment : "all");
    setCategoryId(params.get("category") ?? "all");
  }, [params]);

  const categories = publishedCategories.filter((category) => department === "all" || category.department === department);

  const products = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = publishedProducts.filter((product) => {
      const category = publishedCategories.find((item) => item.id === product.categoryId);
      if (!category) return false;
      if (department !== "all" && category.department !== department) return false;
      if (categoryId !== "all" && category.id !== categoryId && category.slug !== categoryId) return false;
      if (!q) return true;
      const haystack = [product.name, product.summary, product.brand, product.description, category.name].join(" ").toLowerCase();
      return haystack.includes(q);
    });
    return rows.sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "price-asc") return (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER);
      if (sort === "price-desc") return (b.price ?? -1) - (a.price ?? -1);
      return Number(b.featured) - Number(a.featured) || a.order - b.order || a.name.localeCompare(b.name);
    });
  }, [categoryId, department, publishedCategories, publishedProducts, query, sort]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">{settings.locality}</p>
      <h1 className="mt-3 text-5xl sm:text-6xl">Products</h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
        Furniture and electronics from Deepak Enterprises. Filter by department, then confirm price and stock with the shop.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {(["all", "furniture", "electronics"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              setDepartment(value);
              setCategoryId("all");
            }}
            className={cn(
              "border px-4 py-2 text-sm",
              department === value ? "border-gold bg-gold text-paper" : "border-line bg-card text-ink",
            )}
          >
            {value === "all" ? "All" : departmentLabel(value)}
          </button>
        ))}
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setCategoryId("all")}
          className={cn("shrink-0 border px-3 py-1.5 text-sm", categoryId === "all" ? "border-gold-deep text-gold-deep" : "border-line text-muted")}
        >
          Every category
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setCategoryId(category.id)}
            className={cn(
              "shrink-0 border px-3 py-1.5 text-sm",
              categoryId === category.id || categoryId === category.slug ? "border-gold-deep text-gold-deep" : "border-line text-muted",
            )}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-[1fr_220px]">
        <label className="relative block">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search sofas, televisions, fans…"
            className={`${fieldClass} pl-10`}
          />
        </label>
        <select className={fieldClass} value={sort} onChange={(event) => setSort(event.target.value as SortKey)} aria-label="Sort products">
          <option value="featured">Featured first</option>
          <option value="price-asc">Price, low to high</option>
          <option value="price-desc">Price, high to low</option>
          <option value="name">Name</option>
        </select>
      </div>

      <p className="mt-6 text-sm text-muted">
        {products.length} {products.length === 1 ? "product" : "products"}
      </p>
      <div className="mt-4">
        {products.length ? (
          <ProductGrid products={products} />
        ) : (
          <div className="border border-dashed border-line bg-card px-6 py-16 text-center">
            <p className="font-display text-4xl">Nothing matches that.</p>
            <p className="mt-3 text-sm text-muted">Clear the search, or call {settings.phoneDisplay} and ask the shop directly.</p>
          </div>
        )}
      </div>
    </div>
  );
}
