"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { Photo } from "@/components/photo";
import { ProductGrid } from "@/components/product-card";
import { useCatalog } from "@/lib/catalog";
import { btnGhost, btnGold, departmentLabel, displayPhone, fullAddress, priceAmount, priceCaption, whatsappHref } from "@/lib/format";

export function ProductDetail() {
  const params = useParams<{ slug: string }>();
  const { publishedProducts, publishedCategories, categories, settings } = useCatalog();
  const product = publishedProducts.find((item) => item.slug === params.slug);
  const category = publishedCategories.find((item) => item.id === product?.categoryId) ?? categories.find((item) => item.id === product?.categoryId);
  const [active, setActive] = useState(0);
  const phone = displayPhone(settings.phoneDisplay, settings.phoneTel);

  useEffect(() => {
    setActive(0);
    if (product) document.title = `${product.name} | Deepak Enterprises`;
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-24">
        <h1 className="text-5xl">This piece is not in the catalogue.</h1>
        <Link href="/products" className={`${btnGold} mt-8`}>
          Back to the catalogue
        </Link>
      </div>
    );
  }

  const related = publishedProducts.filter((item) => item.categoryId === product.categoryId && item.id !== product.id).slice(0, 3);
  const image = product.images[active] ?? product.images[0];
  const ask = `Hello Deepak Enterprises, I would like the current price and availability for the ${product.name}.`;

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-sm text-muted">
        <Link href="/products" className="hover:text-ink">
          Catalogue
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
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="bg-card p-2 shadow-[0_22px_44px_-30px_rgba(26,21,16,0.55)] ring-1 ring-gold/35">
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
          <p className="mt-8 text-base leading-7 text-ink/80">{product.description}</p>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold-deep">
            {category ? `${departmentLabel(category.department)} · ${category.name}` : "Catalogue"}
          </p>
          <h1 className="mt-3 text-5xl leading-[0.95]">{product.name}</h1>
          {product.brand ? <p className="mt-3 text-sm text-muted">{product.brand}</p> : null}
          <p className="mt-5 font-display text-4xl tabular-nums text-ink">{priceAmount(product.price)}</p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-muted">{priceCaption(product.priceNote)}</p>
          <p className="mt-4 text-sm leading-6 text-muted">
            {product.inStock ? "Listed in the catalogue." : "Ask whether this piece is in stock."} The shop confirms the price in Indian rupees before you decide.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={whatsappHref(settings.whatsapp, ask)} className={btnGold} target="_blank" rel="noreferrer">
              <MessageCircle size={16} />
              WhatsApp about this
            </a>
            <a href={`tel:${settings.phoneTel}`} className={btnGhost}>
              <Phone size={16} />
              {phone}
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
        <div className="bg-paper p-6 shadow-[0_18px_40px_-30px_rgba(26,21,16,0.45)] ring-1 ring-line">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">From outside India</p>
          <h2 className="mt-2 text-4xl">Forward this page</h2>
          <p className="mt-4 text-sm leading-7 text-muted">
            Send this link with the name of the piece. Deepak Enterprises is at {fullAddress(settings)}. WhatsApp is the surest way to get a reply. The shop will confirm the price and whether the piece is available.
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
