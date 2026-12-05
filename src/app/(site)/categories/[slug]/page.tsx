import type { Metadata } from "next";
import { CategoryView } from "@/components/category-view";

export const metadata: Metadata = {
  title: "Category",
};

export default function Page() {
  return <CategoryView />;
}
