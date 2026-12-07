import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { FloatingCall } from "@/components/ui/FloatingCall";
import { SITE } from "@/data/content";
import { Analytics } from "@vercel/analytics/next";

const display = Cormorant_Garamond({
  variable: "--font-display-family",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const body = Manrope({
  variable: "--font-body-family",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Kaidy Forbes | REALTOR® in Massachusetts · Keller Williams Elite",
    template: "%s | Kaidy Forbes Realty",
  },
  description:
    "Kaidy Forbes is a Massachusetts REALTOR® with Keller Williams Elite helping clients buy, sell, rent and invest, from Taunton to Boston. See the 116 Lucerne St 9% cap rate multifamily and current rentals.",
  keywords: [
    "Kaidy Forbes",
    "Kaidy Forbes Realtor",
    "Massachusetts Realtor",
    "Taunton MA real estate agent",
    "Boston multifamily for sale",
    "Keller Williams Elite",
    "Boston investment property",
    "Massachusetts rentals",
  ],
  appleWebApp: { title: "kaidyforbesreality.com" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Kaidy Forbes Realty",
    title: "Kaidy Forbes | REALTOR® in Massachusetts",
    description: "Buying, selling, renting and investing across Massachusetts with Keller Williams Elite.",
    images: [{ url: "/images/kaidy-forbes-portrait-suit.webp", alt: "Kaidy Forbes, REALTOR" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <FloatingCall />
        <Analytics />
      </body>
    </html>
  );
}
