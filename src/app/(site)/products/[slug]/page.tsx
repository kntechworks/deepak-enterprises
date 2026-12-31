import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { ProductDetail } from "@/components/product-detail";
import { findPublishedProduct, publishedCatalog } from "@/lib/catalog-server";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export async function generateStaticParams() {
  const { products } = await publishedCatalog();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await findPublishedProduct(slug);
  if (!product) {
    return pageMetadata({
      title: "Piece not in the catalogue",
      description: "This piece is not in the Deepak Enterprises catalogue.",
      path: `/products/${slug}`,
      index: false,
    });
  }
  return pageMetadata({
    title: product.name,
    description: `${product.summary} Guide price in Indian rupees from Deepak Enterprises, Saila Khurd, Punjab.`,
    path: `/products/${product.slug}`,
    image: product.images[0],
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { product, category, settings } = await findPublishedProduct(slug);
  return (
    <>
      {product ? (
        <JsonLd
          data={[
            productJsonLd(product, category, settings),
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Catalogue", path: "/products" },
              ...(category ? [{ name: category.name, path: `/categories/${category.slug}` }] : []),
              { name: product.name, path: `/products/${product.slug}` },
            ]),
          ]}
        />
      ) : null}
      <ProductDetail />
    </>
  );
}
