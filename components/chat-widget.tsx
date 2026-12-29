"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Product = { name: string; category: string; description: string; price: number | null; currency: string };
type ChatMessage = { role: "user" | "assistant"; text: string };

const API_URL = "https://smart-finds-ai.smartfinds-official.workers.dev";
const WELCOME: ChatMessage = {
  role: "assistant",
  text: "Hi! I'm Smart Finds AI. Ask me about products, useful gadgets, or help choosing a find.",
};
const SUGGESTIONS = [
  "Help me choose a useful gadget",
  "Suggest something for my home",
  "What should I look for before buying?",
];

export default function ChatWidget({ products }: { products: Product[] }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, busy, error, open]);

  async function sendMessage(event?: FormEvent, prompt?: string) {
    event?.preventDefault();
    const message = (prompt ?? input).trim();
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
      const data: { answer?: unknown; error?: unknown } = await response.json();
      if (!response.ok) {
        throw new Error(typeof data.error === "string" ? data.error : "The assistant is temporarily unavailable.");
      }
      if (typeof data.answer !== "string" || !data.answer.trim()) {
        throw new Error("The assistant returned an empty reply. Please try again.");
      }
      setMessages((current) => [...current, { role: "assistant", text: data.answer as string }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function startNewChat() {
    if (busy) return;
    setMessages([WELCOME]);
    setInput("");
    setError("");
  }

  return (
    <div className="sf-chat-root">
      {open && (
        <section className="sf-chat-panel" aria-label="Smart Finds AI chat">
          <header className="sf-chat-head">
            <div className="sf-chat-brand">
              <span className="sf-chat-mark" aria-hidden="true">✦</span>
              <div><strong>Smart Finds AI</strong><small>Shopping assistant · Here to help</small></div>
            </div>
            <div className="sf-chat-head-actions">
              <button type="button" aria-label="Start a new chat" title="New chat" onClick={startNewChat} disabled={busy}>↻</button>
              <button type="button" aria-label="Close chat" onClick={() => setOpen(false)}>×</button>
            </div>
          </header>
          <div className="sf-chat-messages" aria-live="polite" aria-relevant="additions text">
            {messages.map((item, index) => (
              <div className={item.role === "user" ? "sf-chat-bubble user" : "sf-chat-bubble"} key={index}>
                {item.text}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="sf-chat-suggestions" aria-label="Suggested questions">
                <span>Try asking</span>
                {SUGGESTIONS.map((suggestion) => (
                  <button type="button" key={suggestion} disabled={busy} onClick={() => void sendMessage(undefined, suggestion)}>
                    {suggestion} <span aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
            )}
            {busy && <div className="sf-chat-bubble sf-chat-thinking" role="status">Thinking<span>…</span></div>}
            {error && <div className="sf-chat-error" role="alert">{error}</div>}
            <div ref={endRef} />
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
        .sf-chat-panel{width:min(370px,calc(100vw - 28px));height:min(520px,calc(100dvh - 110px));display:flex;flex-direction:column;overflow:hidden;border:1px solid #e2e8df;border-radius:18px;background:#fff;box-shadow:0 18px 60px #18271f30;margin-bottom:12px}
        .sf-chat-head{display:flex;justify-content:space-between;align-items:center;padding:15px 17px;background:#315b45;color:#fff}
        .sf-chat-brand{display:flex;align-items:center;gap:10px}
        .sf-chat-mark{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#ffffff20;font-size:19px}
        .sf-chat-head strong,.sf-chat-head small{display:block}.sf-chat-head small{font-size:11px;opacity:.8;margin-top:4px}
        .sf-chat-head-actions{display:flex;align-items:center;gap:5px}
        .sf-chat-head-actions button{width:31px;height:31px;border:0;border-radius:50%;background:transparent;color:#fff;font-size:22px;cursor:pointer}
        .sf-chat-head-actions button:hover{background:#ffffff20}
        .sf-chat-head-actions button:disabled{opacity:.4;cursor:not-allowed}
        .sf-chat-messages{flex:1;overflow-y:auto;padding:15px;background:#f8faf7;display:flex;flex-direction:column;gap:10px}
        .sf-chat-bubble{align-self:flex-start;max-width:88%;padding:11px 13px;border-radius:14px 14px 14px 4px;background:#e9f0e8;color:#25372b;font-size:13px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
        .sf-chat-bubble.user{align-self:flex-end;background:#315b45;color:#fff;border-radius:14px 14px 4px 14px}
        .sf-chat-thinking{color:#526657}
        .sf-chat-error{font-size:12px;color:#a33131;padding:9px 11px;border-radius:10px;background:#fff0f0}
        .sf-chat-suggestions{display:flex;flex-direction:column;align-items:flex-start;gap:7px;margin:2px 0 4px}
        .sf-chat-suggestions>span{font-size:11px;color:#7b887c;font-weight:700;text-transform:uppercase;letter-spacing:.06em}
        .sf-chat-suggestions button{max-width:100%;border:1px solid #dce6db;border-radius:999px;background:#fff;color:#315b45;padding:8px 11px;font-size:11px;text-align:left;cursor:pointer}
        .sf-chat-suggestions button:hover{background:#edf4ec}
        .sf-chat-suggestions button span{padding-left:5px}
        .sf-chat-form{display:flex;gap:8px;padding:12px;border-top:1px solid #edf0eb}
        .sf-chat-form input{min-width:0;flex:1;border:1px solid #dfe5dc;border-radius:999px;padding:11px 13px;font-size:13px;outline:none;color:#25372b}
        .sf-chat-form input:focus{border-color:#315b45;box-shadow:0 0 0 3px #315b4515}
        .sf-chat-form button{width:40px;flex:0 0 40px;border:0;border-radius:50%;background:#315b45;color:#fff;font-size:17px;cursor:pointer}
        .sf-chat-form button:disabled{opacity:.45;cursor:not-allowed}
        .sf-chat-note{margin:0;padding:0 14px 10px;color:#8a9288;font-size:10px;text-align:center}
        .sf-chat-root button:focus-visible,.sf-chat-root input:focus-visible{outline:2px solid #e28b3d;outline-offset:2px}
        @media(max-width:480px){.sf-chat-root{right:14px;bottom:14px}.sf-chat-panel{height:min(480px,calc(100dvh - 90px))}}
        @media(prefers-reduced-motion:reduce){.sf-chat-messages{scroll-behavior:auto}}
      `}</style>
    </div>
  );
}
