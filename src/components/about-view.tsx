"use client";

import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { Photo } from "@/components/photo";
import { useCatalog } from "@/lib/catalog";
import { departmentLabel, displayPhone, fullAddress } from "@/lib/format";

export function AboutView() {
  const { settings, publishedCategories, publishedProducts } = useCatalog();
  const paragraphs = settings.aboutBody.split(/\n\s*\n/).filter(Boolean);
  const groups = (["furniture", "electronics"] as const).map((department) => ({
    department,
    categories: publishedCategories.filter((category) => category.department === department),
  }));
  const photo = publishedProducts.find((product) => product.featured)?.images[0] || publishedCategories[0]?.image;
  const phone = displayPhone(settings.phoneDisplay, settings.phoneTel);
  const facts = [
    ["Catalogue", `${publishedProducts.length} pieces across furniture and electronics`],
    ["Place", fullAddress(settings)],
    ["Prices", "Guide prices in Indian rupees, confirmed by the shop"],
    ["Enquire", `${phone} on phone or WhatsApp`],
  ];

  return (
    <>
      <PageIntro
        eyebrow={`${settings.locality}, ${settings.region}, India`}
        title={settings.aboutTitle}
        copy="A furniture and electronics shop on Main Market, Saila Khurd. Browse the catalogue from anywhere, then WhatsApp the shop."
      />
    <div className="mx-auto max-w-6xl px-5 py-12">
      <div className="grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="mt-4 text-base leading-8 text-ink/80 first:mt-0">
              {paragraph}
            </p>
          ))}
        </div>
        <aside className="bg-card p-2 shadow-[0_18px_40px_-30px_rgba(26,21,16,0.5)] ring-1 ring-line lg:col-span-5">
          <div className="aspect-[4/5] overflow-hidden">
            <Photo src={photo} alt="Deepak Enterprises catalogue" className="h-full w-full object-cover" />
          </div>
          <dl className="px-4 py-5">
            {facts.map(([label, value]) => (
              <div key={label} className="border-b border-line py-3 last:border-0">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-gold-deep">{label}</dt>
                <dd className="mt-1 text-sm leading-6 text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
      <div className="mt-16 grid gap-4 md:grid-cols-2">
        {groups.map((group) => (
          <section key={group.department} className="bg-card p-6 shadow-[0_18px_40px_-30px_rgba(26,21,16,0.5)] ring-1 ring-line">
            <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">In the catalogue</p>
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
    </>
  );
}
