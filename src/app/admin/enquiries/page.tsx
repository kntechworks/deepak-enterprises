import type { Metadata } from "next";
import { EnquiryList } from "@/components/admin/enquiry-list";

export const metadata: Metadata = { title: "Enquiries" };

export default function Page() {
  return <EnquiryList />;
}
