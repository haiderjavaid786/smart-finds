"use client";
import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { supabaseBrowser } from "@/lib/supabase";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const sb = supabaseBrowser();
    let active = true;
    const checkSession = async () => {
      const { data, error } = await sb.auth.getSession();
      if (!active) return;
      setReady(Boolean(data.session) && !error);
      if (error || !data.session) {
        setMessage("This reset link is invalid or has expired. Request a new password reset email.");
      }
    };
    void checkSession();
    const { data: listener } = sb.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === "PASSWORD_RECOVERY" || session) {
        setReady(true);
        setMessage("");
      }
    });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  async function updatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== confirmPassword) {
      setMessage("The passwords do not match.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const { error } = await supabaseBrowser().auth.updateUser({ password });
      if (error) throw error;
      await supabaseBrowser().auth.signOut();
      setMessage("Your password has been updated. Return to Smart Finds and log in with your new password.");
      setPassword("");
      setConfirmPassword("");
      setReady(false);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update your password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="accountPage">
      <Link href="/" className="logo">✦ SMART FINDS</Link>
      <section className="authCard" style={{ maxWidth: 460, margin: "55px auto" }}>
        <h1 style={{ fontSize: 28, marginBottom: 8 }}>Set a new password</h1>
        <p className="muted">Choose a new password for your Smart Finds account.</p>
        {ready ? (
          <form onSubmit={updatePassword}>
            <label htmlFor="new-password">New password</label>
            <input id="new-password" type="password" autoComplete="new-password" minLength={12} required value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 12 characters" />
            <label htmlFor="confirm-password">Confirm new password</label>
            <input id="confirm-password" type="password" autoComplete="new-password" minLength={12} required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Enter it again" />
            <button className="primary full" disabled={busy}>{busy ? "Please wait…" : "Update password →"}</button>
          </form>
        ) : (
          <p className="muted">Open the newest password reset link from your email. If it has expired, return to the login page and request another one.</p>
        )}
        {message && <p className="message" role="status">{message}</p>}
        <Link className="textButton" href="/#account">← Back to login</Link>
      </section>
    </main>
  );
}
