import type { Metadata } from "next";
import { SettingsForm } from "@/components/admin/settings-form";

export const metadata: Metadata = { title: "Shop details" };

export default function Page() {
  return <SettingsForm />;
}
