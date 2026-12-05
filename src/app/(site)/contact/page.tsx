import type { Metadata } from "next";
import { ContactView } from "@/components/contact-view";

export const metadata: Metadata = {
  title: "Visit",
  description: "Deepak Enterprises, Main Market Hsp, Saila Khurd, Punjab 144529. Call 098726 04473.",
};

export default function Page() {
  return <ContactView />;
}
