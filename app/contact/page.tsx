import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Contact Smart Finds",
  description: "Contact Smart Finds for website, privacy and product-discovery enquiries.",
  alternates: { canonical: "/contact" },
};
export default function Contact() {
  return <main className="legal">
    <Link href="/">← Smart Finds</Link>
    <h1>Contact Smart Finds</h1>
    <p>For general questions about the website, product listings, affiliate disclosures or privacy requests, contact Smart Finds through our TikTok account:</p>
    <p><a href="https://www.tiktok.com/@my_heart_42" target="_blank" rel="noopener noreferrer">TikTok: @my_heart_42 ↗</a></p>
    <p>Please do not send passwords, bank details, payment card information, one-time verification codes or identity documents through social media messages.</p>
    <p>For an order, delivery, refund or warranty issue, contact the retailer that processed your purchase. Smart Finds does not have access to retailer order records.</p>
    <p>We will publish a dedicated business email address here once one is configured and monitored.</p>
    <p><Link href="/privacy">Privacy Policy</Link> · <Link href="/terms">Terms of Use</Link></p>
  </main>;
}
