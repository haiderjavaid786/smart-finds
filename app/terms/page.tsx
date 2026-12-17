import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Rules for using Smart Finds, product information, affiliate links and third-party retailer websites.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <main className="legal">
      <Link href="/">← Smart Finds</Link>
      <h1>Terms of Use</h1>
      <p><strong>Last updated: December 17, 2026</strong></p>
      <p>Welcome to Smart Finds. By accessing or using this website, you agree to these Terms. If you do not agree, please do not use the website.</p>
      <h2>1. What Smart Finds provides</h2>
      <p>Smart Finds publishes product discoveries, descriptions, editorial opinions and links to third-party retailers. Content is provided for general information and shopping research only. We may change, suspend or remove website features or content at any time.</p>
      <h2>2. We are not the seller</h2>
      <p>Unless we clearly state otherwise on a particular page, Smart Finds does not own inventory, sell products, accept product orders, collect purchase payments, arrange delivery, or handle returns and warranties. Purchases are made directly with the retailer. The retailer's checkout terms, shipping rules, taxes, customs charges, cancellation rights, return policy and customer support apply to that purchase.</p>
      <h2>3. Product information and availability</h2>
      <p>We aim to make descriptions useful and accurate, but product specifications, images, prices, discounts, stock and delivery estimates can change and may contain errors. Always confirm current details on the retailer's website before buying. We do not guarantee that a product will be available, suitable for your needs, safe for every use or delivered by a particular date.</p>
      <h2>4. Affiliate links and advertising</h2>
      <p>Some links may be affiliate links. If you click one and make a qualifying purchase, Smart Finds may earn a commission at no additional cost to you. Affiliate relationships do not guarantee a product's quality or mean that a retailer or manufacturer endorses Smart Finds. See our <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>.</p>
      <h2>5. Third-party websites</h2>
      <p>Retailers and other external websites are operated independently. We are not responsible for their content, privacy practices, security, prices, products, checkout, delivery, customer service or policies. Your dealings with them are between you and that third party.</p>
      <h2>6. Accounts and acceptable use</h2>
      <p>You must provide an email address you control, keep your sign-in credentials private and promptly tell us if you suspect unauthorised access. You must not misuse the website, interfere with its operation, attempt unauthorised access, upload malicious code, scrape or copy content at scale, impersonate another person, or use the service for unlawful, fraudulent or abusive purposes.</p>
      <h2>7. Intellectual property</h2>
      <p>Unless otherwise stated, Smart Finds' original site design, text and branding belong to Smart Finds or its licensors. Product names, trademarks, images and other materials may belong to their respective owners. Do not copy or reuse content unless you have the necessary permission or a legal right to do so.</p>
      <h2>8. Disclaimers</h2>
      <p>The website is provided on an “as available” basis. To the extent permitted by law, we disclaim warranties that the service will be uninterrupted, error-free, completely accurate or suitable for a particular purpose. Nothing in these Terms excludes rights that cannot legally be excluded.</p>
      <h2>9. Limitation of liability</h2>
      <p>To the extent permitted by applicable law, Smart Finds is not liable for indirect or consequential loss, loss of profits or data, or problems arising from a third-party product, retailer, payment, delivery or external website. Nothing in these Terms limits liability where the law does not allow it to be limited.</p>
      <h2>10. Changes, suspension and contact</h2>
      <p>We may update these Terms and will post the revised version here. We may suspend access where reasonably necessary for security, maintenance or misuse. Questions can be sent through our <Link href="/contact">Contact page</Link>.</p>
      <p><Link href="/privacy">Privacy Policy</Link> · <Link href="/payments">Payments</Link> · <Link href="/shipping-returns">Shipping & Returns</Link></p>
      <p><em>These website terms are a general starter document, not legal advice. The owner should obtain a review for the laws that apply to the business and its target markets before relying on them.</em></p>
    </main>
  );
}
