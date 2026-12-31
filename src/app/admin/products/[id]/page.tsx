import type { Metadata } from "next";
import { ProductEditor } from "@/components/admin/product-editor";

export const metadata: Metadata = { title: "Edit product", robots: { index: false, follow: false } };

export default function Page() {
  return <ProductEditor />;
}
