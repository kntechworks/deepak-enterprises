import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Deepak Enterprises | Furniture & Electronics in Saila Khurd, Punjab",
  description:
    "Furniture and home electronics from Deepak Enterprises in Saila Khurd, Punjab. Browse sofas, beds, dining, televisions, refrigerators and appliances. Guide prices in INR. Enquire on WhatsApp.",
  path: "/",
  absoluteTitle: true,
});

export default function Page() {
  return <HomePage />;
}
