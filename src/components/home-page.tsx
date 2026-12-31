"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Photo } from "@/components/photo";
import { ProductGrid } from "@/components/product-card";
import { StorePanel } from "@/components/store-panel";
import { useCatalog } from "@/lib/catalog";
import { btnLine, btnPaper, departmentLabel, displayPhone, whatsappHref } from "@/lib/format";

const enquire = "Hello Deepak Enterprises, I would like to enquire about a piece in the catalogue.";

export function HomePage() {
  const { settings, publishedCategories, publishedProducts } = useCatalog();
  const featured = publishedProducts.filter((product) => product.featured).slice(0, 6);
  const preferred = ["sofas", "refrigeration", "televisions"]
    .map((id) => publishedCategories.find((category) => category.id === id)?.image)
    .filter((src): src is string => Boolean(src));
  const shots = (preferred.length ? preferred : publishedProducts.map((product) => product.images[0])).filter(Boolean).slice(0, 3);
  const furniture = publishedCategories.filter((category) => category.department === "furniture");
  const electronics = publishedCategories.filter((category) => category.department === "electronics");
  const phone = displayPhone(settings.phoneDisplay, settings.phoneTel);

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-paper">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_280px_at_0%_0%,rgba(166,132,61,0.22),transparent_60%)]" />
        <div className="relative mx-auto grid max-w-6xl lg:grid-cols-12">
          <div className="flex flex-col justify-center px-5 py-16 lg:col-span-5 lg:py-24 lg:pr-10">
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold-soft">{settings.heroEyebrow}</p>
            <h1 className="mt-5 text-5xl leading-[0.92] text-paper sm:text-7xl">
              <span className="block">{settings.heroTitle}</span>
              {settings.heroAccent ? <span className="mt-2 block italic text-gold-soft">{settings.heroAccent}</span> : null}
            </h1>
            <p className="mt-6 max-w-md text-base leading-7 text-paper/75">{settings.heroLede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className={btnPaper}>
                Open the catalogue
                <ArrowRight size={16} />
              </Link>
              <a href={whatsappHref(settings.whatsapp, enquire)} className={btnLine} target="_blank" rel="noreferrer">
                <MessageCircle size={16} />
                WhatsApp the shop
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-6 text-sm text-paper/70">
              <p>
                <span className="block font-display text-3xl text-paper">{publishedProducts.length}</span>
                pieces
              </p>
              <p>
                <span className="block font-display text-3xl text-paper">{publishedCategories.length}</span>
                categories
              </p>
              <p>
                <span className="block font-display text-3xl text-paper">INR</span>
                guide prices
              </p>
            </div>
          </div>
          <div className="lg:col-span-7 lg:p-6">
            <div className="min-h-72 lg:hidden">
              <Photo src={shots[0]} alt="Furniture at Deepak Enterprises" priority className="h-80 w-full object-cover" />
            </div>
            <div className="hidden h-full grid-cols-6 grid-rows-6 gap-2 lg:grid">
              <div className="col-span-4 row-span-6 min-h-80 overflow-hidden ring-1 ring-gold/30">
                <Photo src={shots[0]} alt="Furniture at Deepak Enterprises" priority className="h-full min-h-80 w-full object-cover" />
              </div>
              <div className="col-span-2 row-span-3 min-h-40 overflow-hidden ring-1 ring-white/10">
                <Photo src={shots[1]} alt="A piece from the catalogue" className="h-full min-h-40 w-full object-cover" />
              </div>
              <div className="col-span-2 row-span-3 min-h-40 overflow-hidden ring-1 ring-white/10">
                <Photo src={shots[2]} alt="Electronics at Deepak Enterprises" className="h-full min-h-40 w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper/80">
        <dl className="mx-auto grid max-w-6xl gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Place", `${settings.locality}, ${settings.region}, India`],
            ["Catalogue", "Furniture and electronics"],
            ["Prices", "Guide prices in INR"],
            ["Enquire", phone],
          ].map(([label, value]) => (
            <div key={label} className="bg-paper px-5 py-6">
              <dt className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">{label}</dt>
              <dd className="mt-2 text-sm text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-16 md:grid-cols-2">
        {[
          {
            href: "/products?department=furniture",
            label: "Furniture",
            copy: furniture.map((category) => category.name).join(" · ") || "Seating, beds, dining, and storage.",
            image: furniture[0]?.image,
            alt: "Furniture at Deepak Enterprises",
          },
          {
            href: "/products?department=electronics",
            label: "Electronics",
            copy: electronics.map((category) => category.name).join(" · ") || "Televisions, cooling, laundry, and kitchen appliances.",
            image: electronics[0]?.image,
            alt: "Electronics at Deepak Enterprises",
          },
        ].map((department) => (
          <Link
            key={department.label}
            href={department.href}
            className="group relative block min-h-80 overflow-hidden bg-ink shadow-[0_22px_40px_-28px_rgba(26,21,16,0.7)] ring-1 ring-gold/20"
          >
            <Photo
              src={department.image}
              alt={department.alt}
              className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-700 motion-safe:group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />
            <span className="relative flex min-h-80 flex-col justify-end p-7 text-paper">
              <span className="text-[11px] uppercase tracking-[0.22em] text-gold-soft">Department</span>
              <span className="mt-2 block font-display text-5xl tracking-normal">{department.label}</span>
              <span className="mt-3 max-w-md text-sm leading-6 text-paper/80">{department.copy}</span>
              <span className="mt-5 inline-flex items-center gap-2 text-sm text-gold-soft">
                Open {department.label.toLowerCase()}
                <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
              </span>
            </span>
          </Link>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">Contents</p>
            <h2 className="mt-2 text-5xl">The catalogue</h2>
          </div>
          <Link href="/products" className="hidden text-sm text-gold-deep sm:inline">
            All pieces
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3">
          {publishedCategories.map((category, index) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group relative block overflow-hidden bg-ink shadow-[0_16px_32px_-26px_rgba(26,21,16,0.7)] ring-1 ring-black/10"
            >
              <div className="aspect-[5/4] sm:aspect-[4/5]">
                <Photo
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover opacity-90 transition duration-700 motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-gold-soft">
                  {String(index + 1).padStart(2, "0")} · {departmentLabel(category.department)}
                </p>
                <h3 className="mt-1 text-3xl text-paper sm:text-4xl">{category.name}</h3>
                <p className="mt-2 text-xs uppercase tracking-[0.14em] text-gold-soft">
                  {publishedProducts.filter((product) => product.categoryId === category.id).length} pieces
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">Selected</p>
          <h2 className="mt-2 text-5xl">Pieces to open first</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Guide prices are in Indian rupees. The shop confirms the current price and whether the piece is in stock.
          </p>
          <div className="mt-8">
            <ProductGrid products={featured.length ? featured : publishedProducts.slice(0, 6)} />
          </div>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-soft">From anywhere</p>
          <h2 className="mt-3 max-w-2xl text-5xl text-paper">Send this page. Ask about a piece.</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["01", "Look through the catalogue", "Each piece has a photograph, a short description, and a guide price in Indian rupees."],
              ["02", "Open the piece you want", "That page is the one to forward. It carries the name, the details, and a way to enquire."],
              ["03", "WhatsApp the shop", "Send the name of the piece. The shop replies with the current price and whether it is available."],
            ].map(([step, title, copy]) => (
              <li key={step} className="border border-white/10 bg-white/5 p-6">
                <p className="font-display text-4xl text-gold-soft">{step}</p>
                <h3 className="mt-3 text-3xl text-paper">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-paper/70">{copy}</p>
              </li>
            ))}
          </ol>
          <a href={whatsappHref(settings.whatsapp, enquire)} className={`${btnPaper} mt-10`} target="_blank" rel="noreferrer">
            <MessageCircle size={16} />
            WhatsApp {phone}
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">The shop</p>
          <h2 className="mt-2 text-5xl">Main Market, Saila Khurd</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Punjab, India. Visit if you are nearby, or write first if you are looking from somewhere else.</p>
        </div>
        <StorePanel />
      </section>
    </>
  );
}
