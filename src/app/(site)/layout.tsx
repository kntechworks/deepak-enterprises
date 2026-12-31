import { JsonLd } from "@/components/json-ld";
import { MobileBar, SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { publishedCatalog } from "@/lib/catalog-server";
import { storeJsonLd, websiteJsonLd } from "@/lib/schema";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { settings } = await publishedCatalog();
  return (
    <>
      <JsonLd data={[storeJsonLd(settings), websiteJsonLd()]} />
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
