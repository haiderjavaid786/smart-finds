import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://smart-finds.smartfinds-official.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Smart Finds | Useful Products & Everyday Gadgets",
    template: "%s | Smart Finds",
  },
  description:
    "Discover useful products, clever gadgets and practical everyday finds. Explore thoughtfully collected ideas and save your favourites with Smart Finds.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Smart Finds",
    title: "Smart Finds | Useful Products & Everyday Gadgets",
    description:
      "Discover useful products, clever gadgets and practical everyday finds.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Smart Finds | Useful Products & Everyday Gadgets",
    description:
      "Discover useful products, clever gadgets and practical everyday finds.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token":"fc716d2cdde549bcb86ad6d90bccc928"}'
        />
      </body>
    </html>
  );
}
