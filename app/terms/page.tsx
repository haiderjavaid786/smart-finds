import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Read the terms for using Smart Finds product discovery and affiliate links.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function Terms() {
  return (
    <main className="legal">
      <Link href="/">← Smart Finds</Link>
      <h1>Terms of Use</h1>
      <p>Smart Finds provides product discovery information for general informational purposes. Product availability, prices, features and merchant policies can change; verify details with the seller before purchasing.</p>
      <p>Users must provide accurate account information, protect their login credentials and not misuse the service.</p>
      <p>Some links may be affiliate links. Smart Finds may earn a commission from qualifying purchases at no additional cost to the buyer. Affiliate relationships will be disclosed where required.</p>
      <p>These starter terms must be reviewed and adapted by the site owner before public launch.</p>
    </main>
  );
}
