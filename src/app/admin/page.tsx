import type { Metadata } from "next";
import { LoginPanel } from "@/components/admin/login-panel";

export const metadata: Metadata = {
  title: "Shop login",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LoginPanel />;
}
