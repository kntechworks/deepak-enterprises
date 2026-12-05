"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { Photo } from "@/components/photo";
import { ProductGrid } from "@/components/product-card";
import { useCatalog } from "@/lib/catalog";
import { btnGhost, btnGold, departmentLabel, priceLabel, whatsappHref } from "@/lib/format";

export function ProductDetail() {
  const params = useParams<{ slug: string }>();
  const { publishedProducts, publishedCategories, categories, settings } = useCatalog();
  const product = publishedProducts.find((item) => item.slug === params.slug);
  const category = publishedCategories.find((item) => item.id === product?.categoryId) ?? categories.find((item) => item.id === product?.categoryId);
  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive(0);
    if (product) document.title = `${product.name} | Deepak Enterprises`;
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-24">
        <h1 className="text-5xl">This product is not on the site.</h1>
        <Link href="/products" className={`${btnGold} mt-8`}>
          Browse products
        </Link>
      </div>
    );
  }

  const related = publishedProducts.filter((item) => item.categoryId === product.categoryId && item.id !== product.id).slice(0, 3);
  const image = product.images[active] ?? product.images[0];
  const ask = `Hello Deepak Enterprises, is the ${product.name} available, and what is the current price?`;

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-sm text-muted">
        <Link href="/products" className="hover:text-ink">
          Products
        </Link>
        {category ? (
          <>
            <span className="px-2">/</span>
            <Link href={`/categories/${category.slug}`} className="hover:text-ink">
              {category.name}
            </Link>
          </>
        ) : null}
      </p>
      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="border border-gold/40 bg-card p-2">
            <div className="aspect-[4/5] overflow-hidden bg-gold-soft sm:aspect-[5/4]">
              <Photo src={image} alt={product.name} priority className="h-full w-full object-cover" />
            </div>
          </div>
          {product.images.length > 1 ? (
            <div className="mt-3 flex gap-3">
              {product.images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`h-20 w-20 overflow-hidden border ${index === active ? "border-gold" : "border-line"}`}
                  aria-label={`Show photo ${index + 1}`}
                >
                  <Photo src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <div className="lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold-deep">
            {category ? `${departmentLabel(category.department)} · ${category.name}` : "Catalog"}
          </p>
          <h1 className="mt-3 text-5xl leading-[0.95]">{product.name}</h1>
          {product.brand ? <p className="mt-3 text-sm text-muted">{product.brand}</p> : null}
          <p className="mt-5 text-2xl text-ink">{priceLabel(product.price, product.priceNote)}</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            {product.inStock ? "Listed as in the catalog." : "Call to check whether this is in the shop."} Confirm the price before you travel.
          </p>
          <p className="mt-5 text-base leading-7 text-ink/80">{product.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={whatsappHref(settings.whatsapp, ask)} className={btnGold} target="_blank" rel="noreferrer">
              <MessageCircle size={16} />
              WhatsApp about this
            </a>
            <a href={`tel:${settings.phoneTel}`} className={btnGhost}>
              <Phone size={16} />
              Call
            </a>
          </div>
          {product.specs.length ? (
            <dl className="mt-8 border-t border-line">
              {product.specs.map((spec) => (
                <div key={spec.label} className="grid grid-cols-2 gap-3 border-b border-line py-3 text-sm">
                  <dt className="text-muted">{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <EnquiryForm product={{ id: product.id, name: product.name }} />
        <div className="border border-line bg-paper p-6">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">Before you come</p>
          <h2 className="mt-2 text-4xl">Ask, then visit</h2>
          <p className="mt-4 text-sm leading-7 text-muted">
            Deepak Enterprises is at {settings.addressLine}, {settings.locality}. {settings.hours}. The piece on this page is a catalog listing, and the shop can tell you what is actually on the floor today.
          </p>
        </div>
      </div>
      {related.length ? (
        <div className="mt-16">
          <h2 className="text-4xl">More in {category?.name ?? "this category"}</h2>
          <div className="mt-6">
            <ProductGrid products={related} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
