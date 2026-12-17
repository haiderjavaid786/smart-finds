import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Payments & Purchases",
  description: "Understand how purchases and payments work when using Smart Finds affiliate links.",
  alternates: { canonical: "/payments" },
};
export default function Payments() {
  return <main className="legal">
    <Link href="/">← Smart Finds</Link>
    <h1>Payments & Purchases</h1>
    <p><strong>Last updated: December 17, 2026</strong></p>
    <h2>Smart Finds does not take product payments</h2>
    <p>Smart Finds is a product-discovery and affiliate website, not an online checkout store. We do not currently accept customer payments, bank transfers, card payments, deposits or cash for products. Do not send money to a person claiming to collect product payment on behalf of Smart Finds.</p>
    <h2>How to buy a product</h2>
    <ol>
      <li>Open the product's retailer link from Smart Finds.</li>
      <li>Check the seller, final price, currency, taxes, shipping destination, delivery estimate and return terms on the retailer's own website.</li>
      <li>Complete payment only through the retailer's official checkout and follow that retailer's payment instructions.</li>
    </ol>
    <h2>Bank details and affiliate earnings</h2>
    <p>We will never ask visitors to publish or send bank account numbers, card details, passwords, one-time codes or online banking credentials through Smart Finds. Affiliate commissions, if earned, are paid by the relevant affiliate program under its own payout rules. Any payout banking or tax information must be entered only in that program's verified, private account dashboard — never on a public Smart Finds page.</p>
    <h2>Refunds and payment disputes</h2>
    <p>Because the retailer processes the purchase, contact that retailer for payment confirmation, cancellations, refunds, chargebacks, invoices or order problems. Smart Finds cannot access or change a retailer's order.</p>
    <p>See <Link href="/shipping-returns">Shipping & Returns</Link> and our <Link href="/terms">Terms of Use</Link>.</p>
  </main>;
}
