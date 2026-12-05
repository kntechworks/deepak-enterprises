"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Photo } from "@/components/photo";
import { ProductGrid } from "@/components/product-card";
import { StorePanel } from "@/components/store-panel";
import { useCatalog } from "@/lib/catalog";
import { btnGhost, btnGold, departmentLabel, whatsappHref } from "@/lib/format";

export function HomePage() {
  const { settings, publishedCategories, publishedProducts } = useCatalog();
  const featured = publishedProducts.filter((product) => product.featured).slice(0, 6);
  const preferred = ["sofas", "refrigeration", "televisions"]
    .map((id) => publishedCategories.find((category) => category.id === id)?.image)
    .filter((src): src is string => Boolean(src));
  const shots = (preferred.length ? preferred : publishedProducts.map((product) => product.images[0])).filter(Boolean).slice(0, 3);
  const furniture = publishedCategories.filter((category) => category.department === "furniture");
  const electronics = publishedCategories.filter((category) => category.department === "electronics");

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-deep">{settings.heroEyebrow}</p>
            <h1 className="mt-4 text-5xl leading-[0.95] text-ink sm:text-7xl">
              <span className="block">{settings.heroTitle}</span>
              {settings.heroAccent ? <span className="mt-2 block italic text-gold-deep">{settings.heroAccent}</span> : null}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted">{settings.heroLede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className={btnGold}>
                Browse the catalog
                <ArrowRight size={16} />
              </Link>
              <a
                href={whatsappHref(settings.whatsapp, "Hello Deepak Enterprises, I would like to ask what is in stock.")}
                className={btnGhost}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={16} />
                WhatsApp the shop
              </a>
            </div>
            <p className="mt-8 text-sm text-muted">
              {settings.addressLine}, {settings.locality}, {settings.region} {settings.postalCode}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="grid grid-cols-5 gap-3">
              <div className="col-span-3 border border-gold/40 bg-card p-1.5">
                <div className="aspect-[3/4] overflow-hidden">
                  <Photo src={shots[0]} alt="Furniture at Deepak Enterprises" priority className="h-full w-full object-cover" />
                </div>
              </div>
              <div className="col-span-2 grid gap-3">
                <div className="border border-line bg-card p-1.5">
                  <div className="aspect-square overflow-hidden">
                    <Photo src={shots[1]} alt="A piece from the catalog" className="h-full w-full object-cover" />
                  </div>
                </div>
                <div className="border border-line bg-card p-1.5">
                  <div className="aspect-[4/5] overflow-hidden">
                    <Photo src={shots[2]} alt="Electronics at Deepak Enterprises" className="h-full w-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl md:grid-cols-2">
          <Link href="/products?department=furniture" className="group border-b border-line px-5 py-10 md:border-b-0 md:border-r">
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">Department</p>
            <h2 className="mt-3 text-5xl">Furniture</h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-muted">
              {furniture.map((category) => category.name).join(", ") || "Seating, beds, dining, and storage."}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm text-gold-deep">
              See furniture
              <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
            </span>
          </Link>
          <Link href="/products?department=electronics" className="group px-5 py-10">
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">Department</p>
            <h2 className="mt-3 text-5xl">Electronics</h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-muted">
              {electronics.map((category) => category.name).join(", ") || "Televisions, cooling, laundry, and kitchen appliances."}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm text-gold-deep">
              See electronics
              <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">On the floor</p>
            <h2 className="mt-2 text-5xl">Categories</h2>
          </div>
          <Link href="/products" className="hidden text-sm text-gold-deep sm:inline">
            All products
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3">
          {publishedCategories.map((category, index) => (
            <Link key={category.id} href={`/categories/${category.slug}`} className="group relative block overflow-hidden bg-ink">
              <div className="aspect-[4/5]">
                <Photo
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover opacity-90 transition duration-700 motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-gold-soft">
                  {String(index + 1).padStart(2, "0")} · {departmentLabel(category.department)}
                </p>
                <h3 className="mt-1 text-3xl text-paper sm:text-4xl">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper/70">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">Catalog</p>
          <h2 className="mt-2 text-5xl">A few pieces to start with</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Sample prices are marked indicative. Confirm the current price and whether the piece is in the shop before you travel.
          </p>
          <div className="mt-8">
            <ProductGrid products={featured.length ? featured : publishedProducts.slice(0, 6)} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">Visit</p>
          <h2 className="mt-2 text-5xl">Main Market, Saila Khurd</h2>
        </div>
        <StorePanel />
      </section>
    </>
  );
}
