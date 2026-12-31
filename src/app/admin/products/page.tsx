import type { Metadata } from "next";
import { ProductList } from "@/components/admin/product-list";

export const metadata: Metadata = { title: "Products", robots: { index: false, follow: false } };

export default function Page() {
  return <ProductList />;
}
