import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd } from "@/components/json-ld";
import { ProductsBrowser } from "@/components/products-browser";
import { breadcrumbJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Furniture and electronics catalogue",
  description:
    "Browse the Deepak Enterprises catalogue of furniture and home electronics from Saila Khurd, Punjab. Guide prices in Indian rupees. Enquire on WhatsApp.",
  path: "/products",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Catalogue", path: "/products" },
        ])}
      />
      <Suspense fallback={<div className="mx-auto max-w-6xl px-5 py-24 text-sm text-muted">Opening the catalogue…</div>}>
        <ProductsBrowser />
      </Suspense>
    </>
  );
}
