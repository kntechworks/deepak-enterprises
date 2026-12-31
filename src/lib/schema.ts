import { streetLine } from "@/lib/format";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import type { Category, Product, StoreSettings } from "@/lib/types";

export function storeJsonLd(settings: StoreSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": `${SITE_URL}/#store`,
    name: SITE_NAME,
    url: SITE_URL,
    image: absoluteUrl("/og.png"),
    logo: absoluteUrl("/logo-mark.png"),
    description: "Furniture and electronics catalogue from Saila Khurd, Punjab, India.",
    telephone: settings.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: streetLine(settings.addressLine),
      addressLocality: settings.locality,
      addressRegion: settings.region,
      postalCode: settings.postalCode,
      addressCountry: "IN",
    },
    areaServed: "IN",
    currenciesAccepted: "INR",
    priceRange: "₹₹",
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#store` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productJsonLd(product: Product, category: Category | null, settings: StoreSettings) {
  const url = absoluteUrl(`/products/${product.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description || product.summary,
    image: product.images.length ? product.images : [absoluteUrl("/og.png")],
    sku: product.id,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : { "@type": "Brand", name: SITE_NAME },
    category: category?.name,
    url,
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "INR",
      ...(product.price != null ? { price: product.price } : {}),
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
      seller: { "@type": "Organization", name: SITE_NAME, telephone: settings.phoneTel },
    },
  };
}

export function categoryJsonLd(category: Category, products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.name,
    description: category.description,
    url: absoluteUrl(`/categories/${category.slug}`),
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/products/${product.slug}`),
        name: product.name,
      })),
    },
  };
}
