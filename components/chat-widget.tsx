"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

const labels: Record<string, { title: string; intro: string; placeholder: string; send: string; open: string; close: string; busy: string }> = {
  en: { title: "Smart Finds assistant", intro: "Hi! Ask me about our products or help finding something useful.", placeholder: "Ask Smart Finds…", send: "Send", open: "Chat with us", close: "Close chat", busy: "Thinking…" },
  ur: { title: "اسمارٹ فائنڈز اسسٹنٹ", intro: "سلام! مصنوعات یا کسی مفید چیز کی تلاش کے بارے میں پوچھیں۔", placeholder: "اپنا سوال لکھیں…", send: "بھیجیں", open: "چیٹ کریں", close: "چیٹ بند کریں", busy: "سوچ رہا ہوں…" },
  es: { title: "Asistente Smart Finds", intro: "¡Hola! Pregúntame sobre nuestros productos o encuentra algo útil.", placeholder: "Pregunta aquí…", send: "Enviar", open: "Chatear", close: "Cerrar chat", busy: "Pensando…" },
  ru: { title: "Помощник Smart Finds", intro: "Здравствуйте! Спросите о товарах или поиске полезных вещей.", placeholder: "Напишите вопрос…", send: "Отправить", open: "Чат", close: "Закрыть чат", busy: "Думаю…" },
  ar: { title: "مساعد سمارت فايندز", intro: "مرحباً! اسألني عن منتجاتنا أو ابحث عن شيء مفيد.", placeholder: "اكتب سؤالك…", send: "إرسال", open: "تحدث معنا", close: "إغلاق المحادثة", busy: "جارٍ التفكير…" },
  hi: { title: "स्मार्ट फाइंड्स सहायक", intro: "नमस्ते! हमारे उत्पादों या उपयोगी चीज़ों के बारे में पूछें।", placeholder: "अपना सवाल लिखें…", send: "भेजें", open: "चैट करें", close: "चैट बंद करें", busy: "सोच रहा हूँ…" },
  fr: { title: "Assistant Smart Finds", intro: "Bonjour ! Posez-moi vos questions sur nos produits ou vos recherches.", placeholder: "Écrivez votre question…", send: "Envoyer", open: "Discuter", close: "Fermer le chat", busy: "Réflexion…" }
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const bottom = useRef<HTMLDivElement>(null);
  const [language, setLanguage] = useState("en");
  useEffect(() => {
    const update = () => setLanguage((document.documentElement.lang || "en").split("-")[0]);
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);
  const t = labels[language] ?? labels.en;

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, busy, open]);

  async function send(event: FormEvent) {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, language })
      });
      const data = await response.json() as { reply?: string; error?: string };
      if (!response.ok || !data.reply) throw new Error(data.error || "Chat unavailable.");
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch (error) {
      setMessages([...next, { role: "assistant", content: error instanceof Error ? error.message : "Please try again." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="sf-chat">
      {open && <section className="sf-chat-panel" aria-label={t.title}>
        <header className="sf-chat-head"><div><strong>{t.title}</strong><small>Powered by Cloudflare AI</small></div><button type="button" onClick={() => setOpen(false)} aria-label={t.close}>×</button></header>
        <div className="sf-chat-messages" aria-live="polite">
          {!messages.length && <p className="sf-chat-intro">{t.intro}</p>}
          {messages.map((m, i) => <p key={i} className={m.role === "user" ? "sf-chat-user" : "sf-chat-assistant"}>{m.content}</p>)}
          {busy && <p className="sf-chat-assistant">{t.busy}</p>}
          <div ref={bottom} />
        </div>
        <form className="sf-chat-form" onSubmit={send}>
          <input value={input} onChange={e => setInput(e.target.value)} placeholder={t.placeholder} maxLength={1200} aria-label={t.placeholder} />
          <button type="submit" disabled={busy || !input.trim()}>{t.send}</button>
        </form>
      </section>}
      <button className="sf-chat-launch" type="button" onClick={() => setOpen(v => !v)} aria-expanded={open}>{open ? "×" : "✦"} <span>{open ? t.close : t.open}</span></button>
    </div>
  );
}
