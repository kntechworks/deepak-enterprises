"use client";

import Link from "next/link";
import { Photo } from "@/components/photo";
import { useCatalog } from "@/lib/catalog";
import { departmentLabel } from "@/lib/format";

export function AboutView() {
  const { settings, publishedCategories, publishedProducts } = useCatalog();
  const paragraphs = settings.aboutBody.split(/\n\s*\n/).filter(Boolean);
  const groups = (["furniture", "electronics"] as const).map((department) => ({
    department,
    categories: publishedCategories.filter((category) => category.department === department),
  }));
  const photo = publishedProducts.find((product) => product.featured)?.images[0] || publishedCategories[0]?.image;

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">{settings.locality}</p>
      <h1 className="mt-3 max-w-3xl text-5xl leading-[0.95] sm:text-6xl">{settings.aboutTitle}</h1>
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="mt-4 text-base leading-8 text-ink/80 first:mt-0">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="border border-gold/40 bg-card p-2 lg:col-span-6">
          <div className="aspect-[4/5] overflow-hidden">
            <Photo src={photo} alt="Deepak Enterprises catalog" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
      <div className="mt-16 grid gap-4 md:grid-cols-2">
        {groups.map((group) => (
          <section key={group.department} className="border border-line bg-card p-6">
            <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">In the shop</p>
            <h2 className="mt-2 text-4xl">{departmentLabel(group.department)}</h2>
            <ul className="mt-5 space-y-3">
              {group.categories.map((category) => (
                <li key={category.id} className="border-b border-line pb-3 text-sm last:border-0">
                  <Link href={`/categories/${category.slug}`} className="text-ink hover:text-gold-deep">
                    {category.name}
                  </Link>
                  <span className="mt-1 block text-muted">{category.description}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
