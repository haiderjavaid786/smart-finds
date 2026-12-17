import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Smart Finds handles account information, saved products and privacy choices.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function Privacy() {
  return (
    <main className="legal">
      <Link href="/">← Smart Finds</Link>
      <h1>Privacy Policy</h1>
      <p>Smart Finds collects the email address needed to create and manage your account. Saved finds are associated with your account so you can access them later.</p>
      <p>Authentication is provided by Supabase. We do not store your account password in our application database. Do not submit sensitive personal information through this website.</p>
      <p>Before public launch, the site owner must add a valid contact email, identify any analytics or advertising tools in use, and review this policy for the actual services and applicable laws.</p>
      <h2>Your choices</h2>
      <p>You may stop using the service and request account deletion by contacting the site owner. A verified contact address and deletion workflow must be configured before launch.</p>
    </main>
  );
}
