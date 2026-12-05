"use client";

import { EnquiryForm } from "@/components/enquiry-form";
import { StorePanel } from "@/components/store-panel";
import { useCatalog } from "@/lib/catalog";

export function ContactView() {
  const { settings } = useCatalog();
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">Visit the shop</p>
      <h1 className="mt-3 text-5xl sm:text-6xl">Come to Main Market, or send a note.</h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
        Deepak Enterprises is at {settings.addressLine}, {settings.locality}, {settings.region} {settings.postalCode}. Call {settings.phoneDisplay} if you want to know what is in stock today.
      </p>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <EnquiryForm />
        <StorePanel />
      </div>
    </div>
  );
}
