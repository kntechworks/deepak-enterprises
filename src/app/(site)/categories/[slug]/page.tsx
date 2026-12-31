import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { CategoryView } from "@/components/category-view";
import { findPublishedCategory, publishedCatalog } from "@/lib/catalog-server";
import { breadcrumbJsonLd, categoryJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export async function generateStaticParams() {
  const { categories } = await publishedCatalog();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { category } = await findPublishedCategory(slug);
  if (!category) {
    return pageMetadata({
      title: "Category not found",
      description: "This category is not in the Deepak Enterprises catalogue.",
      path: `/categories/${slug}`,
      index: false,
    });
  }
  return pageMetadata({
    title: `${category.name} in Saila Khurd`,
    description: `${category.description} From the Deepak Enterprises catalogue, Saila Khurd, Punjab, India.`,
    path: `/categories/${category.slug}`,
    image: category.image,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { category, products } = await findPublishedCategory(slug);
  return (
    <>
      {category ? (
        <JsonLd
          data={[
            categoryJsonLd(category, products),
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Catalogue", path: "/products" },
              { name: category.name, path: `/categories/${category.slug}` },
            ]),
          ]}
        />
      ) : null}
      <CategoryView />
    </>
  );
}
