import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";

export const metadata: Metadata = {
  title: { absolute: "Deepak Enterprises | Furniture & Electronics in Saila Khurd" },
  description:
    "Furniture and electronics on Main Market, Saila Khurd. See sofas, beds, dining, televisions, refrigerators, and home appliances, then call 098726 04473.",
};

export default function Page() {
  return <HomePage />;
}
