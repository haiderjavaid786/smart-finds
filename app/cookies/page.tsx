import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Information about essential cookies and browser storage used by Smart Finds.",
  alternates: { canonical: "/cookies" },
};
export default function Cookies() {
  return <main className="legal">
    <Link href="/">← Smart Finds</Link>
    <h1>Cookie Policy</h1>
    <p><strong>Last updated: December 17, 2026</strong></p>
    <p>This page explains how Smart Finds may use cookies and similar browser technologies.</p>
    <h2>Essential technologies</h2>
    <p>Our sign-in and account features use Supabase authentication. Essential cookies or browser storage may be needed to keep a session secure, remember authentication state and make core features work. Blocking these technologies may prevent account features from working correctly.</p>
    <h2>Analytics and advertising</h2>
    <p>We do not describe non-essential analytics or advertising cookies as active unless and until those tools are actually installed. If we add analytics, advertising pixels or other non-essential tracking, we will update this page and provide any notice, consent or opt-out controls required by applicable law.</p>
    <h2>Managing cookies</h2>
    <p>You can manage or delete cookies through your browser settings. Removing essential cookies may sign you out or affect site functionality.</p>
    <p>For more details about personal information, read our <Link href="/privacy">Privacy Policy</Link> or use our <Link href="/contact">Contact page</Link>.</p>
  </main>;
}
