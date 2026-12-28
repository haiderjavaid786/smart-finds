import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://smart-finds.smartfinds-official.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Smart Finds | Practical Tech, Gadgets & Everyday Finds",
    template: "%s | Smart Finds",
  },
  description:
    "Discover practical tech, useful gadgets and carefully selected everyday products. Explore clear product details and find ideas worth keeping with Smart Finds.",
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
    title: "Smart Finds | Practical Tech, Gadgets & Everyday Finds",
    description:
      "Discover practical tech, useful gadgets and carefully selected everyday products.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Smart Finds | Practical Tech, Gadgets & Everyday Finds",
    description:
      "Discover practical tech, useful gadgets and carefully selected everyday products.",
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
      <body>{children}</body>
    </html>
  );
}
