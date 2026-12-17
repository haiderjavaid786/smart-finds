import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Smart Finds collects, uses and protects information when you browse, create an account or save products.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <main className="legal">
      <Link href="/">← Smart Finds</Link>
      <h1>Privacy Policy</h1>
      <p><strong>Last updated: December 17, 2026</strong></p>
      <p>This policy explains how Smart Finds (“Smart Finds”, “we”, “us”) handles information when you visit smartfinds-official.netlify.app, create an account or use our product-discovery features.</p>
      <h2>1. Who we are and what we do</h2>
      <p>Smart Finds is a product-discovery and affiliate-content website. We introduce visitors to products and may link to independent retailers. Unless a page expressly says otherwise, Smart Finds is not the seller, manufacturer, delivery company or payment processor for those products.</p>
      <h2>2. Information we collect</h2>
      <ul>
        <li><strong>Account information:</strong> email address and authentication-related information when you register or sign in.</li>
        <li><strong>Saved items:</strong> products you choose to save to your account.</li>
        <li><strong>Messages:</strong> information you choose to send when contacting us.</li>
        <li><strong>Technical information:</strong> basic device, browser, security and request information that may be processed by our hosting, authentication or security providers.</li>
      </ul>
      <p>Do not send us passwords, bank account details, card numbers, government ID numbers or other sensitive information through messages or product forms.</p>
      <h2>3. How we use information</h2>
      <p>We use information to operate account sign-in, show saved products, maintain website security, respond to enquiries, troubleshoot errors and improve the service. We do not need your bank details to let you browse or save products.</p>
      <h2>4. Service providers and external links</h2>
      <p>Our website uses Supabase for authentication and database services and Netlify for hosting and delivery. These providers process information as needed to provide their services under their own terms and privacy notices. When you follow a retailer or affiliate link, that retailer may collect information under its own privacy policy. We do not control third-party websites.</p>
      <h2>5. AI shopping assistant</h2>
      <p>If you use the AI shopping assistant, the message you type and limited public product-catalogue information may be sent to Google Gemini to generate a reply. Do not enter passwords, payment details, private contact information or sensitive personal information into the assistant. The assistant may make mistakes; verify product details, prices, availability and delivery information with the retailer. Google may process prompts under the terms of the Gemini API plan used by Smart Finds. On Google\u2019s unpaid API tier, submitted prompts and generated replies may be used to improve Google products and may be reviewed by human reviewers. Do not submit personal, sensitive or confidential information. See <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer">Google\u2019s Gemini API billing and data-use information</a>.</p>
      <h2>6. Cookies and similar technologies</h2>
      <p>Essential browser storage or cookies may be used to support sign-in, security and core website functions. If analytics, advertising pixels or other non-essential tracking tools are added in the future, this policy and the cookie information will be updated and any consent controls required by applicable law will be provided.</p>
      <p>See our <Link href="/cookies">Cookie Policy</Link> for more information.</p>
      <h2>7. Sharing and selling information</h2>
      <p>We do not sell personal information. We may disclose limited information to service providers that operate the website, when required by law, to protect rights and security, or as part of a genuine business transfer. We do not give retailers your Smart Finds account password.</p>
      <h2>8. Retention and security</h2>
      <p>We keep information for as long as reasonably needed to provide the service, maintain security, resolve disputes and meet legal obligations. We use service-provider security controls, but no internet transmission or storage system can be guaranteed completely secure.</p>
      <h2>9. Your choices and requests</h2>
      <p>You can stop using the website at any time. You may request access, correction or deletion of account information, subject to applicable law and reasonable identity verification. Account deletion may require manual processing; it is not currently an automated self-service feature. Contact us through the channel on our <Link href="/contact">Contact page</Link>.</p>
      <h2>10. Children and international visitors</h2>
      <p>Smart Finds is not intended for children under 13, and we do not knowingly seek to collect their personal information. Our service may be accessed from different countries; information may be processed in countries where our service providers operate.</p>
      <h2>11. Changes and contact</h2>
      <p>We may update this policy when our services or legal requirements change. The updated date will appear at the top of this page. For privacy questions, use our <Link href="/contact">Contact page</Link>.</p>
      <p><Link href="/terms">Terms of Use</Link> · <Link href="/affiliate-disclosure">Affiliate Disclosure</Link> · <Link href="/cookies">Cookie Policy</Link></p>
    </main>
  );
}
