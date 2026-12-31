import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-5">
      <Logo />
      <h1 className="mt-8 text-5xl">That page is not on the site.</h1>
      <Link href="/" className="mt-6 text-sm text-gold-deep">
        Back to Deepak Enterprises
      </Link>
    </div>
  );
}
