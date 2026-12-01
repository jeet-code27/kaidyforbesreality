import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { FloatingCall } from "@/components/ui/FloatingCall";

const heading = Outfit({
  variable: "--font-heading-family",
  subsets: ["latin"],
});

const body = Plus_Jakarta_Sans({
  variable: "--font-body-family",
  subsets: ["latin"],
});

const serif = Playfair_Display({
  variable: "--font-serif-family",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: "#0B1A33",
};

export const metadata: Metadata = {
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
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Kaidy Forbes Realty",
    title: "Kaidy Forbes | REALTOR® in Massachusetts",
    description: "Buying, selling, renting and investing across Massachusetts with Keller Williams Elite.",
    images: [{ url: "/images/kaidy-forbes-portrait-office.webp", alt: "Kaidy Forbes, REALTOR" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <FloatingCall />
      </body>
    </html>
  );
}
