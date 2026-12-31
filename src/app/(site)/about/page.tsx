import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { AboutView } from "@/components/about-view";
import { breadcrumbJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About the shop",
  description:
    "Deepak Enterprises is a furniture and electronics shop on Main Market, Saila Khurd, Punjab 144529. Browse the catalogue from anywhere in India or abroad.",
  path: "/about",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <AboutView />
    </>
  );
}
