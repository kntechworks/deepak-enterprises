import type { Metadata } from "next";
import { AdminFrame } from "@/components/admin/shell";

export const metadata: Metadata = {
  title: "Shop admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminFrame>{children}</AdminFrame>;
}
