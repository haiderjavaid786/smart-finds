import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "Shipping, delivery, cancellations and returns for products discovered through Smart Finds.",
  alternates: { canonical: "/shipping-returns" },
};
export default function ShippingReturns() {
  return <main className="legal">
    <Link href="/">← Smart Finds</Link>
    <h1>Shipping & Returns</h1>
    <p><strong>Last updated: December 17, 2026</strong></p>
    <h2>Who ships the product?</h2>
    <p>Smart Finds does not stock, pack or ship the products featured on this website. The retailer or seller shown on the destination website is responsible for order fulfilment, shipping options and delivery updates.</p>
    <h2>Delivery destinations and estimates</h2>
    <p>Shipping availability, delivery times, costs, tracking, customs duties and import taxes depend on the seller, product, stock and destination. We cannot promise delivery to a particular country or provide a reliable delivery estimate unless the retailer confirms it for the specific order. Check the retailer's checkout and shipping policy before paying.</p>
    <h2>Returns, refunds and cancellations</h2>
    <p>Requests to cancel, return, exchange or refund an order must be made to the retailer that accepted payment. Its return window, product condition requirements, exclusions and refund method apply, subject to consumer rights that cannot legally be excluded.</p>
    <h2>Damaged, missing or incorrect orders</h2>
    <p>Contact the retailer's customer service using the order confirmation or official website. Smart Finds cannot view retailer orders or issue refunds.</p>
    <h2>Before ordering</h2>
    <p>Confirm the seller's identity, product details, final price, delivery country, delivery charges, customs/import fees and return rules. Be cautious of anyone asking you to pay a private bank account outside the retailer's official checkout.</p>
    <p>See our <Link href="/payments">Payments page</Link> and <Link href="/terms">Terms of Use</Link>.</p>
  </main>;
}
