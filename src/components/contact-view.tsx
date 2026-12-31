"use client";

import { EnquiryForm } from "@/components/enquiry-form";
import { PageIntro } from "@/components/page-intro";
import { StorePanel } from "@/components/store-panel";
import { useCatalog } from "@/lib/catalog";
import { displayPhone, fullAddress } from "@/lib/format";

export function ContactView() {
  const { settings } = useCatalog();
  const phone = displayPhone(settings.phoneDisplay, settings.phoneTel);
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Write from anywhere, or visit the shop."
        copy={`Deepak Enterprises is at ${fullAddress(settings)}. If you are outside India, WhatsApp is the simplest way to ask about a piece. You can also call ${phone}.`}
      />
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-2">
        <EnquiryForm />
        <StorePanel />
      </div>
    </>
  );
}
