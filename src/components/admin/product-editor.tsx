"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { ImagePicker } from "@/components/admin/image-picker";
import { useCatalog } from "@/lib/catalog";
import { btnGhost, btnGold, fieldClass, labelClass, slugify } from "@/lib/format";
import { deleteProduct, saveProduct } from "@/lib/mutations";
import type { Product, Spec } from "@/lib/types";

function blank(order: number): Product {
  return {
    id: "",
    name: "",
    slug: "",
    categoryId: "",
    brand: "",
    summary: "",
    description: "",
    price: null,
    priceNote: "",
    images: [],
    specs: [],
    featured: false,
    published: true,
    inStock: true,
    order,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}

export function ProductEditor() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { products, categories, firebaseReady, configured } = useCatalog();
  const editing = params.id !== "new";
  const existing = products.find((product) => product.id === params.id);
  const [draft, setDraft] = useState<Product>(blank(1));
  const [priceText, setPriceText] = useState("");
  const [slugTouched, setSlugTouched] = useState(editing);
  const [loaded, setLoaded] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (loaded) return;
    if (editing && configured && !firebaseReady) return;
    if (!editing) {
      const next = blank(products.length + 1);
      next.categoryId = categories[0]?.id ?? "";
      setDraft(next);
      setLoaded(true);
      return;
    }
    if (existing) {
      setDraft(existing);
      setPriceText(existing.price == null ? "" : String(existing.price));
    }
    setLoaded(true);
  }, [categories, configured, editing, existing, firebaseReady, loaded, products.length]);

  function update(partial: Partial<Product>) {
    setDraft((current) => {
      const next = { ...current, ...partial };
      if (!slugTouched && partial.name !== undefined && !editing) next.slug = slugify(partial.name);
      return next;
    });
  }

  function updateSpec(index: number, partial: Partial<Spec>) {
    setDraft((current) => ({
      ...current,
      specs: current.specs.map((spec, item) => (item === index ? { ...spec, ...partial } : spec)),
    }));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setMessage("");
    const name = draft.name.trim();
    const slug = slugify(draft.slug || name);
    if (!name || !slug) {
      setMessage("Add a product name.");
      return;
    }
    if (!draft.categoryId) {
      setMessage("Choose a category.");
      return;
    }
    if (products.some((product) => product.slug === slug && product.id !== draft.id)) {
      setMessage("Another product already uses that link.");
      return;
    }
    const price = priceText.trim() === "" ? null : Number(priceText);
    if (price != null && Number.isNaN(price)) {
      setMessage("Price needs to be a number, or left blank.");
      return;
    }
    const id = draft.id || (products.some((product) => product.id === slug) ? `${slug}-${Date.now().toString(36)}` : slug);
    setPending(true);
    try {
      await saveProduct({
        ...draft,
        id,
        name,
        slug,
        brand: draft.brand.trim(),
        summary: draft.summary.trim(),
        description: draft.description.trim(),
        priceNote: draft.priceNote.trim(),
        price,
        images: draft.images.map((image) => image.trim()).filter(Boolean),
        specs: draft.specs.map((spec) => ({ label: spec.label.trim(), value: spec.value.trim() })).filter((spec) => spec.label && spec.value),
        order: Number(draft.order) || 0,
        createdAt: draft.createdAt || Date.now(),
        updatedAt: Date.now(),
      });
      router.replace("/admin/products");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save the product.");
      setPending(false);
    }
  }

  async function remove() {
    if (!draft.id) return;
    if (!window.confirm(`Delete ${draft.name}?`)) return;
    setPending(true);
    try {
      await deleteProduct(draft.id);
      router.replace("/admin/products");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not delete the product.");
      setPending(false);
    }
  }

  if (!loaded) {
    return <p className="text-sm text-muted">Loading product…</p>;
  }
  if (editing && !existing) {
    return (
      <div>
        <h1 className="text-5xl">This product is not in the catalog.</h1>
        <Link href="/admin/products" className={`${btnGold} mt-6`}>
          Back to products
        </Link>
      </div>
    );
  }

  const categoryMissing = draft.categoryId && !categories.some((category) => category.id === draft.categoryId);

  return (
    <form onSubmit={onSubmit}>
      <Link href="/admin/products" className="text-sm text-gold-deep">
        All products
      </Link>
      <h1 className="mt-3 text-5xl">{editing ? "Edit product" : "New product"}</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 border border-line bg-card p-5">
          <label className="block">
            <span className={labelClass}>Name</span>
            <input className={fieldClass} value={draft.name} onChange={(event) => update({ name: event.target.value })} />
          </label>
          <label className="block">
            <span className={labelClass}>Link</span>
            <input
              className={fieldClass}
              value={draft.slug}
              onChange={(event) => {
                setSlugTouched(true);
                update({ slug: event.target.value });
              }}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className={labelClass}>Category</span>
              <select className={fieldClass} value={draft.categoryId} onChange={(event) => update({ categoryId: event.target.value })}>
                <option value="">Choose</option>
                {categoryMissing ? <option value={draft.categoryId}>Missing category</option> : null}
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.department === "furniture" ? "Furniture" : "Electronics"} · {category.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className={labelClass}>Brand, if you want it shown</span>
              <input className={fieldClass} value={draft.brand} onChange={(event) => update({ brand: event.target.value })} />
            </label>
          </div>
          <label className="block">
            <span className={labelClass}>Short line</span>
            <input className={fieldClass} value={draft.summary} onChange={(event) => update({ summary: event.target.value })} />
          </label>
          <label className="block">
            <span className={labelClass}>Description</span>
            <textarea className={`${fieldClass} min-h-32`} value={draft.description} onChange={(event) => update({ description: event.target.value })} />
          </label>
          <div className="grid gap-4 sm:grid-cols-3">
            <label>
              <span className={labelClass}>Price in rupees</span>
              <input className={fieldClass} inputMode="decimal" value={priceText} onChange={(event) => setPriceText(event.target.value)} placeholder="Blank to hide" />
            </label>
            <label>
              <span className={labelClass}>Price note</span>
              <input className={fieldClass} value={draft.priceNote} onChange={(event) => update({ priceNote: event.target.value })} placeholder="Guide price" />
            </label>
            <label>
              <span className={labelClass}>Order</span>
              <input className={fieldClass} type="number" value={draft.order} onChange={(event) => update({ order: Number(event.target.value) })} />
            </label>
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className={labelClass}>Details</span>
              <button type="button" className="text-sm text-gold-deep" onClick={() => update({ specs: [...draft.specs, { label: "", value: "" }] })}>
                Add a line
              </button>
            </div>
            <div className="space-y-2">
              {draft.specs.map((spec, index) => (
                <div key={index} className="grid grid-cols-[1fr_1fr_auto] gap-2">
                  <input className={fieldClass} value={spec.label} placeholder="Label" onChange={(event) => updateSpec(index, { label: event.target.value })} />
                  <input className={fieldClass} value={spec.value} placeholder="Value" onChange={(event) => updateSpec(index, { value: event.target.value })} />
                  <button type="button" className="px-2 text-sm text-muted" onClick={() => update({ specs: draft.specs.filter((_, item) => item !== index) })}>
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="border border-line bg-card p-5">
            <span className={labelClass}>Photos</span>
            <ImagePicker images={draft.images} onChange={(images) => update({ images })} folder="products" />
          </div>
          <div className="space-y-3 border border-line bg-card p-5 text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={draft.published} onChange={(event) => update({ published: event.target.checked })} />
              Published on the site
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={draft.featured} onChange={(event) => update({ featured: event.target.checked })} />
              Featured on the home page
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={draft.inStock} onChange={(event) => update({ inStock: event.target.checked })} />
              In stock
            </label>
          </div>
        </div>
      </div>
      {message ? <p className="mt-4 text-sm text-gold-deep">{message}</p> : null}
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className={btnGold} disabled={pending}>
          {pending ? "Saving…" : "Save product"}
        </button>
        {editing && draft.id ? (
          <button type="button" className={btnGhost} onClick={remove} disabled={pending}>
            Delete
          </button>
        ) : null}
      </div>
    </form>
  );
}
