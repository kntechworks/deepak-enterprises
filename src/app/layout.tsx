import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Deepak Enterprises | Furniture & Electronics in Saila Khurd",
    template: "%s | Deepak Enterprises",
  },
  description:
    "Deepak Enterprises is a furniture and electronics store on Main Market, Saila Khurd, Punjab 144529. Sofas, beds, televisions, refrigerators, and home appliances.",
  applicationName: "Deepak Enterprises",
  keywords: [
    "Deepak Enterprises",
    "furniture shop Saila Khurd",
    "electronics store Saila Khurd",
    "sofa bed dining Hoshiarpur",
    "television refrigerator washing machine Saila Khurd",
  ],
  openGraph: {
    title: "Deepak Enterprises | Furniture & Electronics in Saila Khurd",
    description: "Furniture and electronics on Main Market, Saila Khurd, Punjab.",
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f3eee6",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
