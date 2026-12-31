import type { Metadata } from "next";
import { EnquiryList } from "@/components/admin/enquiry-list";

export const metadata: Metadata = { title: "Enquiries", robots: { index: false, follow: false } };

export default function Page() {
  return <EnquiryList />;
}
