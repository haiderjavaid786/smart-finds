"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase";

type SavedProduct = {
  product_id: string;
  created_at: string;
  products: {
    name: string;
    category: string;
    description: string;
    image_url: string | null;
    affiliate_url: string | null;
  } | null;
};
type Tab = "overview" | "saved" | "profile" | "security";
const navigation: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "▦" },
  { id: "saved", label: "Saved finds", icon: "♡" },
  { id: "profile", label: "My profile", icon: "◉" },
  { id: "security", label: "Security", icon: "⌑" },
];

export default function Account() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [email, setEmail] = useState("");
  const [joinedAt, setJoinedAt] = useState("");
  const [items, setItems] = useState<SavedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const loadAccount = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const sb = supabaseBrowser();
      const { data: { user }, error: authError } = await sb.auth.getUser();
      if (authError || !user) { router.replace("/?auth=required"); return; }
      setEmail(user.email ?? "");
      setJoinedAt(user.created_at ?? "");
      const { data, error: savedError } = await sb.from("saved_products")
        .select("product_id,created_at,products(name,category,description,image_url,affiliate_url)")
        .eq("user_id", user.id).order("created_at", { ascending: false });
      if (savedError) throw savedError;
      setItems((data ?? []) as unknown as SavedProduct[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't load your account.");
    } finally { setLoading(false); }
  }, [router]);

  useEffect(() => { void loadAccount(); }, [loadAccount]);
  const firstName = useMemo(() => {
    const local = email.split("@")[0] || "there";
    return local.split(/[._-]/)[0].replace(/\d+/g, "") || "there";
  }, [email]);

  async function signOut() {
    setBusy(true);
    const { error: signOutError } = await supabaseBrowser().auth.signOut();
    if (signOutError) { setNotice(signOutError.message); setBusy(false); return; }
    router.replace("/");
    router.refresh();
  }

  async function changePassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setNotice("");
    if (newPassword.length < 12) { setNotice("Use at least 12 characters for your new password."); return; }
    if (newPassword !== confirmPassword) { setNotice("Your passwords don't match."); return; }
    setBusy(true);
    const { error: updateError } = await supabaseBrowser().auth.updateUser({ password: newPassword });
    setBusy(false);
    if (updateError) { setNotice(updateError.message); return; }
    setNewPassword(""); setConfirmPassword(""); setNotice("Your password has been updated successfully.");
  }

  async function removeSaved(productId: string) {
    setNotice("");
    const { data: { user } } = await supabaseBrowser().auth.getUser();
    if (!user) { router.replace("/?auth=required"); return; }
    const { error: deleteError } = await supabaseBrowser().from("saved_products")
      .delete().eq("user_id", user.id).eq("product_id", productId);
    if (deleteError) { setNotice(deleteError.message); return; }
    setItems((current) => current.filter((item) => item.product_id !== productId));
    setNotice("Removed from your saved finds.");
  }

  return (
    <main className="dashboardShell">
      <aside className="dashboardSidebar">
        <Link className="dashboardBrand" href="/"><span>✦</span> SMART FINDS</Link>
        <div className="dashboardSideLabel">YOUR WORKSPACE</div>
        <nav className="dashboardNav" aria-label="Account navigation">
          {navigation.map((item) => <button key={item.id} type="button" className={tab === item.id ? "active" : ""} onClick={() => { setTab(item.id); setNotice(""); }}>
            <span className="dashboardNavIcon">{item.icon}</span>{item.label}{item.id === "saved" && <span className="dashboardNavCount">{items.length}</span>}
          </button>)}
        </nav>
        <div className="dashboardSidebarBottom">
          <div className="dashboardHelp"><span>✧</span><strong>Discover something useful.</strong><p>Your next favourite find might be one click away.</p><Link href="/#discover">Explore collection ↗</Link></div>
          <Link className="dashboardBackLink" href="/">← Back to Smart Finds</Link>
        </div>
      </aside>
      <section className="dashboardMain">
        <header className="dashboardTopbar">
          <div><span className="dashboardEyebrow">PERSONAL ACCOUNT</span><div className="dashboardBreadcrumb">My account <span>/</span> {navigation.find((item) => item.id === tab)?.label}</div></div>
          <div className="dashboardTopActions"><span className="dashboardSecure"><i/> Secure account</span><button type="button" onClick={signOut} disabled={busy}>Sign out ↗</button></div>
        </header>
        <div className="dashboardContent">
          {loading ? <div className="dashboardLoading"><span className="dashboardSpinner"/> Loading your dashboard…</div> : error ? <div className="dashboardAlert" role="alert">{error} <button type="button" onClick={() => void loadAccount()}>Try again</button></div> : <>
            {tab === "overview" && <>
              <div className="dashboardWelcome"><div><span className="dashboardEyebrow">YOUR SMART FINDS SPACE</span><h1>Welcome back, {firstName} <span>✦</span></h1><p>Your personal space to keep useful discoveries close.</p></div><div className="dashboardWelcomeMark">✦</div></div>
              <div className="dashboardStats">
                <article><span className="dashboardStatIcon">♡</span><small>SAVED FINDS</small><strong>{items.length}</strong><p>Products in your collection</p></article>
                <article><span className="dashboardStatIcon">◉</span><small>MEMBER SINCE</small><strong>{joinedAt ? new Date(joinedAt).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "—"}</strong><p>Your Smart Finds journey</p></article>
                <article><span className="dashboardStatIcon">⌑</span><small>ACCOUNT STATUS</small><strong className="dashboardStatus">Active</strong><p>Your account is ready to use</p></article>
              </div>
              <div className="dashboardSectionHeading"><div><span className="dashboardEyebrow">YOUR COLLECTION</span><h2>Recently saved</h2></div><button type="button" onClick={() => setTab("saved")}>View all finds ↗</button></div>
              {items.length ? <div className="dashboardProductGrid">{items.slice(0, 3).map((item) => <SavedCard key={item.product_id} item={item} onRemove={removeSaved}/>)}</div> : <EmptySaved onExplore={() => router.push("/#discover")}/>}
              <div className="dashboardQuickLinks"><button type="button" onClick={() => setTab("profile")}><span>◉</span><div><strong>Profile details</strong><small>View your account information</small></div><b>→</b></button><button type="button" onClick={() => setTab("security")}><span>⌑</span><div><strong>Security settings</strong><small>Keep your account protected</small></div><b>→</b></button></div>
            </>}
            {tab === "saved" && <><div className="dashboardPageHeading"><span className="dashboardEyebrow">YOUR COLLECTION</span><h1>Saved finds</h1><p>All the useful discoveries you've bookmarked in one place.</p></div>{items.length ? <div className="dashboardProductGrid dashboardProductGridWide">{items.map((item) => <SavedCard key={item.product_id} item={item} onRemove={removeSaved}/>)}</div> : <EmptySaved onExplore={() => router.push("/#discover")}/>}</>}
            {tab === "profile" && <><div className="dashboardPageHeading"><span className="dashboardEyebrow">ACCOUNT DETAILS</span><h1>My profile</h1><p>Your Smart Finds account information.</p></div><div className="dashboardPanel"><div className="dashboardProfileAvatar">{email.charAt(0).toUpperCase() || "S"}</div><div className="dashboardProfileInfo"><span className="dashboardEyebrow">EMAIL ADDRESS</span><strong>{email}</strong><small>Your email is used to sign in and receive account messages.</small></div><span className="dashboardVerified">● Account active</span></div><div className="dashboardPanel dashboardInfoPanel"><div><span className="dashboardEyebrow">MEMBERSHIP</span><h3>Smart Finds member</h3><p>Thank you for being part of our community.</p></div><div><span className="dashboardEyebrow">JOINED</span><strong>{joinedAt ? new Date(joinedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "—"}</strong></div></div></>}
            {tab === "security" && <><div className="dashboardPageHeading"><span className="dashboardEyebrow">ACCOUNT PROTECTION</span><h1>Security settings</h1><p>Update your password to help keep your account safe.</p></div><div className="dashboardPanel dashboardPasswordPanel"><div className="dashboardPanelIcon">⌑</div><div><h3>Change password</h3><p>Choose a strong password with at least 12 characters.</p><form className="dashboardPasswordForm" onSubmit={changePassword}><label htmlFor="new-password">New password</label><input id="new-password" type="password" autoComplete="new-password" minLength={12} required value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="At least 12 characters"/><label htmlFor="confirm-password">Confirm new password</label><input id="confirm-password" type="password" autoComplete="new-password" minLength={12} required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Re-enter your password"/><button type="submit" disabled={busy}>{busy ? "Updating…" : "Update password →"}</button></form></div></div></>}
            {notice && <p className="dashboardNotice" role="status">{notice}</p>}
          </>}
        </div>
        <footer className="dashboardFooter"><span>© {new Date().getFullYear()} Smart Finds</span><span>Thoughtful picks for everyday life.</span><Link href="/privacy">Privacy</Link></footer>
      </section>
    </main>
  );
}

function SavedCard({ item, onRemove }: { item: SavedProduct; onRemove: (id: string) => void }) {
  const product = item.products;
  return <article className="dashboardProductCard"><div className="dashboardProductImage">{product?.image_url ? <img src={product.image_url} alt={product.name}/> : <span>✦</span>}<small>{product?.category ?? "SMART FINDS"}</small></div><div className="dashboardProductBody"><h3>{product?.name ?? "Product unavailable"}</h3><p>{product?.description ?? "This product may no longer be available."}</p><div><button type="button" onClick={() => onRemove(item.product_id)}>Remove</button>{product?.affiliate_url && <a href={product.affiliate_url} target="_blank" rel="noopener noreferrer sponsored">View find ↗</a>}</div></div></article>;
}
function EmptySaved({ onExplore }: { onExplore: () => void }) {
  return <div className="dashboardEmpty"><span>♡</span><h3>Your collection starts here</h3><p>Save products you love and they’ll be waiting for you here.</p><button type="button" onClick={onExplore}>Explore Smart Finds ↗</button></div>;
}
