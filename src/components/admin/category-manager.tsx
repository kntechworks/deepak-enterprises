"use client";

import { FormEvent, useState } from "react";
import { Trash2 } from "lucide-react";
import { Pagination, usePagination } from "@/components/admin/pagination";
import { ImagePicker } from "@/components/admin/image-picker";
import { useCatalog } from "@/lib/catalog";
import { btnGhost, btnGold, departmentLabel, fieldClass, labelClass, slugify } from "@/lib/format";
import { deleteCategory, saveCategory } from "@/lib/mutations";
import type { Category, Department } from "@/lib/types";

const empty = (order: number): Category => ({
  id: "",
  name: "",
  slug: "",
  department: "furniture",
  description: "",
  image: "",
  order,
  published: true,
});

export function CategoryManager() {
  const { categories, products } = useCatalog();
  const [draft, setDraft] = useState<Category>(empty(categories.length + 1));
  const [slugTouched, setSlugTouched] = useState(false);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const pager = usePagination(categories, 8);

  function edit(category: Category) {
    setDraft(category);
    setSlugTouched(true);
    setMessage("");
  }

  function update(partial: Partial<Category>) {
    setDraft((current) => {
      const next = { ...current, ...partial };
      if (!slugTouched && partial.name !== undefined && !current.id) {
        next.slug = slugify(partial.name);
      }
      return next;
    });
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setMessage("");
    const name = draft.name.trim();
    const slug = slugify(draft.slug || name);
    if (!name || !slug) {
      setMessage("Add a category name.");
      return;
    }
    if (categories.some((category) => category.slug === slug && category.id !== draft.id)) {
      setMessage("Another category already uses that link.");
      return;
    }
    const id = draft.id || slug;
    setPending(true);
    try {
      await saveCategory({
        ...draft,
        id,
        name,
        slug,
        description: draft.description.trim(),
        image: draft.image.trim(),
        order: Number(draft.order) || 0,
      });
      setDraft(empty(categories.length + 2));
      setSlugTouched(false);
      setMessage("Category saved. The public site updates when the catalog is live.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save the category.");
    } finally {
      setPending(false);
    }
  }

  async function remove(category: Category) {
    const used = products.filter((product) => product.categoryId === category.id).length;
    if (used) {
      setMessage(`Move or delete the ${used} products in ${category.name} before removing the category.`);
      return;
    }
    if (!window.confirm(`Delete ${category.name}?`)) return;
    setPending(true);
    setMessage("");
    try {
      await deleteCategory(category.id);
      if (draft.id === category.id) {
        setDraft(empty(categories.length));
        setSlugTouched(false);
      }
      setMessage("Category deleted.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not delete the category.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">Catalog</p>
      <h1 className="mt-2 text-5xl">Categories</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        Furniture and electronics are the two departments. A category needs to be published before its products show on the site.
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <form onSubmit={onSubmit} className="border border-line bg-card p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-3xl">{draft.id ? "Edit category" : "New category"}</h2>
            {draft.id ? (
              <button
                type="button"
                className={btnGhost}
                onClick={() => {
                  setDraft(empty(categories.length + 1));
                  setSlugTouched(false);
                }}
              >
                New
              </button>
            ) : null}
          </div>
          <label className="mt-5 block">
            <span className={labelClass}>Name</span>
            <input className={fieldClass} value={draft.name} onChange={(event) => update({ name: event.target.value })} />
          </label>
          <label className="mt-4 block">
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
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label>
              <span className={labelClass}>Department</span>
              <select
                className={fieldClass}
                value={draft.department}
                onChange={(event) => update({ department: event.target.value as Department })}
              >
                <option value="furniture">Furniture</option>
                <option value="electronics">Electronics</option>
              </select>
            </label>
            <label>
              <span className={labelClass}>Order</span>
              <input
                className={fieldClass}
                type="number"
                value={draft.order}
                onChange={(event) => update({ order: Number(event.target.value) })}
              />
            </label>
          </div>
          <label className="mt-4 block">
            <span className={labelClass}>Description</span>
            <textarea className={`${fieldClass} min-h-24`} value={draft.description} onChange={(event) => update({ description: event.target.value })} />
          </label>
          <div className="mt-4">
            <span className={labelClass}>Image</span>
            <ImagePicker images={draft.image ? [draft.image] : []} onChange={(images) => update({ image: images[0] ?? "" })} folder="categories" multiple={false} />
          </div>
          <label className="mt-4 flex items-center gap-2 text-sm">
            <input type="checkbox" checked={draft.published} onChange={(event) => update({ published: event.target.checked })} />
            Published
          </label>
          {message ? <p className="mt-4 text-sm leading-6 text-ink">{message}</p> : null}
          <button type="submit" className={`${btnGold} mt-5`} disabled={pending}>
            {pending ? "Saving…" : "Save category"}
          </button>
        </form>
        <div className="space-y-3">
          {pager.rows.map((category) => (
            <article key={category.id} className="border border-line bg-card p-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-gold-deep">{departmentLabel(category.department)}</p>
              <h2 className="mt-1 text-2xl">{category.name}</h2>
              <p className="mt-1 text-xs text-muted">{category.published ? "Published" : "Hidden"}</p>
              <div className="mt-3 flex gap-3">
                <button type="button" className="text-sm text-gold-deep" onClick={() => edit(category)}>
                  Edit
                </button>
                <button type="button" className="inline-flex items-center gap-1 text-sm text-muted" onClick={() => remove(category)}>
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </article>
          ))}
          <Pagination {...pager} onPage={pager.setPage} label="categories" />
        </div>
      </div>
    </div>
  );
}
