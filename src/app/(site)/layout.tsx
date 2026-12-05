import { MobileBar, SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { DEFAULT_SETTINGS } from "@/lib/seed";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Deepak Enterprises",
  description: "Furniture and electronics store in Saila Khurd, Punjab.",
  telephone: DEFAULT_SETTINGS.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: DEFAULT_SETTINGS.addressLine,
    addressLocality: DEFAULT_SETTINGS.locality,
    addressRegion: DEFAULT_SETTINGS.region,
    postalCode: DEFAULT_SETTINGS.postalCode,
    addressCountry: "IN",
  },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-card focus:px-3 focus:py-2">
        Skip to content
      </a>
      <SiteHeader />
      <main id="content" className="pb-16 md:pb-0">
        {children}
      </main>
      <SiteFooter />
      <MobileBar />
    </>
  );
}
