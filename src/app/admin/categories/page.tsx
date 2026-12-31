import type { Metadata } from "next";
import { CategoryManager } from "@/components/admin/category-manager";

export const metadata: Metadata = { title: "Categories", robots: { index: false, follow: false } };

export default function Page() {
  return <CategoryManager />;
}
