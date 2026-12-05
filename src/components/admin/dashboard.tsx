"use client";

import Link from "next/link";
import { useState } from "react";
import { useCatalog } from "@/lib/catalog";
import { btnGold, btnGhost } from "@/lib/format";
import { importStarterCatalog } from "@/lib/mutations";

export function Dashboard() {
  const { source, categories, products, publishedProducts, settings, firebaseError, configured } = useCatalog();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function publish() {
    if (source === "firebase") {
      const ok = window.confirm("This overwrites the sample categories and products with the original starter set. Shop details stay. Products you added under other names stay.");
      if (!ok) return;
    }
    setPending(true);
    setMessage("");
    try {
      await importStarterCatalog();
      setMessage("Starter catalog is live in Firebase. Edit it from Categories and Products.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not publish the catalog.");
    } finally {
      setPending(false);
    }
  }

  const cards = [
    { label: "Categories", value: categories.length, href: "/admin/categories" },
    { label: "Products", value: products.length, href: "/admin/products" },
    { label: "Published", value: publishedProducts.length, href: "/admin/products" },
    { label: "Catalog", value: source === "firebase" ? "Live" : "Starter", href: "/admin/products" },
  ];

  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">Deepak Enterprises</p>
      <h1 className="mt-2 text-5xl">Dashboard</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        {source === "firebase"
          ? "The public site is reading categories and products from Firebase."
          : "The public site is showing the built-in starter catalog. Publish it into Firebase when you want to edit the live products."}
        {" "}Starter prices are samples. Replace them with the shop&apos;s own stock and prices.
      </p>
      {!configured ? <p className="mt-3 text-sm text-gold-deep">Firebase keys are missing, so this panel cannot save.</p> : null}
      {firebaseError ? <p className="mt-3 text-sm text-gold-deep">{firebaseError}</p> : null}
      <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className="border border-line bg-card p-5">
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted">{card.label}</p>
            <p className="mt-2 font-display text-4xl">{card.value}</p>
          </Link>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" className={btnGold} onClick={publish} disabled={pending || !configured}>
          {pending ? "Publishing…" : source === "firebase" ? "Restore starter catalog" : "Publish starter catalog"}
        </button>
        <Link href="/admin/products/new" className={btnGhost}>
          Add a product
        </Link>
        <Link href="/admin/settings" className={btnGhost}>
          Edit shop details
        </Link>
      </div>
      {message ? <p className="mt-4 max-w-xl text-sm leading-6 text-ink">{message}</p> : null}
      <p className="mt-8 text-sm text-muted">
        Phone on the site: {settings.phoneDisplay}. Change it under Shop details.
      </p>
    </div>
  );
}
