import type { Metadata } from "next";
import { AboutView } from "@/components/about-view";

export const metadata: Metadata = {
  title: "About",
  description: "Deepak Enterprises is a furniture and electronics store on Main Market in Saila Khurd, Punjab.",
};

export default function Page() {
  return <AboutView />;
}
