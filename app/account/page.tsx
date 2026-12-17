"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Saved = {
  product_id: string;
  name: string;
  category: string;
  description: string;
  affiliate_url: string | null;
};

export default function Account() {
  const [items, setItems] = useState<Saved[]>([]);
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("Loading your account…");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const response = await fetch("/api/saved-products", { cache: "no-store" });
        const data = await response.json() as { email?: string; items?: Saved[]; error?: string };
        if (!response.ok) throw new Error(data.error || "Please log in to view your saved finds.");
        if (!active) return;
        setEmail(data.email || "");
        setItems(data.items || []);
        setMsg("");
      } catch (error) {
        if (active) setMsg(error instanceof Error ? error.message : "Could not load your account.");
      }
    }
    void load();
    return () => { active = false; };
  }, []);

  return (
    <main className="accountPage">
      <header className="top"><Link className="logo" href="/">✦ SMART FINDS</Link><Link href="/">← Back to home</Link></header>
      <h1>My saved finds</h1>
      <p className="muted">{email}</p>
      {msg && <p>{msg}</p>}
      <div className="savedGrid">
        {items.map(item => <article className="product" key={item.product_id}>
          <div className="productBody">
            <small>{item.category}</small>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            {item.affiliate_url && <a href={item.affiliate_url} target="_blank" rel="noopener noreferrer sponsored">View find ↗</a>}
          </div>
        </article>)}
      </div>
      {!msg && !items.length && <p>You haven't saved any finds yet. <Link href="/#discover">Explore products</Link>.</p>}
    </main>
  );
}
