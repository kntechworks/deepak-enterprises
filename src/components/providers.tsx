"use client";

import { AuthProvider } from "@/lib/auth";
import { CatalogProvider } from "@/lib/catalog";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CatalogProvider>{children}</CatalogProvider>
    </AuthProvider>
  );
}
