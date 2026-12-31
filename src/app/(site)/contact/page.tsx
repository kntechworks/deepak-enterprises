import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { ContactView } from "@/components/contact-view";
import { breadcrumbJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact the shop",
  description:
    "Contact Deepak Enterprises on Main Market, Saila Khurd, Punjab. WhatsApp +91 98726 04473 about a piece in the furniture and electronics catalogue.",
  path: "/contact",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <ContactView />
    </>
  );
}
