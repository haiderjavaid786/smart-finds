"use client";

import { FormEvent, useState } from "react";

type Product = { name: string; category: string; description: string; price: number | null; currency: string };
type ChatMessage = { role: "user" | "assistant"; text: string };

const API_URL = "https://smart-finds-ai.smartfinds-official.workers.dev";

export default function ChatWidget({ products }: { products: Product[] }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", text: "Hi! I'm Smart Finds AI. Ask me about products, useful gadgets, or help choosing a find." },
  ]);

  async function sendMessage(event?: FormEvent) {
    event?.preventDefault();
    const message = input.trim();
    if (!message || busy) return;
    const history = messages.slice(-6);
    setMessages((current) => [...current, { role: "user", text: message }]);
    setInput("");
    setBusy(true);
    setError("");
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, products: products.slice(0, 30), history }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The assistant is temporarily unavailable.");
      if (typeof data.answer !== "string" || !data.answer.trim()) throw new Error("The assistant returned an empty reply.");
      setMessages((current) => [...current, { role: "assistant", text: data.answer }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="sf-chat-root">
      {open && (
        <section className="sf-chat-panel" aria-label="Smart Finds AI chat">
          <header className="sf-chat-head">
            <div><strong>Smart Finds AI</strong><small>Shopping assistant</small></div>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)}>×</button>
          </header>
          <div className="sf-chat-messages" aria-live="polite">
            {messages.map((item, index) => (
              <div className={item.role === "user" ? "sf-chat-bubble user" : "sf-chat-bubble"} key={index}>{item.text}</div>
            ))}
            {busy && <div className="sf-chat-bubble">Thinking…</div>}
            {error && <div className="sf-chat-error" role="alert">{error}</div>}
          </div>
          <form className="sf-chat-form" onSubmit={sendMessage}>
            <input aria-label="Message Smart Finds AI" value={input} onChange={(e) => setInput(e.target.value)} maxLength={1200} placeholder="Ask me anything…" disabled={busy} />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send message">➤</button>
          </form>
          <p className="sf-chat-note">AI can make mistakes. Check product details before buying.</p>
        </section>
      )}
      <button className="sf-chat-launch" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Close Smart Finds AI" : "Chat with Smart Finds AI"}>
        <span aria-hidden="true">{open ? "×" : "✦"}</span>{!open && <b>Ask AI</b>}
      </button>
      <style jsx>{`
        .sf-chat-root{position:fixed;right:22px;bottom:22px;z-index:1000;font-family:Arial,sans-serif}
        .sf-chat-launch{display:flex;align-items:center;gap:9px;border:0;border-radius:999px;background:#315b45;color:#fff;padding:14px 19px;box-shadow:0 8px 28px #17291f40;font-size:14px;font-weight:700;cursor:pointer}
        .sf-chat-launch span{font-size:20px;line-height:1}
        .sf-chat-panel{width:min(360px,calc(100vw - 28px));height:min(490px,calc(100dvh - 110px));display:flex;flex-direction:column;overflow:hidden;border:1px solid #e2e8df;border-radius:18px;background:#fff;box-shadow:0 18px 60px #18271f30;margin-bottom:12px}
        .sf-chat-head{display:flex;justify-content:space-between;align-items:center;padding:16px 18px;background:#315b45;color:#fff}
        .sf-chat-head strong,.sf-chat-head small{display:block}.sf-chat-head small{font-size:11px;opacity:.8;margin-top:4px}
        .sf-chat-head button{border:0;background:transparent;color:#fff;font-size:25px;cursor:pointer}
        .sf-chat-messages{flex:1;overflow-y:auto;padding:15px;background:#f8faf7;display:flex;flex-direction:column;gap:10px}
        .sf-chat-bubble{align-self:flex-start;max-width:88%;padding:11px 13px;border-radius:14px 14px 14px 4px;background:#e9f0e8;color:#25372b;font-size:13px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}
        .sf-chat-bubble.user{align-self:flex-end;background:#315b45;color:#fff;border-radius:14px 14px 4px 14px}
        .sf-chat-error{font-size:12px;color:#a33131;padding:4px 2px}
        .sf-chat-form{display:flex;gap:8px;padding:12px;border-top:1px solid #edf0eb}
        .sf-chat-form input{min-width:0;flex:1;border:1px solid #dfe5dc;border-radius:999px;padding:11px 13px;font-size:13px;outline:none;color:#25372b}
        .sf-chat-form input:focus{border-color:#315b45}
        .sf-chat-form button{width:40px;border:0;border-radius:50%;background:#315b45;color:#fff;font-size:17px;cursor:pointer}
        .sf-chat-form button:disabled{opacity:.45;cursor:not-allowed}
        .sf-chat-note{margin:0;padding:0 14px 10px;color:#8a9288;font-size:10px;text-align:center}
        @media(max-width:480px){.sf-chat-root{right:14px;bottom:14px}.sf-chat-panel{height:min(460px,calc(100dvh - 90px))}}
      `}</style>
    </div>
  );
}
