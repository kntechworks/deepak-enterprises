import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsBrowser } from "@/components/products-browser";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse furniture and electronics at Deepak Enterprises, Main Market, Saila Khurd.",
};

export default function Page() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-5 py-24 text-sm text-muted">Loading the catalog…</div>}>
      <ProductsBrowser />
    </Suspense>
  );
}
