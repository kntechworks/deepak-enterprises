import type { Metadata } from "next";
import { ProductEditor } from "@/components/admin/product-editor";

export const metadata: Metadata = { title: "Edit product" };

export default function Page() {
  return <ProductEditor />;
}
