import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: "How Smart Finds uses affiliate links and may earn commissions from qualifying purchases.",
  alternates: { canonical: "/affiliate-disclosure" },
};
export default function AffiliateDisclosure() {
  return <main className="legal">
    <Link href="/">← Smart Finds</Link>
    <h1>Affiliate Disclosure</h1>
    <p><strong>Last updated: December 17, 2026</strong></p>
    <p>Smart Finds may use affiliate links to products and retailers. If you click an affiliate link and make a qualifying purchase, we may receive a commission from the retailer. You do not pay an extra fee because of our commission.</p>
    <p>We aim to make affiliate relationships clear near relevant product recommendations and links. A link may be an affiliate link even if the retailer's checkout takes place on another website.</p>
    <p>Our editorial descriptions and opinions should be honest and based on the information available to us. A commission does not guarantee a product's performance, quality, safety, availability or suitability, and it does not mean a brand or retailer sponsors or endorses Smart Finds.</p>
    <h2>Amazon Associates</h2>
    <p>Smart Finds is not currently representing itself as an approved Amazon Associate. If Smart Finds joins the Amazon Associates Program, the required Amazon statement will be added prominently before Amazon affiliate links are used, in accordance with the current program rules.</p>
    <p>Retailer prices, stock, shipping, taxes and terms can change. Confirm all details on the retailer's website before purchasing.</p>
    <p>Questions? Visit our <Link href="/contact">Contact page</Link>. See also our <Link href="/terms">Terms of Use</Link>.</p>
  </main>;
}
